// Copeybara motion and sound, shared by every page. Small on purpose: reveal on scroll, numbers that count up,
// and three soft sounds made in the browser (no audio files). Sound starts only after the visitor clicks something,
// is off for anyone who asked for reduced motion, and the speaker button in the corner turns it off for good.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const key = 'copeybara.sound';
  const saved = (() => { try { return localStorage.getItem(key); } catch { return null; } })();
  let on = saved ? saved === 'on' : !still;
  let ctx = null;

  const audio = () => {
    if (!on) return null;
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  const tone = (freq, at, dur, vol, type = 'sine') => {
    const a = audio(); if (!a) return;
    const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  };
  const sound = {
    /** A soft tap: buttons and links. */
    tap: () => tone(660, 0, 0.07, 0.035, 'triangle'),
    /** A light tick: a row found, a step done. */
    tick: () => tone(1240, 0, 0.05, 0.025),
    /** Two rising notes: money found or a claim filed. */
    coin: () => { tone(988, 0, 0.16, 0.05); tone(1319, 0.08, 0.32, 0.05); },
    /** A low two-note: denied or an error. */
    low: () => { tone(392, 0, 0.14, 0.04, 'triangle'); tone(294, 0.09, 0.22, 0.04, 'triangle'); },
  };
  let heard = false;
  addEventListener('pointerdown', () => { heard = true; }, { once: true, capture: true });
  const play = name => { if (heard && on) sound[name]?.(); };

  // Taps on anything clickable.
  document.addEventListener('click', e => {
    const el = e.target.closest('a, button, label.btn, summary');
    if (!el || el.id === 'fx-snd') return;
    play(el.dataset.sound || 'tap');
  });

  // The speaker toggle.
  const btn = document.createElement('button');
  btn.id = 'fx-snd'; btn.type = 'button';
  const paint = () => { btn.textContent = on ? '🔊' : '🔈'; btn.title = on ? 'Sound on: click to mute' : 'Sound off: click for sound'; btn.setAttribute('aria-label', btn.title); btn.setAttribute('aria-pressed', String(on)); };
  btn.onclick = () => { on = !on; try { localStorage.setItem(key, on ? 'on' : 'off'); } catch { /* private mode */ } paint(); if (on) { heard = true; sound.tick(); } };
  paint();
  const style = document.createElement('style');
  style.textContent = `#fx-snd{position:fixed;right:16px;bottom:16px;z-index:50;width:42px;height:42px;border-radius:50%;border:1px solid #ffffff2e;background:#0b1a12d9;color:#fff;font-size:17px;cursor:pointer;backdrop-filter:blur(8px);box-shadow:0 8px 24px -10px #000;transition:transform .2s}#fx-snd:hover{transform:scale(1.08)}
body>footer,.foot{padding-bottom:72px!important}
@media (max-width:640px){#fx-snd{width:34px;height:34px;right:10px;bottom:10px;font-size:14px;opacity:.85}}
[data-reveal]{opacity:0;transform:translateY(18px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0ms)}
[data-reveal].in{opacity:1;transform:none}
@media (prefers-reduced-motion: reduce){[data-reveal]{opacity:1;transform:none;transition:none}}`;
  document.head.append(style);
  document.addEventListener('DOMContentLoaded', () => document.body.append(btn));
  if (document.body) document.body.append(btn);

  // Numbers that count up once they come into view: <b data-count="1000" data-prefix="₹">.
  const fmt = (n, el) => (el.dataset.prefix || '') + Math.round(n).toLocaleString('en-IN') + (el.dataset.suffix || '');
  const count = el => {
    const end = +el.dataset.count; if (still) { el.textContent = fmt(end, el); return; }
    const t0 = performance.now(), dur = +el.dataset.ms || 1100;
    const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(end * e, el); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target; io.unobserve(el);
      if (el.hasAttribute('data-reveal')) {
        el.classList.add('in');
        // Once in place, hand the element back to its own hover styles.
        setTimeout(() => { el.removeAttribute('data-reveal'); el.classList.remove('in'); }, 800 + (parseInt(el.style.getPropertyValue('--d')) || 0));
      }
      if (el.hasAttribute('data-count')) count(el);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  const watch = root => {
    root.querySelectorAll('[data-reveal-group]').forEach(g => [...g.children].forEach((c, i) => { if (!c.hasAttribute('data-reveal')) { c.setAttribute('data-reveal', ''); c.style.setProperty('--d', `${i * 70}ms`); } }));
    root.querySelectorAll('[data-reveal]:not(.in), [data-count]').forEach(el => io.observe(el));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => watch(document)); else watch(document);

  // Copey's tune: a short, bouncy marimba line over a plucked bass, made in the browser. It plays on the wow
  // moments only (money found, a claim filed), never on page load.
  const mallet = (freq, at, dur, vol) => { tone(freq, at, dur, vol, 'sine'); tone(freq * 4, at, dur * 0.25, vol * 0.18, 'sine'); };
  const tune = () => {
    if (!heard || !on) return;
    const N = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, G3: 196, C3: 130.81, A3: 220, F3: 174.61 };
    const b = 0.15; // one step
    [['C5', 0], ['E5', 1], ['G5', 2], ['A5', 3], ['G5', 4], ['E5', 5], ['G5', 6], ['C6', 8]].forEach(([n, s]) => mallet(N[n], s * b, n === 'C6' ? 0.7 : 0.22, 0.06));
    [['C3', 0], ['G3', 2], ['A3', 4], ['F3', 6], ['C3', 8]].forEach(([n, s]) => tone(N[n], s * b, 0.28, 0.07, 'triangle'));
  };

  // Confetti in the brand colours, on a canvas that removes itself. Off for reduced motion.
  const confetti = (n = 140) => {
    if (still) return;
    const c = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1);
    c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:60';
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    document.body.append(c);
    const g = c.getContext('2d'); g.scale(dpr, dpr);
    const colours = ['#c4fa4f', '#15553a', '#ffbe63', '#e4f3df', '#0b1a12', '#9be15d'];
    const bits = Array.from({ length: n }, (_, i) => {
      const left = i % 2 === 0, a = (left ? -60 : -120) * Math.PI / 180 + (Math.random() - 0.5) * 0.9, v = 9 + Math.random() * 9;
      return { x: left ? 0 : innerWidth, y: innerHeight * 0.75, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, c: colours[i % colours.length] };
    });
    const t0 = performance.now();
    const step = now => {
      g.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of bits) {
        p.vy += 0.32; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); g.restore();
      }
      if (now - t0 < 3200) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  };

  // The Capybara song, its first five seconds, on the wow moments; the made-in-browser tune if it cannot play.
  const song = new Audio('/assets/copey-song.mp3');
  song.preload = 'auto'; song.volume = 0.8;
  let lastSong = 0;
  const sing = () => {
    if (!heard || !on) return;
    if (Date.now() - lastSong < 5000 && !song.paused) return; // one at a time: back-to-back wins do not stack
    lastSong = Date.now();
    try { song.currentTime = 0; const p = song.play(); if (p) p.catch(tune); } catch { tune(); }
  };

  /** A wow moment: confetti and Copey's song. */
  const celebrate = () => { confetti(); sing(); };

  window.fx = { play, count, watch, celebrate };
})();
