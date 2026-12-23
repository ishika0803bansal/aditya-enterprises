import { esc, icon, setMeta, reveal } from '../ui.js';
import { NAV_CATS, SPACES } from '../content.js';
import { mountShowroom } from '../showroom-ui.js';

const SLIDES = [
  { img: 'assets/categories/cat-lighting', eyebrow: 'Lighting Solutions', h: 'Light that turns a house into a home.', p: 'COB lights, panels, strips and decorative lighting from Panasonic, chosen to make every room feel warm and complete.', cta: ['Explore lighting', '#/products/lighting'], alt: ['Explore by space', '#/spaces'] },
  { img: 'assets/spaces/space-hotel', eyebrow: 'Hospitality & Commercial', h: 'For lobbies, offices and showrooms.', p: 'Architectural lighting, switches and distribution for spaces that welcome hundreds of people a day.', cta: ['Hotels & hospitality', '#/spaces/hotel'], alt: ['Offices & workspaces', '#/spaces/office'] },
  { img: 'assets/categories/cat-outdoor', eyebrow: 'Outdoor & Street Lighting', h: 'Beautiful after dark.', p: 'Façade, garden, gate and street lighting built for the outdoors.', cta: ['Outdoor lighting', '#/products/lighting/outdoor'], alt: ['All lighting', '#/products/lighting'] }
];

