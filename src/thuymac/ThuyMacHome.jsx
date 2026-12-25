// The home page in the ink-wash (thủy mặc) style; the header and footer are App.jsx's Header and Footer. After the hero
// and the partners, one band per part of CaramOS, each with a real screenshot and a link to its own page (owner,
// 21/12/2026), then Vietnam on the desktop, news, the last worries before installing, download, lend a hand.
// Copy: tm-content.js. Motion (stage, drum, lamp): motion.js.
import React, { useEffect, useRef, useState } from 'react';
import { links, installCommand, upgradeCommand, dailyPhoto, copy } from '../content.js';
import { unikornBadges, newTab, from, Partners } from '../App.jsx';
import { postOf, postPath, dateText } from '../news.js';
import { useStatus, percentOf, messageOf, qrUrl, DongHanhHero } from '../DongHanh.jsx';
import { Khe } from './Khe.jsx';
import { movedHash } from './moved.js';
import { tm } from './tm-content.js';
import { CONVERT, convertPaths, oneLine } from '../convert-content.js';
import { VietScene } from './Scenes.jsx';
import { attachStage, attachDrum, attachLamp } from './motion.js';
import './thuymac.css';

const A = '/assets/thuymac';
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
    return attachLamp(el);
  }, []);
  return <main id="main" className="tm" ref={main}>
    <Intro w={w} lang={lang} />
    {/* the partners strip right under the hero, as on the old home page (owner, 10/12) */}
    <div className="tm-partners"><Partners t={copy[lang]} /></div>
    <Looks w={w} items={copy[lang].lookGallery} />
    {(lang === 'en' ? PARTS_EN : PARTS).map((part) => <Part key={part.key} part={part} w={w} />)}
    <Viet w={w} />
    <News w={w} lang={lang} />
    <Faq w={w} copied={copied} onCopy={onCopy} />
    <Download w={w} lang={lang} copied={copied} onCopy={onCopy} />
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
          <a className="tm-btn is-line" href="#giao-dien">{h.how}</a>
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
      {/* not in English: its QR is a Vietnamese bank transfer (owner, 22/12/2026: that page is for Linux users anywhere) */}
      {lang === 'vi' && <div className="tm-dh"><DongHanhHero lang={lang} /></div>}
    </div>
  </section>;
}

/* ---------- M3: how it works ---------- */

const NODES = [440, 588, 736, 884, 1060, 1196];
const LINE_Y = 160;
const IN_Y = [120, 222, 266];
const WAY = `M 168 ${IN_Y[0]} L 330 ${IN_Y[0]} C 372 ${IN_Y[0]}, 372 ${LINE_Y}, 404 ${LINE_Y} L ${NODES[0] - 22} ${LINE_Y}`;
const ARC = `M ${NODES[5]} 262 C ${NODES[5]} 330, ${NODES[4]} 330, ${NODES[4]} 262`;

// Heading and Pain: the hero keeps its struck-through line.
function Pain({ w, text }) {
  return <p className="tm-pain"><span className="visually-hidden">{w.painLabel}</span><s>{text}</s></p>;
}
function Heading({ w, pain, children }) {
  return <div className="tm-heading">{children}<Pain w={w} text={pain} /></div>;
}

/* ---------- the parts of CaramOS ---------- */

