import { useEffect, useState } from 'react';
import Dotted from './Dotted';
import { kind, out } from './parts';
import { LINKS } from './texts';

/** The bar at the top. `home` is true on the start page, where the links lead to its sections. */
const Bar = ({ home = false }) => {
  const [on, set] = useState(!home), at = home ? '' : '/';
  useEffect(() => { if (!home) return; const f = () => set(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, [home]);
  const links: [string, string, string][] = [['Contests', '#contests', 'compete'], ['Projects', '#projects', 'build'], ['Teaching', '#teaching', 'teach'], ['Research', LINKS.research, 'research'], ['Kaggle', LINKS.kaggle, 'share']], to = (u: string) => (u[0] === '#' ? { href: at + u } : { href: u, ...out });
  return (
    <header className={on ? 'bar on' : 'bar'} data-nodots>
      <a className="mark" href={home ? '#top' : '/'} aria-label="Ibrahim Qasmi, start"><Dotted>ibrahim qasmi</Dotted></a>
      <nav aria-label="Sections">
        {links.map(([n, u]) => <a key={n} {...to(u)}>{n}</a>)}
        <a className="book" href={at + '#contact'}>Contact</a>
      </nav>
      <details className="menu" onClick={e => { if ((e.target as Element).closest('a')) e.currentTarget.open = false; }}>
        <summary>Menu</summary>
        <nav aria-label="Menu">{[...links, ['Contact', '#contact', 'write'] as [string, string, string]].map(([n, u, c]) => <a key={n} {...to(u)} style={kind(c)}>{n}</a>)}</nav>
      </details>
    </header>
  );
};
export default Bar;
