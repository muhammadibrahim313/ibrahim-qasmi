/* Where the dots stand in each section. Every function gets a section's box and says where each dot belongs in it.
   null means: this dot isn't part of the picture, it stays where it was. */
import { THINGS, Kind, Thing } from '@/data/everything';
import { RINGS, SALAAM } from './shapes';
import { PLACES } from './world';

export type Spot = { x: number; y: number; r: number } | null;
export type Picture = { spots: Spot[]; lines?: [number, number][][]; from?: { x: number; y: number } };
export type Layout = (el: HTMLElement, w: number, h: number) => Picture;

const N = THINGS.length, big = (t: Thing) => (t.w === 3 ? 1.75 : t.w === 2 ? 1.34 : 1), wild = (i: number) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const box = (root: DOMRect, el: Element) => { const b = el.getBoundingClientRect(); return { x: b.left - root.left, y: b.top - root.top, w: b.width, h: b.height }; };

/** Time from 0 (the first month) to 1 (the end of the last year). A year alone counts as its middle. */
const YEAR0 = 2024, YEARS = Math.max(...THINGS.map(t => +t.d.slice(0, 4) || 0)) - YEAR0 + 1;
export const when = (d: string) => { const [y, m, day] = d.split('-').map(Number); return (y - YEAR0 + (m ? (m - 1 + (day ? day / 31 : 0.5)) / 12 : 0.5)) / YEARS; };

/** Pushes circles apart until none overlap. `hold` puts each one back into its place after every step. */
function settle(c: { x: number; y: number; r: number }[], gap: number, hold: (i: number) => void, steps = 90) {
  for (let s = 0; s < steps; s++) {
    let moved = false;
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) {
      const a = c[i], b = c[j], dx = b.x - a.x || 0.01, dy = b.y - a.y, m = a.r + b.r + gap, q = dx * dx + dy * dy;
      if (q < m * m) { const d = Math.sqrt(q) || 0.01, f = (m - d) / d / 2; a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f; moved = true; }
    }
    for (let i = 0; i < c.length; i++) hold(i);
    if (!moved) break;
  }
}

/** The hero: rings around my outline, the oldest thing closest to me. The rings leave out the text (data-keep). */
const rings: Layout = (el, w, h) => {
  const root = el.getBoundingClientRect(), me = box(root, el.querySelector('.me')!), words = box(root, el.querySelector('.say')!), under = me.y + me.h * 0.05 > words.y + words.h, r = Math.max(3.5, Math.min(8.4, me.w * 0.0108)), edge = r * 1.9;
  // every line of text keeps its own free space, so the rings can come close to the short ones
  const keep = [...el.querySelectorAll('[data-keep]')].flatMap(k => { const g = document.createRange(); g.selectNodeContents(k); return k.matches('.cta') ? [k.getBoundingClientRect()] : [...g.getClientRects()]; }).map(b => ({ x: b.left - root.left, y: b.top - root.top, w: b.width, h: b.height })), px = under ? 12 : 34, py = under ? 8 : 12;
  const bar = document.querySelector<HTMLElement>('.bar')?.offsetHeight || 0, roof = under ? keep[keep.length - 1].y : bar + 8; // where I stand below the words, the rings do too
  const free = (x: number, y: number) => x > edge && x < w - edge && y > roof && !keep.some(k => x > k.x - px && x < k.x + k.w + px && y > k.y - py && y < k.y + k.h + py);
  let runs: { p: [number, number][]; len: number }[] = [];
  for (const ring of RINGS) {
    let run: [number, number][] = [], len = 0; const end = () => { if (len > r * 9) runs.push({ p: run, len }); run = []; len = 0; };
    for (let i = 0; i < ring.length - 1; i++) for (let s = 0; s < 8; s++) {
      const t = s / 8, x = me.x + (ring[i][0] + (ring[i + 1][0] - ring[i][0]) * t) * me.w, y = me.y + (ring[i][1] + (ring[i + 1][1] - ring[i][1]) * t) * me.w;
      if (!free(x, y) || y > h - r * 1.2) { end(); continue; }
      const last = run[run.length - 1]; if (last) len += Math.hypot(x - last[0], y - last[1]); run.push([x, y]);
    }
    end();
  }
  // a piece with only a few dots looks like noise and not like a ring, so the short pieces go
  for (const few of [3, 4, 5]) { const p = runs.reduce((a, b) => a + b.len, 0) / N, long = runs.filter(q => q.len > p * few); if (long.length > 6) runs = long; }
  const total = runs.reduce((a, b) => a + b.len, 0), pitch = total / N, k = Math.min(1, pitch / (r * 2.9)), spots: Spot[] = []; let n = 0, carry = pitch / 2;
  for (const run of runs) {
    let at = 0;
    for (let i = 1; i < run.p.length; i++) {
      const [ax, ay] = run.p[i - 1], [bx, by] = run.p[i], d = Math.hypot(bx - ax, by - ay);
      while (carry <= at + d && n < N) { const t = (carry - at) / d; spots[n] = { x: ax + (bx - ax) * t, y: ay + (by - ay) * t, r: r * k * big(THINGS[n]) }; n++; carry += pitch; }
      at += d;
    }
    carry -= run.len;
  }
  while (n < N) { const p = runs[runs.length - 1].p; spots[n] = { x: p[p.length - 1][0], y: p[p.length - 1][1], r: r * k }; n++; }
  return { spots, lines: runs.map(q => q.p.filter((_, i) => i % 3 === 0 || i === q.p.length - 1)), from: { x: me.x + me.w * 0.47, y: me.y + me.w * 0.5 } };
};

