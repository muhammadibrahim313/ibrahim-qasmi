import { useEffect, useRef } from 'react';

const DOTS = { backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1.2px, transparent 1.4px)', backgroundSize: '32px 32px' };

/** The hero background: quiet dots, and a soft light that brightens the dots around the pointer.
    Without a mouse the light rests behind the portrait. It starts 5rem higher, so it is behind the menu too. */
const AnimatedGridBackground = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, hero = el?.parentElement;
    if (!el || !hero || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0, x = 0.75, y = 0.5, toX = x, toY = y;
    // The light follows a little behind the pointer, so it glides
    const step = () => {
      x += (toX - x) * 0.09;
      y += (toY - y) * 0.09;
      el.style.setProperty('--x', `${x * 100}%`);
      el.style.setProperty('--y', `${y * 100}%`);
      frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    const aim = (nx: number, ny: number) => { toX = nx; toY = ny; if (!frame) frame = requestAnimationFrame(step); };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); aim((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
    const rest = () => aim(0.75, 0.5);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', rest);
    return () => { cancelAnimationFrame(frame); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', rest); };
  }, []);

  const light = (size: string) => `radial-gradient(circle ${size} at var(--x, 75%) var(--y, 50%), #000, transparent)`;
  return (
    <div ref={root} aria-hidden="true" className="absolute inset-x-0 bottom-0 -top-20 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle 34rem at var(--x, 75%) var(--y, 50%), hsl(var(--primary) / 0.13), transparent)' }} />
      <div className="absolute inset-0 opacity-[0.16]" style={DOTS} />
      <div className="absolute inset-0 opacity-80" style={{ ...DOTS, maskImage: light('20rem'), WebkitMaskImage: light('20rem') }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
};

export default AnimatedGridBackground;