// Under the partners: three looks at once, CaramOS's own large (owner, 22/12/2026); the rest are on /caramos-looks/.
// #giao-dien is where the hero's second button goes. [id in copy.lookGallery, dark]
const LOOKS = [['caramos', true], ['windows', false], ['macos', false]];
function Looks({ w, items }) {
  const p = w.parts.looks;
  return <section className="tm-band is-paper tm-looks" id="giao-dien" aria-labelledby="looks-title">
    <div className="tm-wrap">
      <header className="tm-head tm-looks-head">
        <Motif kind="thuyen" head name="thuyen-dong-son-muc" widths={[1193, 800, 520]} width="1193" height="404" sizes="min(62.5vw, 1000px)" />
        <div>
          <p className="tm-eyebrow">{p.name}</p>
          <h2 id="looks-title" className="tm-h2">{p.title}</h2>
        </div>
        <div>
          <p className="tm-lead">{p.lead}</p>
          <More w={w} part={p} />
        </div>
      </header>
      <div className="tm-look-trio">{LOOKS.map(([id, dark]) => {
        const [, name, , darkShot, lightShot] = items.find((item) => item[0] === id);
        const [src, alt, width, height, small] = dark ? darkShot : lightShot;
        return <figure key={id}>
          <img src={src} srcSet={`${small} 800w, ${src} 1600w`} sizes={id === LOOKS[0][0] ? '(max-width: 900px) 100vw, 820px' : '(max-width: 900px) 50vw, 410px'}
            alt={alt} width={width} height={height} loading="lazy" decoding="async" />
          <figcaption>{name}</figcaption>
        </figure>;
      })}</div>
    </div>
  </section>;
}

// key: the words in tm-content.js parts; id: the anchor; tone: the band's ground; flip: the picture on the left.
const PARTS = [
  { key: 'apps', id: 'app-center', tone: 'ink', flip: true },
  { key: 'help', id: 'ho-tro', tone: 'paper', motif: 'nguoi' },
  { key: 'drivers', id: 'driver', tone: 'deep', flip: true },
  { key: 'typing', id: 'go-tieng-viet', tone: 'paper', motif: 'sen' },
  { key: 'printer', id: 'may-in', tone: 'deep', flip: true },
  { key: 'update', id: 'cap-nhat', tone: 'ink', motif: 'vong' },
  { key: 'business', id: 'doanh-nghiep', tone: 'deep', flip: true, motif: 'rong' },
  { key: 'school', id: 'truong-hoc', tone: 'paper', motif: 'kvc' },
  { key: 'signing', id: 'chu-ky-so', tone: 'ink', flip: true },
];
const PARTS_EN = [
  { key: 'apps', id: 'app-center', tone: 'ink', flip: true },
  { key: 'light', id: 'xfce', tone: 'paper', motif: 'nguoi' },
  { key: 'drivers', id: 'driver', tone: 'deep', flip: true },
  { key: 'update', id: 'cap-nhat', tone: 'ink', motif: 'vong' },
  { key: 'school', id: 'truong-hoc', tone: 'paper', flip: true, motif: 'kvc' },
  { key: 'help', id: 'ho-tro', tone: 'deep' },
];
const MOTIFS = {
  sen: <Motif kind="sen" side="left" name="hoa-sen-muc" widths={[710, 480]} width="710" height="659" sizes="min(57vw, 900px)" />,
  nguoi: <Motif kind="nguoi" side="left" name="doan-nguoi-muc" widths={[1264, 860, 560]} width="1264" height="383" sizes="min(69vw, 1100px)" mobile={['doan-nguoi-m-muc', [630], 630, 383]} />,
  vong: <div className="tm-motif is-right tm-motif--vong" aria-hidden="true"><div className="tm-motif__y"><div className="tm-ring"><Birds colour="kem" className="tm-ring-birds" box={418} /></div></div></div>,
  rong: <Motif kind="rong" head name="rong-ly-muc" widths={[1240, 860, 560]} width="1240" height="495" sizes="min(80vw, 1280px)" mobile={['rong-ly-m-muc', [600], 600, 380]} />,
  kvc: <Motif kind="kvc" head name="khue-van-cac-muc" widths={[750, 500]} width="750" height="350" sizes="min(61vw, 980px)" />,
};

const SHOT = { width: 1600, height: 1000 };

function More({ w, part }) {
  return <p className="tm-links"><a href={part.link}>{part.linkText || w.more}{!part.linkText && <span className="visually-hidden">: {part.name}</span>} <span aria-hidden="true">→</span></a></p>;
}

