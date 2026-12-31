import { useEffect, useState } from 'react';
import useSeen from '@/components/useSeen';

/** Three photos of the same evening. `at` is where the billboard is, the camera moves towards it */
export const PHOTOS = [
  { src: '/events/times-square-side.webp', alt: 'Times Square in New York, with my portrait on a pink billboard', at: '25% 42%', zoom: 1.14 },
  { src: '/events/times-square-people.webp', alt: 'The crowd in Times Square below the billboard with my portrait', at: '60% 56%', zoom: 1.75 },
  { src: '/events/times-square-close.webp', alt: 'The billboard from close: my portrait, my name and my Topmate page', at: '53% 55%', zoom: 1.1 },
];

/** The photos change by themselves while somebody can see them. They stop under the mouse and after a choice */
const TimesSquare = ({ onChange }: { onChange: (src: string) => void }) => {
  const [box, seen] = useSeen<HTMLDivElement>(0.6);
  const [at, setAt] = useState(0), [still, setStill] = useState(false), [chosen, setChosen] = useState(false);
  useEffect(() => { onChange(PHOTOS[at].src); }, [at, onChange]);
  useEffect(() => {
    if (!seen || still || chosen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const next = setTimeout(() => setAt((at + 1) % PHOTOS.length), 6500);
    return () => clearTimeout(next);
  }, [at, seen, still, chosen]);

  return (
    <div ref={box} onMouseEnter={() => setStill(true)} onMouseLeave={() => setStill(false)} className="absolute inset-0">
      {PHOTOS.map((p, i) => (
        <img key={p.src} src={p.src} alt={p.alt} aria-hidden={i !== at} loading="lazy" style={{ transformOrigin: p.at, '--zoom': p.zoom } as React.CSSProperties} className={`film ${i === at ? 'on' : ''} ${seen ? 'run' : ''}`} />
      ))}
      <div role="group" aria-label="Photos of Times Square" className="absolute bottom-1 right-2 z-10 flex">
        {PHOTOS.map((p, i) => (
          <button key={p.src} type="button" aria-label={`Photo ${i + 1} of ${PHOTOS.length}`} aria-pressed={i === at} onClick={() => { setAt(i); setChosen(true); }} className="flex h-9 w-7 items-center justify-center">
            <span className={`h-2 rounded-full transition-all duration-700 ${i === at ? 'w-5 bg-white' : 'w-2 bg-white/50'}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimesSquare;
