// The CaramOS khế (star fruit slice) as SVG: an orange disc with five white petals, centred on 0,0. The page places
// it at the centre of the drum, where a Đông Sơn drum has its sun.
import React from 'react';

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
