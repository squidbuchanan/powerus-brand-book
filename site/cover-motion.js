/* ─────────────────────────────────────────────────────────────────
   Cover — reveal (runs after the hero intro, see hero-intro.js)
   • Mono scramble on the eyebrow, reference line and stat row
   • Headline words scramble in one by one, same timing as power.us:
     3 stepped frames, 80ms apart, 190ms between words
   • Brackets + TARGET · LOCKED lock on, hold, then clear
     (the resting hero has no lock marks)
   window.__playCover(delayMs) replays it (used by intro skip/replay).
   Start is offset by window.__coverDelay so it lands as the intro
   shutters open.
   ───────────────────────────────────────────────────────────────── */
(function () {
  const cover = document.getElementById('cover');
  if (!cover) return;

  const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*';
  const randGlyph = () => POOL[(Math.random() * POOL.length) | 0];
  const FROZEN = new Set([' ', '/', '[', ']', '·', '.', ',', '(', ')', '-', '_', ':', '@', ' ']);

  const topEyebrow = cover.querySelector('.top-block .mono.mono-md');
  const refLine = topEyebrow ? topEyebrow.nextElementSibling : null;
  const statVals = [...cover.querySelectorAll('.bottom .stat-v')];
  const headline = cover.querySelector('.word[data-headline]');
  const targets = [topEyebrow, refLine, ...statVals].filter(Boolean);
  targets.forEach(el => { el.dataset.final = el.textContent; });

  // Lock brackets around the headline
  let fx = null;
  if (headline) {
    fx = document.createElement('div');
    fx.className = 'cover-fx';
    fx.setAttribute('aria-hidden', 'true');
    fx.innerHTML = '<i></i><i></i><i></i><i></i><span class="tag">TARGET · LOCKED</span>';
    headline.appendChild(fx);
  }

  let timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function scramble(el, delay, scrambleMs, lockStep) {
    const chars = [...el.dataset.final];
    el.textContent = chars.map(c => FROZEN.has(c) ? c : randGlyph()).join('');
    at(delay, () => {
      const start = performance.now();
      const lockedAt = chars.map((c, i) => FROZEN.has(c) ? 0 : scrambleMs + i * lockStep);
      const tick = (now) => {
        const t = now - start;
        let all = true;
        el.textContent = chars.map((c, i) => {
          if (FROZEN.has(c) || t >= lockedAt[i]) return c;
          all = false; return randGlyph();
        }).join('');
        if (!all) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Headline words
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WORD_GAP = 190, FRAMES = 3, STEP = 80;
  const words = headline ? [...headline.querySelectorAll('.w')] : [];
  words.forEach(w => { w.dataset.final = w.textContent; });
  const HEAD_POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&/<>=+';
  const ctx = document.createElement('canvas').getContext('2d');

  // Random glyphs, letter case kept. Of 40 tries, use the one closest to the
  // real word's width without passing it, so nothing overlaps or overflows.
  function garble(word) {
    const full = ctx.measureText(word).width;
    let best = word, gap = Infinity;
    for (let n = 0; n < 40; n++) {
      const t = [...word].map(c => {
        const g = HEAD_POOL[(Math.random() * HEAD_POOL.length) | 0];
        return c === c.toLowerCase() ? g.toLowerCase() : g;
      }).join('');
      const d = full - ctx.measureText(t).width;
      if (d >= 0 && d < gap) { gap = d; best = t; }
    }
    return best;
  }

  function restWord(w) { w.textContent = w.dataset.final; w.style.width = w.style.visibility = ''; }

  function scrambleWord(w, delay) {
    w.style.visibility = 'hidden';
    at(delay, () => {
      const cs = getComputedStyle(w);
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      w.style.width = w.getBoundingClientRect().width + 'px';
      w.style.visibility = '';
      w.textContent = garble(w.dataset.final);
    });
    for (let k = 1; k < FRAMES; k++) at(delay + k * STEP, () => { w.textContent = garble(w.dataset.final); });
    at(delay + FRAMES * STEP, () => restWord(w));
  }

  function reset() {
    timers.forEach(clearTimeout); timers = [];
    words.forEach(restWord);
    if (headline) headline.classList.remove('fx-on', 'fx-lock', 'fx-clear');
    cover.classList.remove('cover-in');
  }

  function play(D) {
    reset();
    targets.forEach(el => { el.textContent = el.dataset.final; });
    // Hold content hidden until the intro opens, then cascade in
    cover.classList.add('cover-pre');
    at(D, () => { cover.classList.remove('cover-pre'); cover.classList.add('cover-in'); });

    if (topEyebrow) scramble(topEyebrow, D + 40, 380, 22);
    if (refLine)    scramble(refLine,    D + 160, 340, 18);
    statVals.forEach((el, i) => scramble(el, D + 380 + i * 130, 360, 24));

    if (!headline || REDUCED) return;
    words.forEach((w, i) => scrambleWord(w, D + 120 + i * WORD_GAP));
    const locked = D + 120 + (words.length - 1) * WORD_GAP + FRAMES * STEP;
    at(D + 120, () => headline.classList.add('fx-on'));
    at(locked + 40, () => headline.classList.add('fx-lock'));
    // Lock holds, then clears so the hero rests clean
    at(locked + 1440, () => headline.classList.add('fx-clear'));
  }

  // Replay control — for presenting
  const rp = document.createElement('button');
  rp.type = 'button';
  rp.className = 'cover-replay';
  rp.innerHTML = '<span>↻</span> Replay intro';
  rp.addEventListener('click', () => {
    if (window.__replayIntro) window.__replayIntro(); else play(0);
  });
  cover.appendChild(rp);

  window.__playCover = play;
  // Hold the cover until the intro has really started on screen.
  if (window.__introReady) {
    cover.classList.add('cover-pre');
    window.__introReady.then(() => play(window.__coverDelay || 0));
  } else {
    play(window.__coverDelay || 0);
  }
})();
