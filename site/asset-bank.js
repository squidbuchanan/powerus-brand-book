/* ─────────────────────────────────────────────────────────────────────
   asset-bank.js — Powerus Brand Bible
   Asset Library: logo kit + product image bank (photos + cutouts).
   Source: Powerus Design System image bank (Figma "Image Bank" page),
   synced with the v3 site, December 2026. Runs last; fills #lk-root and #ib-root inside
   the Image Bank and Downloads sections and binds delegated handlers so later DOM
   rewrites never drop listeners.
   ───────────────────────────────────────────────────────────────────── */
(function () {
  const B = file => 'assets/bank/' + file;

  // ── Logo kit ─────────────────────────────────────────────────────────
  const K = 'assets/logo/kit/';
  const LOGOS = [
    { name: 'Full logo', ink: 'Char', note: 'On bone / light surfaces', dark: false, base: 'powerus-logo-char',
      dims: { svg: 'Vector', large: '3422 × 774', small: '800 × 181' } },
    { name: 'Full logo', ink: 'Bone', note: 'On char / dark surfaces', dark: true, base: 'powerus-logo-bone',
      dims: { svg: 'Vector', large: '3422 × 774', small: '800 × 181' } },
    { name: 'Icon', ink: 'Char', note: 'Monogram · on bone', dark: false, base: 'powerus-icon-char', icon: true,
      dims: { svg: 'Vector', large: '1024 × 1027', small: '256 × 257' } },
    { name: 'Icon', ink: 'Bone', note: 'Monogram · on char', dark: true, base: 'powerus-icon-bone', icon: true,
      dims: { svg: 'Vector', large: '1024 × 1027', small: '256 × 257' } }
  ];

  // ── Image bank, by product (generated: bank-data.js) ─────────────────
  // row: [file, size, label, on the new site]
  const PRODUCTS = window.POWERUS_BANK || [];
  const T = file => 'assets/bank/thumb/' + file;

  const pad = n => String(n).padStart(2, '0');
  const totalP = PRODUCTS.reduce((s, p) => s + p.p.length, 0);
  const totalC = PRODUCTS.reduce((s, p) => s + p.c.length, 0);

  const totalN = PRODUCTS.reduce((s, p) => s + p.p.concat(p.c).filter(f => f[3]).length, 0);
  const tot = document.getElementById('ib-total');
  if (tot) tot.textContent = totalP + totalC;

  // ── Render: logo kit ─────────────────────────────────────────────────
  const lk = document.getElementById('lk-root');
  if (lk) {
    lk.innerHTML = `<div class="lk-grid">${LOGOS.map(l => `
      <div class="lk-card${l.dark ? ' dark' : ''}${l.icon ? ' icon' : ''}">
        <div class="lk-stage"><img src="${K}${l.base}.svg" alt="Powerus ${l.name.toLowerCase()} · ${l.ink}"/></div>
        <div class="lk-meta">
          <div class="lk-name">${l.name} <span>· ${l.ink}</span></div>
          <div class="lk-note">${l.note}</div>
        </div>
        <div class="lk-fmts">
          <a class="lk-fmt" href="${K}${l.base}.svg" download="${l.base}.svg"><b>SVG</b><i>${l.dims.svg}</i></a>
          <a class="lk-fmt" href="${K}${l.base}-large.png" download="${l.base}-large.png"><b>PNG · L</b><i>${l.dims.large}</i></a>
          <a class="lk-fmt" href="${K}${l.base}-small.png" download="${l.base}-small.png"><b>PNG · S</b><i>${l.dims.small}</i></a>
        </div>
      </div>`).join('')}
    </div>`;
  }

  // ── Render: image bank ───────────────────────────────────────────────
  const ib = document.getElementById('ib-root');
  if (ib) {
    const tile = (f, kind) => `
      <figure class="ib-tile ${kind}" data-kind="${kind}" data-new="${f[3]}">
        <a class="ib-img" href="${B(f[0])}" download="powerus-${f[0]}" title="Download ${f[0]}">
          <img loading="lazy" src="${T(f[0])}" alt="${f[2]}"/>
          <span class="ib-kind">${f[3] ? '<b>New</b> · ' : ''}${kind === 'cutout' ? 'Cutout · PNG' : 'Photo · JPG'}</span>
          <span class="ib-dl" aria-hidden="true">↓</span>
        </a>
        <figcaption>
          <span class="ib-label">${f[2]}</span>
          <span class="ib-file">${f[0]}<em class="ib-dims"> · ${f[1]}</em></span>
        </figcaption>
      </figure>`;

    const chips = [`<button class="ib-chip on" data-ib-filter="all">All <span>${pad(PRODUCTS.length)}</span></button>`]
      .concat(PRODUCTS.map(p => `<button class="ib-chip" data-ib-filter="${p.id}">${p.name} <span>${pad(p.p.length + p.c.length)}</span></button>`))
      .join('');

    ib.innerHTML = `
      <div class="ib-bar">
        <div class="ib-chips" role="tablist">${chips}</div>
        <div class="ib-mode" role="group" aria-label="Image type">
          <button class="on" data-ib-mode="all">All</button>
          <button data-ib-mode="new">New <span>${totalN}</span></button>
          <button data-ib-mode="photo">Photos <span>${totalP}</span></button>
          <button data-ib-mode="cutout">Cutouts <span>${totalC}</span></button>
        </div>
      </div>
      ${PRODUCTS.map((p, i) => `
      <div class="ib-product" data-product="${p.id}" id="ib-${p.id}">
        <div class="ib-phead">
          <span class="ib-idx">${pad(i + 1)}</span>
          <h4 class="ib-pname">${p.name}</h4>
          <span class="ib-fam">${p.family}</span>
          <span class="ib-count">${p.p.length} photo${p.p.length === 1 ? '' : 's'} · ${p.c.length} cutout${p.c.length === 1 ? '' : 's'}</span>
          <button class="dl-grab-all" data-ib-grab="${p.id}">Grab all · ${p.name}</button>
        </div>
        <div class="ib-grid">
          ${p.c.map(f => tile(f, 'cutout')).join('')}
          ${p.p.map(f => tile(f, 'photo')).join('')}
        </div>
      </div>`).join('')}`;
  }

  // ── Delegated handlers ───────────────────────────────────────────────
  let mode = 'all', filter = 'all';
  const apply = () => {
    const root = document.getElementById('ib-root');
    if (!root) return;
    root.querySelectorAll('.ib-product').forEach(el => {
      const showP = filter === 'all' || el.dataset.product === filter;
      let any = false;
      el.querySelectorAll('.ib-tile').forEach(t => {
        const ok = mode === 'all' || (mode === 'new' ? t.dataset.new === '1' : t.dataset.kind === mode);
        t.hidden = !ok; if (ok) any = true;
      });
      el.hidden = !(showP && any);
    });
  };

  const ghost = (href, name) => {
    const a = document.createElement('a');
    a.href = href; a.download = name; a.style.display = 'none';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  };
  const chain = (btn, links) => {
    if (!links.length || btn.classList.contains('busy')) return;
    const original = btn.textContent;
    btn.classList.add('busy');
    links.forEach((a, i) => setTimeout(() => {
      ghost(a.getAttribute('href'), a.getAttribute('download'));
      btn.textContent = `Downloading · ${i + 1} / ${links.length}`;
      if (i === links.length - 1) setTimeout(() => { btn.classList.remove('busy'); btn.textContent = original; }, 900);
    }, i * 320));
  };

  document.addEventListener('click', e => {
    const f = e.target.closest('[data-ib-filter]');
    if (f) {
      filter = f.dataset.ibFilter;
      f.parentNode.querySelectorAll('[data-ib-filter]').forEach(b => b.classList.toggle('on', b === f));
      apply(); return;
    }
    const m = e.target.closest('[data-ib-mode]');
    if (m) {
      mode = m.dataset.ibMode;
      m.parentNode.querySelectorAll('[data-ib-mode]').forEach(b => b.classList.toggle('on', b === m));
      apply(); return;
    }
    const g = e.target.closest('[data-ib-grab]');
    if (g) {
      const prod = document.querySelector(`.ib-product[data-product="${g.dataset.ibGrab}"]`);
      if (prod) chain(g, [...prod.querySelectorAll('.ib-tile:not([hidden]) a.ib-img')]);
      return;
    }
    const lg = e.target.closest('[data-lk-grab]');
    if (lg) {
      const root = document.getElementById('lk-root');
      if (root) chain(lg, [...root.querySelectorAll('a.lk-fmt')]);
    }
  });
})();
