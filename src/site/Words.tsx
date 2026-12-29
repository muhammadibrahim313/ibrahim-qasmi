import { useState } from 'react';
import Dotted from './Dotted';
import { WORDS } from './texts';

const Words = () => {
  const [n, set] = useState(0), w = WORDS[n];
  return (
    <section className="words" id="words" data-nodots>
      <h2><Dotted>What people say</Dotted></h2>
      <blockquote key={n} aria-live="polite"><p>{w.q}</p><footer><b>{w.by}</b>{w.who}</footer></blockquote>
      <p className="who">{WORDS.map((o, i) => <button key={o.by} aria-pressed={i === n} onClick={() => set(i)}>{o.by}</button>)}</p>
    </section>
  );
};
export default Words;
