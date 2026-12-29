/** A theme is six colours and a font. Everything else on the page is mixed from them. */
export type Theme = { name: string; ground: string; box: string; text: string; soft: string; main: string; second: string; font: string };
export const FONTS = ['Bricolage Grotesque', 'Onest', 'Schibsted Grotesk', 'Gabarito', 'Red Hat Display', 'Funnel Display', 'Familjen Grotesk', 'Figtree', 'Rethink Sans'];

export const THEMES: Theme[] = [
  { name: 'Charcoal and orange', ground: '#171412', box: '#221d1a', text: '#f8f2ec', soft: '#b9ada3', main: '#ff7a33', second: '#ffc08a', font: 'Onest' },
  { name: 'Night blue and orange', ground: '#0b1324', box: '#131e35', text: '#f3f5fa', soft: '#a3aec4', main: '#ff8b3d', second: '#ffd0a3', font: 'Red Hat Display' },
  { name: 'Petrol and coral', ground: '#06282e', box: '#0b363d', text: '#f7f1e3', soft: '#a9c4c3', main: '#ff7a5a', second: '#ffcb45', font: 'Schibsted Grotesk' },
  { name: 'Forest and mint', ground: '#0e1f18', box: '#162c23', text: '#f0f6ee', soft: '#a5bdb0', main: '#7fdca4', second: '#e6f27a', font: 'Figtree' },
  { name: 'Plum and peach', ground: '#1e1226', box: '#2a1a35', text: '#f9f1f6', soft: '#bfabc8', main: '#ffa07a', second: '#ffd3e0', font: 'Gabarito' },
  { name: 'Coffee and caramel', ground: '#211813', box: '#2d211a', text: '#fbf3e8', soft: '#c3b09f', main: '#eba55e', second: '#f6dcb8', font: 'Familjen Grotesk' },
  { name: 'Graphite and lime', ground: '#141516', box: '#1d1f20', text: '#f4f5f2', soft: '#a9adab', main: '#c4ee4f', second: '#f0f7c9', font: 'Funnel Display' },
  { name: 'Royal blue and sun', ground: '#0d1c56', box: '#152770', text: '#f5f6ff', soft: '#b3bde6', main: '#ffc545', second: '#ffe9b3', font: 'Rethink Sans' },
  { name: 'Wine and rose', ground: '#260f19', box: '#341824', text: '#fcf0f3', soft: '#c9aab5', main: '#ff93a8', second: '#ffd9b8', font: 'Schibsted Grotesk' },
  { name: 'Sand and rust', ground: '#f6efe3', box: '#fffaf1', text: '#2a1c14', soft: '#6d5a4d', main: '#b2441a', second: '#7a3b12', font: 'Bricolage Grotesque' },
  { name: 'Light and cobalt', ground: '#f3f5fb', box: '#ffffff', text: '#101830', soft: '#55607c', main: '#2446dd', second: '#0c86b8', font: 'Onest' },
  { name: 'Cream and forest', ground: '#f2f3e8', box: '#fcfdf5', text: '#16241c', soft: '#54655a', main: '#176a45', second: '#a35a12', font: 'Figtree' },
];

const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const light = (h: string) => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
/** "h s% l%", the way the style sheet wants it */
const hsl = (hex: string) => { const [r, g, b] = rgb(hex).map(v => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; const h = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return `${(h * 60).toFixed(1)} ${(d ? (d / (1 - Math.abs(2 * l - 1))) * 100 : 0).toFixed(1)}% ${(l * 100).toFixed(1)}%`; };

/** All settings of the style sheet for one theme. */
export const settings = (t: Theme): Record<string, string> => {
  const dark = light(t.ground) < 0.3, line = mix(t.box, t.text, dark ? 0.14 : 0.16), on = light(t.main) > 0.3 ? mix(t.ground, '#000000', dark ? 0.35 : 0.9) : '#ffffff', deep = dark ? mix(t.main, '#000000', 0.55) : t.main;
  const v = { background: t.ground, foreground: t.text, card: t.box, 'card-foreground': t.text, popover: t.box, 'popover-foreground': t.text, primary: t.main, 'primary-foreground': on, secondary: mix(t.box, t.text, 0.06), 'secondary-foreground': t.text, muted: mix(t.box, t.text, 0.1), 'muted-foreground': t.soft, accent: t.main, 'accent-foreground': on, border: line, input: line, ring: t.main, second: t.second, glow: dark ? mix(t.main, '#ffffff', 0.25) : mix(t.main, '#ffffff', 0.6), deep, ink: dark ? mix(t.ground, '#000000', 0.45) : mix(t.text, '#000000', 0.2), 'card-hover': mix(t.box, t.text, 0.12) };
  return { ...Object.fromEntries(Object.entries(v).map(([k, c]) => ['--' + k, hsl(c)])), '--font': `'${t.font}'`, '--neon-glow': '0 8px 24px hsl(var(--primary) / 0.18)', 'color-scheme': dark ? 'dark' : 'light' };
};
