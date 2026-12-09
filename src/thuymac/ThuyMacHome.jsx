// The home page in the ink-wash (thủy mặc) design. It keeps every section and word of the old home page; what
// changes is how they are shown:
//   - the hero opens on a huge Đông Sơn drum face (Drum.jsx); scrolling shrinks it to the right and brings in the
//     headline (like ratel.sh's intro), dragging turns it;
//   - a journey diagram shows one computer going through CaramOS, with an amber dot running along the line;
//   - six steps follow (edition, typing, printers, apps, updates, help), joined by an ink thread on the left with
//     the same dot, a step bar, and a small card that follows one computer down the page;
//   - examples are drawn in HTML (typing, Driver Check, updates, help) instead of screenshots, which stay in the tabs
//     and on the guide pages.
import React, { useEffect, useRef, useState } from 'react';
import { links, heroShot, srcSetOf, sizeOf, canonUsbPrinters, captdriverPrinters, networkPrinters } from '../content.js';
import { pathOf } from '../routes.js';
import { Tabs } from '../Tabs.jsx';
import { NewsHome } from '../NewsPage.jsx';
import { DongHanhHero } from '../DongHanh.jsx';
import {
  useTelex, unikornBadges, newTab, from, Partners, WhatsNew, Editions, Orgs, Features, DailyWallpaper, Upgrade, Faq,
  Community, Download, Rich, ModelList,
} from '../App.jsx';
import { Drum } from './Drum.jsx';
import { Mist } from './Mist.jsx';
import { tm } from './tm-content.js';
import './thuymac.css';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function ThuyMacHome({ t, lang, repo, contributors, githubError, copied, onCopy }) {
  const w = tm[lang];
  return <main id="main" className="tm">
    <TmHero t={t} w={w} lang={lang} />
    <TmBacking t={t} lang={lang} />
    <div className="tm-partners"><Partners t={t} /></div>
    <div className="tm-whatsnew">
      <img className="tm-bg tm-bg-bird" src="/assets/thuymac/chim-lac-lon.webp" alt="" width="883" height="450" loading="lazy" />
      <img className="tm-bg tm-bg-bird is-small" src="/assets/thuymac/chim-lac-lon.webp" alt="" width="883" height="450" loading="lazy" />
      <WhatsNew t={t} />
    </div>
    <TmJourney w={w} />
    <TmChain w={w}>
      <Step n={1} w={w}><Editions t={t} /></Step>
      <Step n={2} w={w}><TmTyping t={t} w={w} lang={lang} /></Step>
      <Step n={3} w={w}><TmPrinters t={t} w={w} lang={lang} /></Step>
      <Step n={4} w={w}><TmApps t={t} /></Step>
      <Step n={5} w={w} dark><TmUpdate t={t} w={w} copied={copied} onCopy={onCopy} /></Step>
      <Step n={6} w={w}><TmHelp t={t} w={w} repo={repo} contributors={contributors} githubError={githubError} /></Step>
    </TmChain>
    <div className="tm-orgs"><Orgs t={t} lang={lang} /></div>
    <DailyWallpaper t={t} />
    <NewsHome lang={lang} />
    <div className="tm-faq">
      <div className="tm-bg tm-bg-drum" aria-hidden="true"><Drum id="faq-drum" birds={8} /></div>
      <Faq t={t} />
    </div>
    <TmDownload t={t} w={w} />
  </main>;
}

/* ---------- Hero: the drum first, then the headline ---------- */

