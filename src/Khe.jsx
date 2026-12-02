import React, { memo, useEffect, useRef, useState } from 'react';
import { kheCopy } from './khe-content.js';
import { Board, curveH, curveV, narrow, reducedMotion } from './boards.js';
import './khe.css';

// The "khế" home page. The CaramOS logo is a starfruit cut across: five points, five seeds.
//   KheOrbit       the hero picture: the starfruit outline with an amber dot running along its edge, and the parts
//                  of CaramOS circling it (links to their sections or pages).
//   KheLabel, Accent  the number and name above a section heading, and the heading's green words.
//   Boards         animated diagrams that open a block, above its screenshot and its points: TypingBoard,
//                  FlowBoard (steps in a line), FanBoard (many → one → many), DriverBoard, ConvertBoard, LabBoard,
//                  and VersionStrip (one square per small update).
// React renders every board in its finished state (search engines, screen readers, reduced motion);
// boards.js animates it in the browser while it is on screen. Boards are memo'd: React never renders them
// again, so the classes and words the animation changes stay as it leaves them.

/* ---------- the starfruit, in viewBox units (points at radius 100) ---------- */
const rot = ([x, y], deg) => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const f = ([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`;
// One point of the logo's star, from the tip to the notch, as a cubic curve; mirrored and turned five times.
const STAR = (() => {
  const tip = [0, -100], c1 = [8, -88], c2 = [26, -62], notch = [26.45, -36.4];
  let d = `M${f(tip)}`;
  for (let k = 0; k < 5; k += 1) {
    const a = 72 * k, b = 72 * (k + 1);
    d += `C${f(rot(c1, a))} ${f(rot(c2, a))} ${f(rot(notch, a))}`;
    d += `C${f(rot([-c2[0], c2[1]], b))} ${f(rot([-c1[0], c1[1]], b))} ${f(rot(tip, b))}`;
  }
  return `${d}Z`;
})();
const SEED = 'M0 -42Q5.5 -26 0 -10Q-5.5 -26 0 -42Z';

const icons = {
  keyboard: <><rect x="2.5" y="6" width="19" height="12" rx="2" /><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M6 13.5h.01M18 13.5h.01M8.5 14.5h7" /></>,
  apps: <><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" /></>,
  printer: <><path d="M7 9V3.5h10V9" /><rect x="3.5" y="9" width="17" height="8" rx="2" /><path d="M7 14h10v6.5H7z" /></>,
  update: <><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></>,
  windows: <><rect x="3.5" y="4.5" width="17" height="13" rx="2" /><path d="M3.5 8.5h17M9 21h6M12 17.5V21" /></>,
  school: <><path d="m2.5 9 9.5-5 9.5 5-9.5 5z" /><path d="M6.5 11.2V16c3.5 2.5 7.5 2.5 11 0v-4.8M21.5 9v5.5" /></>,
  building: <><path d="M4 21V5.5L13 3v18M13 9h7v12M2.5 21h19" /><path d="M7.5 8h2M7.5 12h2M7.5 16h2M16 13h1.5M16 17h1.5" /></>,
  pen: <><path d="M15.5 4.5 19.5 8.5 9 19H5v-4z" /><path d="M13 7l4 4M4 21.5h16" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.8M12 17h.01" /></>,
  power: <><path d="M12 3v8" /><path d="M7.5 6.2a7 7 0 1 0 9 0" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="M15.5 15.5 20 20" /></>,
  download: <><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></>,
  check: <path d="M5 12.5 9.5 17 19 7.5" />,
  camera: <><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  shield: <><path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6z" /><path d="m9 12 2 2 4-5" /></>,
  people: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" /><circle cx="16.5" cy="9.5" r="2.4" /><path d="M15.8 14.3c2.3.1 4 1.6 4.6 4.2" /></>,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></>,
  plug: <><path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0z" /><path d="M12 16.5V21" /></>,
};
export function KheIcon({ name }) {
  return <svg className="khe-icon" viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>;
}

/* ---------- headings ---------- */
// The first accent phrase found in text is shown in green; text without one stays as it is.
export function Accent({ text, lang }) {
  const phrase = kheCopy[lang].accents.find((p) => text.includes(p));
  if (!phrase) return text;
  const at = text.indexOf(phrase);
  return <>{text.slice(0, at)}<em className="accent">{phrase}</em>{text.slice(at + phrase.length)}</>;
}
// The number and the name of a home section, above its heading.
export function KheLabel({ id, lang }) {
  const entry = kheCopy[lang].sections[id];
  if (!entry) return null;
  return <p className="khe-label"><span className="khe-seed" aria-hidden="true" /><span className="khe-label-n">{entry[0]}</span>{entry[1]}</p>;
}

/* ---------- hero: the parts of CaramOS circle the starfruit ---------- */
export function KheOrbit({ lang }) {
  const k = kheCopy[lang];
  const n = k.orbit.length;
  return <nav className="khe-orbit" aria-label={k.orbitLabel}>
    <svg className="khe-fruit" viewBox="-150 -150 300 300" aria-hidden="true">
      <circle className="khe-path" r="146" />
      <path className="khe-glow" d={STAR} />
      <path className="khe-star" d={STAR} />
      <g className="khe-seeds">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={SEED} transform={`rotate(${72 * i})`} />)}</g>
      <circle className="khe-dot" r="4.6">
        <animateMotion dur="14s" repeatCount="indefinite" path={STAR} />
      </circle>
    </svg>
    <ul className="orbit-ring">
      {k.orbit.map(([icon, label, href], index) => {
        const a = (2 * Math.PI * index) / n;
        // The direction of each part, worked out here so no browser needs CSS trigonometry; khe.css sets the radius.
        return <li key={href} style={{ '--x': Math.sin(a).toFixed(4), '--y': Math.cos(a).toFixed(4) }}>
          <a className="orbit-chip" href={href}><KheIcon name={icon} /><span>{label}</span></a>
        </li>;
      })}
    </ul>
  </nav>;
}

/* ---------- boards ---------- */
// Runs setup(board) once in the browser, and stops its animation when the component goes away.
function useBoard(setup) {
  const ref = useRef(null);
  useEffect(() => {
    const board = new Board(ref.current);
    setup(board);
    return () => board.stop();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}
const $ = (root, selector) => root.querySelector(selector);
const $$ = (root, selector) => [...root.querySelectorAll(selector)];

/* Telex keys, Lotus, the word on screen */
const TELEX = [
  ['tieengs', ['t', 'ti', 'tie', 'tiê', 'tiên', 'tiêng', 'tiếng']],
  ['Vieetj', ['V', 'Vi', 'Vie', 'Viê', 'Viêt', 'Việt']],
  ['deex', ['d', 'de', 'dê', 'dễ']],
  ['gox', ['g', 'go', 'gõ']],
];
export const TypingBoard = memo(function TypingBoard({ lang }) {
  const c = kheCopy[lang].typing;
  const ref = useBoard((board) => {
    const el = board.el;
    const keys = $(el, '.keys'), lotus = $(el, '.node-lotus'), field = $(el, '.tp-field');
    const done = $(field, '.done'), pre = $(field, '.pre');
    board.watch(() => {
      const v = narrow();
      board.wire('in', v ? curveV(board.pt(keys, 'b'), board.pt(lotus, 't')) : curveH(board.pt(keys, 'r'), board.pt(lotus, 'l')));
      board.wire('out', v ? curveV(board.pt(lotus, 'b'), board.pt(field, 't')) : curveH(board.pt(lotus, 'r'), board.pt(field, 'l')));
    });
    if (reducedMotion()) return;
    const dot = board.dot();
    const showKeys = (word) => keys.replaceChildren(...[...word].map((letter) => Object.assign(document.createElement('kbd'), { className: 'key', textContent: letter })));
    board.loop(async () => {
      done.textContent = '';
      pre.textContent = '';
      for (const [word, stages] of TELEX) {
        showKeys(word);
        const caps = $$(keys, '.key');
        await board.wait(350);
        for (let i = 0; i < caps.length; i += 1) {
          caps[i].classList.add('is-down');
          await board.hot('in', board.run(dot, 'in', 300));
          lotus.classList.add('is-busy');
          await board.hot('out', board.run(dot, 'out', 300));
          lotus.classList.remove('is-busy');
          pre.textContent = stages[i];
          caps[i].classList.remove('is-down');
          caps[i].classList.add('is-used');
          dot.style.opacity = 0;
          await board.wait(110);
        }
        await board.wait(500);
        done.textContent += `${stages.at(-1)} `;
        pre.textContent = '';
      }
      await board.wait(2600);
    });
  });
  return <div className="board typing-board" ref={ref} role="img" aria-label={c.aria}>
    <svg className="wires" aria-hidden="true" />
    <div className="tp-keys">
      <p className="b-label">{c.youType}</p>
      <div className="keys" translate="no">{[...'gox'].map((letter) => <kbd key={letter} className="key is-used">{letter}</kbd>)}</div>
      <p className="b-hint">{c.switchHint}</p>
    </div>
    <div className="node node-lotus">
      <span className="node-k">{c.method}</span>
      <strong translate="no">Lotus</strong>
      <span className="node-sub">{c.style}</span>
    </div>
    <div className="tp-out">
      <p className="b-label">{c.onScreen}</p>
      <p className="tp-field" translate="no"><span className="done">tiếng Việt dễ </span><span className="pre">gõ</span><span className="caret" /></p>
      <p className="b-hint">{c.preedit}</p>
    </div>
  </div>;
});

/* Steps in a line: a dot walks them, takes the detour every other round, and comes back along the loop. */
export const FlowBoard = memo(function FlowBoard({ data, latest }) {
  const n = data.steps.length;
  const ref = useBoard((board) => {
    const el = board.el;
    const steps = $$(el, '.step'), tiles = steps.map((s) => $(s, '.tile')), hold = $(el, '.hold');
    const lastSub = $(steps[n - 1], '.step-sub'), lastText = lastSub.textContent;
    const d = data.detour;
    board.watch(() => {
      const keep = new Set();
      const v = narrow();
      for (let i = 0; i < n - 1; i += 1) {
        keep.add(`m${i}`);
        board.wire(`m${i}`, v ? curveV(board.pt(tiles[i], 'b'), board.pt(tiles[i + 1], 't')) : curveH(board.pt(tiles[i], 'r'), board.pt(tiles[i + 1], 'l')));
      }
      if (!v && d) {
        keep.add('up').add('down');
        // the detour rises from the line into the bottom of its box and comes back down
        const a = board.pt(tiles[d.after], 'r'), z = board.pt(tiles[d.after + 1], 'l'), hb = board.pt(hold, 'b');
        const half = hold.getBoundingClientRect().width / 2;
        const b1 = { x: hb.x - half + 32, y: hb.y }, b2 = { x: hb.x + half - 32, y: hb.y };
        board.wire('up', `M${a.x} ${a.y}C${a.x + 40} ${a.y} ${b1.x} ${b1.y + 40} ${b1.x} ${b1.y}`, 'dash');
        board.wire('down', `M${b2.x} ${b2.y}C${b2.x} ${b2.y + 40} ${z.x - 40} ${z.y} ${z.x} ${z.y}`, 'dash');
      }
      if (!v && data.loop) {
        ['loop', 'chev1', 'chev2'].forEach((key) => keep.add(key));
        // the way back: right of the last tile, under the steps, and up into the first tile
        const from = board.pt(tiles[n - 1], 'r'), to = board.pt(tiles[0], 'l');
        const bottom = Math.max(...steps.map((s) => board.pt(s, 'b').y)) + 26, r = 16;
        const xr = from.x + 30, xl = to.x - 30;
        board.wire('loop', `M${from.x} ${from.y}H${xr - r}Q${xr} ${from.y} ${xr} ${from.y + r}V${bottom - r}Q${xr} ${bottom} ${xr - r} ${bottom}H${xl + r}Q${xl} ${bottom} ${xl} ${bottom - r}V${to.y + r}Q${xl} ${to.y} ${xl + r} ${to.y}H${to.x}`, 'dash');
        const mx = (xl + xr) / 2, my = (to.y + bottom) / 2;
        board.wire('chev1', `M${mx + 5} ${bottom - 6}L${mx - 1} ${bottom}L${mx + 5} ${bottom + 6}`, 'chev');
        board.wire('chev2', `M${xl - 6} ${my + 5}L${xl} ${my - 1}L${xl + 6} ${my + 5}`, 'chev');
      }
      board.keep(keep);
    });
    if (reducedMotion()) return;
    const dot = board.dot();
    const on = (i, yes) => steps[i].classList.toggle('is-on', yes);
    let round = 0;
    board.loop(async () => {
      round += 1;
      on(0, true);
      await board.wait(700);
      for (let i = 0; i < n - 1; i += 1) {
        on(i, false);
        if (d && i === d.after && round % 2 === 0) {
          if (board.wires.has('up')) await board.hot('up', board.run(dot, 'up', 800));
          hold.classList.add('is-on');
          await board.wait(1600);
          hold.classList.remove('is-on');
          if (board.wires.has('down')) await board.hot('down', board.run(dot, 'down', 800));
          else await board.hot(`m${i}`, board.run(dot, `m${i}`, 900));
        } else {
          await board.hot(`m${i}`, board.run(dot, `m${i}`, 900));
        }
        on(i + 1, true);
        await board.wait(i === n - 2 ? 300 : 800);
      }
      if (data.end) lastSub.textContent = data.end(latest);
      await board.wait(1800);
      lastSub.textContent = lastText;
      on(n - 1, false);
      if (board.wires.has('loop')) await board.run(dot, 'loop', 2400);
      dot.style.opacity = 0;
      await board.wait(600);
    });
  });
  return <div className={`board flow-board${data.detour ? ' has-detour' : ''}${data.loop ? ' has-loop' : ''}`} ref={ref} role="img" aria-label={data.aria}
    style={{ '--n': n, ...(data.detour ? { '--k': (data.detour.after + 1) / n } : {}) }}>
    <svg className="wires" aria-hidden="true" />
    {data.detour && <div className="hold"><strong>{data.detour.title}</strong><span>{data.detour.text}</span></div>}
    <ol className="steps-row">
      {data.steps.map(([icon, title, sub], index) => <li key={title} className="step">
        <span className="tile"><KheIcon name={icon} /></span>
        <span className="step-n">{String(index + 1).padStart(2, '0')}</span>
        <strong>{title}</strong>
        <span className="step-sub">{sub}</span>
      </li>)}
    </ol>
    {data.loop && <p className="loop-label">{data.loop}</p>}
  </div>;
});

/* Many → one → many. from items are strings or [title, small text]. */
export const FanBoard = memo(function FanBoard({ data, from: fromItems, to: toItems }) {
  const from = fromItems || data.from, to = toItems || data.to;
  const ref = useBoard((board) => {
    const el = board.el;
    const srcs = $$(el, '.srcs li'), dsts = $$(el, '.dsts li'), hub = $(el, '.node-hub');
    const srcList = $(el, '.srcs'), dstList = $(el, '.dsts');
    board.watch(() => {
      const keep = new Set();
      if (narrow()) {
        keep.add('in').add('out');
        board.wire('in', curveV(board.pt(srcList, 'b'), board.pt(hub, 't')));
        board.wire('out', curveV(board.pt(hub, 'b'), board.pt(dstList, 't')));
      } else {
        srcs.forEach((li, i) => { keep.add(`in${i}`); board.wire(`in${i}`, curveH(board.pt(li, 'r'), board.pt(hub, 'l'))); });
        dsts.forEach((li, i) => { keep.add(`out${i}`); board.wire(`out${i}`, curveH(board.pt(hub, 'r'), { x: board.pt(li, 'l').x - 12, y: board.pt(li).y })); });
      }
      board.keep(keep);
    });
    if (reducedMotion()) return;
    const dots = dsts.map(() => board.dot());
    const mark = (li, text) => { li.classList.toggle('is-done', Boolean(text)); $(li, 'em').textContent = text || data.waiting; };
    const label = (i) => (Array.isArray(from[i]) ? from[i][0] : from[i]);
    board.loop(async () => {
      dsts.forEach((li) => mark(li, ''));
      await board.wait(900);
      for (let i = 0; i < srcs.length; i += 1) {
        const v = narrow();
        const targets = data.mode === 'broadcast' ? dsts.map((_, j) => j) : [data.mode === 'converge' ? 0 : i % dsts.length];
        srcs[i].classList.add('is-on');
        await board.hot(v ? 'in' : `in${i}`, board.run(dots[0], v ? 'in' : `in${i}`, 650));
        dots[0].style.opacity = 0;
        hub.classList.add('is-busy');
        await board.wait(180);
        hub.classList.remove('is-busy');
        await Promise.all(targets.map(async (j, k) => {
          const key = v ? 'out' : `out${j}`;
          if (v && k > 0) return;
          await board.hot(key, board.run(dots[k], key, 650));
          dots[k].style.opacity = 0;
        }));
        srcs[i].classList.remove('is-on');
        targets.forEach((j) => mark(dsts[j], data.done(label(i))));
        await board.wait(data.mode === 'pair' ? 200 : 700);
      }
      await board.wait(3000);
    });
  });
  const last = Array.isArray(from.at(-1)) ? from.at(-1)[0] : from.at(-1);
  return <div className={`board fan-board is-${data.mode}`} ref={ref} role="img" aria-label={data.aria}>
    <svg className="wires" aria-hidden="true" />
    <div className="fan-col">
      <p className="b-label">{data.fromLabel}</p>
      <ul className="srcs">{from.map((item) => (Array.isArray(item)
        ? <li key={item[0]}><strong>{item[0]}</strong><span>{item[1]}</span></li>
        : <li key={item}>{item}</li>))}</ul>
    </div>
    <div className="node node-hub">
      <strong>{data.hub[0]}</strong>
      <span className="node-sub">{data.hub[1]}</span>
    </div>
    <div className="fan-col">
      <p className="b-label">{data.toLabel}</p>
      <ul className="dsts">{to.map((item, i) => <li key={item} className="is-done"><span>{item}</span>
        <em>{data.done(data.mode === 'pair' ? (Array.isArray(from[i]) ? from[i][0] : from[i]) : last)}</em></li>)}</ul>
    </div>
  </div>;
});

/* Driver Check, drawn: the list is scanned, then each driver installs. */
export const DriverBoard = memo(function DriverBoard({ lang }) {
  const c = kheCopy[lang].driver;
  const ref = useBoard((board) => {
    const el = board.el;
    const win = $(el, '.win'), scan = $(el, '.scan'), list = $(el, '.devs');
    const devs = $$(el, '.devs li'), todos = $$(el, '.todo');
    const reset = () => {
      devs.forEach((li, i) => { li.classList.add('is-wait'); if (i < todos.length) { const em = $(li, 'em'); em.className = 'st-need'; em.textContent = c.need; } });
      todos.forEach((t, i) => { t.classList.remove('is-done'); const b = $(t, '.mini'); b.className = 'mini'; b.textContent = c.todos[i][2]; b.style.setProperty('--p', 0); $(t, '.todo-note').textContent = c.todos[i][1]; });
    };
    if (reducedMotion()) return;
    board.loop(async () => {
      reset();
      await board.wait(700);
      const w = win.getBoundingClientRect(), r = list.getBoundingClientRect();
      const y0 = r.top - w.top, y1 = r.bottom - w.top;
      const mids = devs.map((li) => { const b = li.getBoundingClientRect(); return b.top - w.top + b.height / 2; });
      scan.style.opacity = 1;
      for (let k = 0; k <= 36; k += 1) {
        const y = y0 + ((y1 - y0) * k) / 36;
        scan.style.transform = `translateY(${y}px)`;
        devs.forEach((li, i) => { if (mids[i] <= y) li.classList.remove('is-wait'); });
        await board.wait(32);
      }
      devs.forEach((li) => li.classList.remove('is-wait'));
      scan.style.opacity = 0;
      await board.wait(900);
      for (let i = 0; i < todos.length; i += 1) {
        const b = $(todos[i], '.mini');
        b.classList.add('is-busy');
        b.textContent = c.busy;
        for (let p = 0; p <= 25; p += 1) { b.style.setProperty('--p', p / 25); await board.wait(55); }
        b.classList.remove('is-busy');
        b.style.setProperty('--p', 0);
        b.classList.add('is-done');
        b.textContent = c.doneButton;
        todos[i].classList.add('is-done');
        $(todos[i], '.todo-note').textContent = c.doneNote;
        const em = $(devs[i], 'em');
        em.className = 'st-ok';
        em.textContent = c.ok;
        await board.wait(700);
      }
      await board.wait(3600);
    });
  });
  return <div className="board driver-board" ref={ref} role="img" aria-label={c.aria}>
    <div className="win">
      <div className="win-bar"><KheIcon name="chip" /><span>{c.window}</span></div>
      <div className="win-body">
        <p className="win-h">{c.todoTitle}</p>
        {c.todos.map(([name, note, action]) => <div key={name} className="todo"><div><strong>{name}</strong><span className="todo-note">{note}</span></div><span className="mini">{action}</span></div>)}
        <p className="win-h">{c.listTitle}</p>
        <ul className="devs">{c.devices.map((name, i) => <li key={name}><span>{name}</span><em className={i < c.todos.length ? 'st-need' : 'st-ok'}>{i < c.todos.length ? c.need : c.ok}</em></li>)}</ul>
      </div>
      <span className="scan" aria-hidden="true" />
    </div>
  </div>;
});

/* An old .VnTime document becomes Unicode: the dot carries the text through the right-click command. */
export const ConvertBoard = memo(function ConvertBoard({ lang }) {
  const c = kheCopy[lang].convert;
  const ref = useBoard((board) => {
    const el = board.el;
    const oldDoc = $(el, '.doc-old'), action = $(el, '.node-convert'), newDoc = $(el, '.doc-new'), text = $(newDoc, '.doc-text');
    board.watch(() => {
      const v = narrow();
      board.wire('in', v ? curveV(board.pt(oldDoc, 'b'), board.pt(action, 't')) : curveH(board.pt(oldDoc, 'r'), board.pt(action, 'l')));
      board.wire('out', v ? curveV(board.pt(action, 'b'), board.pt(newDoc, 't')) : curveH(board.pt(action, 'r'), board.pt(newDoc, 'l')));
    });
    if (reducedMotion()) return;
    const dot = board.dot();
    board.loop(async () => {
      text.textContent = ' ';
      newDoc.classList.add('is-empty');
      await board.wait(900);
      oldDoc.classList.add('is-on');
      await board.hot('in', board.run(dot, 'in', 800));
      oldDoc.classList.remove('is-on');
      action.classList.add('is-busy');
      await board.wait(500);
      action.classList.remove('is-busy');
      await board.hot('out', board.run(dot, 'out', 800));
      dot.style.opacity = 0;
      newDoc.classList.remove('is-empty');
      for (let i = 1; i <= c.newText.length; i += 1) { text.textContent = c.newText.slice(0, i); await board.wait(55); }
      await board.wait(3200);
    });
  });
  return <div className="board convert-board" ref={ref} role="img" aria-label={c.aria}>
    <svg className="wires" aria-hidden="true" />
    <div className="doc doc-old"><p className="b-label">{c.oldLabel}</p><p className="doc-text" translate="no">{c.oldText}</p></div>
    <div className="node node-convert"><strong>{c.action[0]}</strong><span className="node-sub">{c.action[1]}</span></div>
    <div className="doc doc-new"><p className="b-label">{c.newLabel}</p><p className="doc-text" translate="no">{c.newText}</p><p className="b-hint">{c.keep}</p></div>
  </div>;
});

/* The computer lab: one teacher, twelve pupils */
const PUPILS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
export const LabBoard = memo(function LabBoard({ lang }) {
  const c = kheCopy[lang].lab;
  const ref = useBoard((board) => {
    const el = board.el;
    const teacher = $(el, '.teacher'), note = $(el, '.lab-board-note');
    const acts = $$(el, '.t-act'), pupils = $$(el, '.pupil'), screens = pupils.map((p) => $(p, '.pupil-screen'));
    // One line per row of screens (per column on a phone); the dot runs behind the screens and lights each one.
    const lanes = () => {
      const v = narrow(), cols = v ? 4 : 6, rows = 12 / cols;
      const range = (count) => Array.from({ length: count }, (_, i) => i);
      return { v, groups: v ? range(cols).map((col) => range(rows).map((row) => row * cols + col)) : range(rows).map((row) => range(cols).map((col) => row * cols + col)) };
    };
    board.watch(() => {
      const { v, groups } = lanes(), keep = new Set();
      groups.forEach((group, i) => {
        keep.add(`l${i}`);
        const first = board.pt(screens[group[0]], v ? 't' : 'l'), last = board.pt(screens[group.at(-1)], v ? 'b' : 'r');
        const from = board.pt(teacher, v ? 'b' : 'r');
        const lead = v ? { x: first.x, y: first.y - 12 } : { x: first.x - 12, y: first.y };
        board.wire(`l${i}`, (v ? curveV(from, lead) : curveH(from, lead)) + (v ? `V${last.y}` : `H${last.x}`));
      });
      board.keep(keep);
    });
    if (reducedMotion()) return;
    const dots = [0, 1, 2, 3].map(() => board.dot(4));
    const set = (cls) => pupils.forEach((p) => { p.classList.remove('is-demo', 'is-lock', 'is-lost'); if (cls) p.classList.add(cls); });
    const act = (name) => acts.forEach((a) => a.classList.toggle('is-on', a.dataset.act === name));
    const wave = async (cls, only) => {
      const { v, groups } = lanes();
      await Promise.all(groups.map(async (group, i) => {
        if (only !== undefined && !group.includes(only)) return;
        await board.wait(i * 140);
        await board.hot(`l${i}`, board.run(dots[i], `l${i}`, 1500, (p) => {
          group.forEach((idx) => {
            if (only !== undefined && idx !== only) return;
            const centre = board.pt(screens[idx]);
            if ((v ? p.y >= centre.y : p.x >= centre.x) && !pupils[idx].classList.contains(cls)) {
              pupils[idx].classList.remove('is-demo', 'is-lock', 'is-lost');
              pupils[idx].classList.add(cls);
            }
          });
        }));
        dots[i].style.opacity = 0;
      }));
    };
    board.loop(async () => {
      set(null); act(null); note.textContent = ' ';
      await board.wait(900);
      act('demo'); note.textContent = c.notes.demo;
      await wave('is-demo');
      await board.wait(2400);
      act('lock'); note.textContent = c.notes.lock;
      await wave('is-lock');
      await board.wait(1800);
      const lost = pupils[6], label = $(lost, 'span');
      lost.classList.remove('is-lock'); lost.classList.add('is-lost');
      label.textContent = c.newIp;
      note.textContent = c.notes.ip(c.pupil(PUPILS[6]));
      await board.wait(2000);
      await wave('is-lock', 6);
      label.textContent = c.pupil(PUPILS[6]);
      await board.wait(2400);
    });
  });
  return <div className="board lab-board" ref={ref} role="img" aria-label={c.aria}>
    <svg className="wires" aria-hidden="true" />
    <div className="teacher">
      <div className="teacher-screen"><i /><i /><i /></div>
      <strong>{c.teacher}</strong>
      <div className="t-acts"><span className="t-act is-on" data-act="demo">{c.demo}</span><span className="t-act" data-act="lock">{c.lock}</span></div>
    </div>
    <div className="pupils">{PUPILS.map((n) => <div key={n} className="pupil is-demo"><div className="pupil-screen"><i /><i /><i /></div><span>{c.pupil(n)}</span></div>)}</div>
    <p className="lab-board-note">{c.notes.demo}</p>
  </div>;
});

// The small updates since the ISO version, from the release notes: one square each, the newest picked.
export function VersionStrip({ lang, base, notes }) {
  const c = kheCopy[lang].versions;
  const small = notes.filter(([version]) => version.startsWith(`${base}.`)).reverse();
  const [picked, setPicked] = useState(small.length - 1);
  if (!small.length) return null;
  const [version, title] = small[picked];
  return <div className="versions">
    <div className="versions-head">
      <p className="versions-big">{small.length}</p>
      <p className="versions-cap">{c.caption(small.length, base)}</p>
    </div>
    <div className="versions-grid" role="group" aria-label={c.label}>
      {small.map(([v], index) => <button key={v} type="button" className="version" aria-pressed={index === picked} aria-label={`CaramOS ${v}`} onClick={() => setPicked(index)}>.{v.slice(base.length + 1)}</button>)}
    </div>
    <div className="versions-card" aria-live="polite">
      <p className="versions-no">CaramOS {version}</p>
      <p className="versions-title">{title}</p>
    </div>
  </div>;
}
