// Motion of the ink-wash home page (landing audit, art guide sections 3.5 and 5): the hero stage (drum at the
// centre, then beside the headline), dragging the drum by angle, the band lamp, the header tone over ink bands, and
// the one orange dot that follows the example computer from the map (M3) through the six steps to the closing card
// (M10). Plain DOM, no React: each attach* function returns its cleanup.

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeInOutCubic = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const reduceMq = () => matchMedia('(prefers-reduced-motion: reduce)');

// The hero stage. With CSS scroll-driven animations (html.sda) CSS moves everything and this only sets
// data-stage; without them (html.no-sda) it writes the same values each frame.
// The stage plays once (owner, 10/12): once the reader is past it (the end of the move on desktops, the bottom of
// the drum screen on phones) the intro gets .is-done, which drops the scroll room the stage used and keeps the
// end state, so scrolling back up never brings the centred drum back. The page is scrolled by the height that went
// away, so nothing on screen moves. That waits until the scrolling has ended (scrollend; where the browser has no
// such event, 600 ms without a scroll event): an instant scroll in the middle of a smooth one (a menu link, "Tải về",
// an old #hash) would cut it short, and a slow computer can go 200 ms between two frames of the same smooth scroll.
export function attachStage(intro) {
  const screen = intro.querySelector('.tm-stage');
  const wrap = intro.querySelector('.tm-drum-wrap');
  const face = intro.querySelector('.tm-drum-face');
  const copy = intro.querySelector('.tm-hero-copy');
  const card = intro.querySelector('.tm-dh');
  const mist = intro.querySelector('.tm-mist');
  const fading = [...intro.querySelectorAll('.tm-hint, .tm-skip')];
  const tagline = intro.querySelector('.tm-tagline');
  const boats = intro.querySelector('.tm-river');
  const skip = intro.querySelector('.tm-skip');
  const h1 = intro.querySelector('h1');
  const desk = matchMedia('(min-width: 1024px) and (min-aspect-ratio: 5/4)');
  const reduce = reduceMq();
  const root = document.documentElement;
  let raf = 0;
  let idle = 0;
  const styled = [wrap, face, copy, card, mist, tagline, boats, ...fading].filter(Boolean);
  const clear = () => styled.forEach((el) => el.removeAttribute('style'));
  // The page gets shorter here (and on short desktop screens the hero can grow past one screen), so keep the
  // headline where the reader sees it: scroll by however far it moved.
  const finish = () => {
    const mark = h1 || copy;
    const before = mark.getBoundingClientRect().top;
    root.style.overflowAnchor = 'none'; // the browser's own scroll anchoring would correct the same shift twice
    intro.classList.add('is-done');
    clear();
    const moved = mark.getBoundingClientRect().top - before;
    if (moved) window.scrollTo({ top: Math.max(0, window.scrollY + moved), behavior: 'instant' });
    requestAnimationFrame(() => root.style.removeProperty('overflow-anchor'));
  };
  const past = () => !reduce.matches && window.scrollY >= (desk.matches ? 350 : screen.offsetHeight);
  const frame = () => {
    raf = 0;
    const y = window.scrollY;
    if (reduce.matches) { delete intro.dataset.stage; return; }
    if (intro.classList.contains('is-done')) { intro.dataset.stage = 'b'; return; }
    const stage = y < 150 ? 'a' : y < 250 ? 't' : 'b';
    if (intro.dataset.stage !== stage) intro.dataset.stage = stage;
    if (root.classList.contains('sda')) return;
    const e = easeInOutCubic(clamp01((y - 150) / 200));
    const show = (el, o) => { if (!el) return; el.style.opacity = String(o); el.style.visibility = o <= 0 ? 'hidden' : 'visible'; };
    if (desk.matches) {
      wrap.style.transform = `translate(calc(var(--dx) * ${e}), calc(var(--dy) * ${e})) scale(${1 - 0.18 * e})`;
      if (face) face.style.opacity = String(1 - 0.45 * e);
      [copy, card].forEach((el) => { if (el) { el.style.opacity = String(e); el.style.translate = `0 ${24 * (1 - e)}px`; } });
      show(card, e);
      fading.forEach((el) => show(el, 1 - clamp01(y / 150)));
      show(tagline, 1 - clamp01((y - 150) / 100));
      show(boats, 1 - clamp01((y - 150) / 100));
    } else {
      wrap.style.opacity = String(1 - 0.9 * e);
      fading.forEach((el) => show(el, 1 - clamp01(y / 150)));
      show(tagline, 1 - clamp01((y - 150) / 100));
      show(boats, 1 - clamp01((y - 150) / 100));
    }
    if (mist) { mist.style.opacity = String(0.08 * e); mist.style.translate = `0 ${32 * (1 - e)}px`; }
  };
  const ask = () => { raf ||= requestAnimationFrame(frame); };
  const hasEnd = 'onscrollend' in window;
  const tryFinish = () => { if (!intro.classList.contains('is-done') && past()) { finish(); ask(); } };
  const settle = () => {
    clearTimeout(idle);
    if (!hasEnd && !intro.classList.contains('is-done') && past()) idle = setTimeout(tryFinish, 600);
  };
  const onScroll = () => { ask(); settle(); };
  const change = () => { clear(); ask(); };
  // "Bỏ qua phần mở đầu": to the end of the stage, then the headline takes focus.
  const onSkip = (event) => {
    event.preventDefault();
    const top = desk.matches && !reduce.matches ? 350 : intro.querySelector('.tm-hero').getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: reduce.matches ? 'auto' : 'smooth' });
    h1?.focus({ preventScroll: true });
  };
  // Tabbing into a hero button while the stage still shows the drum: jump to the end of the stage.
  const onFocus = (event) => {
    if (!desk.matches || reduce.matches || intro.classList.contains('is-done') || window.scrollY >= 350) return;
    if (event.target.matches?.(':focus-visible')) window.scrollTo({ top: 350 });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('scrollend', tryFinish);
  window.addEventListener('resize', ask);
  desk.addEventListener('change', change);
  reduce.addEventListener('change', change);
  skip?.addEventListener('click', onSkip);
  copy?.addEventListener('focusin', onFocus); card?.addEventListener('focusin', onFocus);
  const seen = new IntersectionObserver(([en]) => intro.classList.toggle('is-off', !en.isIntersecting));
  seen.observe(intro);
  frame();
  tryFinish(); // a reload that keeps the place on the page
  return () => {
    cancelAnimationFrame(raf); clearTimeout(idle);
    window.removeEventListener('scroll', onScroll); window.removeEventListener('scrollend', tryFinish); window.removeEventListener('resize', ask);
    desk.removeEventListener('change', change); reduce.removeEventListener('change', change);
    skip?.removeEventListener('click', onSkip); copy?.removeEventListener('focusin', onFocus); card?.removeEventListener('focusin', onFocus);
    seen.disconnect(); clear();
  };
}