function TmHero({ t, w, lang }) {
  const box = useRef(null);
  const drum = useRef(null);
  const telex = useTelex(t.telex, t.heroTyped);
  useEffect(() => {
    const el = box.current; const d = drum.current; if (!el || !d) return undefined;
    if (reduced()) return undefined;
    const stage = el.firstElementChild;
    let turn = 0; let raf = 0; let x0 = null;
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - ((-2 * x + 2) ** 3) / 2);
    const lerp = (a, b, k) => a + (b - a) * k;
    const layout = () => {
      raf = 0;
      const W = stage.clientWidth; const H = stage.clientHeight; const phone = W < 760;
      const head = document.querySelector('.site-header')?.offsetHeight ?? 0;
      const p = ease(Math.min(1, Math.max(0, (head - el.getBoundingClientRect().top) / H)));
      // Start: the whole drum, its khế at the centre of the screen. End: the drum sits at the right of the page,
      // a little past its edge, beside the headline.
      const page = Math.min(1200, W - 48); const right = (W + page) / 2;
      const D0 = phone ? W - 28 : Math.min(W - 48, H * 0.78);
      const c0 = [W / 2, H * (phone ? 0.45 : 0.46)];
      const D1 = phone ? W * 1.3 : Math.min(page * (W < 1200 ? 0.52 : 0.56), H * 0.96);
      const c1 = phone ? [W / 2, H * 0.52] : [right - D1 * 0.4, H * 0.5];
      d.style.width = `${D0}px`; d.style.height = `${D0}px`; d.style.left = '0'; d.style.top = '0';
      d.style.transform = `translate(${lerp(c0[0], c1[0], p) - D0 / 2}px, ${lerp(c0[1], c1[1], p) - D0 / 2}px) scale(${lerp(1, D1 / D0, p)}) rotate(${turn - p * 40}deg)`;
      d.style.opacity = phone ? String(lerp(1, 0.14, p)) : '';
      el.style.setProperty('--p', p.toFixed(3));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(layout); };
    const down = (e) => { x0 = e.clientX; d.setPointerCapture?.(e.pointerId); d.classList.add('is-dragging'); };
    const up = () => { x0 = null; d.classList.remove('is-dragging'); };
    const move = (e) => { if (x0 === null) return; turn -= (e.clientX - x0) * 0.25; x0 = e.clientX; ask(); };
    layout();
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    d.addEventListener('pointerdown', down); d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up); d.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask);
      d.removeEventListener('pointerdown', down); d.removeEventListener('pointerup', up); d.removeEventListener('pointercancel', up); d.removeEventListener('pointermove', move);
    };
  }, []);
  return <>
    <section className="tm-intro" id="overview" aria-labelledby="hero-title" ref={box}>
      <div className="tm-stage">
        <div className="tm-drum-wrap" ref={drum}><Drum id="hero-drum" title={w.drumTitle} /></div>
        <p className="tm-hint" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66" /><path d="M20 4v4.5h-4.5" /></svg>
          <span><b>{w.hint[0]}</b> · {w.hint[1]}</span>
        </p>
      </div>
      <div className="tm-hero">
        <div className="tm-hero-copy">
          <h1 id="hero-title" className="tm-h1" aria-label={`${t.heroLine} ${t.heroTyped}`}>
            <span className="tm-h1-line">{t.heroLine}</span>{' '}
            <span className={`tm-h1-typed${telex.typing ? ' is-typing' : ''}`} data-final={t.heroTyped}><span>{telex.text}</span></span>
          </h1>
          <p className="tm-hero-intro">{t.heroIntro}</p>
          <div className="tm-hero-actions">
            <a className="btn btn-amber btn-large" href={from(links.download, 'hero')}><span>{t.downloadCinnamon}</span><small>{t.downloadCinnamonNote}</small></a>
            <a className="btn btn-outline btn-large" href={from(links.downloadXfce, 'hero')}><span>{t.downloadXfce}</span><small>{t.downloadXfceNote}</small></a>
          </div>
          <p className="tm-hero-mirror">{t.mirrorLead} <a href={from(links.mirrorCinnamon, 'hero')}>{t.mirrorCinnamon}</a>, <a href={from(links.mirrorXfce, 'hero')}>{t.mirrorXfce}</a>.</p>
          <p className="tm-hero-links"><a href="#whats-new">{t.heroNew}</a><a href="#ota">{t.heroUpgrade}</a><a href="/support/">{t.heroDonate}</a><a href={links.repo}>{t.heroSource}</a></p>
        </div>
      </div>
      <Mist id="mist-hero" seed={1} className="is-hero" />
    </section>
    <div className="tm-wrap tm-hero-foot">
      <dl className="tm-hero-facts">{t.heroFacts.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
      <div className="tm-hero-card"><DongHanhHero lang={lang} /></div>
    </div>
  </>;
}

/* ---------- Đồng hành: the donation card, Unikorn and its badges ---------- */

