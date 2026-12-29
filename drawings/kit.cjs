// The drawing kit: flat shapes with a hand-cut edge and grainy shading. Every drawing is 560 x 440 on nothing, so it works on dark and light.
const C = { cream: '#f4e6cb', cream2: '#cfae7c', white: '#fdf8ec', white2: '#cfc4ae', amber: '#f7b940', amber2: '#d57f27', coral: '#f0714f', coral2: '#b93f38', teal: '#3bb3a8', teal2: '#1c7479', sky: '#9ad3ea', sky2: '#4590c0', leaf: '#9ccb66', leaf2: '#55903f', plum: '#a87cc4', plum2: '#6c4689', ink: '#2a3551', ink2: '#151c2e', slate: '#5b6a8a', wood: '#d79f66', wood2: '#a56c3c', pink: '#f6b3a6', pink2: '#dd7f76', steel: '#c9d3df', steel2: '#8292a8' };
let n = 0, defs = [];
const grad = (c, a, s, e, o) => { const id = 'g' + n++, r = a * Math.PI / 180, x = Math.cos(r) / 2, y = Math.sin(r) / 2; defs.push(`<linearGradient id="${id}" x1="${.5 - x}" y1="${.5 - y}" x2="${.5 + x}" y2="${.5 + y}"><stop offset="${s}" stop-color="${c}" stop-opacity="0"/><stop offset="${e}" stop-color="${c}" stop-opacity="${o}"/></linearGradient>`); return `url(#${id})`; };
/** a filled shape with any number of grainy shades: [colour, direction, from, to, strength] */
const f = (d, fill, ...sh) => `<path d="${d}" fill="${fill}"/>` + sh.map(([c, a = 60, s = .3, e = 1, o = .9]) => `<path d="${d}" fill="${grad(c, a, s, e, o)}" filter="url(#grain)"/>`).join('');
const R = (x, y, w, h, r = 0) => { r = Math.min(r, w / 2, h / 2); return r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z` : `M${x} ${y}h${w}v${h}h${-w}z`; };
const O = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`;
const P = (...p) => 'M' + p.map(q => q.join(' ')).join('L') + 'Z';
const L = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
/** a thick line with grainy shades, for snakes, cables and ribbons */
const S = (d, c, w, ...sh) => L(d, c, w) + sh.map(([k, a = 60, s = .3, e = 1, o = .9]) => `<path d="${d}" fill="none" stroke="${grad(k, a, s, e, o)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#grain)"/>`).join('');
/** white paper: a thin edge keeps it visible on a light page */
const paper = (d, fill = C.white) => f(d, fill, [C.white2, 65, .4, 1.1, .85]) + L(d, '#b5a68a', 1.6, 'opacity=".55"');
const G = (t, ...c) => `<g transform="${t}">${c.flat().join('')}</g>`;
const clip = (d, ...c) => { const id = 'c' + n++; defs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`); return `<g clip-path="url(#${id})">${c.flat().join('')}</g>`; };
const ground = (x, y, a, b = 12, o = .38) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#04070d" opacity="${o}" filter="url(#soft)"/>`;
const T = (x, y, s, t, c, w = 700, a = 'middle', fam = 'pet') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="${a}">${t}</text>`;
const lines = (x, y, w, list, c, gap = 18, sw = 6) => list.map((k, i) => L(`M${x} ${y + i * gap}h${w * k}`, c, sw)).join('');
const svg = parts => { const body = parts.flat(9).join(''); const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 440" width="560" height="440"><defs>
<filter id="grain" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 255 0" result="solid"/><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" seed="7" result="t"/><feColorMatrix in="t" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.4 0 0 0 -.7" result="na"/><feComposite in="SourceAlpha" in2="na" operator="arithmetic" k2="1" k3="1" k4="-1" result="sum"/><feComponentTransfer in="sum" result="m"><feFuncA type="linear" slope="5"/></feComponentTransfer><feComposite in="solid" in2="m" operator="in"/></filter>
<filter id="hand" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".013" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="7" xChannelSelector="R" yChannelSelector="G" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".28" numOctaves="2" seed="9" result="c"/><feDisplacementMap in="b" in2="c" scale="2.6" xChannelSelector="G" yChannelSelector="R"/></filter>
<filter id="soft" x="-30%" y="-150%" width="160%" height="400%"><feGaussianBlur stdDeviation="8 5"/></filter>${defs.join('')}</defs><g filter="url(#hand)">${body}</g></svg>`; defs = []; return s; };
module.exports = { S, paper, C, f, R, O, P, L, G, clip, ground, T, lines, svg };