// Turning the drum: the angle of the pointer round the centre (atan2), inertia over 0.8 s after release, arrow keys
// 15°. The logo is outside the turning layer, so it stays upright; the birds keep flying counter-clockwise.
export function attachDrum(drum, turned) {
  const spin = drum.querySelector('.tm-drum-spin');
  const reduce = reduceMq();
  let angle = 0; let target = 0; let drag = null; let samples = []; let raf = 0; let tween = 0;
  const paint = () => { raf = 0; spin.style.rotate = `${angle}deg`; };
  const announce = () => {
    const v = ((Math.round(angle) % 360) + 360) % 360;
    drum.setAttribute('aria-valuenow', v); drum.setAttribute('aria-valuetext', turned(v));
  };
  const tweenTo = (to, ms) => {
    cancelAnimationFrame(tween);
    const from = angle; const t0 = performance.now(); target = to;
    const step = (now) => {
      const u = clamp01((now - t0) / ms);
      angle = from + (to - from) * (1 - (1 - u) ** 3); paint();
      if (u < 1) tween = requestAnimationFrame(step); else { tween = 0; announce(); }
    };
    tween = requestAnimationFrame(step);
  };
  const down = (e) => {
    if (drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const r = drum.getBoundingClientRect();
    const cx = r.left + r.width / 2; const cy = r.top + r.height / 2; const R = r.width / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    if (dist > R || (e.pointerType === 'touch' && dist < 0.8 * R)) return;
    cancelAnimationFrame(tween); tween = 0; target = angle;
    drag = { id: e.pointerId, cx, cy, R, last: Math.atan2(e.clientY - cy, e.clientX - cx), t: e.timeStamp, moved: false };
    samples = [[e.timeStamp, angle]];
    drum.setPointerCapture(e.pointerId); drum.classList.add('is-dragging');
  };
  const move = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.moved) { // the page scrolled under the pointer: read the centre again and skip this step
      const r = drum.getBoundingClientRect(); drag.cx = r.left + r.width / 2; drag.cy = r.top + r.height / 2; drag.moved = false;
      drag.last = Math.atan2(e.clientY - drag.cy, e.clientX - drag.cx); return;
    }
    const dx = e.clientX - drag.cx; const dy = e.clientY - drag.cy; const a = Math.atan2(dy, dx);
    let d = a - drag.last;
    if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
    drag.last = a;
    if (Math.hypot(dx, dy) < 0.1 * drag.R) return;
    angle += (d * 180) / Math.PI; target = angle; drag.t = e.timeStamp;
    samples.push([e.timeStamp, angle]);
    while (samples.length > 2 && e.timeStamp - samples[0][0] > 100) samples.shift();
    raf ||= requestAnimationFrame(paint);
  };
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const idle = e.timeStamp - drag.t; drag = null; drum.classList.remove('is-dragging');
    const [t0, a0] = samples[0]; const [t1, a1] = samples[samples.length - 1];
    let w = t1 > t0 ? (a1 - a0) / (t1 - t0) : 0;
    if (idle > 80 || e.type !== 'pointerup' || reduce.matches) w = 0;
    w = Math.max(-1, Math.min(1, w));
    if (Math.abs(w) > 0.02) tweenTo(angle + (w * 800) / 3, 800); else announce();
  };
  const key = (e) => {
    const s = e.key === 'ArrowRight' ? 15 : e.key === 'ArrowLeft' ? -15 : 0;
    if (!s) return;
    e.preventDefault();
    if (reduce.matches) { cancelAnimationFrame(tween); tween = 0; angle = target + s; target = angle; paint(); announce(); } else tweenTo(target + s, 180);
  };
  const scrolled = () => { if (drag) drag.moved = true; };
  drum.addEventListener('pointerdown', down);
  drum.addEventListener('pointermove', move);
  const ends = ['pointerup', 'pointercancel', 'lostpointercapture'];
  ends.forEach((t) => drum.addEventListener(t, end));
  drum.addEventListener('keydown', key);
  window.addEventListener('scroll', scrolled, { passive: true });
  // The birds show and fly once the face and the bird sprite are decoded.
  const bird = new Image(); bird.src = drum.querySelector('.tm-drum-birds image')?.getAttribute('href') || '';
  Promise.all([drum.querySelector('.tm-drum-face'), bird].map((i) => (i && i.decode ? i.decode().catch(() => {}) : null)))
    .then(() => drum.classList.add('is-ready'));
  return () => {
    cancelAnimationFrame(raf); cancelAnimationFrame(tween);
    drum.removeEventListener('pointerdown', down); drum.removeEventListener('pointermove', move);
    ends.forEach((t) => drum.removeEventListener(t, end));
    drum.removeEventListener('keydown', key); window.removeEventListener('scroll', scrolled);
  };
}

