const { S, paper, C, f, R, O, P, L, G, clip, ground, T, lines, svg } = require('./kit.cjs');
const A = {};
const bubble = (x, y, w, h, c, c2, inside = '') => f(`M${x + 12} ${y}h${w - 24}a12 12 0 0 1 12 12v${h - 24}a12 12 0 0 1 -12 12H${x + 44}l-22 20v-20H${x + 12}a12 12 0 0 1 -12 -12V${y + 12}a12 12 0 0 1 12 -12z`, c, [c2, 60, .3, 1.05, .85]) + inside;
// Ten models vote on a post
A.date = () => svg([
  ground(290, 410, 170), G('rotate(-12 232 120)', bubble(166, 60, 124, 96, C.sky, C.sky2, lines(186, 86, 84, [1, .7, .85], C.white, 20, 8))), G('rotate(10 356 110)', bubble(304, 34, 116, 92, C.coral, C.coral2, T(362, 98, 58, '!', C.white, 800))),
  f(P([136, 208], [184, 164], [440, 164], [402, 208]), C.teal, [C.teal2, 0, .2, 1, .8]), f(P([230, 192], [246, 178], [356, 178], [344, 192]), C.ink2),
  clip(R(150, 40, 280, 146), G('rotate(-12 232 120)', bubble(166, 60, 124, 96, C.sky, C.sky2, lines(186, 86, 84, [1, .7, .85], C.white, 20, 8))), G('rotate(10 356 110)', bubble(304, 34, 116, 92, C.coral, C.coral2, T(362, 98, 58, '!', C.white, 800)))),
  f(R(136, 206, 266, 198, 6), C.teal, [C.teal2, 70, .35, 1.1, .9]), f(P([402, 206], [440, 164], [440, 356], [402, 404]), C.teal2, [C.ink2, 80, .2, 1.3, .6]),
  Array.from({ length: 10 }, (_, i) => { const x = 172 + (i % 5) * 48, y = 262 + Math.floor(i / 5) * 54, no = i === 7; return f(O(x, y, 18), no ? C.white2 : C.white, [C.white2, 60, .4, 1, .7]) + (no ? L(`M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`, C.slate, 5) : L(`M${x - 8} ${y}l6 7 10 -13`, C.coral, 6)); }),
  L('M168 370H372', C.white, 6, 'opacity=".55"'),
]);
// How a child walks: six moments of one step, with the joints
A.gait = () => { const pose = (x, c, c2, a, b, k1, k2, arm, o) => { const hip = [x, 232], sh = [x + 8, 138], lim = (p, an, l) => [p[0] + Math.sin(an) * l, p[1] + Math.cos(an) * l], kn1 = lim(hip, a, 72), an1 = lim(kn1, a - k1, 70), kn2 = lim(hip, b, 72), an2 = lim(kn2, b - k2, 70), el1 = lim(sh, -arm, 46), h1 = lim(el1, -arm + .5, 42), el2 = lim(sh, arm, 46), h2 = lim(el2, arm + .5, 42), pt = q => q.map(v => v.toFixed(1)).join(' '), foot = q => `M${pt(q)}l20 2`; return `<g opacity="${o}">` + L(`M${pt(sh)}L${pt(el2)}L${pt(h2)}M${pt(hip)}L${pt(kn2)}L${pt(an2)}${foot(an2)}`, c2, 9) + L(`M${pt(sh)}L${pt(hip)}L${pt(kn1)}L${pt(an1)}${foot(an1)}M${pt(sh)}L${pt(el1)}L${pt(h1)}`, c, 9) + f(O(x + 14, 100, 25), c, [c2, 60, .3, 1, .8]) + [sh, hip, kn1, an1, kn2, an2, el1, el2].map(q => f(O(q[0], q[1], 8.5), C.ink) + f(O(q[0], q[1], 5.5), C.white)).join('') + '</g>'; };
  return svg([ground(290, 392, 220, 10, .3), L('M50 384H514', C.slate, 5), Array.from({ length: 10 }, (_, i) => L(`M${64 + i * 48} 384v12`, C.slate, 4)).join(''), pose(100, C.sky2, C.sky2, .45, -.35, .1, .5, .5, .42), pose(186, C.teal, C.teal2, .28, -.12, .2, .75, .3, .6), pose(276, C.leaf, C.leaf2, .02, .25, .05, 1, .06, .78), pose(368, C.amber, C.amber2, -.2, .5, .1, .75, -.3, .92), pose(462, C.coral, C.coral2, -.4, .5, .3, .12, -.55, 1)]); };
