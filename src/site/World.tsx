import { THINGS } from '@/data/everything';
import { FAR, LAND, PLACES } from '@/dots/world';
import Dotted from './Dotted';
import { usePoint } from './parts';

/** place in src/dots/world.ts, its name here, what happened there, and where the name stands on the map */
const AWAY: { at: string; name: string; text: string; x: number; y: number; left?: boolean; spot?: boolean }[] = [
  { at: 'Stanford', name: 'California', text: 'Legal Buddy at Stanford and in Palo Alto, teaching in Code in Place, and a bronze brick from Berkeley', x: 32, y: 10 },
  { at: 'Denver', name: 'Denver', text: 'CVPR 2026, where the organisers’ paper describes how we score a child’s walk', x: -16, y: 8, left: true },
  { at: 'New York', name: 'New York', text: 'My face on a billboard in Times Square', x: -15, y: 3, left: true, spot: true },
  { at: 'Cambridge, Massachusetts', name: 'Massachusetts', text: 'Puzzles from Harvard and a contest at MIT', x: 46, y: 27 },
  { at: 'South Korea', name: 'South Korea', text: 'Grinda.ai, where I worked as an AI engineer', x: 16, y: 8, spot: true },
];

const World = () => {
  const point = usePoint(), there = (at: string) => THINGS.flatMap((t, i) => (t.at === at || (at === 'Stanford' && t.at === 'Berkeley') ? [i] : []));
  return (
    <section className="world" id="world">
      <div className="two">
        <div className="head">
          <h2><Dotted>Home is Sahiwal</Dotted></h2>
          <p className="lead">My city is in Punjab, Pakistan. On this map it’s the middle of the world, and every ring is 2,500 kilometres further away.</p>
        </div>
        <figure className="globe" data-stage="world" aria-label="World map with Sahiwal in the middle">
          <svg viewBox="-505 -505 1010 1010" aria-hidden="true">
            <circle r="500" className="sea" /><path d={LAND} className="land" />
            {FAR.map(([km, r]) => <circle key={km} r={r} />)}
            {AWAY.map(a => <g key={a.at} transform={`translate(${PLACES[a.at].xy})`}>{a.spot && <circle r="7" className="spot" />}<text x={a.x} y={a.y} textAnchor={a.left ? 'end' : 'start'}>{a.name}</text></g>)}
            <text y="112" textAnchor="middle" className="home">Sahiwal</text>
          </svg>
        </figure>
        <ul className="away body">{AWAY.map(a => <li key={a.at} {...point(there(a.at))}><b>{a.name}</b><i>{PLACES[a.at].km.toLocaleString('en-US')} km</i><span>{a.text}</span></li>)}</ul>
      </div>
    </section>
  );
};
export default World;