export async function render(root) {
  setMeta('', 'Aditya Enterprises, Belanganj, Agra: authorised distributor of Panasonic Lighting, Anchor by Panasonic, Legrand and Jindal Poly Tubes. Lighting, switches, conduit and distribution boards. Request a quote.');

  root.innerHTML = `
  <section class="hero hero-x" aria-roledescription="carousel" aria-label="Featured collections">
    ${SLIDES.map((s, i) => `<div class="slide ${i === 0 ? 'on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}">
      <img class="bg" src="${s.img}-sm.webp" srcset="${s.img}-sm.webp 800w, ${s.img}.webp 1600w" sizes="100vw" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <div class="wrap slide-in"><span class="eyebrow light">${esc(s.eyebrow)}</span><h1>${esc(s.h)}</h1><p>${esc(s.p)}</p>
        <div class="actions"><a class="btn btn-gold" href="${s.cta[1]}">${esc(s.cta[0])} ${icon('arrow')}</a><a class="btn btn-ghost-light" href="${s.alt[1]}">${esc(s.alt[0])}</a></div></div></div>`).join('')}
    <div class="hero-ctl"><div class="wrap"><div class="dots" role="tablist" aria-label="Choose slide">${SLIDES.map((_, i) => `<button class="dot ${i === 0 ? 'on' : ''}" type="button" role="tab" aria-label="Slide ${i + 1}" data-i="${i}"></button>`).join('')}</div>
      <div class="arrows"><button class="arrow" type="button" data-dir="-1" aria-label="Previous slide">${icon('arrowL')}</button><button class="arrow" type="button" data-dir="1" aria-label="Next slide">${icon('arrow')}</button></div></div></div>
  </section>

  <section class="brands-strip" aria-label="Brands we distribute"><div class="wrap"><span class="bs-label">Authorised distributor</span><div class="bs-logos">
    <a class="bs-logo" href="#/brands/panasonic" aria-label="Panasonic Lighting"><img src="assets/brand/logo-panasonic.svg" alt="Panasonic"></a>
    <a class="bs-logo" href="#/brands/anchor" aria-label="Anchor by Panasonic"><img src="assets/brand/logo-anchor.png" alt="Anchor by Panasonic"></a>

    <a class="bs-logo" href="#/brands/legrand" aria-label="Legrand"><img src="assets/brand/logo-legrand.svg" alt="Legrand"></a>
    <a class="bs-logo" href="#/brands/jindal" aria-label="Jindal Poly Tubes Private Limited"><img src="assets/brand/logo-jindal.png" alt="Jindal Poly Tubes (JPL)"></a>

  </div></div></section>
  <section class="trust-bar" aria-label="Our track record"><div class="wrap"><div class="tb-item"><b>100+</b><span>retail counters supplied</span></div><i aria-hidden="true"></i><div class="tb-item"><b>30+</b><span>projects completed</span></div></div></section>

  <section class="section"><div class="wrap">
    <div class="section-head reveal"><div><span class="eyebrow">Our Products</span><h2>Everything for the build,<br>from wall to ceiling.</h2></div><p>Four ranges from brands you already trust, all available from our Belanganj store with one consolidated quotation.</p></div>
    <div class="xcat-grid">${NAV_CATS.map((c, i) => `<a class="xcat reveal" href="${c.link}" style="transition-delay:${(i % 3) * 70}ms">
      <span class="xcat-img"><img src="${c.img}-sm.webp" alt="" loading="lazy" width="800" height="450"></span>
      <span class="xcat-body"><span class="xcat-num">0${i + 1}</span><b>${esc(c.name)}</b><span class="xcat-line">${esc(c.line)}</span>
        <span class="xcat-brand">${esc(c.brands)}</span><span class="xcat-go">View range ${icon('arrow')}</span></span></a>`).join('')}</div>
  </div></section>

  <section class="section spaces-sec"><div class="wrap">
    <div class="section-head reveal"><div><span class="eyebrow">Explore by Space</span><h2>Not sure what you need?<br>Start with the room.</h2></div><p>See how lighting and fittings come together in real spaces, then add the exact products to your quote.</p></div>
    <div class="xspace-grid">${SPACES.map((s, i) => `<a class="xspace reveal ${[0, 5, 6, 7].includes(i) ? 'wide' : ''}" href="#/spaces/${s.id}" style="transition-delay:${(i % 4) * 60}ms">
      <img src="${s.img}-sm.webp" alt="" loading="lazy" width="800" height="450"><span class="xspace-t"><b>${esc(s.name)}</b><small>${esc(s.tag)}</small></span></a>`).join('')}</div>
  </div></section>

  <section class="section showcase on-dark"><div class="wrap">
    <div class="section-head reveal"><div><span class="eyebrow light">Our Showroom</span><h2>See it lit. Pick the products.</h2></div><p>Choose a room to see how it's lit, then add the exact fittings to your quote list from the list beside it.</p></div>
    <div id="home-sroom" class="reveal"></div>
  </div></section>

  <section class="section"><div class="wrap about-split">
    <div class="about-img reveal"><img src="assets/spaces/space-living-sm.webp" alt="Living room with a crystal chandelier, cove lighting and a modular switch plate" loading="lazy"></div>
    <div class="reveal"><span class="eyebrow">Why Aditya Enterprises</span><h2>An authorised distributor you can build a relationship with.</h2>
      <p class="lead" style="margin-top:18px">Contractors, architects and homeowners across Agra choose us for genuine products, a wide range under one roof, and honest advice.</p>
      <ul class="checks"><li>Authorised distributor for Panasonic Lighting, Anchor by Panasonic, Legrand and Jindal Poly Tubes</li><li>Genuine products with model numbers you can verify</li><li>One consolidated quotation for your whole list</li><li>Personal service from our team in Belanganj, Agra</li></ul>
      <p style="margin-top:28px"><a class="link-arrow" href="#/about">More about us ${icon('arrow')}</a></p></div>
  </div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="cta-band reveal"><div><h2>Looking for something specific?</h2><p style="margin-top:12px">Share your requirements, or add products to your list, and we'll send you a customised quotation.</p></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-gold" href="#/quote">Request a quote</a><a class="btn btn-ghost-light" href="#/contact">Talk to us</a></div></div></div></section>`;

  reveal(root);
  mountShowroom(root.querySelector('#home-sroom'), { id: 'living' });

  /* hero slider */
  const slides = [...root.querySelectorAll('.slide')], dots = [...root.querySelectorAll('.dot')];
  let cur = 0, timer; const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = i => { cur = (i + slides.length) % slides.length; slides.forEach((s, n) => s.classList.toggle('on', n === cur)); dots.forEach((d, n) => { d.classList.remove('on', 'done'); if (n < cur) d.classList.add('done'); }); void root.offsetWidth; dots[cur].classList.add('on'); play(); };
  const play = () => { clearTimeout(timer); if (!reduce) timer = setTimeout(() => go(cur + 1), 6600); };
  const hero = root.querySelector('.hero');
  hero.addEventListener('click', e => { const a = e.target.closest('[data-dir]'); if (a) go(cur + +a.dataset.dir); const d = e.target.closest('.dot'); if (d) go(+d.dataset.i); });
  let sx = 0; hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  hero.addEventListener('mouseenter', () => clearTimeout(timer)); hero.addEventListener('mouseleave', play); play();
  return () => clearTimeout(timer);
}