// A heartbeat on paper, with a stain from a cup
A.ecg = () => { const d = 'M70 96 156 86 250 98 346 84 498 96 492 180 502 262 490 352 392 344 288 356 180 344 66 354 76 262 64 178Z'; return svg([
  ground(284, 372, 190, 12, .35), G('rotate(-4 280 220)', f(d, C.pink, [C.pink2, 60, .4, 1.1, .7]), clip(d, L(Array.from({ length: 22 }, (_, i) => `M${66 + i * 21} 80V360`).join('') + Array.from({ length: 14 }, (_, i) => `M60 ${84 + i * 21}H506`).join(''), C.pink2, 1.6, 'opacity=".55"'),
    `<circle cx="392" cy="256" r="66" fill="${C.wood}" opacity=".28"/>` + L(O(392, 256, 66), C.wood2, 11, 'opacity=".75" stroke-dasharray="300 14 70 8"') + L(O(389, 259, 57), C.wood2, 3, 'opacity=".5"'), f(O(300, 312, 9), C.wood2), f(O(318, 326, 5), C.wood2),
    L('M60 170H112C122 170 124 156 132 156S142 170 150 170H162L170 182 184 100 198 212 208 170H232C244 170 246 148 258 148S272 170 284 170H300L308 182 322 100 336 212 346 170H372C382 170 386 148 398 148S412 170 424 170H510', C.ink, 7),
    L('M60 290H112C122 290 124 278 132 278S142 290 150 290H162L170 300 184 232 198 324 208 290H262', C.ink, 7), L('M262 290H350', C.ink, 7, 'stroke-dasharray="3 15" opacity=".6"')),
    f(P([498, 96], [462, 90], [494, 130]), C.pink2, [C.coral2, 60, .2, 1.2, .5])),
  f('M108 306', C.pink)]); };
