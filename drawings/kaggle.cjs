const { S, paper, C, f, R, O, P, L, G, clip, ground, T, lines, svg } = require('./kit.cjs');
const A = {};
const bub = (x, y, c, c2, inner, k = 1) => G(`translate(${x} ${y}) scale(${k})`, f('M12 0H108A12 12 0 0 1 120 12V62A12 12 0 0 1 108 74H48L26 96V74H12A12 12 0 0 1 0 62V12A12 12 0 0 1 12 0Z', c, [c2, 60, .3, 1.05, .85]), inner);
const row = lines(22, 26, 76, [1, .62], C.white, 22, 8);
// Which post is dangerous?
A.extremism = () => svg([
  ground(280, 406, 190, 10, .3), bub(56, 54, C.sky, C.sky2, row), bub(216, 34, C.teal, C.teal2, row), bub(378, 62, C.leaf, C.leaf2, row), bub(40, 186, C.leaf, C.leaf2, row), bub(386, 200, C.sky, C.sky2, row), bub(78, 304, C.teal, C.teal2, row, .9), 
  L('M354 306 446 404', C.ink, 32), S('M354 306 446 404', C.slate, 22, [C.ink2, 60, .2, 1.1, .8]), f(O(276, 222, 104), '#dff0f3', [C.sky, 60, .5, 1.2, .7]), G('translate(204 172) scale(1.22)', f('M12 0H108A12 12 0 0 1 120 12V62A12 12 0 0 1 108 74H48L26 96V74H12A12 12 0 0 1 0 62V12A12 12 0 0 1 12 0Z', C.coral, [C.coral2, 60, .3, 1.05, .85]), T(60, 60, 60, '!', C.white, 800)), L(O(276, 222, 104), C.steel, 15), L('M196 178C206 156 222 142 242 134', C.white, 7, 'opacity=".8"'),
]);
// The smallest network wins: golf with a neural network
A.golf = () => svg([
  f('M34 404C96 322 200 306 300 322S486 330 528 404Z', C.leaf, [C.leaf2, 80, .2, 1, .9]), f(O(392, 350, 44, 11), C.ink2), L('M392 348V72', C.steel, 9), f('M396 74C430 60 452 96 498 78V156C454 172 432 136 396 152Z', C.coral, [C.coral2, 30, .3, 1.05, .85]), T(446, 134, 40, '26', C.white, 800),
  ground(194, 372, 78, 9, .4), paper(O(190, 284, 86)), clip(O(190, 284, 86), (() => { const q = [[128, 250], [128, 318], [180, 226], [180, 284], [180, 342], [240, 256], [240, 316]], e = [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5], [2, 6], [3, 6], [4, 6]]; return e.map(([a, b]) => L(`M${q[a]}L${q[b]}`, C.slate, 3.5, 'opacity=".75"')).join('') + q.map(([x, y], i) => f(O(x, y, 12), [C.sky2, C.sky2, C.amber, C.teal, C.plum, C.coral, C.coral][i], [C.ink2, 60, .5, 1.5, .5])).join(''); })()),
  L('M292 296C320 286 336 292 350 316', C.steel2, 5, 'stroke-dasharray="2 14"'),
]);
// How much does the grass weigh?
A.pasture = () => svg([
  ground(280, 410, 170), f('M150 236H410L442 404H118Z', C.coral, [C.coral2, 60, .35, 1.1, .9]), f(O(280, 318, 66), C.white, [C.white2, 60, .4, 1.1, .8]), Array.from({ length: 11 }, (_, i) => { const a = (-210 + i * 24) * Math.PI / 180; return L(`M${280 + Math.cos(a) * 52} ${318 + Math.sin(a) * 52}L${280 + Math.cos(a) * 60} ${318 + Math.sin(a) * 60}`, C.slate, 4); }).join(''), L('M280 318 312 282', C.coral2, 7), f(O(280, 318, 9), C.ink), 
  f(R(248, 212, 64, 28, 4), C.steel2), f(R(110, 190, 340, 26, 10), C.steel, [C.steel2, 0, .3, 1, .9]), f('M136 190C140 158 152 150 172 154H392C414 150 424 164 426 190Z', C.wood2, [C.ink2, 80, .2, 1.4, .6]),
  Array.from({ length: 21 }, (_, i) => { const x = 138 + i * 13.4, h = 60 + ((i * 37) % 62), l = ((i * 53) % 44) - 22; return f(`M${x} 166C${x} ${166 - h * .5} ${x + l * .4} ${166 - h * .8} ${x + l} ${166 - h}C${x + l * .6 + 12} ${166 - h * .7} ${x + 14} ${166 - h * .4} ${x + 15} 166Z`, i % 3 ? C.leaf : '#bddb74', [C.leaf2, 90, .2, 1, .85]); }), [[196, 62], [330, 58]].map(([x, y]) => L(`M${x} 150V${y + 8}`, C.leaf2, 4) + [0, 72, 144, 216, 288].map(a => G(`translate(${x} ${y}) rotate(${a})`, f(O(0, -10, 6, 9), C.amber))).join('') + f(O(x, y, 6), C.coral2)),
]);
// One stamp, twice the same cells
A.stamp = () => svg([
  ground(290, 410, 190), G('rotate(-3 280 330)', paper(P([66, 262], [494, 262], [522, 404], [38, 404])), G('translate(150 336) scale(1 .62)', f('M-46 -8C-50 -40 -20 -50 4 -46C38 -50 52 -22 46 6C48 36 20 48 -8 44C-36 48 -48 22 -46 -8Z', C.plum, [C.plum2, 60, .3, 1, .8]), f(O(-6, -4, 16), C.plum2), f(O(20, 16, 7), C.pink)), G('translate(414 336) scale(1 .62)', f('M-46 -8C-50 -40 -20 -50 4 -46C38 -50 52 -22 46 6C48 36 20 48 -8 44C-36 48 -48 22 -46 -8Z', C.plum, [C.plum2, 60, .3, 1, .8]), f(O(-6, -4, 16), C.plum2), f(O(20, 16, 7), C.pink)), L('M214 336H342M322 320 344 336 322 352', C.coral, 8, '')),
  G('translate(18 -14) rotate(9 396 180)', f(R(340, 216, 114, 26, 6), C.plum2, [C.ink2, 0, .3, 1.2, .5]), f(R(332, 176, 130, 44, 10), C.wood, [C.wood2, 30, .3, 1, .9]), f('M372 178C378 140 362 118 362 86C362 58 378 44 397 44S432 58 432 86C432 118 416 140 422 178Z', C.wood, [C.wood2, 20, .4, 1, .95]), L('M378 72C378 62 384 58 392 56', C.white, 7, 'opacity=".55"')),
]);
// A clay letter, 4,000 years old, speaks again
A.clay = () => { const t = 'M112 96C168 80 268 82 322 96C338 170 338 272 322 352C262 368 172 368 112 352C96 270 96 178 112 96Z', w = (x, y, r) => G(`translate(${x} ${y}) rotate(${r})`, f('M-8 -7H8L2 2 1 24H-1L-2 2Z', C.ink2)); return svg([
  ground(250, 396, 170), f(t, C.wood, [C.wood2, 50, .35, 1.1, .95]), clip(t, Array.from({ length: 6 }, (_, r) => L(`M100 ${152 + r * 38}H334`, C.wood2, 2.5, 'opacity=".7"') + Array.from({ length: 7 }, (_, i) => { const x = 132 + i * 29 + ((r * 13) % 11), y = 128 + r * 38, k = (r * 7 + i * 5) % 6; return k === 0 ? '' : k < 3 ? w(x, y, 0) : k < 5 ? w(x - 6, y + 4, -90) + w(x + 5, y - 3, 0) : w(x, y - 2, 38) + w(x + 8, y - 2, -30); }).join('')).join('')), L('M126 112C168 102 214 100 250 102', C.white, 6, 'opacity=".35"'),
  f('M344 66H480A22 22 0 0 1 502 88V168A22 22 0 0 1 480 190H412L372 226V190H344A22 22 0 0 1 322 168V88A22 22 0 0 1 344 66Z', C.teal, [C.teal2, 60, .3, 1.1, .85]), T(412, 146, 54, 'Hello', C.white, 700),
]); };
// A photo of the paper becomes a clean signal
A.scan = () => { const d = 'M44 116 236 96 262 330 70 356Z', beat = 'h24c6 0 7-10 12-10s6 10 12 10h8l5 9 9-58 9 78 7-29h16c7 0 8-14 15-14s8 14 15 14h30'; return svg([
  ground(290, 404, 200), f(d, C.pink, [C.pink2, 60, .4, 1.1, .7]), clip(d, G('rotate(-6 150 226)', L(Array.from({ length: 14 }, (_, i) => `M${20 + i * 20} 70V380`).join('') + Array.from({ length: 16 }, (_, i) => `M10 ${70 + i * 20}H290`).join(''), C.pink2, 1.6, 'opacity=".5"'), L('M30 178' + beat, C.ink, 6), L('M30 278' + beat, C.ink, 6), f(O(206, 300, 34, 26), C.wood2, [C.ink2, 60, .5, 1.4, .4]).replace('fill', 'opacity=".45" fill'))),
  G('rotate(7 390 220)', f(R(294, 44, 194, 346, 28), C.slate, [C.ink2, 50, .2, 1.05, .9]), f(R(308, 70, 166, 294, 8), C.ink2), f(R(368, 54, 46, 7, 3), C.ink2), L(Array.from({ length: 7 }, (_, i) => `M308 ${110 + i * 34}H474`).join(''), C.ink, 2), L('M312 190' + beat, C.leaf, 7), L('M312 278' + beat, C.amber, 7), f(O(391, 344, 12), C.white)),
  L('M262 150 306 122M268 312 298 340', C.steel2, 5, 'stroke-dasharray="2 12"'),
]); };
module.exports = A;
