import { icon, setMeta, reveal } from '../ui.js';
import { BUSINESS as B } from '../config.js';

const BRANDS = [
  ['assets/brand/logo-panasonic.svg', 'Panasonic Lighting', 'LED lighting for homes, offices and outdoors: COB lights, panels, battens, strips and more.', '#/brands/panasonic'],
  ['assets/brand/logo-anchor.png', 'Anchor by Panasonic', 'Rigid PVC conduit pipes and accessories for neat, safe wiring.', '#/brands/anchor'],
  ['assets/brand/logo-legrand.svg', 'Legrand', 'Modular switches and sockets, MCBs, RCCBs, isolators and distribution boards.', '#/brands/legrand'],
  ['assets/brand/logo-jindal.png', 'Jindal Poly Tubes', 'PVC pipes, casing and capping, and conduit fittings.', '#/brands/jindal']
];
const STEPS = [
  ['search', 'Browse', 'Explore products by category, or by the room they go in.'],
  ['list', 'Build your list', 'Add the items you need, with quantities and model numbers.'],
  ['chat', 'Get one quotation', 'Send us the list and we reply with a single, clear quotation.']
];
const PILLARS = [
  ['handshake', 'Authorised distribution', 'We work directly with Panasonic, Anchor, Legrand and Jindal Poly Tubes.'],
  ['shield', 'Genuine products', 'Products are listed with their model numbers so you can specify exactly what you need.'],
  ['layers', 'One place for the whole job', 'Lighting, switches, protection and conduit, so one order covers it all.'],
  ['users', 'Built for trade and homes', 'Contractors, architects and homeowners deal with the same attentive team.']
];

export async function render(root) {
  setMeta('About Us', 'Aditya Enterprises is an authorised distributor of Panasonic Lighting, Legrand Switches, MCB and Distribution Boxes, Anchor Conduit Pipe and Jindal Casing and Conduit, serving Agra from Belanganj.');
  root.innerHTML = `
  <section class="banner"><img class="bg" src="assets/categories/cat-lighting.webp" alt=""><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>About Us</span></nav><h1>About Aditya Enterprises</h1><p>Authorised distributors of lighting, switches, protection and conduit, serving Agra from Belanganj.</p></div></section>

  <section class="section"><div class="wrap about-split"><div class="about-img reveal"><img src="assets/spaces/space-living.webp" alt="A warmly lit living room with a crystal chandelier, cove lighting and a modular switch plate" loading="lazy"></div>
    <div class="reveal"><span class="eyebrow">About Aditya Enterprises</span><h2>Bringing trusted electrical brands and solutions together.</h2>
      <p class="lead" style="margin-top:18px">Aditya Enterprises is an <b>authorised distributor</b> of Panasonic Lighting, Legrand Switches, MCB and Distribution Boxes, Anchor Conduit Pipe and Jindal Casing and Conduit. From our base in Belanganj, Agra, we bring trusted brands and a wide range of electrical solutions together under one roof.</p>
      <p class="lead" style="margin-top:14px">Our range covers the full electrical job: Panasonic LED lighting for homes, offices and outdoor spaces; Legrand modular switches and sockets, MCBs, RCCBs and distribution boxes for safe, reliable power; and Anchor and Jindal conduit pipes, casing and capping for neat, protected wiring.</p>
      <p class="lead" style="margin-top:14px">We work with homeowners, architects, interior designers, builders, electrical contractors and retailers, helping each of them choose the right product, model and quantity for the requirement, whether it is a single room or a complete project.</p>
      <p class="lead" style="margin-top:14px">We believe in genuine products, dependable service and honest guidance. Products are listed with their model numbers, so you can specify exactly what you need, and our team is on hand to help with selection, availability and bulk requirements.</p>
      <p class="lead" style="margin-top:14px">Explore the collection, build your list, and connect with us for one consolidated quotation tailored to your project.</p>
      <p style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-primary" href="#/products">Explore products</a><a class="btn btn-outline" href="#/gallery">See the gallery</a></p></div></div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="trust-stats reveal"><div><b>100+</b><span>retail counters supplied</span></div><div><b>30+</b><span>projects completed</span></div></div></div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="section-head reveal"><div><span class="eyebrow">Our brands</span><h2>What we supply</h2></div></div>
    <div class="ab-brands">${BRANDS.map((b, i) => `<a class="ab-brand reveal" href="${b[3]}" style="transition-delay:${i * 60}ms"><span class="ab-logo"><img src="${b[0]}" alt="${b[1]}" loading="lazy"></span><h4>${b[1]}</h4><p>${b[2]}</p><span class="link-arrow">View products ${icon('arrow')}</span></a>`).join('')}</div></div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="section-head reveal"><div><span class="eyebrow">How it works</span><h2>From idea to quotation in three steps</h2></div></div>
    <div class="ab-steps">${STEPS.map((s, i) => `<article class="ab-step reveal" style="transition-delay:${i * 70}ms">${icon(s[0])}<h4>${s[1]}</h4><p>${s[2]}</p></article>`).join('')}</div></div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="section-head reveal"><div><span class="eyebrow">What we stand for</span><h2>Why customers choose us</h2></div></div>
    <div class="pillars pillars-4">${PILLARS.map((p, i) => `<article class="pillar reveal" style="transition-delay:${(i % 4) * 60}ms">${icon(p[0])}<h4>${p[1]}</h4><p>${p[2]}</p></article>`).join('')}</div></div></section>

  <section class="section" style="padding-top:0"><div class="wrap"><div class="cta-band reveal"><div><h2>Visit us or send your list</h2><p style="margin-top:12px">${B.address}<br>Opening hours: ${B.hours}</p></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-gold" href="#/quote">Request a quote</a><a class="btn btn-ghost-light" href="#/contact">Contact us</a></div></div></div></section>`;
  reveal(root);
}
