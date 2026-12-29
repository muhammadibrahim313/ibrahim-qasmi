/* One canvas for the whole page. It knows where every dot stands in every section (layouts.ts) and moves the dots
   from one picture to the next with the scroll. The page scrolls as always: nothing is held back or taken over.
   When the scrolling stops halfway, the dots finish their flight on their own, so they never rest on top of a text. */
import { THINGS, Kind } from '@/data/everything';
import { LAYOUTS, Spot } from './layouts';

type Stage = { el: HTMLElement; spots: Spot[]; start: number; end: number; top: number; bottom: number; t: number; lines?: [number, number][][] };
export type Tip = (i: number | null, x: number, y: number, touch: boolean) => void;

const N = THINGS.length, wild = Float32Array.from({ length: N }, (_, i) => { const s = Math.sin(i * 91.7 + 4.1) * 43758.5453; return s - Math.floor(s); });
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), out = (t: number) => 1 - (1 - t) ** 3, clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ORDER = THINGS.map((t, i) => i).sort((a, b) => (THINGS[a].w || 0) - (THINGS[b].w || 0));

export function dots(canvas: HTMLCanvasElement, show: Tip) {
  const ctx = canvas.getContext('2d')!, css = getComputedStyle(document.documentElement), read = (n: string) => css.getPropertyValue(n).trim();
  const COLOR = Object.fromEntries((['compete', 'share', 'build', 'teach', 'write', 'research'] as Kind[]).map(k => [k, read('--' + k)])) as Record<Kind, string>, INK = read('--ink');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, X = new Float32Array(N), Y = new Float32Array(N), R = new Float32Array(N);
  let stages: Stage[] = [], W = 0, H = 0, vh = 0, top = 0, scale = 1, over: number | null = null, marked: number[] = [], asked = 0, born = 0, dead = false, last = 0, moved = -1e9, dim = 0, timer = 0;
  const mouse = { x: 0, y: 0, on: false, busy: false }, lens = { a: 0, k: 1 }, LENS = 84;

  function measure() {
    W = document.documentElement.clientWidth; const v = document.documentElement.clientHeight; if (!vh || Math.abs(v - vh) > 130 || v > vh) vh = v; H = Math.ceil(vh * 2);
    scale = Math.min(devicePixelRatio || 1, 2); const cw = Math.round(W * scale), ch = Math.round(H * scale); if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; canvas.style.height = H + 'px'; }
    const floor = document.documentElement.scrollHeight - vh, sy = scrollY, old = new Map(stages.map(g => [g.el, g.t]));
    stages = [...document.querySelectorAll<HTMLElement>('[data-stage]')].map(el => {
      const b = el.getBoundingClientRect(), x = b.left + scrollX, y = b.top + sy, p = LAYOUTS[el.dataset.stage!](el, b.width, b.height);
      const end = Math.min(y + Math.min(b.height * 0.35, vh * 0.25) - vh * 0.5, floor - 6), start = Math.min(y - vh * 0.98, end - vh * 0.4);
      return { el, spots: p.spots.map(s => s && { x: s.x + x, y: s.y + y, r: s.r }), start, end, top: y, bottom: y + b.height, t: old.get(el) ?? (clamp((sy - start) / (end - start)) > 0.34 ? 1 : 0), lines: p.lines?.map(l => l.map(q => [q[0] + x, q[1] + y] as [number, number])) };
    });
    ask();
  }

  function draw(now: number) {
    asked = 0; if (dead || !stages.length) return;
    const s = scrollY, want = Math.max(0, Math.min(s - vh * 0.5, document.documentElement.scrollHeight - H)); if (Math.abs(want - top) > vh * 0.28 || want === 0) { top = Math.round(want); canvas.style.transform = `translateY(${top}px)`; }
    ctx.setTransform(scale, 0, 0, scale, 0, -top * scale); ctx.clearRect(0, top, W, H);
    const dt = Math.min(64, now - last), rest = now - moved > 140; last = now; let flying = false;
    for (let k = 1; k < stages.length; k++) {
      const g = stages[k], raw = clamp((s - g.start) / (g.end - g.start)), to = still || rest ? +(raw > 0.34) : raw, d = to - g.t;
      if (still || Math.abs(d) < 0.002) g.t = to; else { g.t += d * (1 - Math.exp(-dt / (rest ? 220 : 55))); flying = true; }
    }
    const first = stages[0], age = born ? (now - born) / 1000 : 9, intro = !still && age < 1.5 && s < vh * 0.6;
    if (first.lines && first.bottom > s - vh) { // the rings themselves, thin
      ctx.lineWidth = 1; ctx.strokeStyle = INK;
      first.lines.forEach(l => { ctx.globalAlpha = 0.1 * (intro ? clamp(age / 0.9) : 1); ctx.beginPath(); l.forEach(([x, y], i) => { i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); });
      ctx.globalAlpha = 1;
    }
    for (let i = 0; i < N; i++) {
      let p = first.spots[i]!, x = p.x, y = p.y, r = p.r;
      if (intro) r *= out(clamp((age - wild[i] * 0.7) / 0.7)); // each dot appears in its own place, all of them within a second and a half
      for (let k = 1; k < stages.length; k++) {
        const g = stages[k]; if (!g.t) continue; const q = g.spots[i]; if (!q) continue;
        const e = ease(clamp(g.t * 1.55 - wild[i] * 0.55)); if (!e) continue;
        if (e === 1) { x = q.x; y = q.y; r = q.r; continue; }
        const dx = q.x - x, dy = q.y - y, bend = Math.sin(Math.PI * e) * (wild[(i * 7) % N] - 0.5) * Math.min(0.22, 90 / (Math.hypot(dx, dy) || 1)); x += dx * e - dy * bend; y += dy * e + dx * bend; r += (q.r - r) * e;
      }
      X[i] = x; Y[i] = y; R[i] = r;
    }
    // under the mouse the dots spread and grow like under a magnifier, the small ones most, so each of them can be picked
    const mx = mouse.x, my = mouse.y + s; let near0 = 0, sum = 0; if (mouse.on && !still) for (let i = 0; i < N; i++) if (Math.abs(X[i] - mx) < LENS && Math.abs(Y[i] - my) < LENS) { near0++; sum += R[i]; }
    const wantA = near0 && rest && !intro ? 1 : 0, wantK = near0 ? Math.max(0.28, Math.min(2.6, 8.5 / (sum / near0) - 1)) : lens.k; if (!lens.a) lens.k = wantK; lens.k += (wantK - lens.k) * (1 - Math.exp(-dt / 120)); lens.a += (wantA - lens.a) * (1 - Math.exp(-dt / 70)); if (Math.abs(wantA - lens.a) < 0.01) lens.a = wantA;
    if (lens.a) { const k = lens.k * lens.a; for (let i = 0; i < N; i++) { const dx = X[i] - mx, dy = Y[i] - my, d = Math.hypot(dx, dy); if (d < LENS) { const f = (k * d) / LENS + 1, m = (k + 1) / f; X[i] = mx + dx * m; Y[i] = my + dy * m; R[i] *= Math.min(m / f, 3.4) ** 0.9; } } }
    if (!pinned) pick(rest && !intro);
    const wantDim = marked.length ? 1 : 0; dim += (wantDim - dim) * (1 - Math.exp(-dt / 70)); if (Math.abs(wantDim - dim) < 0.01) dim = wantDim;
    for (const i of ORDER) { const y = Y[i], r = R[i]; if (r < 0.2 || y < top - 20 || y > top + H + 20) continue; ctx.globalAlpha = dim && !marked.includes(i) ? 1 - 0.72 * dim : 1; ctx.beginPath(); ctx.arc(X[i], y, r, 0, 6.2832); ctx.fillStyle = COLOR[THINGS[i].k]; ctx.fill(); }
    ctx.globalAlpha = 1;
    for (const i of over === null ? marked : [over, ...marked]) { ctx.beginPath(); ctx.arc(X[i], Y[i], R[i] + 1.5, 0, 6.2832); ctx.fillStyle = COLOR[THINGS[i].k]; ctx.fill(); ctx.beginPath(); ctx.arc(X[i], Y[i], R[i] + 6, 0, 6.2832); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
    if (over !== null) show(over, X[over], Y[over], pinned);
    if (intro || flying || lens.a !== wantA || dim !== wantDim || (lens.a && Math.abs(wantK - lens.k) > 0.02)) ask(); else if (!rest) { clearTimeout(timer); timer = window.setTimeout(ask, 150 - Math.min(140, now - moved)); }
  }
  const ask = () => { if (!asked && !dead) asked = requestAnimationFrame(draw); };

  let pinned = false; const busy = (e: Event) => !!(e.target as Element)?.closest?.('a,button,input,select,textarea,summary,label,dialog,[data-nodots]');
  const near = (x: number, y: number, reach: number) => { let best = null, m = 1e9; for (let i = 0; i < N; i++) { const d = Math.hypot(X[i] - x, Y[i] - y) - R[i]; if (d < reach && d < m) { m = d; best = i; } } return best; };
  const set = (i: number | null, pin = false) => { if (i === over && pin === pinned) return; over = i; pinned = pin; document.documentElement.classList.toggle('on-dot', i !== null && !pin); if (i === null) show(null, 0, 0, false); ask(); };
  const pick = (calm: boolean) => set(mouse.on && !mouse.busy && calm ? near(mouse.x, mouse.y + scrollY, 6) : null);
  const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; mouse.busy = busy(e); ask(); };
  const click = (e: MouseEvent) => {
    if (busy(e)) return; const touch = (e as PointerEvent).pointerType && (e as PointerEvent).pointerType !== 'mouse';
    if (touch) { const i = near(e.pageX, e.pageY, 18); set(i, i !== null); return; }
    if (over !== null) open(THINGS[over].u, '_blank', 'noopener');
  };
  const scroll = () => { moved = performance.now(); if (pinned) set(null); ask(); }, leave = () => { mouse.on = false; ask(); };
  addEventListener('scroll', scroll, { passive: true }); addEventListener('pointermove', move, { passive: true }); addEventListener('click', click); document.documentElement.addEventListener('pointerleave', leave);
  let wait = 0; const again = () => { clearTimeout(wait); wait = window.setTimeout(measure, 60); }, ro = new ResizeObserver(again); ro.observe(document.body); addEventListener('resize', again);
  const begin = () => { measure(); born = performance.now(); ask(); }; Promise.all([document.fonts.ready, ...[...document.querySelectorAll<HTMLImageElement>('.me')].map(i => i.decode().catch(() => undefined))]).then(() => !dead && begin());

  return {
    /** Puts a ring around these dots, for a list that belongs to a picture. */
    mark(list: number[]) { marked = list; ask(); },
    measure,
    stop() { dead = true; cancelAnimationFrame(asked); clearTimeout(wait); clearTimeout(timer); ro.disconnect(); removeEventListener('scroll', scroll); removeEventListener('pointermove', move); removeEventListener('click', click); removeEventListener('resize', again); document.documentElement.removeEventListener('pointerleave', leave); }
  };
}
