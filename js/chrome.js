/* Persistent page chrome: header, mobile drawer, search overlay, footer, mobile action bar. */
import { BUSINESS as B } from './config.js';
import { quote, compare } from './store.js';
import { catalog, query, modelLabel, brand } from './data.js';
import { $, $$, esc, icon } from './ui.js';
import { NAV_CATS, SPACES } from './content.js';

export function mountChrome() {
  const { brands } = catalog();
  const logo = `<a class="logo" href="#/" aria-label="Aditya Enterprises, home"><span class="logo-mark" aria-hidden="true"><img src="assets/brand/logo-ae.png" alt=""></span><span class="logo-t"><b>Aditya Enterprises</b><span>Agra</span></span></a>`;

  $('#hdr').innerHTML = `<div class="wrap hdr-in">${logo}
    <nav class="nav" aria-label="Main">
      <a href="#/" data-nav="home">Home</a>
      <div class="dd"><button type="button" data-nav="products" aria-haspopup="true" onclick="location.hash='#/products'">Products ${icon('chev')}</button>
        <div class="dd-panel"><div class="dd-box dd-grid">
          ${NAV_CATS.map(c => `<a href="${c.link}"><span class="dd-thumb"><img src="${c.img}-sm.webp" alt="" loading="lazy"></span><span><b>${esc(c.name)}</b><small>${esc(c.brands)}</small></span></a>`).join('')}
          <a class="dd-all" href="#/products">View all products ${icon('arrow')}</a>
        </div></div></div>
      <div class="dd"><button type="button" data-nav="spaces" aria-haspopup="true" onclick="location.hash='#/spaces'">Explore by Space ${icon('chev')}</button>
        <div class="dd-panel"><div class="dd-box dd-grid">
          ${SPACES.map(s => `<a href="#/spaces/${s.id}"><span class="dd-thumb"><img src="${s.img}-sm.webp" alt="" loading="lazy"></span><span><b>${esc(s.name)}</b><small>${esc(s.tag)}</small></span></a>`).join('')}
          <a class="dd-all" href="#/showroom">Visit the showroom ${icon('arrow')}</a>
        </div></div></div>
      <a href="#/projects" data-nav="projects">Projects</a><a href="#/gallery" data-nav="gallery">Gallery</a>
      <a href="#/brands" data-nav="brands">Brands</a><a href="#/about" data-nav="about">About Us</a><a href="#/contact" data-nav="contact">Contact Us</a>
    </nav>
    <div class="hdr-actions">
      <button class="hdr-search" type="button" data-open-search aria-label="Search products">${icon('search')}<span>Search products…</span></button><button class="icon-btn s-icon" type="button" data-open-search aria-label="Search products">${icon('search')}</button>
      <a class="icon-btn" href="#/quote" aria-label="My quote list"><span>${icon('list')}</span><span class="badge" data-qcount>0</span></a>
      <a class="btn btn-primary btn-sm" href="#/quote">Get a Quote</a>
      <button class="icon-btn burger" type="button" id="open-menu" aria-label="Open menu" aria-expanded="false">${icon('menu')}</button>
    </div></div>`;

  $('#drawer').innerHTML = `<div class="drawer-scrim" data-close></div><div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer-top">${logo}<button class="icon-btn" type="button" data-close aria-label="Close menu">${icon('close')}</button></div>
    <nav><a href="#/">Home</a>
      <details><summary>Products ${icon('chev', 'chev')}</summary><div class="sub"><a href="#/products">All products</a>${NAV_CATS.map(c => `<a href="${c.link}">${esc(c.name)}</a>`).join('')}</div></details>
      <details><summary>Explore by Space ${icon('chev', 'chev')}</summary><div class="sub"><a href="#/spaces">All spaces</a>${SPACES.map(s => `<a href="#/spaces/${s.id}">${esc(s.name)}</a>`).join('')}</div></details>
      <a href="#/showroom">Showroom</a><a href="#/projects">Projects</a><a href="#/gallery">Gallery</a><a href="#/brands">Brands</a><a href="#/about">About Us</a><a href="#/contact">Contact Us</a></nav>
    <a class="btn btn-primary btn-block" href="#/quote">Request a Quote <span class="badge on" data-qcount style="position:static;transform:none;margin-left:4px;background:#fff;color:var(--maroon)">0</span></a>
    <div class="phones" style="margin-top:16px">${B.phones.slice(0, 2).map(p => `<a href="tel:${p.tel}">${icon('phone')} ${p.display}</a>`).join('')}</div></div>`;

  $('#search-ov').innerHTML = `<div class="search-box"><div class="search-row">${icon('search')}<input id="q" type="search" placeholder="Search products, brands or model numbers" autocomplete="off" aria-label="Search products"><button class="icon-btn" type="button" data-close aria-label="Close search">${icon('close')}</button></div><div class="search-res" id="q-res"></div></div>`;

  $('#ftr').innerHTML = `<div class="wrap"><div class="ftr-grid">
    <div><div class="logo" style="color:#fff"><span class="logo-mark" aria-hidden="true"><img src="assets/brand/logo-ae.png" alt=""></span><span class="logo-t"><b>Aditya Enterprises</b><span>Agra</span></span></div>
      <p>Aditya Enterprises is an authorised distributor of Panasonic Lighting, Anchor by Panasonic, Legrand and Jindal Poly Tubes, based in Belanganj, Agra. We bring trusted brands, genuine products and a wide range of electrical solutions under one roof, backed by reliable service and honest guidance.</p>
      <div class="socials">${[['facebook', 'Facebook'], ['insta', 'Instagram'], ['youtube', 'YouTube']].map(([k, n]) => `<a href="${B.social[k === 'insta' ? 'instagram' : k] || '#/contact'}" aria-label="${n}" ${B.social[k === 'insta' ? 'instagram' : k] ? 'target="_blank" rel="noopener"' : ''}>${icon(k)}</a>`).join('')}</div></div>
    <div><h4>Products</h4><ul>${NAV_CATS.map(c => `<li><a href="${c.link}">${esc(c.name)}</a></li>`).join('')}</ul></div>
    <div><h4>Explore by Space</h4><ul>${SPACES.map(s => `<li><a href="#/spaces/${s.id}">${esc(s.name)}</a></li>`).join('')}</ul></div>
    <div><h4>Brands & More</h4><ul>${brands.map(b => `<li><a href="#/brands/${b.id}">${esc(b.name)}</a></li>`).join('')}<li><a href="#/showroom">Showroom</a></li><li><a href="#/projects">Projects</a></li><li><a href="#/gallery">Gallery</a></li><li><a href="#/about">About Us</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>${esc(B.address)}</li>${B.phones.map(p => `<li><a href="tel:${p.tel}">${p.display}</a></li>`).join('')}<li><a href="mailto:${B.email}">${esc(B.email)}</a></li></ul></div></div>
    <div class="copy"><span>© ${new Date().getFullYear()} Aditya Enterprises. All brand names and logos belong to their respective owners.</span><span>Prices on request. Please request a quote.</span></div></div>`;

  $('#mbar').innerHTML = `<a href="tel:${B.phones[0].tel}">${icon('phone')} Call</a><a href="https://wa.me/${B.whatsapp}?text=${encodeURIComponent('Hello Aditya Enterprises, I would like to enquire about your products.')}" target="_blank" rel="noopener">${icon('chat')} WhatsApp</a><a class="q" href="#/quote">${icon('list')} Quote <span class="badge" data-qcount>0</span></a>`;

  const wa = document.createElement("a"); wa.className = "wa-fab"; wa.target = "_blank"; wa.rel = "noopener"; wa.setAttribute("aria-label", "Chat with us on WhatsApp");
  wa.href = `https://wa.me/${B.whatsapp}?text=${encodeURIComponent("Hello Aditya Enterprises, I would like to enquire about your products.")}`;
  wa.innerHTML = `<svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16.003 3C8.83 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.68-1.7A12.95 12.95 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16.003 3zm0 23.7c-1.95 0-3.86-.52-5.53-1.5l-.4-.23-3.96 1.01 1.05-3.86-.26-.4A10.67 10.67 0 0 1 5.3 16c0-5.9 4.8-10.7 10.7-10.7S26.7 10.1 26.7 16s-4.8 10.7-10.7 10.7zm5.87-8c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.5-.16-.72.16-.22.32-.83 1.05-1.02 1.26-.19.22-.37.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.22-.32.32-.54.1-.22.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.62c-.22 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.1 1.3 3.32c.16.22 2.26 3.45 5.47 4.84.76.33 1.36.52 1.82.67.77.24 1.46.2 2.01.12.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37z"/></svg>`;
  document.body.appendChild(wa);

  /* compare bar */
  const cb = document.createElement("div"); cb.className = "cmp-bar"; document.body.appendChild(cb);
  const paintCmp = () => { const n = compare.all().length; cb.classList.toggle("on", n > 0 && !location.hash.startsWith("#/compare")); cb.innerHTML = `<span><b>${n}</b> selected to compare</span><a class="btn btn-gold btn-sm" href="#/compare">Compare</a><button type="button" aria-label="Clear comparison">×</button>`; cb.querySelector("button").onclick = () => { compare.clear(); $$("[data-cmp]").forEach(c => { c.checked = false; }); }; };
  compare.subscribe(paintCmp); addEventListener("hashchange", paintCmp); paintCmp();

  /* quote counter */
  const paint = () => $$('[data-qcount]').forEach(el => { const n = quote.count(); el.textContent = n; el.classList.toggle('on', n > 0 || el.closest('.drawer')); });
  quote.subscribe(paint); paint();

  /* header scrolled state */
  const hdr = $('#hdr'); const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* drawer */
  const drawer = $('#drawer'); const openD = o => { drawer.classList.toggle('open', o); drawer.setAttribute('aria-hidden', String(!o)); document.body.style.overflow = o ? 'hidden' : ''; $('#open-menu').setAttribute('aria-expanded', String(o)); };
  $('#open-menu').onclick = () => openD(true);
  drawer.addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target.closest('a')) openD(false); });

  /* search overlay */
  const ov = $('#search-ov'), input = $('#q', ov), res = $('#q-res', ov);
  const openS = o => { ov.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) { input.value = ''; res.innerHTML = hint(); setTimeout(() => input.focus(), 30); } };
  const hint = () => `<div class="sr-empty">Try “downlight”, “batten”, “Dizly” or a model number.</div>`;
  $$('[data-open-search]').forEach(b => { b.onclick = () => openS(true); });
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-close]') || e.target.closest('a')) openS(false); });
  let t; input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => {
    const q = input.value.trim(); if (!q) { res.innerHTML = hint(); return; }
    const list = query({ q }).slice(0, 8);
    res.innerHTML = list.length ? list.map(p => `<a class="sr-item" href="#/product/${p.id}"><img src="${esc(p.images[0] || '')}" alt=""><span><b>${esc(p.name)}</b><small>${esc(brand(p.brand)?.short)} · ${esc(modelLabel(p))}</small></span></a>`).join('') + `<a class="sr-item" href="#/products?q=${encodeURIComponent(q)}"><span><b>See all results for “${esc(q)}”</b></span></a>` : `<div class="sr-empty">No products match “${esc(q)}”.</div>`;
  }, 120); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && input.value.trim()) { location.hash = '#/products?q=' + encodeURIComponent(input.value.trim()); openS(false); } });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { openS(false); openD(false); $('#lightbox').classList.remove('open'); document.body.style.overflow = ''; }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openS(true); }
  });
  $('#lightbox').addEventListener('click', e => { if (e.target.tagName !== 'IMG') { $('#lightbox').classList.remove('open'); document.body.style.overflow = ''; } });
}

export function markNav(key) {
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === key));
}
