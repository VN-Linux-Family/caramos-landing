// The engine of the animated diagrams (Khe.jsx), in the browser only. A Board draws its wires as SVG paths between
// real elements, so they follow any layout and are drawn again when the board resizes. An amber dot travels the
// wires. Nothing moves while the board is off screen, and nothing at all with prefers-reduced-motion: the HTML
// rendered by React already shows the finished state.

const NS = 'http://www.w3.org/2000/svg';
const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const narrow = () => window.matchMedia('(max-width: 760px)').matches;
export const curveH = (a, b) => { const m = (a.x + b.x) / 2; return `M${a.x} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.x} ${b.y}`; };
export const curveV = (a, b) => { const m = (a.y + b.y) / 2; return `M${a.x} ${a.y}C${a.x} ${m} ${b.x} ${m} ${b.x} ${b.y}`; };

// Thrown by wait() and run() once the board is stopped (the component unmounted), to end its animation loop.
class Stopped extends Error {}

export class Board {
  constructor(el) {
    this.el = el;
    this.svg = el.querySelector(':scope > svg.wires');
    this.wires = new Map();
    this.visible = false;
    this.stopped = false;
    this.waiters = [];
    this.io = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.waiters.splice(0).forEach((go) => go());
    }, { rootMargin: '60px' });
    this.io.observe(el);
  }

  stop() {
    this.stopped = true;
    this.io.disconnect();
    this.ro?.disconnect();
    this.waiters.splice(0).forEach((go) => go());
  }

  until() {
    if (this.stopped) return Promise.reject(new Stopped());
    return this.visible ? Promise.resolve() : new Promise((go) => this.waiters.push(go)).then(() => {
      if (this.stopped) throw new Stopped();
    });
  }

  async wait(ms) {
    await this.until();
    await sleep(ms);
    await this.until();
  }

  // A point on an element's edge in the board's coordinates; side is l, r, t, b or c (centre).
  pt(node, side = 'c') {
    const r = node.getBoundingClientRect();
    const o = this.el.getBoundingClientRect();
    const x = side === 'l' ? r.left : side === 'r' ? r.right : r.left + r.width / 2;
    const y = side === 't' ? r.top : side === 'b' ? r.bottom : r.top + r.height / 2;
    return { x: x - o.left, y: y - o.top };
  }

  wire(key, d, cls = '') {
    let path = this.wires.get(key);
    if (!path) {
      path = document.createElementNS(NS, 'path');
      this.svg.insertBefore(path, this.svg.firstChild);
      this.wires.set(key, path);
    }
    path.setAttribute('class', `wire ${cls}`);
    path.setAttribute('d', d);
    return path;
  }

  // Remove the wires a new layout no longer has.
  keep(keys) {
    for (const [key, path] of this.wires) {
      if (!keys.has(key)) {
        path.remove();
        this.wires.delete(key);
      }
    }
  }

  dot(r = 4.5) {
    const circle = document.createElementNS(NS, 'circle');
    circle.setAttribute('r', r);
    circle.setAttribute('class', 'dot');
    circle.style.opacity = 0;
    this.svg.appendChild(circle);
    return circle;
  }

  // Move a dot along a wire in ms, eased in and out; onStep gets each point. Pauses while the board is hidden.
  run(dot, key, ms, onStep) {
    return new Promise((done, fail) => {
      let elapsed = 0;
      let last = null;
      const frame = (time) => {
        if (this.stopped) { fail(new Stopped()); return; }
        const path = this.wires.get(key);
        if (!path) { done(); return; }
        if (!this.visible) {
          last = null;
          this.waiters.push(() => requestAnimationFrame(frame));
          return;
        }
        if (last !== null) elapsed += time - last;
        last = time;
        const k = Math.min(1, elapsed / ms);
        const eased = k < 0.5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2;
        const p = path.getPointAtLength(eased * path.getTotalLength());
        dot.setAttribute('cx', p.x);
        dot.setAttribute('cy', p.y);
        dot.style.opacity = 1;
        if (onStep) onStep(p, k);
        if (k < 1) requestAnimationFrame(frame); else done();
      };
      if (!this.wires.has(key)) { done(); return; }
      requestAnimationFrame(frame);
    });
  }

  // The wire glows amber while a dot runs along it.
  async hot(key, promise) {
    const path = this.wires.get(key);
    path?.classList.add('hot');
    try {
      await promise;
    } finally {
      path?.classList.remove('hot');
    }
  }

  // layout() draws the wires; it runs now, when fonts arrive and whenever the board changes size.
  watch(layout) {
    this.ro = new ResizeObserver(() => layout());
    this.ro.observe(this.el);
    document.fonts?.ready.then(() => { if (!this.stopped) layout(); });
    layout();
  }

  // Run an animation loop until the board stops; a Stopped error ends it quietly.
  loop(body) {
    (async () => {
      try {
        for (;;) await body();
      } catch (error) {
        if (!(error instanceof Stopped)) throw error;
      }
    })();
  }
}
