/* Gallery: only clean, high-resolution photographs (no catalogue crops, no text). Grid uses the -sm files, the lightbox the full ones. */
import { esc, setMeta, lightbox, reveal } from '../ui.js';

const ITEMS = [
  ['assets/spaces/space-living', 'Homes', 'Living room with crystal chandelier and cove lighting'],
  ['assets/categories/cat-lighting', 'Homes', 'Double-height living room with ring chandelier and slatted TV wall'],
  ['assets/spaces/space-bedroom', 'Homes', 'Bedroom with backlit slat wall and cylinder pendants'],
  ['assets/gallery/living-linear-lights.png', 'Homes', 'Open-plan living area with slim linear lights on the ceiling'],
  ['assets/gallery/living-surface-spots.jpg', 'Homes', 'Living room wall washed by surface-mounted spot lights'],
  ['assets/spaces/space-kitchen', 'Homes', 'Modular kitchen with under-cabinet strips and dome pendants'],
  ['assets/spaces/space-bathroom', 'Homes', 'Bathroom with backlit mirror and lit niche'],
  ['assets/categories/cat-switches', 'Homes', 'Modular switch plates on a textured wall'],
  ['assets/spaces/space-hotel', 'Hospitality & Commercial', 'Hotel lobby with spiral chandelier and backlit onyx wall'],
  ['assets/gallery/hotel-room.jpeg', 'Hospitality & Commercial', 'Hotel room entrance with warm downlights and wood-panelled walls'],
  ['assets/spaces/space-office', 'Hospitality & Commercial', 'Open-plan office with linear and panel lights'],
  ['assets/categories/cat-protection', 'Hospitality & Commercial', 'Distribution board with neatly dressed MCBs'],
  ['assets/spaces/space-construction', 'Hospitality & Commercial', 'Conduit runs and a distribution board on a construction site'],
  ['assets/spaces/space-outdoor', 'Outdoor', 'Garden with palm uplights, bollards and a lit pergola'],
  ['assets/categories/cat-outdoor', 'Outdoor', 'Villa entrance with façade, step and street lighting'],
  ['assets/categories/cat-pipes', 'Products', 'PVC conduit pipes, fittings and flexible conduit'],
  ['assets/gallery/legrand-living-room', 'Switches & Sockets', 'Legrand switches in a modern living room (image: Legrand)'],
  ['assets/gallery/myrius', 'Switches & Sockets', 'Legrand Myrius with a brushed metal plate (image: Legrand)'],
  ['assets/gallery/arteor', 'Switches & Sockets', 'Legrand Arteor switch and socket (image: Legrand)'],
  ['assets/gallery/lyncus', 'Switches & Sockets', 'Legrand Lyncus switch (image: Legrand)'],
  ['assets/gallery/allzy-collection', 'Switches & Sockets', 'Legrand Allzy range of finishes (image: Legrand)']
];

const hasExt = s => /\.(jpe?g|png|webp)$/i.test(s);
const full = s => (hasExt(s) ? s : s + '.webp');
const thumb = s => (hasExt(s) ? s : s + '-sm.webp');

export async function render(root) {
  setMeta('Gallery', 'Lighting, switches and conduit in beautifully finished homes, hotels, offices and gardens.');
  const cats = ['All', ...new Set(ITEMS.map(i => i[1]))];
  root.innerHTML = `<section class="banner"><img class="bg" src="assets/spaces/space-outdoor.webp" alt=""><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>Gallery</span></nav><h1>Gallery</h1><p>Homes, hotels, offices and gardens finished with the products we supply.</p></div></section>
  <section class="section"><div class="wrap"><div class="gal-filter" id="gf" role="tablist">${cats.map((c, i) => `<button class="gf ${i ? '' : 'on'}" role="tab" type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="gal-grid" id="mas"></div></div></section>`;
  const mas = root.querySelector('#mas');
  const draw = c => {
    const list = ITEMS.filter(i => c === 'All' || i[1] === c);
    mas.innerHTML = list.map(([src, , cap], n) => `<button class="g-tile ${n % 5 === 0 ? 'big' : ''}" type="button" data-src="${esc(full(src))}" data-cap="${esc(cap)}"><img src="${esc(thumb(src))}" alt="${esc(cap)}" loading="lazy" decoding="async"><span>${esc(cap)}</span></button>`).join('');

  };
  draw('All');
  root.querySelector('#gf').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; root.querySelectorAll('.gf').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.c); });
  mas.addEventListener('click', e => { const b = e.target.closest('.g-tile'); if (b) lightbox(b.dataset.src, b.dataset.cap); });
}
