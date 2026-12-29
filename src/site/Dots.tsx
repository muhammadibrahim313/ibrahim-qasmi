import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { THINGS } from '@/data/everything';
import { dots } from '@/dots/engine';
import { day } from './day';

const Mark = createContext<(list: number[]) => void>(() => undefined);
/** Rings the given dots in the picture next to a list. */
export const useMark = () => useContext(Mark);

const Dots = ({ children }: { children: ReactNode }) => {
  const canvas = useRef<HTMLCanvasElement>(null), card = useRef<HTMLDivElement>(null), engine = useRef<ReturnType<typeof dots>>(), [on, setOn] = useState<number | null>(null), [touch, setTouch] = useState(false);
  useEffect(() => {
    engine.current = dots(canvas.current!, (i, x, y, t) => {
      setOn(i); setTouch(t); const c = card.current; if (i === null || !c) return;
      const w = document.documentElement.clientWidth, half = Math.min(150, w / 2 - 8), up = y - scrollY > 190; c.style.left = `${Math.max(half + 8, Math.min(w - half - 8, x))}px`; c.style.top = `${y + (up ? -16 : 18)}px`; c.dataset.up = String(up);
    });
    return () => engine.current?.stop();
  }, []);
  const t = on === null ? null : THINGS[on];
  return (
    <Mark.Provider value={l => engine.current?.mark(l)}>
      <canvas ref={canvas} className="dots" aria-hidden="true" />
      {children}
      <div ref={card} className="card" hidden={!t} data-touch={touch} data-nodots style={t ? { ['--c' as string]: `var(--${t.k})` } : undefined}>
        {t && <><p>{[t.s, day(t.d)].filter(Boolean).join(', ')}</p><b>{t.t}</b><p>{t.r}</p>{touch && <a href={t.u} target="_blank" rel="noopener noreferrer">Open it</a>}</>}
      </div>
    </Mark.Provider>
  );
};
export default Dots;
