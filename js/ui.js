/* Shared UI helpers and reusable components. */
import { quote, compare, recent, track } from "./store.js";
import { brand, modelLabel, product } from './data.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>', chev: '<path d="M6 9l6 6 6-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>', cube: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M12 12l8-4.500M12 12v9M12 12L4 7.500"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z"/>',
  switch: '<rect x="5" y="3" width="14" height="18" rx="3"/><rect x="9.500" y="7" width="5" height="10" rx="1.500"/><path d="M12 9v3"/>',
  gate: '<path d="M3 20V6M21 20V6M3 6h18M7 6v14M12 6v14M17 6v14M3 11h18"/>', shield: '<path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  pipe: '<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M8 9v6M16 9v6"/>', handshake: '<path d="M3 11l4-4 5 2 4-2 5 4-8 8-3-3M12 9l3 3"/>',
  tag: '<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.500" cy="8.500" r="1"/>', users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6M16 4.500a3.500 3.500 0 0 1 0 7M21.500 20c0-2.800-1.700-4.800-4-5.600"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/>', insta: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.800"/><path d="M17 7h.01"/>', youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10 9.500v5l4.500-2.500z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.800"/><path d="M21 16l-5-5-8 9"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'
};
export const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

/* ----- toast ----- */
let tt;
export function toast(msg, action) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>${action ? `<a href="${action.href}">${esc(action.label)}</a>` : ''}`;
  el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 3600);
}

export function addToQuote(id, variant = '', qty = 1) {
  quote.add(id, variant, qty);
  track("add_to_quote", { item_id: id });
  const p = product(id);
  toast(`${p ? p.name : 'Item'} added to your quote`, { href: '#/quote', label: 'View list' });
}

/* ----- product card ----- */
export function productCard(p) {
  const b = brand(p.brand);
  const img = p.images[0];
  const model = modelLabel(p);
  return `<article class="pc" data-id="${esc(p.id)}">
    <a class="pc-img" href="#/product/${esc(p.id)}" aria-label="${esc(p.name)}">${img ? `<img src="${esc(img)}" alt="${esc(p.name)}" loading="lazy" decoding="async" width="360" height="360">` : `<span class="noimg">${icon('image')}<small>Photo coming soon</small></span>`}</a>
    <div class="pc-body">
      <span class="pc-brand">${esc(b?.short || p.brand)}</span>
      <a class="pc-name" href="#/product/${esc(p.id)}">${esc(p.name)}</a>
      ${model ? `<span class="pc-model">${p.model ? 'Model ' : ''}${esc(model)}</span>` : ''}
      <p class="pc-desc">${esc(p.desc)}</p>
      <label class="cmp"><input type="checkbox" data-cmp="${esc(p.id)}" ${compare.has(p.id) ? "checked" : ""}> Compare</label>
      <div class="pc-act"><a class="btn btn-outline" href="#/product/${esc(p.id)}">View details</a>
      <button class="btn btn-primary" type="button" data-add="${esc(p.id)}">${icon('plus')} Add to quote</button></div>
    </div></article>`;
}

/* One global delegated handler for every [data-add] button (cards, tables, showroom lists). */
let addBound = false;
export function bindAdd() {
  if (addBound) return; addBound = true;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    addToQuote(b.dataset.add, b.dataset.variant || '', 1);
  });
  document.addEventListener("change", e => {
    const c = e.target.closest("[data-cmp]"); if (!c) return;
    if (!compare.toggle(c.dataset.cmp)) { c.checked = false; toast("You can compare up to 4 products. Remove one first.", { href: "#/compare", label: "Open" }); }
  });
}

export function setMeta(title, desc) {
  document.title = title ? `${title} · Aditya Enterprises` : 'Aditya Enterprises · Electrical & Lighting Solutions, Agra';
  const m = $('meta[name="description"]'); if (m && desc) m.setAttribute('content', desc);
}

export function reveal(root = document) {
  const els = $$('.reveal:not(.in)', root);
  if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}

export function lightbox(src, caption) {
  const lb = $('#lightbox'); $('img', lb).src = src; $('img', lb).alt = caption || ''; $('p', lb).textContent = caption || '';
  lb.classList.add('open'); document.body.style.overflow = 'hidden';
}

/* Recently viewed products strip (empty string when there are none). */
export function recentStrip() {
  const list = recent.all().map(product).filter(Boolean).slice(0, 6);
  if (!list.length) return '';
  return `<div class="recent"><h3>Recently viewed</h3><div class="recent-row">${list.map(p => `<a href="#/product/${esc(p.id)}"><img src="${esc(p.images[0] || '')}" alt="" loading="lazy"><span>${esc(p.name)}</span></a>`).join('')}</div></div>`;
}

/* Product structured data + canonical for search engines. Removed again on the next page. */
export function setStructured(obj) {
  document.getElementById('ld-page')?.remove();
  if (!obj) return;
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld-page'; s.textContent = JSON.stringify(obj);
  document.head.appendChild(s);
}
