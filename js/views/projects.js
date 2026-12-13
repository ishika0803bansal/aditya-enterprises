/* Projects and applications: where our products are used. */
import { esc, icon, setMeta, reveal } from '../ui.js';

const AREAS = [
  ['Residential lighting', 'Homes, apartments and villas', 'COB spotlights, panels, lamps and decorative lighting, with modular switches and DBs to match.', ['#/products/lighting/cob', 'Lighting'], ['#/spaces', 'Explore by room']],
  ['Commercial buildings', 'Hotels, hospitals and institutions', 'Architectural lighting, switchgear and distribution boards for buildings that run all day.', ['#/products/protection', 'Protection & distribution'], ['#/products/lighting', 'Lighting']],
  ['Offices and retail stores', 'Workspaces, showrooms and shops', 'Even panel lighting, display spotlights, switches and sockets. We have fitted out 100+ retail counters.', ['#/products/lighting/panel', 'Panel lights'], ['#/products/switches', 'Switches & sockets']],
  ['Electrical infrastructure', 'Distribution and protection', 'MCBs, RCCBs and distribution boards from Legrand that keep every circuit protected and serviceable.', ['#/products/protection', 'MCBs & DBs'], ['#/quote', 'Request a quote']],
  ['Conduit pipe installations', 'Wiring behind walls and ceilings', 'PVC conduit, casing, bends, junction boxes and trunking from Jindal and Anchor by Panasonic.', ['#/products/pipes', 'Conduits & fittings'], ['#/product/jp-conduit', 'Conduit pipes']]
];

export async function render(root) {
  setMeta('Projects & Applications', 'Residential, commercial, retail and infrastructure projects supplied by Aditya Enterprises, Agra: lighting, switches, distribution boards and conduit.');
  root.innerHTML = `<section class="banner"><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>Projects</span></nav><h1>Projects & Applications</h1><p>30+ projects completed and 100+ retail counters supplied. Here is where our products go to work.</p></div></section>
  <section class="section"><div class="wrap"><div class="proj-grid">${AREAS.map(([t, s, d, a, b], i) => `<article class="proj reveal"><span class="use-n">${String.fromCharCode(65 + i)}</span><small>${esc(s)}</small><h3>${esc(t)}</h3><p>${esc(d)}</p>
    <div class="proj-links"><a class="link-arrow" href="${a[0]}">${esc(a[1])} ${icon('arrow')}</a><a class="link-arrow" href="${b[0]}">${esc(b[1])} ${icon('arrow')}</a></div></article>`).join('')}</div>
    <div class="cta-band" style="margin-top:56px"><div><h2>Planning a project?</h2><p style="margin-top:12px">Share your project type and location. We will put together a complete list and quotation.</p></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-gold" href="#/quote">Request a quote</a><a class="btn btn-ghost-light" href="#/gallery">See the gallery</a></div></div></div></section>`;
  reveal(root);
}
