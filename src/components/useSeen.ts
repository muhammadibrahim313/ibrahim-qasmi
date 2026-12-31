import { useEffect, useRef, useState } from 'react';

/** True while the element is on the screen, so a small show starts when somebody can see it, and again when they come back */
const useSeen = <T extends Element>(part = 0.45) => {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= part) setSeen(true); else if (!e.isIntersecting) setSeen(false); }, { threshold: [0, part] });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [part]);
  return [ref, seen] as const;
};

export default useSeen;
