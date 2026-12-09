// Mist mountains: three ridges washed in grey ink, the far ones blurred, fading into the paper below. They are made
// from a few sine waves with fixed numbers, so the server and the browser draw the same picture.
import React from 'react';

function ridge(seed, base, height, w = 1600) {
  const pts = [];
  for (let x = 0; x <= w; x += 20) {
    const a = Math.sin((x / w) * Math.PI * (2.1 + seed * 0.37) + seed * 1.7);
    const b = Math.sin((x / w) * Math.PI * (5.3 + seed * 0.61) + seed * 0.9) * 0.45;
    const c = Math.sin((x / w) * Math.PI * (11.7 + seed) + seed * 2.3) * 0.14;
    const peak = Math.max(0, a + b + c);
    pts.push(`${x},${(base - peak * height).toFixed(1)}`);
  }
  return `M0,${base} L${pts.join(' L')} L${w},300 L0,300 Z`;
}

export function Mist({ id, seed = 1, className = '' }) {
  const layers = [
    { d: ridge(seed, 210, 150), o: 0.22, blur: 5 },
    { d: ridge(seed + 2.3, 240, 120), o: 0.34, blur: 2.4 },
    { d: ridge(seed + 4.1, 278, 80), o: 0.5, blur: 0.8 },
  ];
  return <svg className={`tm-mist ${className}`} viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      {layers.map((l, i) => <React.Fragment key={i}>
        <linearGradient id={`${id}-g${i}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a403b" stopOpacity={l.o} />
          <stop offset=".55" stopColor="#3a403b" stopOpacity={l.o * 0.35} />
          <stop offset="1" stopColor="#3a403b" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-b${i}`} x="-2%" y="-20%" width="104%" height="140%"><feGaussianBlur stdDeviation={l.blur} /></filter>
      </React.Fragment>)}
    </defs>
    {layers.map((l, i) => <path key={i} d={l.d} fill={`url(#${id}-g${i})`} filter={`url(#${id}-b${i})`} />)}
  </svg>;
}
