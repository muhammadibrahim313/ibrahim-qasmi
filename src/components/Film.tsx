import { useEffect, useState } from 'react';
import useSeen from '@/components/useSeen';

/** `at` is the point the camera moves towards, and `zoom` is how near it gets */
export type Shot = { src: string; alt: string; at: string; zoom: number };

/** Photos of one moment. They change by themselves while somebody can see them, and stop under the mouse and after a choice.
    The bar of the photo you see fills up until the next one comes */
const Film = ({ name, shots, onChange }: { name: string; shots: Shot[]; onChange: (src: string) => void }) => {
  const [box, seen] = useSeen<HTMLDivElement>(0.6);
  const [at, setAt] = useState(0), [still, setStill] = useState(false), [chosen, setChosen] = useState(false);
  const runs = seen && !still && !chosen;
  useEffect(() => { onChange(shots[at].src); }, [at, onChange, shots]);
  // The bar starts again when the mouse leaves, so the time does too
  useEffect(() => {
    if (!runs || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const next = setTimeout(() => setAt((at + 1) % shots.length), 6500);
    return () => clearTimeout(next);
  }, [at, runs, shots.length]);

  return (
    <>
    <div ref={box} onMouseEnter={() => setStill(true)} onMouseLeave={() => setStill(false)} className="absolute inset-0 overflow-hidden rounded-t-lg">
      {shots.map((p, i) => (
        <img key={p.src} src={p.src} alt={p.alt} aria-hidden={i !== at} loading="lazy" decoding="async" style={{ transformOrigin: p.at, '--zoom': p.zoom } as React.CSSProperties} className={`film ${i === at ? 'on' : ''} ${seen ? 'run' : ''}`} />
      ))}
    </div>
      <div role="group" aria-label={name} className="absolute left-1/2 top-full z-10 flex -translate-x-1/2">
        {shots.map((p, i) => (
          <button key={p.src} type="button" aria-label={`Photo ${i + 1} of ${shots.length}`} aria-pressed={i === at} onClick={() => { setAt(i); setChosen(true); }} className="group/dot flex h-7 items-center px-1.5">
            <span className={`relative h-[7px] overflow-hidden rounded-full transition-[width,background-color] duration-700 ${i === at ? 'w-10 bg-primary/25' : 'w-[7px] bg-primary/50 group-hover/dot:bg-primary'}`}>
              {i === at && <span key={String(runs)} className={`absolute inset-0 rounded-full bg-primary ${runs ? 'film-bar' : ''}`} />}
            </span>
          </button>
        ))}
      </div>
    </>
  );
};

export default Film;