function TmBacking({ t, lang }) {
  return <section className="tm-backing" id="support" aria-labelledby="backing-title">
    <div className="tm-wrap tm-backing-grid">
      <div className="tm-backing-text">
        <p className="tm-eyebrow">Unikorn</p>
        <h2 id="backing-title" className="tm-h2">{t.supportTitle}</h2>
        <p className="tm-lead">{t.supportLead} {t.backing.donateLine}</p>
        <div className="tm-row">
          <a className="btn btn-amber" href={links.unikorn} {...newTab}>{t.supportAction}</a>
          <a className="btn btn-outline" id="donate" href="/support/">{t.heroDonate}</a>
        </div>
      </div>
      <ul className="tm-badges">
        {unikornBadges.map(([src, width], index) => <li key={src}>
          <a href={links.unikorn} {...newTab}><img src={src} alt={t.backing.badges[index]} width={width} height="64" loading="lazy" /></a>
        </li>)}
      </ul>
    </div>
  </section>;
}

/* ---------- The journey diagram ---------- */

const ICONS = [
  // USB stick
  <g key="usb"><rect x="-9" y="-4" width="18" height="22" rx="3" /><path d="M-6 -4v-10h12v10M-2 -10h0M2 -10h0" /></g>,
  // the Vietnamese letter Đ
  <text key="d" x="0" y="9" textAnchor="middle" fontSize="27" fontWeight="800" stroke="none" fill="currentColor">Đ</text>,
  // printer
  <g key="pr"><path d="M-10 -4v-10h20v10" /><rect x="-14" y="-4" width="28" height="14" rx="3" /><path d="M-8 6h16v10h-16z" /></g>,
  // app grid
  <g key="ap"><rect x="-13" y="-13" width="10" height="10" rx="2" /><rect x="3" y="-13" width="10" height="10" rx="2" /><rect x="-13" y="3" width="10" height="10" rx="2" /><rect x="3" y="3" width="10" height="10" rx="2" /></g>,
  // update arrows
  <g key="up"><path d="M-12 -2a12 12 0 0 1 21-7M12 2a12 12 0 0 1-21 7" /><path d="M9 -15v7h-7M-9 15v-7h7" /></g>,
  // question mark in a speech bubble
  <g key="q"><path d="M-14 -12h28v20h-16l-8 7v-7h-4z" /><path d="M-3.5 -5a3.5 3.5 0 1 1 4.5 3.4c-.8.3-1 .8-1 1.6" /><path d="M0 4.5h0" /></g>,
];

// Splits a short line into two lines of about the same length, for the notes under the diagram's steps.
function twoLines(text) {
  const words = text.split(' ');
  let best = [text, '']; let worst = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const a = words.slice(0, i).join(' '); const b = words.slice(i).join(' ');
    const m = Math.max(a.length, b.length);
    if (m < worst) { worst = m; best = [a, b]; }
  }
  return best;
}

// The journey: which edition a computer takes, the four things that happen once on the first day, then the cycle
// that keeps going (the computer updates itself; you ask from the taskbar; what you report comes back as a fix).
// An amber pearl runs the route and lights each step as it reaches it.
const Y = 190;
const XS = [420, 575, 730, 885, 1075, 1240];
const IN_Y = [120, 250, 290];
const LANE_Y = [120, 270];
const ROUTES = [
  `M 215 ${IN_Y[0]} L 342 ${LANE_Y[0]} C 372 ${LANE_Y[0]}, 352 ${Y}, 380 ${Y} L ${XS[5]} ${Y}`,
  `M 215 ${IN_Y[1]} C 236 ${IN_Y[1]}, 236 ${LANE_Y[1]}, 258 ${LANE_Y[1]} L 342 ${LANE_Y[1]} C 372 ${LANE_Y[1]}, 352 ${Y}, 380 ${Y} L ${XS[5]} ${Y}`,
];
const CYCLE = `M ${XS[5]} ${Y} L ${XS[5]} ${Y - 40} C ${XS[5]} ${Y - 118}, ${XS[4]} ${Y - 118}, ${XS[4]} ${Y - 40} L ${XS[4]} ${Y} L ${XS[5]} ${Y}`;

