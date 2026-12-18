/* ABIZI STUDIOS – shared site script */
const Abizi = (() => {
  const state = { settings: null, photos: null };
  const GREETING = "Hello Abizi Studios! Welcome. Thank you for reaching out to us. We're delighted to hear from you. How may we assist you today? Are you interested in a photoshoot, wedding photography, graduation, birthday, portraits or any of our other services?";
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const getJSON = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); };

  async function load() {
    const [settings, data] = await Promise.all([getJSON('/data/settings.json'), getJSON('/data/photos.json')]);
    state.settings = settings; state.photos = data; return state;
  }
  const waLink = (msg) => `https://wa.me/${state.settings.whatsapp}?text=${encodeURIComponent(msg || GREETING)}`;
  const serviceMsg = (what) => `Hello Abizi Studios, I'm interested in ${what}. Please provide me with more information about your packages and availability.`;

  const SOCIAL_ICONS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3c.3 2.3 1.6 3.7 3.9 3.9v3c-1.4.1-2.6-.3-3.9-1.1v5.9c0 3.7-3 5.9-6 5.3-2.6-.5-4.3-3-3.8-5.6.5-2.8 3.200-4.400 5.800-3.900v3.100c-1.500-.5-3 .3-3.200 1.700-.2 1.400 1 2.600 2.400 2.400 1-.1 1.800-.9 1.800-2.200V3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.4 9.4 0 0 0-8 14.300L2.600 21.500l4.800-1.300A9.400 9.400 0 1 0 12 2.500zm0 1.700a7.700 7.700 0 1 1-3.900 14.400l-.3-.2-2.800.8.8-2.700-.2-.3A7.700 7.700 0 0 1 12 4.200zm-3 3.600c-.2 0-.5.100-.7.400-.3.300-1 1-1 2.400s1 2.800 1.200 3c.1.200 2 3.100 4.900 4.300 2.400 1 2.900.8 3.400.7.500-.1 1.700-.7 1.900-1.400.2-.7.200-1.200.2-1.400-.1-.1-.3-.2-.6-.3l-2-.9c-.3-.1-.5-.1-.7.100l-.9 1.100c-.2.200-.3.200-.6.100-.3-.1-1.200-.4-2.300-1.400-.8-.8-1.400-1.700-1.600-2-.2-.3 0-.4.100-.6l.5-.5c.1-.2.200-.3.300-.5.100-.2 0-.4 0-.5l-.9-2.100c-.2-.6-.5-.5-.7-.5z"/></svg>'
  };
  const socialLinks = () => {
    const s = state.settings; const out = [];
    [['instagram','Instagram'],['tiktok','TikTok'],['youtube','YouTube']].forEach(([k, label]) => {
      const url = s[k + 'Url']; const handle = s[k + 'Handle'] || 'ABIZI STUDIOS';
      out.push(url ? `<a class="social" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${label}: ${esc(handle)}">${SOCIAL_ICONS[k]}<span>${label}</span></a>`
                   : `<span class="social is-pending" title="Profile link coming soon" aria-label="${label}: ${esc(handle)} (link coming soon)">${SOCIAL_ICONS[k]}<span>${label}</span></span>`);
    });
    return out.join('');
  };

  const NAV = [['/', 'Home'], ['/gallery/', 'Gallery'], ['/services/', 'Services'], ['/packages/', 'Packages'], ['/about/', 'About'], ['/contact/', 'Contact'], ['/private/', 'Client Access']];
  function chrome() {
    const s = state.settings; const path = location.pathname.replace(/index\.html$/, '');
    const isActive = h => h === '/' ? path === '/' : path.startsWith(h.replace(/\/$/, ''));
    document.getElementById('site-header').innerHTML = `
      <div class="bar">
        <a class="brand" href="/" aria-label="Abizi Studios home"><img class="brand-logo" src="/img/logo.png" alt="" width="34" height="48"><span>ABIZI <em>STUDIOS</em></span></a>
        <nav id="nav" aria-label="Main">${NAV.map(([h, l]) => `<a href="${h}" ${isActive(h) ? 'aria-current="page"' : ''}>${l}</a>`).join('')}
          <a class="btn btn-gold nav-cta" href="/booking/">Book a shoot</a></nav>
        <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
      </div>`;
    document.getElementById('burger').onclick = e => { const o = document.body.classList.toggle('nav-open'); e.currentTarget.setAttribute('aria-expanded', o); };
    document.getElementById('site-footer').innerHTML = `
      <div class="foot-grid">
        <div><div class="brand foot-brand"><img class="brand-logo" src="/img/logo.png" alt="" width="34" height="48"><span>ABIZI <em>STUDIOS</em></span></div>
          <p class="muted">${esc(s.tagline)}</p><div class="socials">${socialLinks()}</div></div>
        <div><h4>Explore</h4>${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}<a href="/booking/">Book a Photoshoot</a></div>
        <div><h4>Galleries</h4>${state.photos.categories.filter(c => state.photos.photos.some(p => p.categories.includes(c.slug))).map(c => `<a href="/gallery/${c.slug}">${esc(c.name)}</a>`).join('')}</div>
        <div><h4>Contact</h4>
          <a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ${esc(s.whatsappDisplay)}</a>
          ${s.email ? `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>` : ''}
          <p class="muted">${esc(s.address)}</p></div>
      </div>
      <p class="legal">© ${new Date().getFullYear()} ${esc(s.businessName)}. All photographs are protected by copyright.</p>`;
    const fab = document.createElement('a');
    fab.className = 'wa-fab'; fab.href = waLink(); fab.target = '_blank'; fab.rel = 'noopener';
    fab.setAttribute('aria-label', 'Chat with Abizi Studios on WhatsApp'); fab.innerHTML = SOCIAL_ICONS.whatsapp + '<span>Chat with us</span>';
    document.body.appendChild(fab);
    document.querySelectorAll('[data-wa]').forEach(a => {
      const m = a.dataset.wa; a.href = waLink(m === 'greeting' ? GREETING : m); a.target = '_blank'; a.rel = 'noopener';
    });
    document.querySelectorAll('[data-socials]').forEach(el => el.innerHTML = socialLinks());
  }

  /* ---------- Search ---------- */
  const STOP = new Set(['photo','photos','picture','pictures','pics','photography','photoshoot','photoshoots','shoot','shoots','images','image','of','the','and','a','for','in']);
  const SYN = {women:'female',woman:'female',lady:'female',ladies:'female',girl:'female',girls:'female',men:'male',man:'male',gent:'male',gents:'male',boy:'male',boys:'male',graduate:'graduation',weddings:'wedding',babies:'baby',kids:'baby',child:'baby',children:'baby',xmas:'christmas',kenté:'kente'};
  const words = t => (String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || []).map(w => SYN[w] || w);
  const stem = w => w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w;
  function searchPhotos(q, photos, cats) {
    const toks = words(q).filter(w => !STOP.has(w)).map(stem); if (!toks.length) return photos.slice();
    const catName = s => (cats.find(c => c.slug === s) || {}).name || s;
    const scored = photos.map(p => {
      const fields = [[words(p.title), 5], [p.categories.flatMap(c => words(catName(c))), 4], [words(p.keywords), 3], [words(p.description), 1]];
      let score = 0;
      for (const t of toks) {
        let best = 0;
        for (const [ws, wt] of fields) if (ws.map(stem).some(w => w === t || (t.length >= 3 && w.startsWith(t)))) best = Math.max(best, wt);
        if (!best) return null; score += best;
      }
      return { p, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score);
    return scored.map(x => x.p);
  }
  function suggestions(q, photos, cats) {
    const t = q.trim().toLowerCase(); if (!t) return [];
    const pool = new Set();
    cats.forEach(c => { if (photos.some(p => p.categories.includes(c.slug))) pool.add(c.name); });
    photos.forEach(p => { pool.add(p.title); p.keywords.split(/\s+/).forEach(k => k.length > 3 && pool.add(k)); });
    return [...pool].filter(x => x.toLowerCase().includes(t) && x.toLowerCase() !== t).slice(0, 6);
  }

  /* ---------- Lightbox ---------- */
  function lightbox() {
    let list = [], i = 0, lb;
    const build = () => {
      lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
      lb.innerHTML = `<button class="lb-x" aria-label="Close">×</button><button class="lb-nav lb-prev" aria-label="Previous photo">‹</button><button class="lb-nav lb-next" aria-label="Next photo">›</button>
        <figure><img alt=""><figcaption><h3></h3><p></p><div class="lb-foot"><span class="lb-count"></span><a class="btn btn-wa" data-lbwa>Enquire on WhatsApp</a></div></figcaption></figure>`;
      document.body.appendChild(lb);
      lb.querySelector('.lb-x').onclick = close; lb.querySelector('.lb-prev').onclick = () => go(-1); lb.querySelector('.lb-next').onclick = () => go(1);
      lb.addEventListener('click', e => { if (e.target === lb) close(); });
      document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
      let x0 = null; lb.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
      lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); x0 = null; });
    };
    const show = () => {
      const p = list[i]; const img = lb.querySelector('img'); img.src = p.file; img.alt = p.title;
      lb.querySelector('h3').textContent = p.title; lb.querySelector('p').textContent = p.description;
      lb.querySelector('.lb-count').textContent = `${i + 1} / ${list.length}`;
      const a = lb.querySelector('[data-lbwa]'); a.href = waLink(`Hello Abizi Studios, I love the photo "${p.title}" in your gallery. I'd like to book a similar shoot. Please share your packages and availability.`); a.target = '_blank'; a.rel = 'noopener';
      lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = list.length < 2;
      [list[(i + 1) % list.length], list[(i - 1 + list.length) % list.length]].forEach(n => { const im = new Image(); im.src = n.file; });
    };
    const go = d => { i = (i + d + list.length) % list.length; show(); };
    let opener;
    const close = () => { lb.hidden = true; document.body.classList.remove('lb-open'); opener && opener.focus(); };
    return { open(l, idx, el) { if (!lb) build(); list = l; i = idx; opener = el; show(); lb.hidden = false; document.body.classList.add('lb-open'); lb.querySelector('.lb-x').focus(); } };
  }

  function card(p, idx) {
    return `<button class="ph" data-i="${idx}" aria-label="View ${esc(p.title)}"><img src="${p.thumb}" alt="${esc(p.title)}" loading="lazy"><span class="ph-cap"><strong>${esc(p.title)}</strong></span></button>`;
  }
  function mountGrid(el, photos, lb) {
    el.innerHTML = photos.map(card).join('');
    el.onclick = e => { const b = e.target.closest('.ph'); if (b) lb.open(photos, +b.dataset.i, b); };
  }

  async function submitForm(form, okUrl) {
    const btn = form.querySelector('[type=submit]'); const msg = form.querySelector('.form-msg'); btn.disabled = true; const old = btn.textContent; btn.textContent = 'Sending…'; msg.textContent = '';
    try {
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!r.ok) throw new Error(r.status);
      if (okUrl) { location.href = okUrl; return; }
      form.reset(); msg.className = 'form-msg ok'; msg.textContent = 'Thank you! Your message has been sent. We will get back to you shortly.';
    } catch (e) {
      msg.className = 'form-msg err'; msg.textContent = 'Sorry, we could not send that just now. Please try again, or message us on WhatsApp.';
    } finally { btn.disabled = false; btn.textContent = old; }
  }

  return { state, load, chrome, waLink, serviceMsg, GREETING, esc, searchPhotos, suggestions, lightbox, mountGrid, submitForm, socialLinks };
})();