/** Six discs, one for each kind, grown like the seeds of a sunflower. The big ones are in the middle. */
const kinds: Layout = el => {
  const root = el.getBoundingClientRect(), spots: Spot[] = Array(N).fill(null), discs = [...el.querySelectorAll<HTMLElement>('[data-kind]')];
  // one size for all dots: the largest with which every disc still fits into its box
  const scale = Math.min(8.4, ...discs.map(d => { const b = box(root, d), area = THINGS.filter(t => t.k === d.dataset.kind).reduce((a, t) => a + big(t) ** 2, 0); return Math.min(b.w, b.h) / 2 / (1.24 * Math.sqrt(area) + 1.2); }));
  for (const d of discs) {
    const b = box(root, d); let area = 0;
    const mine = THINGS.map((t, i) => [t, i] as const).filter(([t]) => t.k === (d.dataset.kind as Kind)).sort((a, z) => big(z[0]) - big(a[0])), r = scale, c = r * 1.24;
    mine.forEach(([t, i], j) => { const a = big(t) ** 2; const q = c * Math.sqrt(area + a / 2), f = j * 2.399963; area += a; spots[i] = { x: b.x + b.w / 2 + q * Math.cos(f), y: b.y + b.h / 2 + q * Math.sin(f), r: r * big(t) }; });
  }
  return { spots };
};