function TmJourney({ w }) {
  const j = w.journey;
  const map = useRef(null);
  useEffect(() => {
    const svg = map.current; if (!svg || reduced()) return undefined;
    const dot = svg.querySelector('.tm-dot');
    const routes = [...svg.querySelectorAll('.tm-route')];
    const cycle = svg.querySelector('.tm-cycle');
    const nodes = [...svg.querySelectorAll('[data-at]')].map((n) => ({ n, x: +n.dataset.at.split(',')[0], y: +n.dataset.at.split(',')[1], r: +(n.dataset.r || 44) }));
    const SPEED = 0.24; // svg units per millisecond
    let raf = 0; let run = 0; let start = 0; let visible = false;
    const legs = () => {
      const route = routes[run % 2];
      return [{ p: route, len: route.getTotalLength() }, { p: cycle, len: cycle.getTotalLength() }, { p: cycle, len: cycle.getTotalLength() }];
    };
    let plan = legs();
    const reset = () => { nodes.forEach(({ n }) => n.classList.remove('is-lit', 'is-done')); };
    const frame = (now) => {
      raf = 0;
      if (!start) start = now;
      let t = (now - start) * SPEED;
      let leg = 0;
      while (leg < plan.length && t > plan[leg].len) { t -= plan[leg].len; leg += 1; }
      if (leg >= plan.length) {
        // rest a moment with every step lit, then start again from the other edition
        dot.style.opacity = '0';
        if (t > 260) { run += 1; plan = legs(); start = now; reset(); }
      } else {
        const pt = plan[leg].p.getPointAtLength(t);
        dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1)); dot.style.opacity = '1';
        nodes.forEach((o) => {
          const near = Math.hypot(o.x - pt.x, o.y - pt.y) < o.r;
          if (near) o.n.classList.add('is-lit', 'is-done'); else o.n.classList.remove('is-lit');
        });
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { start = 0; raf = requestAnimationFrame(frame); }
    }, { threshold: 0.2 });
    io.observe(svg);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <section className="tm-journey" id="cach-hoat-dong" aria-labelledby="journey-title">
    <img className="tm-bg tm-bg-flock" src="/assets/thuymac/chim-lac-lon.webp" alt="" width="883" height="450" loading="lazy" />
    <div className="tm-wrap">
      <header className="tm-journey-head">
        <div>
          <p className="tm-eyebrow">{j.eyebrow}</p>
          <h2 id="journey-title" className="tm-display">{j.title[0]} <em>{j.title[1]}</em></h2>
        </div>
        <p className="tm-lead">{j.lead}</p>
      </header>
      <figure className="tm-map">
        <svg viewBox="0 0 1320 400" role="img" aria-labelledby="journey-title" ref={map}>
          <text x="40" y="78" className="tm-map-label">{j.inputsLabel}</text>
          {j.inputs.map(([label], i) => <text key={label} x="40" y={IN_Y[i] + 5} className="tm-map-in" data-at={`120,${IN_Y[i]}`} data-r="100">{label}</text>)}
          <path d={`M 215 ${IN_Y[0]} L 258 ${LANE_Y[0]}`} className="tm-map-thin" />
          <path d={`M 215 ${IN_Y[1]} C 236 ${IN_Y[1]}, 236 ${LANE_Y[1]}, 258 ${LANE_Y[1]} M 215 ${IN_Y[2]} C 236 ${IN_Y[2]}, 236 ${LANE_Y[1]}, 258 ${LANE_Y[1]}`} className="tm-map-thin" />
          {j.lanes.map((lane, i) => <g key={lane}>
            <path d={`M 342 ${LANE_Y[i]} C 372 ${LANE_Y[i]}, 352 ${Y}, 380 ${Y}`} className="tm-map-line" />
            <g className="tm-map-lane" data-at={`300,${LANE_Y[i]}`} data-r="46" transform={`translate(300 ${LANE_Y[i]})`}>
              <rect x="-42" y="-16" width="84" height="32" rx="8" />
              <text y="5.5" textAnchor="middle">{lane}</text>
            </g>
          </g>)}
          <path d={`M 380 ${Y} L ${XS[5]} ${Y}`} className="tm-map-line" />
          <path d={`M ${XS[5]} ${Y - 40} C ${XS[5]} ${Y - 118}, ${XS[4]} ${Y - 118}, ${XS[4]} ${Y - 40}`} className="tm-map-line is-cycle" />
          <path d={`M ${XS[4] - 6} ${Y - 52} L ${XS[4]} ${Y - 42} L ${XS[4] + 6} ${Y - 52}`} className="tm-map-arrow" />
          <text x={(XS[4] + XS[5]) / 2} y={Y - 128} textAnchor="middle" className="tm-map-loop">
            {twoLines(j.loop).map((line, k) => <tspan key={k} x={(XS[4] + XS[5]) / 2} dy={k ? 17 : 0}>{line}</tspan>)}
          </text>
          {XS.map((x, i) => <g key={x} transform={`translate(${x} ${Y})`} className="tm-map-node" data-at={`${x},${Y}`}>
            <rect x="-40" y="-40" width="80" height="80" rx="18" />
            <g className="tm-map-icon">{ICONS[i]}</g>
            <text y="70" textAnchor="middle" className="tm-map-num">{String(i + 1).padStart(2, '0')}</text>
            <text y="98" textAnchor="middle" className="tm-map-step">{j.steps[i][0]}</text>
            <text y="122" textAnchor="middle" className="tm-map-note">{twoLines(j.steps[i][1]).map((line, k) => <tspan key={k} x="0" dy={k ? 18 : 0}>{line}</tspan>)}</text>
          </g>)}
          <path d={`M 380 342 v 8 H ${XS[3] + 40} v -8`} className="tm-map-bracket" />
          <text x={(380 + XS[3] + 40) / 2} y="374" textAnchor="middle" className="tm-map-group">{j.groups[0]}</text>
          <path d={`M ${XS[4] - 40} 342 v 8 H ${XS[5] + 60} v -8`} className="tm-map-bracket" />
          <text x={(XS[4] - 40 + XS[5] + 60) / 2} y="374" textAnchor="middle" className="tm-map-group">{j.groups[1]}</text>
          {ROUTES.map((d) => <path key={d} d={d} className="tm-route" />)}
          <path d={CYCLE} className="tm-route tm-cycle" />
          <circle r="7" cx="215" cy={IN_Y[0]} className="tm-dot" />
        </svg>
        <div className="tm-map-list">
          <p className="tm-map-list-in"><b>{j.inputsLabel}</b>{j.inputs.map(([label, lane]) => <span key={label}>{label} → {j.lanes[lane]}</span>)}</p>
          {[[0, 4], [4, 6]].map(([a, b], g) => <div key={g}>
            <p className="tm-map-list-group">{j.groups[g]}</p>
            <ol start={a + 1}>{j.steps.slice(a, b).map(([title, text], i) => <li key={title}><span>{String(a + i + 1).padStart(2, '0')}</span><strong>{title}</strong>{text}</li>)}</ol>
          </div>)}
          <p className="tm-map-list-loop">{j.loop}</p>
        </div>
      </figure>
    </div>
  </section>;
}

