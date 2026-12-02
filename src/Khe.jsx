import React, { memo, useEffect, useRef, useState } from 'react';
import { kheCopy } from './khe-content.js';
import { Board, curveH, curveV, narrow, reducedMotion } from './boards.js';
import './khe.css';

// The "khế" pieces of the home page. The CaramOS logo is a starfruit cut across: five points, five seeds.
//   KheOrbit     the hero picture: the starfruit, with the parts of CaramOS circling it (links to their sections).
//   TypingBoard, UpdateBoard, MoveBoard, LabBoard: animated diagrams that sit beside the screenshots of the same
//                feature. React renders their finished state (for search engines, screen readers and reduced
//                motion); boards.js animates them in the browser. They are memo'd: React never renders them again,
//                so the classes and words the animation changes stay as it leaves them.

/* ---------- the starfruit, in viewBox units (points at radius 100) ---------- */
const rot = ([x, y], deg) => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const f = ([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`;
// One point of the logo's star: from the tip down to the notch between two points, as a cubic curve, mirrored for
// the other side and turned five times.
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

function Starfruit({ className }) {
  return <svg className={className} viewBox="-130 -130 260 260" aria-hidden="true">
    <circle className="khe-disc" r="128" />
    <circle className="khe-track" r="118" />
    <path className="khe-star" d={STAR} />
    <g className="khe-seeds">{[0, 1, 2, 3, 4].map((k) => <path key={k} d={SEED} transform={`rotate(${72 * k})`} />)}</g>
  </svg>;
}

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
  power: <><path d="M12 3v8" /><path d="M7.5 6.2a7 7 0 1 0 9 0" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="M15.5 15.5 20 20" /></>,
  download: <><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></>,
  check: <path d="M5 12.5 9.5 17 19 7.5" />,
};
function Icon({ name }) {
  return <svg className="khe-icon" viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>;
}

/* ---------- hero: the parts of CaramOS circle the starfruit ---------- */
export function KheOrbit({ lang }) {
  const k = kheCopy[lang];
  const n = k.orbit.length;
  return <nav className="khe-orbit" aria-label={k.orbitLabel}>
    <span className="orbit-path" aria-hidden="true" />
    <div className="khe-core">
      <Starfruit className="khe-fruit" />
      <span className="khe-runner" aria-hidden="true"><i /></span>
    </div>
    <ul className="orbit-ring">
      {k.orbit.map(([icon, label, href], index) => <li key={href} style={{ '--a': `${(360 / n) * index}deg` }}>
        <a className="orbit-chip" href={href}><Icon name={icon} /><span>{label}</span></a>
      </li>)}
    </ul>
  </nav>;
}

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

/* ---------- Telex keys, Lotus, the word on screen ---------- */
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
    const done = $(el, '.tp-field .done'), pre = $(el, '.tp-field .pre');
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

/* ---------- automatic updates: five steps, a detour, the way back ---------- */
export const UpdateBoard = memo(function UpdateBoard({ lang, latest }) {
  const c = kheCopy[lang].update;
  const ref = useBoard((board) => {
    const el = board.el;
    const steps = $$(el, '.step'), tiles = steps.map((s) => $(s, '.tile')), hold = $(el, '.hold');
    const lastSub = $(steps[4], '.step-sub'), lastText = lastSub.textContent;
    board.watch(() => {
      const keep = new Set();
      const v = narrow();
      for (let i = 0; i < 4; i += 1) {
        keep.add(`m${i}`);
        board.wire(`m${i}`, v ? curveV(board.pt(tiles[i], 'b'), board.pt(tiles[i + 1], 't')) : curveH(board.pt(tiles[i], 'r'), board.pt(tiles[i + 1], 'l')));
      }
      if (!v) {
        ['up', 'down', 'loop', 'chev1', 'chev2'].forEach((key) => keep.add(key));
        // the detour rises from the line into the bottom of the box and comes back down
        const a = board.pt(tiles[2], 'r'), z = board.pt(tiles[3], 'l'), hb = board.pt(hold, 'b');
        const half = hold.getBoundingClientRect().width / 2;
        const b1 = { x: hb.x - half + 36, y: hb.y }, b2 = { x: hb.x + half - 36, y: hb.y };
        board.wire('up', `M${a.x} ${a.y}C${a.x + 46} ${a.y} ${b1.x} ${b1.y + 46} ${b1.x} ${b1.y}`, 'dash');
        board.wire('down', `M${b2.x} ${b2.y}C${b2.x} ${b2.y + 46} ${z.x - 46} ${z.y} ${z.x} ${z.y}`, 'dash');
        // the way back: right of the last tile, under the steps, and up into the first tile
        const from = board.pt(tiles[4], 'r'), to = board.pt(tiles[0], 'l');
        const bottom = Math.max(...steps.map((s) => board.pt(s, 'b').y)) + 28, r = 16;
        const xr = from.x + 34, xl = to.x - 34;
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
      await board.hot('m0', board.run(dot, 'm0', 900)); on(0, false); on(1, true);
      await board.wait(900);
      await board.hot('m1', board.run(dot, 'm1', 900)); on(1, false); on(2, true);
      await board.wait(600);
      on(2, false);
      if (round % 2 === 0) {
        if (board.wires.has('up')) await board.hot('up', board.run(dot, 'up', 800));
        hold.classList.add('is-on');
        await board.wait(1700);
        hold.classList.remove('is-on');
        if (board.wires.has('down')) await board.hot('down', board.run(dot, 'down', 800));
        else await board.hot('m2', board.run(dot, 'm2', 900));
      } else {
        await board.hot('m2', board.run(dot, 'm2', 900));
      }
      on(3, true);
      await board.wait(1300);
      await board.hot('m3', board.run(dot, 'm3', 900)); on(3, false); on(4, true);
      lastSub.textContent = c.installed(latest);
      await board.wait(1800);
      lastSub.textContent = lastText;
      on(4, false);
      if (board.wires.has('loop')) await board.run(dot, 'loop', 2600);
      dot.style.opacity = 0;
      await board.wait(500);
    });
  });
  return <div className="board update-board" ref={ref} role="img" aria-label={c.aria}>
    <svg className="wires" aria-hidden="true" />
    <div className="hold"><strong>{c.holdTitle}</strong><span>{c.holdText}</span></div>
    <ol className="steps-row">
      {c.steps.map(([icon, title, sub], index) => <li key={title} className="step">
        <span className="tile"><Icon name={icon} /></span>
        <span className="step-n">{String(index + 1).padStart(2, '0')}</span>
        <strong>{title}</strong>
        <span className="step-sub">{sub}</span>
      </li>)}
    </ol>
    <p className="loop-label">{c.loop}</p>
  </div>;
});

// The small updates since the ISO version, from the release notes: one square each, the newest picked.
export function VersionStrip({ lang, base, notes }) {
  const c = kheCopy[lang].update;
  const small = notes.filter(([version]) => version.startsWith(`${base}.`)).reverse();
  const [picked, setPicked] = useState(small.length - 1);
  if (!small.length) return null;
  const [version, title] = small[picked];
  return <div className="versions">
    <div className="versions-head">
      <p className="versions-big">{small.length}</p>
      <p className="versions-cap">{c.versionsCount(small.length, base)}</p>
    </div>
    <div className="versions-grid" role="group" aria-label={c.versionsLabel}>
      {small.map(([v], index) => <button key={v} type="button" className="version" aria-pressed={index === picked} aria-label={`CaramOS ${v}`} onClick={() => setPicked(index)}>.{v.slice(base.length + 1)}</button>)}
    </div>
    <div className="versions-card" aria-live="polite">
      <p className="versions-no">CaramOS {version}</p>
      <p className="versions-title">{title}</p>
    </div>
  </div>;
}

/* ---------- Windows Data Transfer: six kinds of files, one tool, the new computer ---------- */
export const MoveBoard = memo(function MoveBoard({ lang }) {
  const c = kheCopy[lang].move;
  const ref = useBoard((board) => {
    const el = board.el;
    const srcs = $$(el, '.srcs li'), dsts = $$(el, '.dsts li'), tool = $(el, '.node-tool');
    const srcList = $(el, '.srcs'), dstList = $(el, '.dsts');
    board.watch(() => {
      const keep = new Set();
      if (narrow()) {
        keep.add('in').add('out');
        board.wire('in', curveV(board.pt(srcList, 'b'), board.pt(tool, 't')));
        board.wire('out', curveV(board.pt(tool, 'b'), board.pt(dstList, 't')));
      } else {
        srcs.forEach((li, i) => { keep.add(`in${i}`); board.wire(`in${i}`, curveH(board.pt(li, 'r'), board.pt(tool, 'l'))); });
        dsts.forEach((li, i) => { keep.add(`out${i}`); board.wire(`out${i}`, curveH(board.pt(tool, 'r'), { x: board.pt(li, 'l').x - 12, y: board.pt(li).y })); });
      }
      board.keep(keep);
    });
    if (reducedMotion()) return;
    const dot = board.dot();
    const mark = (li, copied) => { li.classList.toggle('is-done', copied); $(li, 'em').textContent = copied ? c.copied : c.waiting; };
    board.loop(async () => {
      dsts.forEach((li) => mark(li, false));
      await board.wait(900);
      for (let i = 0; i < srcs.length; i += 1) {
        const v = narrow(), a = v ? 'in' : `in${i}`, b = v ? 'out' : `out${i}`;
        srcs[i].classList.add('is-on');
        await board.hot(a, board.run(dot, a, 650));
        tool.classList.add('is-busy');
        await board.wait(160);
        tool.classList.remove('is-busy');
        await board.hot(b, board.run(dot, b, 650));
        dot.style.opacity = 0;
        srcs[i].classList.remove('is-on');
        mark(dsts[i], true);
        await board.wait(200);
      }
      await board.wait(3200);
    });
  });
  return <div className="board move-board" ref={ref} role="img" aria-label={c.aria}>
    <svg className="wires" aria-hidden="true" />
    <div className="mv-col">
      <p className="b-label">{c.from}</p>
      <ul className="srcs">{c.items.map(([from]) => <li key={from}>{from}</li>)}</ul>
    </div>
    <div className="node node-tool">
      <strong>{c.tool}</strong>
      <span className="node-sub">{c.toolNote}</span>
    </div>
    <div className="mv-col">
      <p className="b-label">{c.to}</p>
      <ul className="dsts">{c.items.map(([, to]) => <li key={to} className="is-done"><span>{to}</span><em>{c.copied}</em></li>)}</ul>
    </div>
  </div>;
});

/* ---------- the computer lab: one teacher, twelve pupils ---------- */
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