/** The target: the closer to the middle, the better the place. Clockwise is time. The last ring is for contests without a ranking. */
export const BANDS: [number, number, string][] = [[0, 0.2, '1st and 2nd'], [0.2, 0.31, 'Top 1%'], [0.31, 0.43, 'Top 5%'], [0.43, 0.54, 'Top 10%'], [0.54, 0.68, 'Top 25%'], [0.68, 0.81, 'Top 50%'], [0.81, 0.93, 'The rest'], [0.955, 1, 'No ranking']];
const LIMIT = [0, 0.01, 0.05, 0.1, 0.25, 0.5, 1];
export const band = (t: Thing) => (/^(1st|2nd) (of|place|at)/.test(t.r) ? 0 : t.p === undefined ? 7 : LIMIT.findIndex((l, i) => i > 0 && t.p! <= l));
const target: Layout = (el, w, h) => {
  const R = Math.min(w, h) / 2, r = R < 200 ? 3.7 : 5.6, spots: Spot[] = Array(N).fill(null), from = when('2024-08'), to = 1;
  const c = THINGS.map((t, i) => ({ t, i })).filter(o => o.t.k === 'compete').map(({ t, i }) => {
    const b = band(t), [a, z] = BANDS[b], f = -Math.PI / 2 + (0.09 + ((t.d ? when(t.d) : 0.5) - from) / (to - from) * 0.84) * 2 * Math.PI, share = b === 7 || b === 0 ? 0.5 : (t.p! - LIMIT[b - 1]) / (LIMIT[b] - LIMIT[b - 1]);
    const q = b ? (a + (z - a) * (0.18 + 0.64 * share)) * R : 0.142 * R; return { i, a: a * R, z: z * R, b, x: q * Math.cos(f), y: q * Math.sin(f), r: r * big(t) };
  });
  settle(c, R < 200 ? 1 : 2.2, i => { const o = c[i], q = Math.hypot(o.x, o.y) || 0.01, lo = o.b ? Math.min(o.a + o.r * 0.9, (o.a + o.z) / 2) : 0.142 * R, hi = o.b ? Math.max(o.z - o.r * 0.9, (o.a + o.z) / 2) : 0.142 * R, g = q < lo ? lo : q > hi ? hi : q; o.x *= g / q; o.y *= g / q; }, 160);
  for (const o of c) spots[o.i] = { x: w / 2 + o.x, y: h / 2 + o.y, r: o.r };
  return { spots };
};

/** People: the surface of each circle is the number of people taught there. The dotted one is for juries, talks and videos, where nobody counted. */
export const ROOMS: [number, string][] = [[2000, '2,000+ engineers'], [500, '500+ students'], [200, '200+ guests']];
const people: Layout = (el, w, h) => {
  const R = Math.min(w, h) / 2, k = (R * 0.83) / Math.sqrt(2000), r = R < 200 ? 4.4 : 6.6, spots: Spot[] = Array(N).fill(null), all = THINGS.map((t, i) => ({ t, i })).filter(o => o.t.k === 'teach');
  const groups = new Map<number, typeof all>(); for (const o of all) { const n = o.t.n === 256 ? 200 : o.t.n ?? 0; groups.set(n, [...(groups.get(n) || []), o]); }
  for (const [n, g] of groups) {
    const q = n ? k * Math.sqrt(n) : R * 0.97, gap = n ? 0.17 : 0.1; // the gap at the top is for the name of the circle
    g.forEach((o, j) => { const f = -Math.PI / 2 + (gap + ((j + 0.5) / g.length) * (1 - 2 * gap)) * 2 * Math.PI; spots[o.i] = { x: w / 2 + q * Math.cos(f), y: h / 2 + q * Math.sin(f), r: r * big(o.t) }; });
  }
  return { spots };
};

/** The world around Sahiwal. Everything stands at home, and the few that had their other end far away fly out. */
const NUDGE: Record<string, [number, number]> = { 'Cambridge, Massachusetts': [17, 17], Stanford: [4, 2] };
const world: Layout = (el, w, h) => {
  const R = Math.min(w, h) / 2, k = R / 500, r = Math.max(1.5, R * 0.0062), c = r * 1.24, far = Math.max(3.2, R * 0.0135), spots: Spot[] = [], away = new Map<string, number[]>(); let home = 0;
  THINGS.forEach((t, i) => {
    if (t.at && PLACES[t.at]) { const at = t.at === 'Berkeley' ? 'Stanford' : t.at; away.set(at, [...(away.get(at) || []), i]); return; }
    const f = home * 2.399963, q = c * Math.sqrt(home + 0.5); home++; spots[i] = { x: w / 2 + q * Math.cos(f), y: h / 2 + q * Math.sin(f), r };
  });
  el.style.setProperty('--home', String(Math.round((c * Math.sqrt(home) + r) / k))); // so the name of my city stays clear of the dots
  // several things in one place stand in a small circle
  for (const [at, all] of away) { const [x, y] = PLACES[at].xy, [ox, oy] = all.length > 1 ? NUDGE[at] || [0, 0] : [0, 0], d = all.length > 1 ? (far * 1.12) / Math.sin(Math.PI / all.length) : 0; all.forEach((i, j) => { const f = (j / all.length) * 2 * Math.PI + 0.4; spots[i] = { x: w / 2 + (x + ox) * k + d * Math.cos(f), y: h / 2 + (y + oy) * k + d * Math.sin(f), r: far }; }); }
  return { spots };
};