/* ---------- The chain of steps, with the thread, the step bar and the computer's card ---------- */

function TmChain({ w, children }) {
  const box = useRef(null);
  const thread = useRef(null);
  const [step, setStep] = useState(0);
  const [inside, setInside] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return undefined;
    const steps = [...el.querySelectorAll('.tm-step')];
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect(); const H = window.innerHeight;
      setInside(r.top < H * 0.5 && r.bottom > H * 0.5);
      const y = Math.min(r.height, Math.max(0, H * 0.5 - r.top));
      if (thread.current) thread.current.style.setProperty('--y', `${y}px`);
      let n = 0; steps.forEach((s, i) => { if (s.getBoundingClientRect().top < H * 0.55) n = i; });
      steps.forEach((s, i) => { s.classList.toggle('is-on', i === n); s.classList.toggle('is-done', i < n); });
      setStep(n);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  return <div className={`tm-chain${inside ? ' is-inside' : ''}`} ref={box}>
    <nav className="tm-bar" aria-label={w.journey.eyebrow}>
      <div className="tm-bar-in">
        <p className="tm-token" aria-hidden="true">
          <span className="tm-token-name">{w.machine}</span>
          <span className="tm-token-state"><Khe5 />{w.states[step]}</span>
        </p>
        <ol>{w.bar.map((label, i) => <li key={label} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}><span>{String(i + 1).padStart(2, '0')}</span>{label}</li>)}</ol>
      </div>
    </nav>
    <div className="tm-thread" aria-hidden="true" ref={thread}><b /><i /></div>
    {children}
  </div>;
}

