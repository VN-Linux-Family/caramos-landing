// The face of a Đông Sơn bronze drum (after the Ngọc Lũ drum), drawn in SVG so it renders on the server and stays
// sharp at any size: a 14-point star round the centre, bands of tangent circles and ladders, and Lạc birds that fly
// counter-clockwise, as on every drum found in Vietnam. The CaramOS khế sits where the drum has its sun.
// Coordinates are in a 860 x 860 box centred on 0,0. `id` keeps the filter and symbol ids unique when the page has
// two drums. `turn` (degrees) turns the birds' band; the hero sets it from scroll and drag through a CSS variable.
import React from 'react';

const INK = '#2b302c';
const pol = (r, a) => [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2)];

function tangentCircles(r, n, cr, key) {
  const out = [];
  for (let i = 0; i < n; i += 1) {
    const a = (i * 2 * Math.PI) / n;
    const [x, y] = pol(r, a);
    const [x1, y1] = pol(r + cr, a);
    const [x2, y2] = pol(r - cr, a + (2 * Math.PI) / n);
    out.push(<circle key={`${key}c${i}`} cx={x} cy={y} r={cr} strokeWidth="1.1" />);
    out.push(<circle key={`${key}d${i}`} cx={x} cy={y} r="1.5" fill={INK} stroke="none" />);
    out.push(<line key={`${key}l${i}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth=".8" opacity=".7" />);
  }
  return out;
}

function ladder(ra, rb, n, key) {
  let d = '';
  for (let i = 0; i < n; i += 1) {
    const a = (i * 2 * Math.PI) / n;
    const [x1, y1] = pol(ra, a);
    const [x2, y2] = pol(rb, a);
    d += `M${x1} ${y1}L${x2} ${y2}`;
  }
  return <path key={key} d={d} strokeWidth="1" opacity=".8" />;
}

function star() {
  const N = 14; const r0 = 78; const r1 = 205;
  let rays = ''; let feathers = '';
  for (let i = 0; i < N; i += 1) {
    const a = (i * 2 * Math.PI) / N - Math.PI / 2; const w = (Math.PI / N) * 0.62;
    const [x1, y1] = pol(r0, a - w); const [x2, y2] = pol(r1, a); const [x3, y3] = pol(r0, a + w);
    rays += `M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}`;
    const b = a + Math.PI / N;
    for (let k = 0; k < 4; k += 1) {
      const rr = r0 + 24 + k * 24; const ww = (Math.PI / N) * (0.55 - k * 0.1);
      const [p1, q1] = pol(rr + 16, b - ww); const [p2, q2] = pol(rr, b); const [p3, q3] = pol(rr + 16, b + ww);
      feathers += `M${p1} ${q1}L${p2} ${q2}L${p3} ${q3}`;
    }
  }
  return <>
    <path d={feathers} strokeWidth="1.1" opacity=".7" />
    <path d={rays} strokeWidth="2" fill={INK} fillOpacity=".1" />
  </>;
}

export function Khe({ scale = 0.52 }) {
  const mui = 'M0,0 Q50,-35 0,-100 -50,-35 0,0';
  const hat = 'm0,-50 q10,20 0,40 -10,-20 0,-40';
  const turns = [0, 72, 144, -144, -72];
  return <g transform={`scale(${scale})`}>
    <circle r="140" fill="#f9a825" />
    <g fill="#fff" stroke="#fff" strokeWidth="5" strokeLinejoin="round" transform="scale(1.1)">
      {turns.map((t) => <path key={t} d={mui} transform={`rotate(${t})`} />)}
    </g>
    <g fill="#f9a825">{turns.map((t) => <path key={t} d={hat} transform={`rotate(${t})`} />)}</g>
  </g>;
}

// Three stacked layers: the bronze face (inked once, never repainted), the birds (turned by the compositor, so the
// turning costs no repaint) and the khế. The wrapper takes the size it is given.
export function Drum({ id = 'drum', birds = 10, className = '', title }) {
  const birdList = [];
  for (let i = 0; i < birds; i += 1) {
    birdList.push(<g key={i} transform={`rotate(${(i * 360) / birds}) translate(0 -341)`}>
      <image href="/assets/thuymac/chim-lac.webp" x="-52" y="-27" width="104" height="53" />
    </g>);
  }
  const box = { viewBox: '-430 -430 860 860', 'aria-hidden': 'true', focusable: 'false' };
  return <div className={`tm-drum ${className}`} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'}>
    <svg className="tm-drum-face" {...box}>
      <defs>
        <filter id={`${id}-ink`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2" />
        </filter>
      </defs>
      <g filter={`url(#${id}-ink)`} fill="none" stroke={INK} strokeLinecap="round">
        {star()}
        <circle r="78" strokeWidth="1.6" />
        <circle r="212" strokeWidth="1.6" /><circle r="218" strokeWidth="1" />
        {tangentCircles(232, 40, 12, 'a')}
        <circle r="247" strokeWidth="1" /><circle r="252" strokeWidth="1.6" />
        {ladder(252, 264, 150, 'l1')}
        <circle r="264" strokeWidth="1.6" /><circle r="304" strokeWidth="1.4" />
        <circle r="378" strokeWidth="1.6" />
        {ladder(378, 390, 200, 'l2')}
        <circle r="390" strokeWidth="1.6" />
        {tangentCircles(405, 54, 12, 'b')}
        <circle r="420" strokeWidth="1.6" /><circle r="426" strokeWidth="2.6" />
      </g>
    </svg>
    <svg className="tm-drum-birds" {...box}>{birdList}</svg>
    <svg className="tm-drum-khe" {...box}><Khe /></svg>
  </div>;
}
