// The home page in the ink-wash (thủy mặc) style, rebuilt to the landing audit's blueprint (Part 6, blocks M1–M16;
// the header M0 and footer M17 are App.jsx's Header and Footer). One story: free Linux for Vietnamese users →
// download it, or watch it work → follow one office computer with 4 GB of RAM through six steps → companies and
// schools → a few very Vietnamese things and news → the last worries before installing → download → lend a hand.
// Copy: tm-content.js. Drawn screens: Scenes.jsx. Motion (stage, drum, lamp, the dot): motion.js.
import React, { useEffect, useRef, useState } from 'react';
import { links, installCommand, upgradeCommand, dailyPhoto, copy } from '../content.js';
import { unikornBadges, newTab, from, Partners } from '../App.jsx';
import { postOf, postPath, dateText } from '../news.js';
import { useStatus, percentOf, messageOf, qrUrl, DongHanhHero } from '../DongHanh.jsx';
import { Khe } from './Khe.jsx';
import { movedHash } from './moved.js';
import { tm } from './tm-content.js';
import { UsbScene, TypingScene, PrinterScene, AppsScene, UpdateScene, HelpScene, BusinessScene, SchoolScene, VietScene } from './Scenes.jsx';
import { attachStage, attachDrum, attachLamp, attachDot } from './motion.js';
import './thuymac.css';

const A = '/assets/thuymac';
const pad2 = (n) => String(n).padStart(2, '0');
const srcset = (name, widths) => widths.map((x) => `${A}/${name}-${x}.webp ${x}w`).join(', ');
const BIRDS = Array.from({ length: 18 }, (_, i) => i * 20);

// One motif: the outer div masks across the page, the inner one down the band (art guide 3.2).
function Motif({ kind, side, name, widths, width, height, sizes, mobile, head }) {
  const img = <img src={`${A}/${name}-${widths[0]}.webp`} srcSet={srcset(name, widths)}
    sizes={`(max-width: 900px) max(420px, 108vw), ${sizes}`} width={width} height={height} alt="" loading="lazy" decoding="async" />;
  return <div className={`tm-motif${side ? ` is-${side}` : ''}${head ? ' is-head' : ''} tm-motif--${kind}`} aria-hidden="true">
    <div className="tm-motif__y">
      {mobile ? <picture><source media="(max-width: 759px)" srcSet={srcset(mobile[0], mobile[1])} width={mobile[2]} height={mobile[3]} />{img}</picture> : img}
    </div>
  </div>;
}

// 18 Lạc birds round a ring, 20° apart, heads leading counter-clockwise (art guide 4.1).
function Birds({ colour = 'muc', className = 'tm-drum-birds', box = 464 }) {
  return <svg className={className} viewBox={`${-box} ${-box} ${box * 2} ${box * 2}`} aria-hidden="true" focusable="false">
    {BIRDS.map((a) => <g key={a} transform={`rotate(${a}) translate(0 -380)`}>
      <image href={`${A}/chim-lac-${colour}-440.webp`} x="-56" y="-28.5" width="112" height="57" />
    </g>)}
  </svg>;
}

// The khế at the centre of the drum, painted in ink (agy, 10/12), cut to a round disc centred on the star and sized
// to the drum's inner sun body (13%), so the rays start at its rim (the owner, 10/12: off centre, spilling over). The owner tried a campfire on it the same day and
// dropped it ("trông siêu kinh, bỏ lửa đi").
function DrumSun() {
  return <div className="tm-drum-sun" aria-hidden="true">
    <img className="tm-drum-logo" src={`${A}/khe-muc-160.webp`} srcSet={`${A}/khe-muc-160.webp 160w, ${A}/khe-muc-320.webp 320w`}
      sizes="calc(min(68svh, 88vw) * .13)" width="160" height="160" alt="" draggable="false" decoding="async" />
  </div>;
}

// The first screen's river (the owner, 10/12: the stage background was bare, "cho thuyền vào"): limestone mountains
// in mist along the bottom and two Đông Sơn boats from the drum's body rowing toward the drum, which stands over the
// river like a moon. Phones keep one boat. It all goes with the tagline when the drum moves aside.
function River() {
  const boat = (cls) => <img className={`tm-boat ${cls}`} src={`${A}/thuyen-dong-son-muc-520.webp`}
    srcSet={srcset('thuyen-dong-son-muc', [1193, 800, 520])} sizes="(min-width: 1024px) min(22vw, 400px), 72vw"
    width="1193" height="404" alt="" draggable="false" decoding="async" fetchpriority="low" />;
  return <div className="tm-river" aria-hidden="true">
    <img className="tm-river-land" src={`${A}/nui-da-voi-muc-1344.webp`} srcSet={srcset('nui-da-voi-muc', [1344, 960, 640])}
      sizes="100vw" width="1344" height="372" alt="" draggable="false" decoding="async" fetchpriority="low" />
    {boat('is-left')}{boat('is-right')}
  </div>;
}