function Khe5() {
  return <svg viewBox="-12 -12 24 24" width="14" height="14" aria-hidden="true"><circle r="11" fill="#f9a825" /><g fill="#fff">{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0Q4-3 0-8-4-3 0 0" transform={`rotate(${a})`} />)}</g></svg>;
}

function Step({ n, w, dark, children }) {
  return <div className={`tm-step${dark ? ' is-dark' : ''}`} data-step={n}>
    <p className="tm-seal" aria-hidden="true"><span>{w.seal}</span><b>{String(n).padStart(2, '0')}</b></p>
    {children}
  </div>;
}

/* ---------- Step 2: typing, drawn ---------- */

function TmTyping({ t, w, lang }) {
  const g = t.typingHome;
  const c = w.typing;
  const telex = useTelex(t.telex, t.heroTyped);
  return <section className="tm-section" id="go-tieng-viet" aria-labelledby="go-tieng-viet-title">
    <div className="tm-wrap tm-split">
      <div className="tm-text">
        <h2 id="go-tieng-viet-title" className="tm-h2">{g.title}</h2>
        <p className="tm-lead">{g.lead}</p>
        <ul className="ticks tm-points">{g.points.map((point) => <li key={point}><Rich text={point} /></li>)}</ul>
        <a className="btn btn-outline" href={pathOf('typing', lang)}>{g.link}</a>
      </div>
      <div className="tm-visual">
        <img className="tm-bg tm-lotus" src="/assets/thuymac/sen-lon.webp" alt="" width="663" height="834" loading="lazy" />
        <div className="tm-card tm-typing" role="img" aria-label={`${c.keysLabel}: ${t.telex.map(([k]) => k).join('')} → ${t.heroTyped}`}>
          <p className="tm-card-head"><span>{c.card}</span><span className="tm-chip">{c.mode}</span><span className="tm-tray">V</span></p>
          <p className="tm-card-label">{c.keysLabel}</p>
          <p className="tm-keys" translate="no">{t.telex.map(([key], i) => <kbd key={i} className={`${key === ' ' ? 'is-space' : ''}${i === telex.key ? ' is-down' : ''}`}>{key === ' ' ? '' : key}</kbd>)}</p>
          <p className="tm-card-label">{c.outLabel}</p>
          <p className="tm-typed"><span className={telex.typing ? 'is-typing' : ''}>{telex.text}</span></p>
          <div className="tm-why"><p><b>{c.why}</b>{c.whyText}</p></div>
          <p className="tm-switch"><kbd>{c.switchLabel}</kbd><span>{c.switchText}</span><span className="tm-tray is-a">A</span></p>
        </div>
      </div>
    </div>
  </section>;
}

/* ---------- Step 3: printers and drivers ---------- */

function TmPrinters({ t, w, lang }) {
  const p = t.printers;
  const d = w.driver;
  const usbCount = canonUsbPrinters.length + captdriverPrinters.length;
  return <section className="tm-section" id="printers" aria-labelledby="printers-title">
    <div className="tm-wrap tm-split is-flipped">
      <div className="tm-text">
        <h2 id="printers-title" className="tm-h2">{p.title}</h2>
        <p className="tm-lead">{p.lead}</p>
        <ol className="steps tm-steps">{p.steps.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>
        <a className="btn btn-outline" href={pathOf('printing', lang)}>{t.printing.home.link}</a>
      </div>
      <div className="tm-visual">
        <div className="tm-card tm-driver" role="img" aria-label={`${d.card}: ${d.rows.map((r) => `${r[0]}, ${r[1]}`).join('; ')}`}>
          <p className="tm-card-head"><span>{d.card}</span></p>
          <ul>{d.rows.map(([name, state], i) => <li key={name} className={i === 3 ? 'is-hot' : i === 2 ? 'is-offer' : ''}>
            <span className="tm-driver-mark" />
            <span className="tm-driver-name">{name}<small>{state}</small></span>
            {i === 3 && <span className="tm-driver-btn"><b>{d.install}</b><b>{d.installing}</b><b>{d.done}</b></span>}
          </li>)}</ul>
        </div>
      </div>
    </div>
    <div className="tm-wrap">
      <Tabs id="printers" className="printer-lists printer-tabs" label={p.title} tabs={[
        {
          key: 'usb',
          label: <>{p.usbTitle} <span className="tab-count">{usbCount}</span></>,
          content: <div>
            <h3>{p.usbTitle} <span className="count">{usbCount} {p.models}</span></h3>
            <p className="muted">{p.usbHow}</p>
            <h4>{p.canonGroup}</h4>
            <ModelList models={canonUsbPrinters} />
            <h4>{p.captGroup} <span className="muted">({p.captSince})</span></h4>
            <ModelList models={captdriverPrinters} note={p.experimental} />
          </div>,
        },
        {
          key: 'network',
          label: <>{p.networkTitle} <span className="tab-count">{networkPrinters.length}</span></>,
          content: <div>
            <h3>{p.networkTitle} <span className="count">{networkPrinters.length} {p.models}</span></h3>
            <p className="muted">{p.networkHow}</p>
            <ModelList models={networkPrinters} />
          </div>,
        },
      ]} />
      <p className="note-box"><strong>{p.otherTitle}</strong> {p.other}</p>
      <p className="footnote">{p.note}</p>
      <figure className="tm-shot-small">
        <img src={p.image[0]} alt={p.image[1]} width="1000" height="540" loading="lazy" decoding="async" />
      </figure>
    </div>
  </section>;
}

/* ---------- Step 4: apps (the feature tabs, with the first-login screenshot that used to be the hero's) ---------- */

function TmApps({ t }) {
  return <div className="tm-apps">
    <Features t={t} />
    <div className="tm-wrap">
      <figure className="tm-hero-shot">
        <img src={heroShot} srcSet={srcSetOf(heroShot)} sizes="(max-width: 960px) 100vw, 1100px" alt={t.heroShotAlt} {...sizeOf(heroShot)} loading="lazy" decoding="async" />
      </figure>
    </div>
  </div>;
}

/* ---------- Step 5: updates, on a dark band ---------- */

function TmUpdate({ t, w, copied, onCopy }) {
  const u = w.update;
  const versions = t.releaseNotes.slice(0, 12).map(([v]) => v).reverse();
  return <div className="tm-update">
    <Upgrade t={t} copied={copied} onCopy={onCopy}>
      <div className="tm-card tm-updates" role="img" aria-label={`${u.card}: ${versions.join(', ')}`}>
        <p className="tm-card-head"><span>{u.card}</span><span className="tm-chip is-on">{u.on}</span></p>
        <ol className="tm-flow">{t.otaFlow.map(([, , caption], i) => <li key={caption}><span>{String(i + 1).padStart(2, '0')}</span>{caption}</li>)}</ol>
        <p className="tm-card-label">{u.strip}</p>
        <ol className="tm-versions">{versions.map((v, i) => <li key={v} className={i === versions.length - 1 ? 'is-now' : ''}><i />{v}{i === versions.length - 1 && <small>{u.current}</small>}</li>)}</ol>
      </div>
    </Upgrade>
  </div>;
}

/* ---------- Step 6: help and the community ---------- */

function TmHelp({ t, w, repo, contributors, githubError }) {
  const h = w.help;
  const help = t.features.find((f) => f.id === 'help');
  return <div className="tm-help">
    <section className="tm-section" aria-labelledby="tm-help-title">
      <div className="tm-wrap tm-split">
        <div className="tm-text">
          <h2 id="tm-help-title" className="tm-h2">{help.title}</h2>
          <p className="tm-lead">{help.lead}</p>
          <ul className="ticks tm-points">{help.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
        <div className="tm-visual">
          <div className="tm-card tm-ask" role="img" aria-label={`${h.card}: ${h.ask}`}>
            <p className="tm-card-head"><span>{h.card}</span></p>
            <p className="tm-card-label">{h.ask}</p>
            <p className="tm-field">{h.sample}</p>
            <p className="tm-check"><i />{h.attach}</p>
            <p className="tm-send"><span>{h.send}</span></p>
            <p className="tm-reply"><Khe5 />{h.reply}</p>
          </div>
          <div className="tm-taskbar" aria-hidden="true"><span /><span /><span /><span className="tm-taskbar-gap" /><b>V</b><b className="is-q">?</b><em>10:24</em></div>
        </div>
      </div>
    </section>
    <Community t={t} repo={repo} contributors={contributors} githubError={githubError} />
  </div>;
}

/* ---------- Download: the drum again, small, with the download choices ---------- */

function TmDownload({ t, w }) {
  return <div className="tm-download">
    <Mist id="mist-end" seed={3} className="is-end" />
    <div className="tm-download-drum" aria-hidden="true"><Drum id="end-drum" birds={8} /></div>
    <Download t={t} />
  </div>;
}
