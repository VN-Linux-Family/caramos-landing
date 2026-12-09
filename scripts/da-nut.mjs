// Cracks in stone, drawn as tapering filled strokes: a few long cracks that wander and branch, a few hairlines off
// them. Seamless: the same group is drawn again one tile away on every side.
// node da-nut.mjs <out.svg> <size> <cracks> <seed> <opacity>
import fs from 'node:fs';
const [out, S0, N0, SEED, OP] = process.argv.slice(2);
const S = +S0; const N = +N0; const OPA = +OP || 0.1;
let r = +SEED || 3;
const rnd = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; };
const polys = [];
function crack(x, y, a, L, w0, depth) {
  const pts = []; let om = 0; const step = 4;
  const n = Math.max(4, Math.round(L / step));
  for (let i = 0; i <= n; i += 1) {
    const t = i / n;
    pts.push([x, y, t]);
    om = om * 0.6 + (rnd() - 0.5) * 0.025;
    if (rnd() < 0.035) a += (rnd() - 0.5) * 0.9; // a kink, as stone breaks along its grain
    const jag = (rnd() - 0.5) * 0.45;
    a += om; x += Math.cos(a + jag) * step; y += Math.sin(a + jag) * step;
    if (depth < 2 && t > 0.12 && t < 0.8 && rnd() < (depth ? 0.022 : 0.02)) {
      const side = rnd() < 0.5 ? -1 : 1;
      crack(x, y, a + side * (0.45 + rnd() * 0.6), L * (0.18 + rnd() * 0.3) * (1 - t * 0.5), w0 * 0.5, depth + 1);
    }
  }
  const L2 = []; const R2 = [];
  for (let i = 0; i < pts.length; i += 1) {
    const [px, py, t] = pts[i];
    const q = pts[Math.min(pts.length - 1, i + 1)]; const o = pts[Math.max(0, i - 1)];
    let dx = q[0] - o[0]; let dy = q[1] - o[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const w = (w0 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.02)), 0.55) * (0.75 + rnd() * 0.5)) / 2 + 0.12;
    L2.push([px - dy * w, py + dx * w]); R2.push([px + dy * w, py - dx * w]);
  }
  const ring = L2.concat(R2.reverse());
  polys.push({ d: 'M' + ring.map(([u, v]) => `${u.toFixed(1)} ${v.toFixed(1)}`).join('L') + 'Z', depth });
}
for (let k = 0; k < N; k += 1) crack(rnd() * S, rnd() * S, rnd() * Math.PI * 2, 420 + rnd() * 520, 2.1, 0);
const body = (dep) => polys.filter((p) => (dep ? p.depth > 0 : p.depth === 0)).map((p) => p.d).join('');
const offs = [];
for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) if (dx || dy) offs.push(`<use href="#c" x="${dx}" y="${dy}"/>`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><defs><g id="c" fill="#3b3a30"><path d="${body(0)}" fill-opacity="${OPA}"/><path d="${body(1)}" fill-opacity="${(OPA * 0.75).toFixed(3)}"/></g></defs><use href="#c"/>${offs.join('')}</svg>`;
fs.writeFileSync(out, svg);
console.log(out, (svg.length / 1024).toFixed(1), 'KB', polys.length, 'strokes');
