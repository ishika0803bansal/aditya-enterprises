/* Catalogue data layer. The UI only talks to this module, so the JSON file can later be swapped
   for an API / CMS without touching any view. */
let db = null;

export async function loadCatalog() {
  if (db) return db;
  const res = await fetch('data/catalog.json');
  if (!res.ok) throw new Error('Could not load the catalogue');
  const raw = await res.json();
  const byId = new Map(raw.products.map(p => [p.id, p]));
  const catMap = new Map(raw.categories.map(c => [c.id, c]));
  const brandMap = new Map(raw.brands.map(b => [b.id, b]));
  // pre-compute a lowercase search haystack per product (includes every model number)
  raw.products.forEach(p => { p._hay = [p.name, p.brand, p.family, p.sub, p.model || "", p.specs?.["Catalogue number"] || "", ...(p.variants || []).map(v => v.model + " " + v.label)].join(' ').toLowerCase(); });
  db = { ...raw, byId, catMap, brandMap };
  return db;
}

export const catalog = () => db;
export const product = id => db.byId.get(id);
export const category = id => db.catMap.get(id);
export const brand = id => db.brandMap.get(id);
export const subName = (cat, sub) => (db.catMap.get(cat)?.subs.find(s => s[0] === sub) || [])[1] || '';

export function query({ cat, sub, brand: b, family, q, sort, watt, cct, volt } = {}) {
  let list = db.products;
  if (cat) list = list.filter(p => p.cat === cat);
  if (sub) list = list.filter(p => p.sub === sub);
  if (b) list = list.filter(p => p.brand === b);
  if (family) list = list.filter(p => p.family === family);
  if (watt) list = list.filter(p => watts(p).includes(watt));
  if (cct) list = list.filter(p => ccts(p).includes(cct));
  if (volt) list = list.filter(p => volts(p).includes(volt));
  if (q) { const t = q.toLowerCase().split(/\s+/).filter(Boolean); list = list.filter(p => t.every(w => p._hay.includes(w))); }
  list = list.slice();
  if (sort === 'name-desc') list.sort((a, c) => c.name.localeCompare(a.name));
  else if (sort === "cat") list.sort((a, c) => (a.cat + a.sub).localeCompare(c.cat + c.sub) || a.name.localeCompare(c.name));
  else if (sort === 'name') list.sort((a, c) => a.name.localeCompare(c.name));
  return list;
}

export function countBy(list, key) { const m = {}; list.forEach(p => { m[p[key]] = (m[p[key]] || 0) + 1; }); return m; }

export function modelLabel(p) {
  const n = (p.variants || []).length;
  if (p.model) return p.model;
  return n ? `${n} model${n > 1 ? 's' : ''}` : '';
}
export function related(p, n = 4) {
  // same range first, then same brand, then anything else in the sub-category
  const score = x => (x.family && x.family === p.family ? 2 : 0) + (x.brand === p.brand ? 1 : 0);
  return db.products.filter(x => x.id !== p.id && x.cat === p.cat && x.sub === p.sub).sort((a, b) => score(b) - score(a)).slice(0, n);
}

/* Facets used by the catalogue filters. Values come from the variants and spec tables. */
export const watts = p => [...new Set((p.variants || []).map(v => v.watts).filter(Boolean))];
export const ccts = p => [...new Set((p.variants || []).map(v => v.cct).filter(Boolean))];
export const volts = p => { const v = p.specs?.['Voltage range']; return v ? [v.trim()] : []; };
export const facet = (list, fn) => [...new Set(list.flatMap(fn))].sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0) || a.localeCompare(b));

/* ---- colour options ----
   Legrand lists every colour of a switch as its own product ("... - White", "... - Matt Black").
   Group products whose names differ only by that trailing colour, so a product page can offer swatches. */
export const COLOUR_HEX = { 'White': '#ffffff', 'Classic White': '#f4f1ea', 'Matt Black': '#232323', 'Black': '#111111', 'Chic Grey': '#8d8f92', 'Champagne': '#d9c3a0', 'Magnesium': '#a9adb3', 'Charcoal Grey': '#4a4d52', 'Sand': '#cdbb9a', 'Silver': '#c4c7cc', 'Gold': '#cfa84f', 'Dark Fade': '#3b3b3d', 'Aluminium Champagne': '#d6c7ad', 'Alu SunSet': '#c98a4a', 'Pearl Champagne': '#e6d9c4', 'Ice Black': '#1d2227', 'Ice White': '#f2f6f8', 'Sonic Silver': '#b8bcc2', 'Rose Gold': '#c98f7e', 'Steel': '#9aa0a6', 'Sky': '#9cc3e3', 'Pixel': '#cfcfcf', 'Night': '#1c2233', 'Walnut': '#6b4a32', 'Oak': '#b88b55', 'Optic': '#e9eef2', 'Copper': '#b8693a', 'Moon': '#d8d6d0', 'Ice': '#dbe8ee', 'Space': '#5b6068', 'Gun Black': '#2b2d33', 'Brushed Aluminium': '#bfc3c8', 'Aluminium': '#c3c7cc', 'Ivory': '#f3ecd8', 'Metal': '#9aa0a6', 'Matt White': '#efede8', 'Matt Titanium': '#8c8a86', 'Stainless Steel': '#b9bcc0', 'Frosted White': '#e9ecee', 'Solid Aluminium': '#c0c4c9', 'Midnight Blue': '#1f2a44', 'Frosted Black': '#2a2c2f', 'Silver Alu': '#b9bec4', 'Pearl White': '#f3efe6', 'Dark Baroque': '#4a4745', 'Matt Grey': '#55575a', 'Mirror White': '#f6f7f8', 'Mirror Black': '#15171a', 'Dark Bronze': '#4b4137', 'Silver Baroque': '#aeb2b6', 'Grey': '#9a9da1' };
const COLOUR_RE = new RegExp('\\s*[-\\u2013]\\s*(' + Object.keys(COLOUR_HEX).sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\s*$', 'i');
let groups = null;
function buildGroups() {
  groups = new Map();
  db.products.forEach(p => {
    if (p.variants?.length || !p.images?.length) return;
    const m = p.name.match(COLOUR_RE); if (!m) return;
    const key = p.brand + '|' + p.name.slice(0, m.index);
    p._colour = Object.keys(COLOUR_HEX).find(k => k.toLowerCase() === m[1].toLowerCase());
    (groups.get(key) || groups.set(key, []).get(key)).push(p);
  });
  [...groups].forEach(([k, l]) => { if (l.length < 2) groups.delete(k); });
}
/** other colours of the same product (including itself), or [] when it has no colour twins */
export function colourOptions(p) {
  if (!groups) buildGroups();
  if (!p._colour) return [];
  const l = groups.get(p.brand + '|' + p.name.slice(0, p.name.match(COLOUR_RE).index));
  return l ? [...l].sort((a, b) => Object.keys(COLOUR_HEX).indexOf(a._colour) - Object.keys(COLOUR_HEX).indexOf(b._colour)) : [];
}
