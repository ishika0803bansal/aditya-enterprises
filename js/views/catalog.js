/* Catalogue: all products, a category, a sub-category, or a brand. Filters live in the URL. */
import { catalog, query, category, brand, countBy, product, facet, watts, ccts, volts } from '../data.js';
import { esc, icon, setMeta, productCard, bindAdd, reveal, recentStrip } from "../ui.js";
import { track } from "../store.js";
import { NAV_CATS, APPLICATIONS, catOfRoute, CATALOGUES, CAT_CATALOGUES, SWITCH_RANGES } from '../content.js';

const PAGE = 24;

export async function render(root, { args, params }) {
  const [catId, subId] = args;
  const isBrandView = location.hash.startsWith('#/brands/');
  const cat = catId && !isBrandView ? category(catId) : null;
  const brandOnly = isBrandView ? brand(catId) : null;
  const { categories, brands } = catalog();
  if (catId && !cat && !brandOnly) { root.innerHTML = `<div class="wrap"><div class="empty-state"><h3>Category not found</h3><a class="btn btn-primary" href="#/products">All products</a></div></div>`; return; }

  const isPipes = cat?.id === 'pipes';
  const pipeBrand = isPipes ? (subId ? (subId.startsWith('anchor-') ? 'anchor' : 'jindal') : (params.brand || '')) : '';
  const state = { sub: subId || '', brand: brandOnly ? brandOnly.id : (isPipes ? pipeBrand : (params.brand || '')), q: params.q || '', sort: params.sort || "name", watt: "", cct: "", volt: "", shown: PAGE };
  const xc = cat ? catOfRoute(cat.id, subId) : null;
  const isSwitches = cat?.id === 'switches';
  const range = isSwitches ? SWITCH_RANGES.find(r => r.id === params.range) || null : null;
  const swLanding = isSwitches && !subId && !range;
  const rq = range ? `?range=${range.id}` : '';
  const title = range ? `Legrand ${range.family}` : brandOnly ? brandOnly.name : xc ? xc.name : cat ? cat.name : 'All Products';
  const blurb = range ? range.line : brandOnly ? brandOnly.blurb : xc ? xc.line : cat ? cat.blurb : 'Four ranges from brands you trust. Pick a category, or search the full catalogue by name or model number.';
  setMeta(title, blurb);
  const baseList = query({ cat: cat?.id, brand: brandOnly?.id, family: range?.family });
  const bannerImg = (xc && xc.img + '.webp') || (!cat && !brandOnly && 'assets/categories/cat-lighting.webp') ||(brandOnly && brandOnly.id === 'legrand' && 'assets/brand/legrand-family.webp') || (brandOnly && brandOnly.id === 'jindal' && 'assets/brand/jindal-hero.webp') || (brandOnly && brandOnly.id === 'panasonic' && 'assets/photos/spread.webp') || 'assets/photos/living.webp';
  const subs = cat ? cat.subs : [];
  const subCounts = countBy(baseList, 'sub');
  const brandCounts = countBy(baseList, 'brand');

  root.innerHTML = `
  <section class="banner"><img class="bg" src="${bannerImg}" alt=""><div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span><a href="#/products">Products</a></span>${cat ? (range ? `<span><a href="#/products/${cat.id}">${esc(cat.name)}</a></span><span>${esc(range.family)}</span>` : `<span>${esc(cat.name)}</span>`) : ''}${brandOnly ? `<span>${esc(brandOnly.short)}</span>` : ''}</nav>
    <h1>${esc(title)}</h1><p>${esc(blurb)}</p>${xc ? `<span class="banner-brand">${esc(xc.brands)}</span>` : ''}</div></section>
  ${!cat && !brandOnly ? `<section class="section" style="padding-bottom:20px"><div class="wrap"><div class="xcat-grid compact">${NAV_CATS.map(c => `<a class="xcat" href="${c.link}"><span class="xcat-img"><img src="${c.img}-sm.webp" alt="" loading="lazy"></span><span class="xcat-body"><b>${esc(c.name)}</b><span class="xcat-brand">${esc(c.brands)}</span></span></a>`).join('')}</div>
    <div class="apps-guide"><div><span class="eyebrow">Where it's used</span><h2 style="font-size:clamp(26px,3vw,38px)">A complete electrical, lighting and building-solutions distributor.</h2></div>
      <dl>${APPLICATIONS.map(([p, w, href]) => `<a href="${href}"><dt>${esc(p)}</dt><dd>${esc(w)}</dd>${icon('arrow')}</a>`).join('')}</dl></div></div></section>` : ''}
  ${xc && !range ? `<section class="cat-intro"><div class="wrap"><span class="ci-label">What we supply</span><ul>${xc.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></section>
    ${xc.range && !isPipes && !isSwitches && !(subId && xc.id === 'lighting') ? `<section class="section" style="padding-bottom:12px"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Explore our range</span><h2 style="font-size:clamp(28px,3.4vw,42px)">Popular in ${esc(xc.short || xc.name)}</h2></div></div>
      <div class="range-grid">${xc.range.map(([n, d, href, pid]) => { const p = product(pid); return `<a class="range" href="${href}"><span class="range-img">${p && p.images[0] ? `<img src="${esc(p.images[0])}" alt="" loading="lazy">` : ''}</span><b>${esc(n)}</b><small>${esc(d)}</small></a>`; }).join('')}</div></div></section>` : ''}
    ${xc.uses && !isPipes ? `<section class="section" style="padding-bottom:12px"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Where it goes</span><h2 style="font-size:clamp(28px,3.4vw,42px)">Where our conduit goes</h2></div><p>Conduit is what keeps wiring safe and serviceable for decades. Here's where contractors use it.</p></div>
      <div class="uses-grid">${xc.uses.map(([t, list, pid], i) => `<article class="use"><span class="use-n">${String.fromCharCode(65 + i)}</span><h3>${esc(t)}</h3><ul>${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div></div></section>` : ''}` : ''}
  ${swLanding ? rangeCards() : range && !subId ? rangeHero(range, baseList.length) : ''}
  ${isPipes ? (subId ? pipesNav(cat, state.brand, state.sub, subCounts, baseList, brands) : "") : subs.length ?`<div class="subnav"><div class="wrap" id="subnav">
    ${swLanding ? `<span class="subnav-label">Or browse by type</span>` : `<a href="#/products/${cat.id}${rq}" data-sub="" class="${!state.sub ? 'on' : ''}">${range ? 'All ' + esc(range.family) : 'All'} <small>${baseList.length}</small></a>`}
    ${subs.filter(s => !range || subCounts[s[0]]).map(s => `<a href="#/products/${cat.id}/${s[0]}${rq}" data-sub="${s[0]}" class="${state.sub === s[0] ? 'on' : ''}" ${subCounts[s[0]] ? '' : 'style="opacity:.55"'}>${esc(s[1])} <small>${subCounts[s[0]] || 0}</small></a>`).join('')}</div></div>` : ''}
  <section class="section" style="padding-top:12px"><div class="wrap">
    ${isPipes && state.sub && CATALOGUES[state.brand] ? catBar(CATALOGUES[state.brand]) : ''}
    <div class="toolbar" ${isPipes && !subId ? 'style="display:none"' : ''}><div class="tb-row">
      <label class="field-search">${icon('search')}<span class="sr">Search this list</span><input id="f-q" type="search" placeholder="Search by name or model number" value="${esc(state.q)}" autocomplete="off"></label>
      ${!brandOnly && !isPipes && Object.keys(brandCounts).length > 1 ? `<select class="select" id="f-brand" aria-label="Filter by brand"><option value="">All brands</option>${brands.filter(b => brandCounts[b.id]).map(b => `<option value="${b.id}" ${state.brand === b.id ? 'selected' : ''}>${esc(b.name)} (${brandCounts[b.id]})</option>`).join('')}</select>` : ''}
      ${facetSel("f-watt", "Wattage", facet(baseList, watts))}${facetSel("f-cct", "Colour temperature", facet(baseList, ccts))}${facetSel("f-volt", "Voltage", facet(baseList, volts))}
      <select class="select" id="f-sort" aria-label="Sort products"><option value="name">Name A to Z</option><option value="name-desc">Name Z to A</option><option value="cat">Category</option></select>
    </div></div>
    ${!cat && !brandOnly ? recentStrip() : ""}
    <p class="result-count" id="count" aria-live="polite"></p>
    <div class="pgrid" id="grid"></div>
    <div class="more-row" id="more"></div>
    ${isPipes ? pipeWhy() : ''}${isPipes && xc?.uses ? usesSection(xc) : ''}
    ${cat && CAT_CATALOGUES[cat.id] ? '<div style="margin-top:clamp(32px,4vw,48px)">' + catalogueBlock(CAT_CATALOGUES[cat.id]) + '</div>' : ''}
    <div class="cta-band" style="margin-top:clamp(32px,4vw,48px)"><div><h2>Looking for something specific?</h2><p style="margin-top:12px">Share your requirements and get a customised quotation.</p></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-gold" href="#/quote">Request a quote</a><a class="btn btn-ghost-light" href="#/contact">Talk to us</a></div></div>
  </div></section>`;

  const grid = root.querySelector('#grid'), count = root.querySelector('#count'), more = root.querySelector('#more');
  function draw() {
    if (swLanding && !state.q) { count.textContent = ''; grid.innerHTML = ''; more.innerHTML = ''; return; }
    const list = query({ cat: cat?.id, sub: state.sub, brand: state.brand, family: range?.family, q: state.q, sort: state.sort, watt: state.watt, cct: state.cct, volt: state.volt });
    const rk = p => p.sub !== 'plates' ? 1 : /blanking/i.test(p.name) ? 2 : 0;
    if (range && state.sort === 'name') list.sort((a, c) => rk(a) - rk(c));
    const subLabel = state.sub && cat ? cat.subs.find(s => s[0] === state.sub)?.[1] : '';
    count.textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}${range ? ' in ' + range.family : ''}${subLabel ? ' · ' + subLabel : ''}${state.q ? ` matching “${state.q}”` : ''}`;
    if (!list.length) {
      const soon = cat && !baseList.length;
      grid.style.display = 'block';
      grid.innerHTML = `<div class="empty-state">${icon('layers')}<h3>${soon ? 'Catalogue being added' : 'No products found'}</h3><p>${soon ? `We're adding ${esc(cat ? cat.name : 'this range')} to the website. The range is available through us. Tell us what you need and we'll send you a quote.` : 'Try a different word, or clear the filters.'}</p>${soon ? `<a class="btn btn-primary" href="#/contact">Enquire about this range</a>` : `<a class="btn btn-outline" href="#/products${cat ? '/' + cat.id : ''}">Clear filters</a>`}</div>`;
      more.innerHTML = ''; return;
    }
    if (isPipes && !state.sub && !state.q) {
      count.textContent = '';
      grid.style.display = 'block';
      grid.innerHTML = pipeCards(state.brand);
      more.innerHTML = ''; return;
    }

    grid.style.display = '';
    grid.innerHTML = list.slice(0, state.shown).map(productCard).join('');
    more.innerHTML = list.length > state.shown ? `<button class="btn btn-outline" type="button" id="more-btn">Show more (${list.length - state.shown} remaining)</button>` : '';
  }
  draw();
  bindAdd(grid);
  more.addEventListener('click', e => { if (e.target.closest('#more-btn')) { state.shown += PAGE; draw(); } });
  let t; root.querySelector('#f-q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value; state.shown = PAGE; draw(); if (state.q.length > 2) track("search", { term: state.q }); }, 140); });
  root.querySelector('#f-brand')?.addEventListener('change', e => { state.brand = e.target.value; state.shown = PAGE; draw(); });
  [["watt", "#f-watt"], ["cct", "#f-cct"], ["volt", "#f-volt"]].forEach(([k, s]) => root.querySelector(s)?.addEventListener("change", e => { state[k] = e.target.value; state.shown = PAGE; draw(); }));
  root.querySelector('#f-sort').addEventListener('change', e => { state.sort = e.target.value; draw(); });
  reveal(root);
}

function facetSel(id, label, vals) {
  return vals.length > 1 ? `<select class="select" id="${id}" aria-label="Filter by ${label.toLowerCase()}"><option value="">${label}: any</option>${vals.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('')}</select>` : '';
}

function pipesNav(cat, pb, sub, subCounts, baseList, brands) {
  const bc = countBy(baseList, 'brand');
  const tabs = ['anchor', 'jindal'].map(id => { const b = brands.find(x => x.id === id); return b ? `<a href="#/products/pipes?brand=${id}" class="${pb === id ? 'on' : ''}">${esc(b.short || b.name)} <small>${bc[id] || 0}</small></a>` : ''; }).join('');
  const subs = pb ? cat.subs.filter(s => (s[0].startsWith('anchor-') ? 'anchor' : 'jindal') === pb) : [];
  return `<div class="subnav"><div class="wrap" id="subnav"><a href="#/products/pipes" class="${!pb ? 'on' : ''}">All categories</a>${tabs}</div>${subs.length ? `<div class="wrap subnav-2"><a href="#/products/pipes?brand=${pb}" class="${!sub ? 'on' : ''}">All ${esc(pb === 'anchor' ? 'Anchor' : 'Jindal')} <small>${bc[pb] || 0}</small></a>${subs.map(s => `<a href="#/products/pipes/${s[0]}" class="${sub === s[0] ? 'on' : ''}">${esc(s[1])} <small>${subCounts[s[0]] || 0}</small></a>`).join('')}</div>` : ''}</div>`;
}
function usesSection(xc) {
  return `<section class="section pipe-nest"><div class="wrap" style="padding:0"><div class="section-head"><div><span class="eyebrow">Where it goes</span><h2 style="font-size:clamp(28px,3.4vw,42px)">Where our conduit goes</h2></div><p>Conduit is what keeps wiring safe and serviceable for decades. Here's where contractors use it.</p></div>
      <div class="uses-grid">${xc.uses.map(([t, list, pid], i) => `<article class="use"><span class="use-n">${String.fromCharCode(65 + i)}</span><h3>${esc(t)}</h3><ul>${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div></div></section>`;
}
function pipeWhy() {
  const items = [
    ['Safe wiring', 'Rigid PVC conduit protects cables from moisture, impact and abrasion, and PVC does not conduct electricity.'],
    ['Built to last', 'PVC does not rust or corrode, so it holds up inside walls, ceilings and surface runs.'],
    ['Easy to install', 'Light, easy to cut and bend, with matching boxes, bends and couplers for neat, quick site work.'],
    ['Easy to maintain', 'Cables can be drawn, replaced or added later without breaking walls, so upgrades stay simple.']
  ];
  return `<section class="section pipe-nest"><div class="wrap" style="padding:0"><div class="section-head"><div><span class="eyebrow">Why PVC conduit</span><h2 style="font-size:clamp(28px,3.4vw,42px)">Neat, protected wiring behind every wall</h2></div></div>
      <div class="pillars pillars-4">${items.map(([t, d]) => `<article class="pillar"><h4>${esc(t)}</h4><p>${esc(d)}</p></article>`).join('')}</div></div></section>`;
}
function rangeSection(xc) {
  return `<section class="section" style="padding-bottom:12px"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Explore our range</span><h2 style="font-size:clamp(28px,3.4vw,42px)">Popular in ${esc(xc.short || xc.name)}</h2></div></div>
      <div class="range-grid">${xc.range.map(([n, d, href, pid]) => { const p = product(pid); return `<a class="range" href="${href}"><span class="range-img">${p && p.images[0] ? `<img src="${esc(p.images[0])}" alt="" loading="lazy">` : ''}</span><b>${esc(n)}</b><small>${esc(d)}</small></a>`; }).join('')}</div></div></section>`;
}

function catBar(c) {
  return `<div class="cat-dl"><div><b>Looking for something specific?</b><span>Download the full range with codes, sizes and grades.</span></div><a class="btn btn-primary" href="${c.href}" target="_blank" rel="noopener">${icon('arrow')} ${esc(c.label)}</a></div>`;
}

/* Conduit Pipes landing: the same three cards for every brand. "All categories" shows both brands on one image;
   the Anchor and Jindal tabs show that brand's own photos and a single button. */
const PIPE_CARDS = [
  { name: 'Conduit Pipes', line: 'Rigid PVC conduit in light, medium and heavy grades.',
    img: { all: 'assets/anchor/official-conduit.png', anchor: 'assets/anchor/official-conduit.png', jindal: 'assets/jindal/conduit.webp' },
    href: { anchor: '#/products/pipes/anchor-conduit', jindal: '#/products/pipes/jindal-conduit' } },
  { name: 'Conduit Fittings', line: { all: 'Bends, couplers, tees, elbows, saddles and junction boxes.', anchor: 'Couplers, tees, elbows, saddles, bends and junction boxes.', jindal: 'Bends and couplers for every conduit size.' },
    img: { all: 'assets/anchor/official-fittings.png', anchor: 'assets/anchor/official-fittings.png', jindal: 'assets/jindal/bends.webp' },
    href: { anchor: '#/products/pipes/anchor-fittings', jindal: '#/products/pipes/jindal-fittings' } },
  { name: 'Trunking, Casing & Capping', line: { all: 'Neat surface channels for cables and wiring.', anchor: 'PVC trunking with couplers, elbows and tees.', jindal: 'Casing and capping for neat surface wiring.' },
    img: { all: 'assets/anchor/official-trunking.png', anchor: 'assets/anchor/official-trunking.png', jindal: 'assets/jindal/casing.webp' },
    href: { anchor: '#/product/anc-trunking', jindal: '#/products/pipes/jindal-casing' } }
];
function pipeCards(brandId) {
  const k = brandId || 'all', pick = v => (v && typeof v === 'object') ? (v[k] || v.all) : v;
  const ids = brandId ? [brandId] : ['anchor', 'jindal'];
  const dl = ids.map(id => CATALOGUES[id] ? `<a class="btn btn-primary" href="${CATALOGUES[id].href}" target="_blank" rel="noopener">${esc(CATALOGUES[id].label)}</a>` : '').join('');
  return `<div class="pcat-grid">${PIPE_CARDS.map(c => `<article class="pcat"><div class="pcat-img"><img src="${pick(c.img)}" alt="" loading="lazy"></div><div class="pcat-body"><h3>${esc(c.name)}</h3><p>${esc(pick(c.line))}</p></div></article>`).join('')}</div>
  <div class="pcat-explore"><div><span class="eyebrow">Explore our range</span><h2>Get the full range list</h2><p>Download our catalogue to get every code, size and grade in the range.</p></div><div class="pcat-explore-btns">${dl}</div></div>`;
}
function catalogueBlock(list) {
  return `<div class="pcat-explore cat-pdfs"><div><span class="eyebrow">Download catalogues</span><h2>Browse the full range</h2><p>Download the catalogue for every code, size and finish in each series.</p></div><div class="pcat-explore-btns">${list.map(c => `<a class="btn btn-primary" href="${c.href}" target="_blank" rel="noopener">${esc(c.label)} (PDF)</a>`).join('')}</div></div>`;
}

/* Switches landing: each Legrand series as a complete fitted plate. */
function rangeCards() {
  return `<section class="section" style="padding-bottom:12px"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Legrand switch ranges</span><h2 style="font-size:clamp(28px,3.4vw,42px)">Choose your switch range</h2></div><p>Pick a range to see its plates, finishes and every switch and socket in it.</p></div>
    <div class="rng-grid">${SWITCH_RANGES.map(r => { const n = query({ cat: 'switches', family: r.family }).length; return `<a class="rng" href="#/products/switches?range=${r.id}"><span class="rng-img"><img src="${r.img}" alt="Legrand ${esc(r.family)} switch plate" loading="lazy"></span><span class="rng-body"><b>${esc(r.family)}</b><small>${esc(r.line)}</small><span class="rng-meta">${n} products ${icon('arrow')}</span></span></a>`; }).join('')}
      <a class="rng rng-help" href="#/contact"><span class="rng-body"><span class="eyebrow">Need help choosing?</span><b>Tell us the room, we'll suggest the range</b><small>Share the colour and finish you like, and we'll suggest matching plates.</small><span class="rng-meta">Talk to us ${icon('arrow')}</span></span></a></div></div></section>`;
}
function rangeHero(r, n) {
  return `<section class="section" style="padding-bottom:12px"><div class="wrap"><div class="rng-top"><div class="rng-top-img"><img src="${r.img}" alt="Legrand ${esc(r.family)} switch plate"></div>
    <div class="rng-top-txt"><span class="eyebrow">Legrand range</span><h2>${esc(r.family)}</h2><p>${esc(r.line)}</p><p class="rng-n">${n} products: plates, switches, sockets and more, listed below.</p>
      <div class="rng-btns">${r.pdf ? `<a class="btn btn-primary" href="${r.pdf}" target="_blank" rel="noopener">Download ${esc(r.family)} catalogue (PDF)</a>` : ''}<a class="btn btn-outline" href="#/products/switches">All switch ranges</a></div></div></div>
    <h3 class="rng-gal-h">${esc(r.galleryTitle)}</h3>
    <div class="rng-gal">${r.gallery.map(([label, f]) => `<figure><img src="assets/legrand/ranges/${f}.jpg" alt="${esc(r.family)} ${esc(label)}" loading="lazy"><figcaption>${esc(label)}</figcaption></figure>`).join('')}</div></div></section>`;
}
