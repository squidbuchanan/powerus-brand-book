/* ─────────────────────────────────────────────────────────────────
   page-grid.js — the power.us page grid, behind every section
   • Columns about 142px wide, from margin to margin; the first and
     last are the page frame and run the full height
   • A rule at every section edge, plus rows in the open space between
     content: a 112px rhythm, or one rule mid-gap
   • Lines never run through text, photos or cards, and every line
     ends on another line
   • Phones: the frame and the section edges only
   • Inner lines glide in once when a section scrolls into view
   ───────────────────────────────────────────────────────────────── */
(function () {
  const COL = 142, ROW = 112, CLEAR = 14, GAP = 40, PHONE = 760;
  const sections = [...document.querySelectorAll('section.page')];
  if (!sections.length) return;

  // Everything a line has to stay clear of, relative to the section
  function contentBoxes(sec, origin) {
    const boxes = [];
    const push = r => { if (r.width > 1 && r.height > 1) boxes.push([r.left - origin.left, r.top - origin.top, r.right - origin.left, r.bottom - origin.top]); };
    const range = document.createRange();
    (function walk(node) {
      for (const n of node.childNodes) {
        if (n.nodeType === 3) {
          if (n.nodeValue.trim()) { range.selectNodeContents(n); for (const r of range.getClientRects()) push(r); }
          continue;
        }
        if (n.nodeType !== 1 || n.classList.contains('pg-grid') || n.tagName === 'STYLE' || n.tagName === 'SCRIPT') continue;
        const cs = getComputedStyle(n);
        if (cs.display === 'none') continue;
        const solid = /^(IMG|VIDEO|svg|CANVAS|IFRAME|BUTTON|INPUT|SELECT)$/i.test(n.tagName) ||
          cs.backgroundImage !== 'none' || !/^(transparent|rgba\(\d+, \d+, \d+, 0\))$/.test(cs.backgroundColor) ||
          parseFloat(cs.borderTopWidth) + parseFloat(cs.borderRightWidth) + parseFloat(cs.borderBottomWidth) + parseFloat(cs.borderLeftWidth) > 0;
        if (solid && cs.position !== 'fixed') push(n.getBoundingClientRect()); else walk(n);
      }
    })(sec);
    return boxes;
  }

  function draw(sec) {
    let layer = sec.querySelector(':scope > .pg-grid');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'pg-grid';
      layer.setAttribute('aria-hidden', 'true');
      sec.prepend(layer);
    }
    const o = sec.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(sec).paddingLeft);
    const W = sec.clientWidth, H = sec.clientHeight, left = pad, right = W - pad - 1;
    let html = `<i class="v" style="left:${left}px;top:0;height:${H}px"></i><i class="v" style="left:${right}px;top:0;height:${H}px"></i>`;

    if (innerWidth > PHONE) {
      const boxes = contentBoxes(sec, o);
      const rows = [0];
      // open bands between content blocks: rows on the rhythm, else one rule mid-gap
      const spans = boxes.map(b => [b[1] - CLEAR, b[3] + CLEAR]).sort((a, b) => a[0] - b[0]);
      const addRow = y => { rows.push(y); html += `<i class="h in" style="top:${y}px"></i>`; };
      const band = (a, b, inner) => {
        const first = Math.ceil(a / ROW) * ROW;
        if (first < b) { for (let y = first; y < b; y += ROW) if (y > ROW / 2 && y < H - ROW / 2) addRow(y); }
        else if (inner && b - a >= GAP - 2 * CLEAR) addRow(Math.round((a + b) / 2));
      };
      let end = 0;
      spans.forEach(([a, b], k) => { if (a > end) band(end, a, k > 0); end = Math.max(end, b); });
      if (end < H) band(end, H, false);
      rows.push(H);
      const n = Math.max(2, Math.round((right - left) / COL));
      for (let c = 1; c < n; c++) {
        const x = Math.round(left + c * (right - left) / n);
        const hit = boxes.filter(b => x > b[0] - CLEAR && x < b[2] + CLEAR);
        // one piece per cell between two rules; clear neighbours are joined
        let from = null;
        for (let k = 0; k < rows.length; k++) {
          const clear = k < rows.length - 1 && !hit.some(b => b[1] - 2 < rows[k + 1] && b[3] + 2 > rows[k]);
          if (clear && from === null) from = rows[k];
          if (!clear && from !== null) { html += `<i class="v in" style="left:${x}px;top:${from}px;height:${rows[k] - from}px"></i>`; from = null; }
        }
      }
    }
    if (layer._html !== html) layer.innerHTML = layer._html = html;
  }

  const queue = new Set();
  const redraw = sec => { if (!queue.size) requestAnimationFrame(() => { const q = [...queue]; queue.clear(); q.forEach(draw); }); queue.add(sec); };

  sections.forEach(draw);
  const ro = new ResizeObserver(es => es.forEach(e => redraw(e.target)));
  sections.forEach(s => ro.observe(s));
  const all = () => sections.forEach(redraw);
  addEventListener('load', all);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('grid-on'); io.unobserve(e.target); }
  }), { threshold: 0.02 });
  sections.forEach(s => io.observe(s));
})();