// The band lamp (one motif at full strength per screen), the M10 ring paused off screen, and the header turning ink
// while an ink band is under it.
export function attachLamp(main) {
  const lamp = new IntersectionObserver((ens) => {
    for (const en of ens) en.target.classList.toggle('is-near', en.isIntersecting);
  }, { rootMargin: '-45% 0px -45% 0px' });
  const seen = new IntersectionObserver((ens) => {
    for (const en of ens) en.target.classList.toggle('is-off', !en.isIntersecting);
  });
  main.querySelectorAll('.tm-band').forEach((b) => lamp.observe(b));
  main.querySelectorAll('.tm-motif--vong').forEach((m) => seen.observe(m));
  main.classList.add('has-spot');
  // Header tone: the band under the header's bottom edge (64 px).
  const root = document.documentElement;
  const inks = [...main.querySelectorAll('.tm-band.is-ink')];
  let raf = 0;
  const tone = () => {
    raf = 0;
    const onInk = inks.some((b) => { const r = b.getBoundingClientRect(); return r.top <= 64 && r.bottom > 64; });
    root.classList.toggle('tm-on-ink', onInk);
  };
  const ask = () => { raf ||= requestAnimationFrame(tone); };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  tone();
  return () => {
    lamp.disconnect(); seen.disconnect(); main.classList.remove('has-spot');
    cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask);
    root.classList.remove('tm-on-ink');
  };
}