/** Month by month. The page has a mark for every month (data-month) and every year (data-year), and the dots stand on them:
    in columns on a wide screen, in rows on a phone. Things that only have a year stand next to the number of the year. */
const months: Layout = (el, w) => {
  const root = el.getBoundingClientRect(), rows = w < 620, spots: Spot[] = Array(N).fill(null), marks = [...el.querySelectorAll('[data-month]')].map(m => box(root, m)), years = [...el.querySelectorAll('[data-year]')].map(m => box(root, m)), filled = marks.map(() => 0), loose = years.map(() => 0);
  const column = (t: Thing) => Math.min(marks.length - 1, Math.floor(when(t.d) * marks.length)), count = marks.map(() => 0); for (const t of THINGS) if (t.d.length > 4) count[column(t)]++;
  const most = Math.max(...count), across = rows || marks[0].w < 21 ? 1 : 2, x0 = rows ? marks[0].x + marks[0].w : 0;
  const step = rows ? Math.min(marks[0].h * 0.94, (w - x0 - 2) / most) : Math.min(marks[0].w / (across + 0.32), (marks[0].y - 78) / Math.ceil(most / across)), r = step * 0.435;
  THINGS.forEach((t, i) => {
    if (t.d.length > 4) {
      const m = column(t), n = filled[m]++, b = marks[m];
      spots[i] = rows ? { x: x0 + (n + 0.5) * step, y: b.y + b.h / 2, r } : { x: b.x + b.w / 2 + ((n % across) - (across - 1) / 2) * step, y: b.y - 9 - (Math.floor(n / across) + 0.5) * step, r };
    } else { const y = Math.max(0, +t.d - YEAR0), b = years[y], n = loose[y]++; spots[i] = { x: b.x + b.w + 14 + n * step, y: b.y + b.h / 2, r }; }
  });
  return { spots };
};

/** The end: all of them write سلام. */
const salaam: Layout = (el, w, h) => {
  const k = Math.min(w, h / 0.632), x0 = (w - k) / 2, y0 = (h - k * 0.632) / 2, r = k * 0.0098, order = SALAAM.map((_, i) => i).sort((a, b) => SALAAM[b][0] - SALAAM[a][0]);
  return { spots: THINGS.map((_, i) => { const p = SALAAM[order[i % SALAAM.length]], extra = i >= SALAAM.length ? (wild(i) - 0.5) * r * 3 : 0; return { x: x0 + p[0] * k + extra, y: y0 + p[1] * k + extra, r }; }) };
};

/** Lists: each line has an empty bullet with the number of its dot, and the dot lands there. */
const list: Layout = el => {
  const root = el.getBoundingClientRect(), spots: Spot[] = Array(N).fill(null);
  for (const b of el.querySelectorAll<HTMLElement>('[data-dot]')) { const q = box(root, b); if (q.w) spots[+b.dataset.dot!] = { x: q.x + q.w / 2, y: q.y + q.h / 2, r: q.w / 2 }; }
  return { spots };
};

export const LAYOUTS: Record<string, Layout> = { rings, kinds, target, people, world, months, salaam, list };