// Learn the new, keep the old
A.lora = () => svg([
  ground(280, 404, 200), f(P([280, 262], [346, 396], [214, 396]), C.slate, [C.ink2, 60, .2, 1.1, .8]), G('rotate(-7 280 256)', f(R(52, 246, 456, 22, 9), C.wood, [C.wood2, 0, .3, 1, .85]),
    f(R(76, 212, 128, 34, 5), C.plum, [C.plum2, 0, .3, 1, .8]), f(R(84, 176, 116, 34, 5), C.sky2, [C.ink2, 0, .3, 1.4, .5]), f(R(72, 142, 120, 32, 5), C.teal, [C.teal2, 0, .3, 1, .8]), [[94, 229], [100, 193], [88, 158]].map(([x, y]) => L(`M${x} ${y}h44`, C.white, 6, 'opacity=".8"')), 
    f(R(362, 142, 112, 104, 8), C.amber, [C.amber2, 60, .3, 1.05, .9]), f('M418 162C420 184 428 192 450 194C428 196 420 204 418 226C416 204 408 196 386 194C408 192 416 184 418 162Z', C.white), 
    f(O(280, 257, 19), C.coral, [C.coral2, 60, .2, 1, .8]), L('M280 257 290 246', C.white, 5)),
  L('M418 60V96M392 78H444', C.amber, 9),
]);
// Inside the eye, and what the model looks at
A.retina = () => { const eye = O(258, 220, 164); return svg([
  ground(270, 408, 140, 9, .3), f(eye, C.coral, [C.coral2, 35, .35, 1.05, .95], [C.amber, 200, .55, 1.2, .6]), clip(eye, f(O(188, 206, 38), C.amber, [C.amber2, 40, .4, 1.1, .8]), f(O(182, 204, 16), C.white),
    L('M184 200C200 150 250 118 330 112M184 200C190 140 180 96 200 50M184 210C204 270 256 306 330 316M184 210C188 270 176 330 200 392M182 206C150 190 120 180 92 186M182 210C152 226 124 246 98 244', C.coral2, 9), L('M236 140C262 152 290 154 316 146M250 296C276 282 300 280 326 288M196 122C172 104 150 100 128 104M192 306C168 318 150 322 126 318M280 116C296 96 316 86 340 84M284 308C300 330 318 344 344 350', C.coral2, 5)),
  f(O(346, 218, 20), C.coral2, [C.ink2, 60, .3, 1.4, .5]),
  L('M424 304 494 384', C.ink, 26), S('M424 304 494 384', C.slate, 18, [C.ink2, 60, .2, 1.1, .8]), clip(O(364, 234, 82), f(O(364, 234, 82), C.plum2), f(O(360, 232, 66), C.teal, [C.leaf, 60, .2, 1, .5]), f(O(352, 226, 46), C.amber, [C.amber2, 60, .3, 1, .6]), f(O(346, 218, 24), C.coral, [C.coral2, 60, .3, 1, .7]), L('M330 116C330 180 420 230 446 220M290 290C340 280 380 300 400 340', C.white, 4, 'opacity=".45"')), L(O(364, 234, 82), C.steel, 13), L('M306 196C314 180 326 170 342 164', C.white, 6, 'opacity=".7"'),
]); };
// Two cells in one picture, and one is only a copy
A.forgery = () => { const dish = O(280, 222, 168), cell = (x, y, r = 0) => G(`translate(${x} ${y}) rotate(${r})`, f('M-40 -8C-44 -36 -18 -44 4 -40C32 -44 46 -20 40 4C42 30 18 42 -6 38C-30 42 -42 20 -40 -8Z', C.plum, [C.plum2, 60, .3, 1.05, .85]), f(O(-6, -4, 15), C.plum2, [C.ink2, 60, .3, 1.3, .6]), f(O(18, 14, 6), C.pink), f(O(16, -18, 5), C.pink)); return svg([
  ground(280, 404, 150, 10, .32), f(dish, C.sky, [C.sky2, 50, .4, 1.1, .8]), f(O(280, 218, 150), '#d9eef4', [C.sky, 60, .4, 1.1, .9]),
  G('translate(296 112) scale(.62)', f('M-40 -8C-50 -30 -10 -50 14 -36C50 -34 44 6 30 24C20 44 -30 40 -40 -8Z', C.teal, [C.teal2, 60, .3, 1, .8]), f(O(0, -4, 14), C.teal2)), G('translate(290 334) scale(.7)', f('M-30 -20C-20 -46 30 -40 42 -10C46 24 10 44 -18 34C-46 24 -40 0 -30 -20Z', C.leaf, [C.leaf2, 60, .3, 1, .8]), f(O(4, 0, 14), C.leaf2)), G('translate(166 300) scale(.45)', f(O(0, 0, 40), C.amber, [C.amber2, 60, .3, 1, .8])), G('translate(392 138) scale(.42)', f(O(0, 0, 40), C.coral, [C.coral2, 60, .3, 1, .8])),
  cell(204, 208), cell(364, 236), L(R(146, 152, 116, 112, 8), C.ink, 5, 'stroke-dasharray="3 13"'), L(R(306, 180, 116, 112, 8), C.ink, 5, 'stroke-dasharray="3 13"'), L('M262 214C276 216 290 222 300 230M288 214 302 231 280 234', C.ink, 6), L('M154 146C176 112 208 90 246 82', C.white, 9, 'opacity=".85"'),
]); };
module.exports = A;
