import { useEffect, useState } from 'react';
import { FONTS, settings, THEMES } from './themes';

/** Only in the preview: flip through the themes. 0 is the site as it is today. */
const Picker = () => {
  const p = new URLSearchParams(location.search), [n, setN] = useState(() => Math.min(THEMES.length, Math.max(0, +(p.get('theme') ?? 1) || 0))), [font, setFont] = useState(p.get('font') || ''), t = THEMES[n - 1], all = THEMES.length + 1;
  useEffect(() => {
    const root = document.documentElement, s = t ? settings(t) : {}; root.removeAttribute('style'); for (const [k, v] of Object.entries(s)) root.style.setProperty(k, v); if (font) root.style.setProperty('--font', `'${font}'`);
    const q = new URLSearchParams({ theme: String(n) }); if (font) q.set('font', font); history.replaceState(null, '', '?' + q + location.hash);
  }, [n, font, t]);
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.target as Element).closest('input,select,textarea,[role=tab]')) return; if (e.key === 'ArrowRight') setN(v => (v + 1) % all); if (e.key === 'ArrowLeft') setN(v => (v + all - 1) % all); }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, [all]);
  return (
    <aside className="picker" aria-label="Theme preview">
      <div className="picker-now"><button onClick={() => setN((n + all - 1) % all)} aria-label="Previous theme">‹</button><b aria-live="polite">{n ? `${n}. ${t!.name}` : 'Your site today'}</b><button onClick={() => setN((n + 1) % all)} aria-label="Next theme">›</button></div>
      <div className="picker-all">{THEMES.map((x, i) => <button key={x.name} aria-pressed={n === i + 1} aria-label={x.name} title={x.name} style={{ background: `linear-gradient(135deg, ${x.ground} 50%, ${x.main} 50%)` }} onClick={() => setN(i + 1)}>{i + 1}</button>)}</div>
      <label>Font <select value={font} onChange={e => setFont(e.target.value)}><option value="">{t ? `${t.font} (this theme)` : 'Bricolage Grotesque (today)'}</option>{FONTS.map(f => <option key={f}>{f}</option>)}</select></label>
    </aside>
  );
};
export default Picker;