function Logo({ className }) {
  return <svg className={className} viewBox="-72.8 -72.8 145.6 145.6" aria-hidden="true" focusable="false"><Khe /></svg>;
}

export function ThuyMacHome({ lang, copied, onCopy }) {
  const w = tm[lang];
  const main = useRef(null);
  const [step, setStep] = useState(-1);
  useEffect(() => {
    // an old link to a section that moved (src/thuymac/moved.js): go where it lives now
    const go = () => {
      const { hash } = window.location;
      let here = true;
      try { here = !hash || Boolean(document.getElementById(decodeURIComponent(hash.slice(1)))); } catch { here = true; }
      const to = here ? null : movedHash(hash, lang);
      if (to) window.location.replace(to);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [lang]);
  useEffect(() => {
    const el = main.current; if (!el) return undefined;
    const offs = [attachLamp(el), attachDot(el, { setStep })];
    return () => offs.forEach((off) => off());
  }, []);
  return <main id="main" className="tm" ref={main}>
    <Intro w={w} lang={lang} />
    {/* the partners strip right under the hero, as on the old home page (owner, 10/12) */}
    <div className="tm-partners"><Partners t={copy[lang]} /></div>
    <Journey w={w} />
    <div className="tm-chain">
      <StepBar w={w} step={step} />
      <span className="tm-rail" aria-hidden="true" />
      {w.steps.map((s, i) => <span key={s[0]} className={`tm-rail-num${i === 0 || i === 4 ? ' is-ink' : ''}`} aria-hidden="true">{pad2(i + 1)}</span>)}
      <svg className="tm-link" aria-hidden="true" focusable="false"><path /></svg>
      <Step n={1} w={w} ink scene={<UsbScene w={w} status={w.steps[0][2]} />}>
        <p className="tm-lead">{w.usb.lead}</p>
        <ul className="tm-points">{w.usb.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="tm-links is-stack">
          <a href={from(links.download, 'editions')}>{w.usb.links[0]}</a>
          <a href={from(links.downloadXfce, 'editions')}>{w.usb.links[1]}</a>
        </p>
      </Step>
      <Step n={2} w={w} rail scene={<TypingScene w={w} status={w.steps[1][2]} />}
        motif={<Motif kind="sen" side="left" name="hoa-sen-muc" widths={[710, 480]} width="710" height="659" sizes="min(57vw, 900px)" />}>
        <p className="tm-lead">{w.typing.lead}</p>
        <ul className="tm-points">{w.typing.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="tm-links tm-safe"><a href={lang === 'vi' ? '/go-tieng-viet/' : '/en/vietnamese-typing/'}>{w.typing.link}</a></p>
      </Step>
      <Step n={3} w={w} scene={<PrinterScene w={w} status={w.steps[2][2]} />}>
        <p className="tm-lead">{w.printer.lead}</p>
        <ul className="tm-points is-actions">{w.printer.actions.map(([verb, rest]) => <li key={verb}><b>{verb}</b>{rest}</li>)}</ul>
        <p className="tm-caption">{w.printer.caption}</p>
        <p className="tm-links"><a href={lang === 'vi' ? '/may-in/' : '/en/printers/'}>{w.printer.link}</a></p>
      </Step>
      <Step n={4} w={w} scene={<AppsScene w={w} status={w.steps[3][2]} />}>
        <p className="tm-lead">{w.apps.lead}</p>
        <ul className="tm-points">{w.apps.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="tm-links is-stack"><a href={lang === 'vi' ? '/app-center/' : '/en/app-center/'}>{w.apps.pageLink}</a><a href={links.apps} {...newTab}>{w.apps.link}</a></p>
      </Step>
      <Step n={5} w={w} ink scene={<UpdateScene w={w} status={w.steps[4][2]} />}>
        <p className="tm-lead">{w.update.lead}</p>
        <ul className="tm-points">{w.update.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="tm-links">{w.update.linkLead} <a href="#hoi-5">{w.update.link}</a></p>
      </Step>
      <Step n={6} w={w} rail scene={<HelpScene w={w} status={w.steps[5][2]} />}
        motif={<Motif kind="nguoi" side="left" name="doan-nguoi-muc" widths={[1264, 860, 560]} width="1264" height="383" sizes="min(69vw, 1100px)" mobile={['doan-nguoi-m-muc', [630], 630, 383]} />}>
        <p className="tm-lead">{w.help.lead}</p>
        <ul className="tm-points">{w.help.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="tm-links tm-safe tm-channels">
          {w.help.channels[0]}<a href={links.facebook} {...newTab}>{w.help.channels[1]}</a>{w.help.channels[2]}
          <a href={links.telegram} {...newTab}>{w.help.channels[3]}</a>{w.help.channels[4]}
          <a href={links.discord} {...newTab}>{w.help.channels[5]}</a>{w.help.channels[6]}
        </p>
      </Step>
      <Loop w={w} />
      <span className="tm-dot" aria-hidden="true" hidden />
    </div>
    <Orgs w={w} />
    <Viet w={w} />
    <News w={w} lang={lang} />
    <Faq w={w} copied={copied} onCopy={onCopy} />
    <Download w={w} />
    <Give w={w} lang={lang} />
  </main>;
}

/* ---------- M1–M2: the drum, then the headline ---------- */

function Intro({ w, lang }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current; if (!el) return undefined;
    const offs = [attachStage(el), attachDrum(el.querySelector('.tm-drum'), w.intro.turned)];
    return () => offs.forEach((off) => off());
  }, [w]);
  const h = w.hero;
  const monthly = unikornBadges[3][0];
  return <section className="tm-intro tm-band is-paper" id="overview" aria-labelledby="hero-title" ref={box}>
    <div className="tm-stage">
      <div className="tm-drum-wrap">
        <div className="tm-drum" role="slider" tabIndex={0} aria-label={w.intro.drum}
          aria-valuemin={0} aria-valuemax={359} aria-valuenow={0} aria-valuetext={w.intro.turned(0)}>
          <span className="tm-drum-rim" /><span className="tm-drum-core" />
          <div className="tm-drum-spin">
            <img className="tm-drum-face" src={`${A}/trong-mat-muc-928.webp`} srcSet={srcset('trong-mat-muc', [928, 640, 420])}
              sizes="min(68svh, 88vw)" width="928" height="928" alt="" draggable="false" fetchpriority="high" decoding="async" />
            <Birds />
          </div>
          <DrumSun />
        </div>
      </div>
      <River />
      <p className="tm-tagline">{w.intro.tagline}</p>
      <p className="tm-hint" aria-hidden="true">{w.intro.hint}</p>
      <a className="tm-skip" href="#hero-title">{w.intro.skip}</a>
      <img className="tm-mist" src={`${A}/nui-da-voi-muc-1344.webp`} srcSet={srcset('nui-da-voi-muc', [1344, 960, 640])}
        sizes="100vw" width="1344" height="372" alt="" loading="lazy" decoding="async" />
    </div>
    <div className="tm-hero">
      <div className="tm-hero-copy">
        <Heading w={w} pain={h.pain}><h1 id="hero-title" className="tm-h1" tabIndex={-1}><span className="tm-h1-line">{h.line}</span> <span className="tm-h1-typed">{h.typed}</span></h1></Heading>
        <p className="tm-sub">{h.sub}</p>
        <div className="tm-actions">
          <a className="tm-btn is-main" href={from(links.download, 'hero')}><span>{h.main[0]}</span><small>{h.main[1]}</small></a>
          <a className="tm-btn is-line" href="#cach-hoat-dong">{h.how}</a>
        </div>
        <p className="tm-xfce tm-safe"><a href={from(links.downloadXfce, 'hero')}>{h.xfce}</a></p>
        <p className="tm-calm">{h.calm}</p>
        <ul className="tm-facts">
          {h.facts.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}
          <li className="tm-badge tm-safe">
            <a href={links.unikorn} {...newTab}><img src={monthly} alt={h.badgeAlt} width="209" height="40" loading="lazy" /></a>
            <a href={links.unikorn} {...newTab}>{h.badgeLink}</a>
          </li>
        </ul>
      </div>
      {/* the owner, 10/12: the Đồng hành card with its QR stays on the first screen, as on the old home page */}
      <div className="tm-dh"><DongHanhHero lang={lang} /></div>
    </div>
  </section>;
}

/* ---------- M3: how it works ---------- */

const NODES = [440, 588, 736, 884, 1060, 1196];
const LINE_Y = 160;
const IN_Y = [120, 222, 266];
const WAY = `M 168 ${IN_Y[0]} L 330 ${IN_Y[0]} C 372 ${IN_Y[0]}, 372 ${LINE_Y}, 404 ${LINE_Y} L ${NODES[0] - 22} ${LINE_Y}`;
const ARC = `M ${NODES[5]} 262 C ${NODES[5]} 330, ${NODES[4]} 330, ${NODES[4]} 262`;

function twoLines(text) {
  if (text.length <= 18) return [text, ''];
  const words = text.split(' ');
  let best = [text, '']; let worst = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const a = words.slice(0, i).join(' '); const b = words.slice(i).join(' ');
    const m = Math.max(a.length, b.length);
    if (m < worst) { worst = m; best = [a, b]; }
  }
  return best;
}

function Journey({ w }) {
  const j = w.journey;
  const chipW = Math.max(56, j.example.length * 8 + 16); // the "Ví dụ" / "Example" chip fits its word
  return <section className="tm-band is-paper tm-journey" id="cach-hoat-dong" aria-labelledby="journey-title">
    <div className="tm-wrap">
      <header className="tm-head tm-journey-head">
        <Motif kind="thuyen" head name="thuyen-dong-son-muc" widths={[1193, 800, 520]} width="1193" height="404" sizes="min(62.5vw, 1000px)" />
        <div>
          <p className="tm-eyebrow">{j.eyebrow}</p>
          <Heading w={w} pain={j.pain}><h2 id="journey-title" className="tm-h2">{j.title[0]}<br />{j.title[1]}</h2></Heading>
        </div>
        <p className="tm-lead">{j.lead}</p>
      </header>
      <figure className="tm-map">
        <svg viewBox="0 0 1240 390" role="img" aria-labelledby="journey-title">
          <text x="0" y="56" className="tm-map-label">{j.inputsLabel}</text>
          {j.inputs.map(([label], i) => <text key={label} x="0" y={IN_Y[i] + 5} className="tm-map-in">{label}</text>)}
          <path d={`M 196 ${IN_Y[0]} L 330 ${IN_Y[0]} C 372 ${IN_Y[0]}, 372 ${LINE_Y}, 404 ${LINE_Y}`} className="tm-map-line" />
          <text x="214" y={IN_Y[0] - 12} className="tm-map-lane">{j.lanes[0]}</text>
          <path d={`M 126 ${IN_Y[1]} L 200 ${IN_Y[1]} C 240 ${IN_Y[1]}, 240 244, 262 244 M 190 ${IN_Y[2]} L 200 ${IN_Y[2]} C 240 ${IN_Y[2]}, 240 244, 262 244 L 330 244 C 372 244, 372 ${LINE_Y}, 404 ${LINE_Y}`} className="tm-map-line is-grey" />
          <text x="268" y="234" className="tm-map-lane is-grey">{j.lanes[1]}</text>
          <path d={`M 404 ${LINE_Y} L ${NODES[5]} ${LINE_Y}`} className="tm-map-line" />
          <path d={`M ${NODES[0]} ${LINE_Y} L ${NODES[5]} ${LINE_Y}`} className="tm-map-route" />
          <path d={ARC} className="tm-map-line is-arc" />
          <path d={ARC} className="tm-map-route" />
          <path d={`M ${NODES[4] - 6} 274 L ${NODES[4]} 263 L ${NODES[4] + 6} 274`} className="tm-map-line is-head" />
          <text x={(NODES[4] + NODES[5]) / 2} y="350" textAnchor="middle" className="tm-map-note">
            {twoLines(j.loop).map((line, k) => <tspan key={k} x={(NODES[4] + NODES[5]) / 2} dy={k ? 17 : 0}>{line}</tspan>)}
          </text>
          <path d={WAY} className="tm-way" />
          <g className="tm-map-example" transform={`translate(140 ${IN_Y[0]})`}><rect x="0" y="-13" width={chipW} height="26" rx="13" /><text x={chipW / 2} y="4.5" textAnchor="middle">{j.example}</text></g>
          <path d={`M 418 92 v -10 H ${NODES[3] + 22} v 10`} className="tm-map-bracket" />
          <text x={(418 + NODES[3] + 22) / 2} y="70" textAnchor="middle" className="tm-map-group">{j.groups[0]}</text>
          <path d={`M ${NODES[4] - 22} 92 v -10 H ${NODES[5] + 22} v 10`} className="tm-map-bracket" />
          <text x={(NODES[4] + NODES[5]) / 2} y="70" textAnchor="middle" className="tm-map-group">{j.groups[1]}</text>
          {NODES.map((x, i) => {
            const [a, b] = twoLines(w.steps[i][1]);
            return <a key={x} href={`#buoc-${pad2(i + 1)}`} className="tm-map-node">
              <circle cx={x} cy={LINE_Y} r="22" />
              <text x={x} y={LINE_Y + 4.5} textAnchor="middle" className="tm-map-num">{pad2(i + 1)}</text>
              <text x={x} y={LINE_Y + 48} textAnchor="middle" className="tm-map-step">{w.steps[i][0]}</text>
              <text x={x} y={LINE_Y + 68} textAnchor="middle" className="tm-map-sub"><tspan x={x}>{a}</tspan>{b && <tspan x={x} dy="17">{b}</tspan>}</text>
            </a>;
          })}
        </svg>
        <div className="tm-map-list">
          <p className="tm-map-list-label">{j.inputsLabel}</p>
          <p className="tm-map-list-in">
            {j.inputs.map(([label], i) => <span key={label} className={i === 0 ? 'is-example' : ''}>{label}{i === 0 && <em data-from="">{j.example}</em>}</span>)}
          </p>
          <p className="tm-map-list-lanes">{j.lanes.map((lane, i) => <span key={lane} className={i ? 'is-grey' : ''}>{lane}</span>)}</p>
          {[[0, 4], [4, 6]].map(([a, b], g) => <div key={g}>
            <p className="tm-map-list-group">{j.groups[g]}</p>
            <ol start={a + 1} className={g === 0 ? 'tm-way-list' : ''}>{w.steps.slice(a, b).map(([title, text], i) => <li key={title}>
              <a href={`#buoc-${pad2(a + i + 1)}`}><span className="tm-map-list-num" data-to={a + i === 0 ? '' : undefined}>{pad2(a + i + 1)}</span><strong>{title}</strong><small>{text}</small></a>
            </li>)}</ol>
          </div>)}
          <p className="tm-map-list-loop">↻ {j.loop}</p>
        </div>
      </figure>
      <p className="tm-bridge">{j.bridge}</p>
    </div>
  </section>;
}

/* ---------- M4–M10: the step bar, the six steps and the closing card ---------- */

function StepBar({ w, step }) {
  const cell = useRef([]);
  useEffect(() => {
    // phones: keep the open step in the middle of the scrolling bar
    const el = cell.current[Math.min(step, 5)]; if (!el || window.innerWidth > 759) return;
    const list = el.parentElement;
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [step]);
  const current = step >= 0 ? w.steps[Math.min(step, 5)][2] : '';
  return <nav className="tm-bar" aria-label={w.barLabel}>
    <div className="tm-bar-in">
      <p className="tm-bar-machine">{w.machine}</p>
      <ol className="tm-bar-steps">{w.steps.map(([name], i) => {
        const state = i === step ? 'is-on' : i < step ? 'is-done' : '';
        return <li key={name} className={state} ref={(n) => { cell.current[i] = n; }}>
          <a href={`#buoc-${pad2(i + 1)}`} aria-current={i === step ? 'step' : undefined}>
            <span className="tm-ring" aria-hidden="true">{i < step ? '✓' : i + 1}</span><span>{name}</span>
          </a>
        </li>;
      })}</ol>
    </div>
    <p className={`tm-pill${current && step < 6 ? ' is-shown' : ''}`} aria-hidden="true">{current}</p>
  </nav>;
}

// The old pain, struck through, over a block's heading (the owner, 10/12). Screen readers hear "Hết cảnh: …".
function Pain({ w, text }) {
  if (!text) return null;
  return <p className="tm-pain"><span className="visually-hidden">{w.painLabel}</span><s>{text}</s></p>;
}

// A heading with its pain line: the heading comes first in the page (so jumping by headings lands on it and the
// pain is read right after), CSS shows the pain above it.
function Heading({ w, pain, children }) {
  return <div className="tm-heading">{children}<Pain w={w} text={pain} /></div>;
}

function Step({ n, w, ink, rail, motif, scene, children }) {
  const id = `buoc-${pad2(n)}`;
  const { title, pain } = [w.usb, w.typing, w.printer, w.apps, w.update, w.help][n - 1];
  return <section className={`tm-band tm-step ${ink ? 'is-ink' : 'is-paper'}${rail ? ' has-rail' : ''}`} aria-labelledby={id} data-step={n}>
    {motif}
    <span className="tm-branch" aria-hidden="true" />
    <div className="tm-wrap tm-split">
      <div className="tm-text">
        <Heading w={w} pain={pain}><h2 id={id} className="tm-h2">{title}</h2></Heading>
        {children}
      </div>
      <div className="tm-media">{scene}</div>
    </div>
  </section>;
}

function Loop({ w }) {
  const l = w.loop;
  return <section className="tm-band is-ink tm-loop" aria-labelledby="khep-vong">
    <div className="tm-motif is-right tm-motif--vong" aria-hidden="true"><div className="tm-motif__y"><div className="tm-ring">
      <Birds colour="kem" className="tm-ring-birds" box={418} />
    </div></div></div>
    <div className="tm-wrap tm-split is-flip">
      <div className="tm-card" role="img" aria-label={l.alt}>
        <span className="tm-rail-turn" aria-hidden="true" />
        <p className="tm-card-head">{w.machine}</p>
        <ol className="tm-card-rows">{w.steps.map((s, i) => <li key={s[0]} data-row={i + 1}>
          {i === 4 && <span className="tm-card-arc" aria-hidden="true" />}
          <span className="tm-card-tick" aria-hidden="true">✓</span><b>{pad2(i + 1)}</b>{s[2]}
        </li>)}</ol>
        <p className="tm-card-last">{l.last}</p>
      </div>
      <div className="tm-text">
        <Heading w={w} pain={l.pain}><h2 id="khep-vong" className="tm-h2">{l.title}</h2></Heading>
        <p className="tm-lead">{l.example}</p>
        <div className="tm-actions">
          <a className="tm-btn is-main" href={from(links.download, 'khep-vong')}><span>{w.hero.main[0]}</span><small>{w.hero.main[1]}</small></a>
        </div>
      </div>
    </div>
  </section>;
}

/* ---------- M11: companies and schools ---------- */

function Orgs({ w }) {
  const o = w.orgs;
  const [tab, setTab] = useState(0);
  const tabs = useRef([]);
  const key = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (tab + d + o.tabs.length) % o.tabs.length;
    setTab(next); tabs.current[next]?.focus();
  };
  const t = o.tabs[tab];
  return <section className="tm-band is-deep tm-orgs" id="cong-ty-truong-hoc" aria-labelledby="orgs-title" data-tab={t.key}>
    <div className="tm-wrap">
      <header className="tm-head tm-orgs-head">
        <Motif kind="rong" head name="rong-ly-muc" widths={[1240, 860, 560]} width="1240" height="495" sizes="min(80vw, 1280px)" mobile={['rong-ly-m-muc', [600], 600, 380]} />
        <Motif kind="kvc" head name="khue-van-cac-muc" widths={[750, 500]} width="750" height="350" sizes="min(61vw, 980px)" />
        <div>
          <p className="tm-eyebrow">{o.eyebrow}</p>
          <Heading w={w} pain={o.pain}><h2 id="orgs-title" className="tm-h2">{o.title}</h2></Heading>
        </div>
        <p className="tm-lead">{o.lead}</p>
      </header>
      <div className="tm-tabs" role="tablist" aria-label={o.eyebrow} onKeyDown={key}>
        {o.tabs.map((x, i) => <button key={x.key} type="button" role="tab" id={`tab-${x.key}`} aria-controls={`panel-${x.key}`}
          aria-selected={i === tab} tabIndex={i === tab ? 0 : -1} ref={(n) => { tabs.current[i] = n; }} onClick={() => setTab(i)}>
          <b>{x.name}</b><span>{x.sub}</span>
        </button>)}
      </div>
      {o.tabs.map((x, i) => <div key={x.key} className="tm-panel-row" role="tabpanel" id={`panel-${x.key}`} aria-labelledby={`tab-${x.key}`} hidden={i !== tab}>
        <div className="tm-media">{x.key === 'truong-hoc' ? <SchoolScene tab={x} /> : <BusinessScene tab={x} />}</div>
        <div className="tm-text">
          <h3 className="tm-h3">{x.title}</h3>
          <ul className="tm-points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="tm-links"><a href={x.link[1]}>{x.link[0]}</a></p>
        </div>
      </div>)}
    </div>
  </section>;
}

/* ---------- M12, M13: very Vietnamese things, news ---------- */

function Viet({ w }) {
  const v = w.viet;
  return <section className="tm-band is-paper tm-viet" aria-labelledby="viet-title">
    <div className="tm-wrap tm-viet-grid">
      <div>
        <Heading w={w} pain={v.pain}><h2 id="viet-title" className="tm-h2">{v.title}</h2></Heading>
        <div className="tm-viet-items">{v.items.map(([title, text, link]) => <div key={title}>
          <h3 className="tm-h3">{title}</h3>
          <p>{text}</p>
          {link && <p className="tm-links"><a href={link[1]}>{link[0]}</a></p>}
        </div>)}</div>
      </div>
      <VietScene v={v} photo={dailyPhoto} />
    </div>
  </section>;
}

function News({ w, lang }) {
  const n = w.news;
  return <section className="tm-band is-ink tm-news" aria-labelledby="news-title">
    <div className="tm-wrap tm-news-grid">
      <div>
        <h2 id="news-title" className="tm-h2">{n.title}</h2>
        <p className="tm-news-release">{n.release}</p>
        <p className="tm-links is-stack"><a href={n.whatsNew[1]}>{n.whatsNew[0]}</a><a href={n.all[1]}>{n.all[0]}</a></p>
      </div>
      <ul className="tm-news-rows">{n.rows.map(([slug, label, title]) => {
        const post = postOf(lang, slug);
        if (!post) return null;
        return <li key={slug}><a href={postPath(post)}>
          <time dateTime={post.date}>{dateText(post.date, lang)}</time><span className="tm-news-label">{label}</span><b>{title}</b><span className="tm-news-go" aria-hidden="true">→</span>
        </a></li>;
      })}</ul>
    </div>
  </section>;
}

/* ---------- M14: before you install ---------- */

function Faq({ w, copied, onCopy }) {
  const f = w.faq;
  const [open, setOpen] = useState(() => new Set([f.items.length - 1]));
  useEffect(() => {
    // "#hoi-5" from the menu or step 05 opens that question and brings it into view
    const fromHash = () => {
      const m = /^#hoi-(\d)$/.exec(window.location.hash);
      if (!m) return;
      const i = Number(m[1]) - 1;
      setOpen((s) => new Set(s).add(i));
      requestAnimationFrame(() => document.getElementById(`hoi-${i + 1}`)?.scrollIntoView({ block: 'start' }));
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);
  const toggle = (i) => setOpen((s) => { const next = new Set(s); if (next.has(i)) next.delete(i); else next.add(i); return next; });
  const commands = { install: installCommand, upgrade: upgradeCommand };
  return <section className="tm-band is-deep tm-faq" id="faq" aria-labelledby="faq-title">
    <Motif kind="dau-rong" side="left" name="dau-rong-muc" widths={[920, 640, 480]} width="920" height="782" sizes="min(62.5vw, 1000px)" />
    <div className="tm-wrap tm-faq-grid">
      <div>
        <h2 id="faq-title" className="tm-h2">{f.title}</h2>
        <p className="tm-links tm-safe"><a href={f.all[1]}>{f.all[0]}</a></p>
      </div>
      <div className="tm-qs">{f.items.map(([q, answer], i) => {
        const isOpen = open.has(i);
        return <div key={q} className={`tm-q${isOpen ? ' is-open' : ''}`} id={`hoi-${i + 1}`}>
          <h3><button type="button" aria-expanded={isOpen} aria-controls={`dap-${i + 1}`} onClick={() => toggle(i)}>
            <span>{q}</span><span className="tm-q-sign" aria-hidden="true">{isOpen ? '−' : '+'}</span>
          </button></h3>
          <div className="tm-a" id={`dap-${i + 1}`} hidden={!isOpen}>
            {answer.map((part, k) => (typeof part === 'string'
              ? <p key={k}>{part}</p>
              : <div key={k} className="tm-cmd"><code>{commands[part.command]}</code>
                  <button type="button" className="tm-btn is-small is-line" onClick={() => onCopy(commands[part.command])}>{copied === commands[part.command] ? f.copied : f.copy}</button>
                </div>))}
          </div>
        </div>;
      })}</div>
    </div>
  </section>;
}

/* ---------- M15: download ---------- */

function Download({ w }) {
  const d = w.download;
  return <section className="tm-band is-ink tm-download" id="download" aria-labelledby="download-title">
    <div className="tm-motif is-right tm-motif--trong" aria-hidden="true"><div className="tm-motif__y"><div className="tm-ring">
      <img src={`${A}/trong-mat-kem-928.webp`} srcSet={srcset('trong-mat-kem', [928, 640, 420])}
        sizes="(max-width: 900px) max(420px, 108vw), min(62.5vw, 1000px)" width="928" height="928" alt="" loading="lazy" decoding="async" />
      <Birds colour="kem" className="tm-ring-birds" />
    </div></div></div>
    <Logo className="tm-logo-disc" />
    <div className="tm-wrap tm-download-in">
      <Heading w={w} pain={d.pain}><h2 id="download-title" className="tm-h2">{d.title[0]}<br />{d.title[1]}</h2></Heading>
      <p className="tm-sub">{d.sub}</p>
      <div className="tm-actions">
        <a className="tm-btn is-main" href={from(links.download, 'download')}><span>{d.cinnamon[0]}</span><small>{d.cinnamon[1]}</small></a>
        <a className="tm-btn is-line" href={from(links.downloadXfce, 'download')}><span>{d.xfce[0]}</span><small>{d.xfce[1]}</small></a>
      </div>
      <p className="tm-tech">
        <span>{d.sha} <a href={links.checksums} {...newTab}>Cinnamon</a> · <a href={links.checksumsXfce} {...newTab}>Xfce</a></span>
        <span>{d.mirror} <a href={from(links.mirrorCinnamon, 'download')}>Cinnamon</a> · <a href={from(links.mirrorXfce, 'download')}>Xfce</a></span>
        <span><a href={links.release} {...newTab}>{d.release}</a></span>
      </p>
      <p className="tm-eyebrow">{d.afterLabel}</p>
      <ol className="tm-after">{d.after.map((x) => <li key={x}>{x}</li>)}</ol>
      <div className="tm-download-foot">
        <details className="tm-compare">
          <summary className="tm-btn is-small is-line">{d.compare} <span aria-hidden="true">▾</span></summary>
          <div className="tm-table-wrap"><table>
            <thead><tr>{d.table.head.map((x, i) => (i ? <th key={x} scope="col">{x}</th> : <td key="blank" />))}</tr></thead>
            <tbody>
              {d.table.rows.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}
              <tr><th scope="row">{d.table.both[0]}</th><td colSpan="2">{d.table.both[1]}</td></tr>
            </tbody>
          </table><p className="tm-caption">{d.table.note}</p></div>
        </details>
        <p className="tm-installed">{d.installed}</p>
      </div>
    </div>
  </section>;
}

/* ---------- M16: lend a hand ---------- */

function Give({ w, lang }) {
  const g = w.give;
  const { status, failed } = useStatus(false);
  const percent = percentOf(status);
  const bank = status && status.bank && status.bank.account ? status.bank : null;
  const full = Boolean(status && status.full);
  const qr = status && !full ? qrUrl(status) : '';
  const money = (n) => `${new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(n)}${lang === 'vi' ? 'đ' : ' VND'}`;
  const [done, setDone] = useState(false);
  const copy = async (value) => {
    try { await navigator.clipboard.writeText(value); setDone(true); window.setTimeout(() => setDone(false), 1600); } catch { /* the text stays selectable */ }
  };
  return <section className="tm-band is-deep tm-give" id="ung-ho" aria-labelledby="give-title">
    <Motif kind="giong" side="left" name="thanh-giong-muc" widths={[1100, 760, 520]} width="1100" height="800" sizes="min(62.5vw, 1000px)" mobile={['thanh-giong-m-muc', [820, 560], 820, 626]} />
    <div className="tm-wrap tm-split">
      <div className="tm-text">
        <h2 id="give-title" className="tm-h2">{g.title}</h2>
        <p className="tm-lead">{g.lead}</p>
        <p className="tm-links is-stack tm-safe">
          <a href={links.unikorn} {...newTab}>{g.clap}</a>
          <span>{g.partner[0]}<a href={g.partner[2]}>{g.partner[1]}</a></span>
        </p>
      </div>
      <div className={`tm-month${failed && !status ? ' is-off' : ''}`}>
        <div className="tm-month-a">
          <p className="tm-eyebrow">{status ? g.month(status.month) : ' '}</p>
          <p className="tm-month-sum"><b>{status ? money(status.total) : ' '}</b>{status && <span> / {money(status.goal)}</span>}</p>
          <div className="tm-month-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(percent, 100)} aria-label={g.progress(percent)}>
            <span style={{ width: `${Math.min(percent, 100)}%` }} />
          </div>
          <p className="tm-caption" role="status">{status ? `${percent}% · ${g.count(status.count)}` : (failed ? g.missing : g.loading)}</p>
          <a className="tm-btn is-small is-line" href="/support/">{g.button}</a>
        </div>
        <div className="tm-month-b">
          {full ? <p className="tm-caption">{g.full}</p> : bank ? <>
            {qr ? <img className="tm-qr" src={qr} alt={g.qrAlt} width="112" height="112" loading="lazy" /> : null}
            <dl>
              <div><dt>{g.account}</dt><dd>{bank.account}</dd></div>
              <div><dt>{g.content}</dt><dd>{messageOf(status)} <button type="button" className="tm-copy" onClick={() => copy(messageOf(status))}>{done ? (lang === 'vi' ? 'Đã chép' : 'Copied') : (lang === 'vi' ? 'Chép' : 'Copy')}</button></dd></div>
            </dl>
            <p className="tm-caption">{g.note}</p>
          </> : <p className="tm-caption">{status || failed ? g.missing : g.loading}</p>}
        </div>
      </div>
    </div>
  </section>;
}
