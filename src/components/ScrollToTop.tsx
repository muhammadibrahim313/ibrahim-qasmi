import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Back to the top. The ring around the arrow shows how much of the page is read */
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const rest = document.documentElement.scrollHeight - window.innerHeight;
      ring.current?.style.setProperty('stroke-dashoffset', String(1 - Math.min(1, window.scrollY / Math.max(1, rest))));
      setVisible(window.scrollY > 600);
    };
    const later = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', later);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', later); window.removeEventListener('resize', later); };
  }, []);
  const up = () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <button type="button" onClick={up} aria-label="Back to the top" title="Back to the top" className={`group fixed bottom-20 left-3 lg:bottom-6 lg:left-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-card/90 text-foreground shadow-lg shadow-black/25 backdrop-blur transition-[opacity,transform,color] duration-500 ease-out hover:text-primary ${visible ? '' : 'pointer-events-none translate-y-3 opacity-0'}`}>
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22.5" stroke="hsl(var(--border))" strokeWidth="1.5" />
        <circle ref={ring} cx="24" cy="24" r="22.5" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
      </svg>
      <span className="relative block h-5 w-5 overflow-hidden" aria-hidden="true">
        <ArrowUp className="absolute h-5 w-5 transition-transform duration-500 ease-out group-hover:-translate-y-6" />
        <ArrowUp className="absolute h-5 w-5 translate-y-6 transition-transform duration-500 ease-out group-hover:translate-y-0" />
      </span>
    </button>
  );
};

export default ScrollToTop;