// The dot (audit 6.0.8): the example office computer. One element in .tm-chain, placed in chain coordinates.
// Phases, all driven by scroll, all undone by scrolling back:
//   map    from the map being 40% visible until its bottom passes 35% of the viewport: along the example's
//          branch (svg path .tm-way; on phones, from the VÍ DỤ chip to row 01) to the door of node 01;
//   link   until step 01 lights: from node 01 down into the gap under the map, left to the rail, down to the rail
//          top, over a dashed connector shown only meanwhile;
//   step   step i lights when its h2 passes 35% of the viewport; the dot slides 400 ms to anchor i (along the rail,
//          then the branch);
//   loop   M10: once card row 06 is in the lower quarter the dot turns into the card at row 06; while row 06 rises
//          from 50% to 35% of the viewport it runs the arc 06 → 05; at the end the last line lights.
// Lighting a step sets .is-on on its section (the scene reacts in CSS), .is-done on the passed ones, and calls
// setStep for the sticky bar.
const mobileMq = () => matchMedia('(max-width: 759px)');

export function attachDot(main, { setStep }) {
  const chain = main.querySelector('.tm-chain');
  const dot = chain?.querySelector('.tm-dot');
  const rail = chain?.querySelector('.tm-rail');
  const link = chain?.querySelector('.tm-link');
  const map = main.querySelector('.tm-map');
  const steps = chain ? [...chain.querySelectorAll('.tm-step')] : [];
  const loop = chain?.querySelector('.tm-loop');
  const card = loop?.querySelector('.tm-card');
  const nums = chain ? [...chain.querySelectorAll('.tm-rail-num')] : [];
  if (!dot || !rail || !steps.length || !map) return () => {};
  const reduce = reduceMq(); const phone = mobileMq();
  let raf = 0; let lit = -2; let geo = null; let anim = null; let at = [0, 0];

  // chain coordinates of a viewport rect
  const box = (el) => {
    const r = el.getBoundingClientRect(); const c = chain.getBoundingClientRect();
    return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height, cx: r.left - c.left + r.width / 2, cy: r.top - c.top + r.height / 2 };
  };
  const svgPt = (path, t) => {
    const p = path.getPointAtLength(path.getTotalLength() * t); const m = path.getScreenCTM(); const c = chain.getBoundingClientRect();
    return [p.x * m.a + p.y * m.c + m.e - c.left, p.x * m.b + p.y * m.d + m.f - c.top];
  };
  const visible = (el) => el && el.getClientRects().length > 0;

  const measure = () => {
    const x = box(rail).cx;
    const g = { x, anchors: [], heads: [] };
    steps.forEach((s) => {
      const top = box(s).y;
      const a = s.querySelector('[data-anchor]'); const ab = a ? box(a) : null;
      const pt = ab ? [phone.matches ? x : ab.x - 7, ab.cy] : [x, top + 120];
      g.anchors.push(pt); g.heads.push(box(s.querySelector('h2')).y);
      // rail number level with the h2 top; branch from the rail to the anchor's left edge, hidden behind the text
      // column so it never strikes through words
      const num = nums[g.heads.length - 1]; if (num) num.style.top = `${g.heads[g.heads.length - 1]}px`;
      const b = s.querySelector('.tm-branch');
      if (b && ab) {
        b.style.top = `${ab.cy - top}px`;
        b.style.width = `${phone.matches ? 16 : Math.max(0, ab.x - 10 - x)}px`;
        const tb = box(s.querySelector('.tm-text'));
        b.style.setProperty('--gap-a', `${Math.max(0, tb.x - x - 16)}px`);
        b.style.setProperty('--gap-b', `${tb.x + tb.w - x + 16}px`);
      }
      // the status label: right of the anchor when it fits inside the scene, else under it
      const label = s.querySelector('.tm-status'); const scene = s.querySelector('.tm-scene');
      if (label && ab && scene) {
        const sb = box(scene); const lw = label.offsetWidth;
        const right = ab.x + ab.w + 12 + lw <= sb.x + sb.w - 8;
        label.style.left = `${(right ? ab.x + ab.w + 12 : Math.min(ab.x, sb.x + sb.w - lw - 8)) - sb.x}px`;
        label.style.top = `${(right ? ab.cy - 16 : ab.y + ab.h + 10) - sb.y}px`;
      }
    });
    g.railTop = 0;
    if (card && visible(card)) {
      const r6 = box(card.querySelector('[data-row="6"]')); const r5 = box(card.querySelector('[data-row="5"]'));
      const cb = box(card);
      g.row6 = [cb.x, r6.cy]; g.row5 = [cb.x, r5.cy];
      loop.style.setProperty('--row6', `${r6.cy - box(loop).y}px`);
      card.style.setProperty('--turn', `${Math.max(0, cb.x - x)}px`);
      card.style.setProperty('--row6-in', `${r6.cy - cb.y}px`);
      rail.style.height = `${r6.cy}px`;
    } else rail.style.height = `${box(steps[5]).y + box(steps[5]).h}px`;
    // the map: start and end of the example's way, and the connector down to the rail
    const way = main.querySelector('.tm-map svg .tm-way');
    const list = main.querySelector('.tm-map-list');
    if (visible(way)) { g.way = way; g.wayEnd = svgPt(way, 1); }
    else { g.from = box(list.querySelector('[data-from]')); g.to = box(list.querySelector('[data-to]')); g.wayEnd = [g.to.cx, g.to.cy]; }
    const mb = box(map); g.mapTop = mb.y; g.mapH = mb.h; g.gap = mb.y + mb.h + 12;
    g.legs = [g.wayEnd, [g.wayEnd[0], g.gap], [x, g.gap], [x, 0]];
    const minX = Math.min(x, g.wayEnd[0]) - 2; const minY = g.wayEnd[1];
    link.style.left = `${minX}px`; link.style.top = `${minY}px`;
    link.setAttribute('width', Math.abs(g.wayEnd[0] - x) + 4); link.setAttribute('height', Math.max(1, -minY + 2));
    link.firstChild.setAttribute('d', `M ${g.wayEnd[0] - minX} 0 V ${g.gap - minY} H ${x - minX} V ${-minY}`);
    geo = g;
  };

  const place = (p) => { at = p; dot.style.translate = `${p[0]}px ${p[1]}px`; };
  const fill = (y) => rail.style.setProperty('--fill', `${Math.max(0, y)}px`);
  const along = (pts, q) => {
    const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let d = q * lens.reduce((a, b) => a + b, 0); let k = 0;
    while (k < lens.length - 1 && d > lens[k]) { d -= lens[k]; k += 1; }
    const u = lens[k] ? Math.min(1, d / lens[k]) : 1;
    return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u];
  };
  // slide on the rail: out of the branch, along the rail, into the next branch
  const slide = (to) => {
    const from = at; anim?.cancel(); anim = null; place(to); fill(to[1]);
    if (reduce.matches || !dot.animate || (!from[0] && !from[1])) return;
    const x = geo.x;
    const kf = [from, [x, from[1]], [x, to[1]], to].map(([a, b]) => ({ translate: `${a}px ${b}px` }));
    anim = dot.animate(kf, { duration: 400, easing: 'ease-in-out' });
  };
  const light = (n) => {
    if (n === lit) return; lit = n;
    steps.forEach((s, i) => { s.classList.toggle('is-on', i === n || (n === 6 && i === 5)); s.classList.toggle('is-done', i < n); });
    nums.forEach((el, i) => el.classList.toggle('is-lit', i <= n));
    setStep(n);
  };
  // cubic from row 06 to row 05 bulging 24 px left of the card edge
  const arc = (t) => {
    const [x6, y6] = geo.row6; const [x5, y5] = geo.row5; const c = 32; const u = 1 - t;
    const pts = [[x6, y6], [x6 - c, y6], [x5 - c, y5], [x5, y5]];
    const k = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3];
    return [pts.reduce((a, p, i) => a + p[0] * k[i], 0), pts.reduce((a, p, i) => a + p[1] * k[i], 0)];
  };

  const frame = () => {
    raf = 0;
    if (!geo) measure();
    const vh = window.innerHeight; const top = chain.getBoundingClientRect().top; const line = vh * 0.35;
    const vp = (y) => y + top;
    chain.classList.toggle('is-stuck', top <= (phone.matches ? 56 : 64));
    let n = -1; geo.heads.forEach((h, i) => { if (vp(h) <= line) n = i; });
    link.classList.remove('is-passing');
    loop?.classList.remove('is-in', 'is-home');
    if (n === 5 && geo.row6 && vp(geo.row6[1]) <= vh * 0.75) {
      light(6); anim?.cancel(); anim = null;
      const t = reduce.matches ? 1 : clamp01((vh * 0.5 - vp(geo.row6[1])) / (vh * 0.15));
      place(t > 0 ? arc(t) : geo.row6); fill(geo.row6[1]);
      loop.classList.add('is-in'); loop.classList.toggle('is-home', t >= 1);
      return;
    }
    if (n >= 0) { if (n !== lit || !anim) { const was = lit; light(n); if (was !== n) slide(geo.anchors[n]); } return; }
    light(-1); anim?.cancel(); anim = null; fill(0);
    const mapTop = vp(geo.mapTop); const mapBottom = mapTop + geo.mapH;
    const p = reduce.matches ? 1 : clamp01((vh - mapTop - 0.4 * geo.mapH) / Math.max(1, (vh - 0.4 * geo.mapH) - (line - geo.mapH)));
    if (mapBottom > line) {
      if (geo.way) place(svgPt(geo.way, p));
      else place([geo.from.cx + (geo.to.cx - geo.from.cx) * p, geo.from.cy + (geo.to.cy - geo.from.cy) * p]);
      return;
    }
    const q = clamp01((line - mapBottom) / Math.max(1, vp(geo.heads[0]) - mapBottom));
    place(along(geo.legs, q));
    link.classList.toggle('is-passing', q > 0 && q < 1);
  };
  const ask = () => { raf ||= requestAnimationFrame(frame); };
  const relayout = () => { geo = null; lit = -2; ask(); };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', relayout);
  phone.addEventListener('change', relayout);
  const ro = new ResizeObserver(relayout); ro.observe(chain); ro.observe(map);
  document.fonts?.ready.then(relayout);
  dot.hidden = false; chain.classList.add('has-dot');
  frame();
  return () => {
    cancelAnimationFrame(raf); anim?.cancel(); ro.disconnect();
    window.removeEventListener('scroll', ask); window.removeEventListener('resize', relayout);
    phone.removeEventListener('change', relayout); chain.classList.remove('has-dot');
  };
}