function Part({ part, w }) {
  const p = w.parts[part.key];
  const [file, alt] = p.image;
  const title = `${part.id}-title`;
  return <section className={`tm-band is-${part.tone} tm-part`} id={part.id} aria-labelledby={title}>
    {part.motif && MOTIFS[part.motif]}
    <div className={`tm-wrap tm-split${part.flip ? ' is-flip' : ''}`}>
      <div className="tm-text">
        <p className="tm-eyebrow">{p.name}</p>
        <h2 id={title} className="tm-h2">{p.title}</h2>
        <p className="tm-lead">{p.lead}</p>
        <More w={w} part={p} />
      </div>
      <figure className="tm-media tm-shot"><img src={`/assets/shots/${file}.webp`} srcSet={`/assets/shots/${file}-800w.webp 800w, /assets/shots/${file}.webp 1600w`}
        sizes="(max-width: 900px) 100vw, 800px" alt={alt} {...SHOT} loading="lazy" decoding="async" /></figure>
    </div>
  </section>;
}

/* ---------- M12, M13: very Vietnamese things, news ---------- */

function Viet({ w }) {
  const v = w.viet;
  return <section className="tm-band is-paper tm-viet" aria-labelledby="viet-title">
    <div className="tm-wrap tm-viet-grid">
      <div>
        <h2 id="viet-title" className="tm-h2">{v.title}</h2>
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

function Download({ w, lang, copied, onCopy }) {
  const d = w.download;
  return <section className="tm-band is-ink tm-download" id="download" aria-labelledby="download-title">
    <div className="tm-motif is-right tm-motif--trong" aria-hidden="true"><div className="tm-motif__y"><div className="tm-ring">
      <img src={`${A}/trong-mat-kem-928.webp`} srcSet={srcset('trong-mat-kem', [928, 640, 420])}
        sizes="(max-width: 900px) max(420px, 108vw), min(62.5vw, 1000px)" width="928" height="928" alt="" loading="lazy" decoding="async" />
      <Birds colour="kem" className="tm-ring-birds" />
    </div></div></div>
    <Logo className="tm-logo-disc" />
    <div className="tm-wrap tm-download-in">
      <h2 id="download-title" className="tm-h2">{d.title[0]}<br />{d.title[1]}</h2>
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
      {d.careful && <p className="tm-careful"><strong>{d.careful[0]}</strong> {d.careful[1]}</p>}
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
        {CONVERT === 'open' && <>
          <p className="tm-installed"><a href={convertPaths[lang]}>{d.mint[0]}</a> {d.mint[1]}</p>
          <div className="tm-cmd"><code>{oneLine}</code>
            <button type="button" className="tm-btn is-small is-line" onClick={() => onCopy(oneLine)}>{copied === oneLine ? w.faq.copied : w.faq.copy}</button>
          </div>
        </>}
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
          {g.ways ? <>
            <a href={links.repo} {...newTab}>{g.star[0]}</a>
            <a href={links.issues} {...newTab}>{g.report[0]}</a>
          </> : <a href={links.unikorn} {...newTab}>{g.clap}</a>}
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
          <a className="tm-btn is-small is-line" href="/support/">{g.ways ? g.ways[0] : g.button}</a>
        </div>
        {!g.ways && <div className="tm-month-b">
          {full ? <p className="tm-caption">{g.full}</p> : bank ? <>
            {qr ? <img className="tm-qr" src={qr} alt={g.qrAlt} width="112" height="112" loading="lazy" /> : null}
            <dl>
              <div><dt>{g.account}</dt><dd>{bank.account}</dd></div>
              <div><dt>{g.content}</dt><dd>{messageOf(status)} <button type="button" className="tm-copy" onClick={() => copy(messageOf(status))}>{done ? (lang === 'vi' ? 'Đã chép' : 'Copied') : (lang === 'vi' ? 'Chép' : 'Copy')}</button></dd></div>
            </dl>
            <p className="tm-caption">{g.note}</p>
          </> : <p className="tm-caption">{status || failed ? g.missing : g.loading}</p>}
        </div>}
      </div>
    </div>
  </section>;
}
