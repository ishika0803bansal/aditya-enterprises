import { product, brand, category, subName, related, colourOptions, COLOUR_HEX } from '../data.js';
import { esc, icon, setMeta, productCard, bindAdd, addToQuote, reveal, setStructured, recentStrip } from "../ui.js";
import { recent, compare, track } from "../store.js";

export async function render(root, { args }) {
  const p = product(args[0]);
  if (!p) { root.innerHTML = `<div class="wrap"><div class="empty-state"><h3>Product not found</h3><a class="btn btn-primary" href="#/products">Browse products</a></div></div>`; return; }
  const b = brand(p.brand), c = category(p.cat);
  setMeta(p.name, `${p.name} by ${b?.name}. ${p.desc}`);
  const imgs = p.images.map(src => ({ src, photo: false })); // catalogue "in use" crops carry text, so only clean product images are shown
  const specs = Object.entries(p.specs || {}).filter(([, v]) => v);
  const vars = p.variants || [];
  const hasDetail = vars.some(v => v.detail);
  const rel = related(p);
  const twins = colourOptions(p);
  const finishes = [...new Set(vars.map(v => (v.finish || '').replace(/^-/, '').trim()).filter(Boolean))];
  const showFin = finishes.length > 1 && finishes.every(f => COLOUR_HEX[f]);
  const swatch = name => `<i class="dot" style="background:${COLOUR_HEX[name] || '#ddd'}"></i>`;
  const recentHtml = recentStrip();
  recent.push(p.id); track("view_item", { item_id: p.id, item_name: p.name });
  setStructured({ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.desc, brand: { "@type": "Brand", name: b?.name }, category: c?.name, sku: p.model || vars[0]?.model || p.id, image: p.images.slice(0, 3).map(i => new URL(i, location.href.split("#")[0]).href) });

  root.innerHTML = `
  <div class="wrap"><nav class="crumbs dark" aria-label="Breadcrumb" style="padding-top:26px"><a href="#/">Home</a><span><a href="#/products/${p.cat}">${esc(c?.name)}</a></span><span><a href="#/products/${p.cat}/${p.sub}">${esc(subName(p.cat, p.sub))}</a></span><span>${esc(p.name)}</span></nav>
  <div class="pd">
    <div class="gal"><div class="gal-main" id="gal-main">${imgs[0] ? `<img src="${esc(imgs[0].src)}" alt="${esc(p.name)}">` : `<span class="noimg">${icon('image')}<small>Photo coming soon</small></span>`}</div>
      ${imgs.length > 1 ? `<div class="gal-thumbs" id="thumbs">${imgs.map((im, i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}" aria-label="Show image ${i + 1}"><img src="${esc(im.src)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="pd-info">
      <a class="pc-brand" href="#/brands/${p.brand}" style="text-decoration:none">${esc(b?.name)}</a>
      <h1>${esc(p.name)}</h1>
      <p class="pd-model">${p.model ? `Model number: <b>${esc(p.model)}</b>` : vars.length ? `<b>${vars.length}</b> model numbers available. Choose one below.` : ''}</p>
      <p class="pd-desc">${esc(p.desc)}</p>
      ${twins.length > 1 ? `<div class="opt"><span class="opt-l">Colour: <b>${esc(p._colour)}</b></span><div class="opt-row">${twins.map(s => `<a class="sw${s.id === p.id ? ' on' : ''}" href="#/product/${s.id}" title="${esc(s._colour)}" aria-label="${esc(s._colour)}"><img src="${esc(s.images[0])}" alt="" loading="lazy">${swatch(s._colour)}<span>${esc(s._colour)}</span></a>`).join('')}</div></div>` : ''}
      ${showFin ? `<div class="opt"><span class="opt-l">Finish: <b id="fin-name">All</b></span><div class="opt-row" id="fin-row">${finishes.map(f => `<button type="button" class="sw chip" data-fin="${esc(f)}">${swatch(f)}<span>${esc(f)}</span></button>`).join('')}</div></div>` : ''}
      <div class="buybox">
        ${vars.length ? `<div><label for="v-sel">Select model</label><select class="select" id="v-sel"><option value="">${vars.length > 1 ? 'Choose a model (optional)' : ''}</option>${vars.map(v => `<option value="${esc(v.id)}">${esc(v.label)}${v.detail ? ' · ' + esc(v.detail) : ''} (${esc(v.model)})</option>`).join('')}</select></div>` : ''}
        <div><label for="qty-i">Quantity</label><div style="margin-top:6px"><div class="qty"><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><input id="qty-i" type="number" min="1" max="9999" value="1" inputmode="numeric" aria-label="Quantity"><button type="button" data-q="1" aria-label="Increase quantity">+</button></div></div></div>
        <div class="buy-row"><button class="btn btn-primary" type="button" id="add-q">${icon('plus')} Add to Quote List</button><a class="btn btn-outline" href="#/quote">View quote list</a></div>
        <label class="cmp"><input type="checkbox" data-cmp="${esc(p.id)}" ${compare.has(p.id) ? "checked" : ""}> Add to compare</label>
        <p class="note">Prices are shared on request. Add products to your list and send one enquiry.</p>
      </div>
    </div></div>

    ${specs.length ? `<section class="block"><h3>Technical specifications</h3><table class="spec-table"><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></section>` : ''}
    ${p.features?.length ? `<section class="block"><h3>Key features</h3><ul class="feat-list">${p.features.map(f => `<li><b>${esc(f.f)}</b><span>${esc(f.b)}</span></li>`).join('')}</ul></section>` : ''}
    ${p.apps?.length ? `<section class="block"><h3>Ideal for</h3><div class="tags">${p.apps.map(a => `<span class="tag">${esc(a)}</span>`).join('')}</div></section>` : ''}
    ${vars.length ? `<section class="block"><h3>Model numbers</h3><div class="tbl-wrap"><table class="vtable"><thead><tr><th>Variant</th><th>Model number</th>${hasDetail ? '<th>Details</th>' : ''}<th></th></tr></thead><tbody>
      ${vars.map(v => `<tr><td>${esc(v.label)}</td><td class="m">${esc(v.model)}</td>${hasDetail ? `<td>${esc(v.detail || '')}</td>` : ''}<td style="text-align:right"><button class="btn btn-outline btn-sm" type="button" data-add="${esc(p.id)}" data-variant="${esc(v.id)}">${icon('plus')} Add</button></td></tr>`).join('')}</tbody></table></div></section>` : ''}
    ${recentHtml}
    ${rel.length ? `<section class="block" style="margin-bottom:80px"><div class="section-head" style="margin-bottom:22px"><h3>Related products</h3><a class="link-arrow" href="#/products/${p.cat}/${p.sub}">View all ${icon('arrow')}</a></div><div class="pgrid" id="rel">${rel.map(productCard).join('')}</div></section>` : '<div style="height:70px"></div>'}
  </div>`;

  const main = root.querySelector('#gal-main');
  // fill the box without cutting tall photos off, but never enlarge a small photo more than 2x (keeps it sharp)
  const fit = im => { if (im?.naturalWidth && !main.classList.contains('photo')) { im.style.maxWidth = im.naturalWidth * 2 + 'px'; im.style.maxHeight = im.naturalHeight * 2 + 'px'; } };
  main.addEventListener('load', e => fit(e.target), true);
  fit(main.querySelector('img'));
  root.querySelector('#thumbs')?.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; const im = imgs[+t.dataset.i]; main.className = 'gal-main' + (im.photo ? ' photo' : ''); main.innerHTML = `<img src="${esc(im.src)}" alt="${esc(p.name)}">`; root.querySelectorAll('#thumbs button').forEach(x => x.classList.toggle('on', x === t)); });
  // choosing a model shows that model's own photo (when it has one); clearing it restores the gallery
  root.querySelector('#v-sel')?.addEventListener('change', e => {
    const v = vars.find(x => x.id === e.target.value);
    if (v?.img) { main.className = 'gal-main'; main.innerHTML = `<img src="${esc(v.img)}" alt="${esc(p.name + ' ' + v.model)}">`; root.querySelectorAll('#thumbs button').forEach(x => x.classList.remove('on')); }
    else { const t = root.querySelector('#thumbs button') ; const cur = root.querySelector('#thumbs button.on') || t; if (cur) cur.click(); else if (imgs[0]) main.innerHTML = `<img src="${esc(imgs[0].src)}" alt="${esc(p.name)}">`; }
  });
  // finish chips narrow the model list and show that finish's photo when one exists
  const sel = root.querySelector('#v-sel');
  const finOf = v => (v.finish || '').replace(/^-/, '').trim();
  const optHtml = list => `<option value="">${vars.length > 1 ? 'Choose a model (optional)' : ''}</option>${list.map(v => `<option value="${esc(v.id)}">${esc(v.label)}${v.detail ? ' · ' + esc(v.detail) : ''} (${esc(v.model)})</option>`).join('')}`;
  root.querySelector('#fin-row')?.addEventListener('click', e => {
    const b = e.target.closest('[data-fin]'); if (!b) return;
    const on = !b.classList.contains('on');
    root.querySelectorAll('#fin-row .sw').forEach(x => x.classList.toggle('on', on && x === b));
    root.querySelector('#fin-name').textContent = on ? b.dataset.fin : 'All';
    const list = on ? vars.filter(v => finOf(v) === b.dataset.fin) : vars;
    sel.innerHTML = optHtml(list);
    const pic = on && list.find(v => v.img);
    if (pic) { main.className = 'gal-main'; main.innerHTML = `<img src="${esc(pic.img)}" alt="${esc(p.name + ' ' + b.dataset.fin)}">`; root.querySelectorAll('#thumbs button').forEach(x => x.classList.remove('on')); }
    else if (!on) { (root.querySelector('#thumbs button.on') || root.querySelector('#thumbs button'))?.click(); }
  });
  const qty = root.querySelector('#qty-i');
  root.querySelector('.qty').addEventListener('click', e => { const d = e.target.closest('[data-q]'); if (d) qty.value = Math.max(1, (parseInt(qty.value, 10) || 1) + +d.dataset.q); });
  root.querySelector('#add-q').onclick = () => addToQuote(p.id, root.querySelector('#v-sel')?.value || '', qty.value);
  bindAdd(root);
  reveal(root);
}
