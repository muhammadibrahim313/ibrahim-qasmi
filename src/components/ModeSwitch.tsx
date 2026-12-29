import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const COLOURS = [['turquoise', 'Turquoise', 'hsl(187 85% 50%)'], ['ice', 'Ice blue', 'hsl(204 95% 74%)'], ['sage', 'Green', 'hsl(140 42% 66%)'], ['mint', 'Mint', 'hsl(165 52% 55%)'], ['lavender', 'Lavender', 'hsl(255 75% 78%)'], ['sand', 'Sand', 'hsl(32 48% 70%)'], ['amber', 'Amber', 'hsl(38 85% 62%)'], ['coral', 'Coral', 'hsl(12 92% 70%)']];
const saved = (key: string, normal: string) => { try { return localStorage.getItem(key) ?? normal; } catch { return normal; } };

/** Only for choosing the look: eight colours, dark or light. Once one is chosen, the colours go and the light switch can stay. */
const LookPicker = () => {
  const [accent, setAccent] = useState(() => saved('look-accent', 'turquoise')), [mode, setMode] = useState(() => saved('look-mode', 'dark'));
  useEffect(() => {
    Object.assign(document.documentElement.dataset, { accent, mode });
    try { localStorage.setItem('look-accent', accent); localStorage.setItem('look-mode', mode); } catch { /* it works without saving too */ }
  }, [accent, mode]);
  return (
    <div role="group" aria-label="Choose the look" className="fixed z-50 left-1/2 -translate-x-1/2 bottom-20 lg:bottom-5 flex items-center gap-1 sm:gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-xl">
      {COLOURS.map(([id, name, colour]) => (
        <button key={id} type="button" title={name} aria-label={name} aria-pressed={accent === id} onClick={() => setAccent(id)} className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-full border-4 border-card" style={{ background: colour, boxShadow: accent === id ? '0 0 0 2px hsl(var(--foreground))' : undefined }} />
      ))}
      <button type="button" onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')} className="inline-flex items-center gap-2 min-h-[36px] pl-2 pr-1 text-sm text-foreground whitespace-nowrap">{mode === 'dark' ? <><Sun className="h-4 w-4" /> Light</> : <><Moon className="h-4 w-4" /> Dark</>}</button>
    </div>
  );
};

export default LookPicker;
