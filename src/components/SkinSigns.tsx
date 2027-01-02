// The picture of the skin lesion paper: a lesion and the five signs that doctors check, drawn by hand
const SIGNS = [['A', 'Asymmetry'], ['B', 'Border'], ['C', 'Colour'], ['D', 'Diameter'], ['E', 'Evolution']];

const SkinSigns = () => (
  <svg viewBox="0 0 640 400" role="img" aria-label="Drawing of a skin lesion with the five signs: asymmetry, border, colour, diameter, evolution" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
    <defs>
      <radialGradient id="skin" cx="38%" cy="45%" r="80%"><stop offset="0" stopColor="#d9a583" /><stop offset=".55" stopColor="#b87d5c" /><stop offset="1" stopColor="#5a382a" /></radialGradient>
      <radialGradient id="mole" cx="42%" cy="42%" r="62%"><stop offset="0" stopColor="#2a1610" /><stop offset=".55" stopColor="#4f2a1b" /><stop offset="1" stopColor="#7d4a31" /></radialGradient>
      <filter id="pores" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 .16  0 0 0 0 .08  0 0 0 0 .05  0 0 0 .55 -.14" /></filter>
      <filter id="rough" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="9" /><feDisplacementMap in="SourceGraphic" scale="26" /><feGaussianBlur stdDeviation="1.6" /></filter>
    </defs>
    <rect width="640" height="400" fill="url(#skin)" />
    <g filter="url(#rough)">
      <path d="M128 196c-6-52 40-92 92-88 44 3 88 20 96 66 7 42-14 66-44 88-34 25-92 24-120-4-14-15-22-38-24-62z" fill="url(#mole)" />
      <ellipse cx="262" cy="168" rx="34" ry="26" fill="#1c0e0a" opacity=".75" /><ellipse cx="180" cy="232" rx="30" ry="18" fill="#94593b" opacity=".7" />
    </g>
    <rect width="640" height="400" filter="url(#pores)" />
    <circle cx="222" cy="196" r="142" fill="none" stroke="#26c4d9" strokeWidth="2.5" />
    <g stroke="#26c4d9" strokeWidth="2"><path d="M222 54v16M222 322v16M80 196h16M348 196h16" /><path d="M222 100v192" strokeDasharray="3 8" opacity=".8" /></g>
    <rect x="410" width="230" height="400" fill="#171614" opacity=".72" />
    {SIGNS.map(([letter, word], i) => (
      <g key={letter} transform={`translate(436 ${74 + i * 63})`}>
        <text fontSize="34" fontWeight="700" fill="#26c4d9" dominantBaseline="middle">{letter}</text>
        <text x="40" fontSize="22" fill="#f1ece3" dominantBaseline="middle">{word}</text>
      </g>
    ))}
  </svg>
);

export default SkinSigns;
