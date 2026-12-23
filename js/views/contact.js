import { BUSINESS as B } from '../config.js';
import { enquiries } from '../store.js';
import { esc, icon, setMeta, toast } from '../ui.js';

export async function render(root) {
  setMeta('Contact Us', 'Contact Aditya Enterprises, Belanganj, Agra. Call, WhatsApp or email us.');
  const wa = 'https://wa.me/' + B.whatsapp + '?text=' + encodeURIComponent('Hello Aditya Enterprises, I would like to enquire about your products.');
  root.innerHTML = `<section class="banner"><div class="wrap"><nav class="crumbs"><a href="#/">Home</a><span>Contact Us</span></nav><h1>Contact Us</h1><p>Call, message or write to us. We'll be glad to help.</p></div></section>
  <section class="section" style="padding-top:clamp(36px,5vw,60px)"><div class="wrap contact-grid">
    <div class="c-card"><h3>Aditya Enterprises</h3>
      <div class="c-list"><div>${icon('pin')}<span><small>Address</small>${esc(B.address)}</span></div><div>${icon('clock')}<span><small>Opening hours</small>${esc(B.hours)}</span></div>
        <a href="mailto:${B.email}">${icon('mail')}<span><small>Email</small>${esc(B.email)}</span></a></div>
      <p style="margin:20px 0 10px;font:600 12px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)">Call us</p>
      <div class="phones">${B.phones.map(p => `<a href="tel:${p.tel}">${icon('phone')} ${p.display}</a>`).join('')}</div>
      <p style="margin-top:16px"><a class="btn btn-primary btn-block" target="_blank" rel="noopener" href="${wa}">${icon('chat')} Chat on WhatsApp</a></p>
    </div>
    <div style="display:grid;gap:22px">
      <div class="map-ph"><div><div class="pin" aria-hidden="true"></div><h4 style="font:700 26px var(--serif);color:var(--navy)">Aditya Enterprises</h4><p style="color:var(--muted);margin:8px 0 18px">${esc(B.address)}</p>
        <a class="btn btn-navy btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Aditya Enterprises, ' + B.address)}">Open in Google Maps</a></div></div>
      <form class="form-card" id="cf" novalidate><h3>Send us a message</h3>
        <div class="fgrid two">
          <div class="f" data-f="name"><label for="n">Name <em>*</em></label><input id="n" name="name" autocomplete="name" required><div class="msg">Please enter your name.</div></div>
          <div class="f" data-f="phone"><label for="p">Phone <em>*</em></label><input id="p" name="phone" type="tel" autocomplete="tel" required><div class="msg">Please enter a valid phone number.</div></div>
          <div class="f full" data-f="email"><label for="e">Email</label><input id="e" name="email" type="email" autocomplete="email"><div class="msg">Please enter a valid email.</div></div>
          <div class="f full" data-f="message"><label for="m">Message <em>*</em></label><textarea id="m" name="message" required></textarea><div class="msg">Please write a short message.</div></div></div>
        <button class="btn btn-primary btn-block" type="submit" style="margin-top:20px">Send message ${icon('arrow')}</button></form></div>
  </div></section>`;
  const form = root.querySelector('#cf');
  form.addEventListener('submit', async e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(form)); let ok = true;
    form.querySelectorAll('.f').forEach(w => w.classList.remove('err'));
    const bad = k => { form.querySelector(`[data-f="${k}"]`).classList.add('err'); ok = false; };
    if (!d.name.trim()) bad('name'); if (!/^\+?\d{10,13}$/.test(d.phone.replace(/[\s-]/g, ''))) bad('phone');
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) bad('email'); if (!d.message.trim()) bad('message');
    if (!ok) return;
    const text = `Message from ${d.name} (${d.phone}${d.email ? ', ' + d.email : ''}):\n\n${d.message}`;
    const enq = { ref: 'MSG-' + Date.now().toString(36).toUpperCase(), createdAt: new Date().toISOString(), customer: { name: d.name, phone: d.phone, email: d.email || "" }, message: d.message, items: [] };
    enquiries.save(enq);
    const wl = `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`;
    const win = window.open(wl, "_blank");
    form.reset();
    form.querySelector(".wa-done")?.remove();
    form.insertAdjacentHTML("beforeend", `<p class="wa-done note" style="margin-top:14px">${win ? "WhatsApp is open. Tap Send there to deliver your message." : "Tap the button to send your message on WhatsApp."} <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="${wl}">${icon("chat")} Open WhatsApp</a></p>`);
  });
}
