import { useEffect, useState } from 'react';

type Item = { y: string; t: string; u: string };
// The list lives on the research site (site/data.js, NEWS). These three show until it has loaded, or if it can't be reached.
const LATEST: Item[] = [
  { y: 'December 2026', t: 'I am one of the judges of the Teens in AI Global Challenge 2027', u: 'https://teens-in-ai.devpost.com/' },
  { y: 'November 2026', t: 'Our paper on extremist posts is out in Scientific Reports', u: 'https://doi.org/10.1038/s41598-026-80011-4' },
  { y: 'November 2026', t: 'Local judge at the NASA Space Apps Challenge', u: 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg' },
];
const good = (n: Item) => [n?.y, n?.t].every(v => typeof v === 'string') && /^https:\/\//.test(n?.u);

const News = () => {
  const [items, set] = useState(LATEST);
  useEffect(() => { fetch('https://research.ibrahimqasmi.com/news.json').then(r => (r.ok ? r.json() : [])).then((l: Item[]) => { const three = Array.isArray(l) ? l.filter(good).slice(0, 3) : []; if (three.length === 3) set(three); }).catch(() => undefined); }, []);
  return <section className="news" id="news" aria-label="News"><ul>{items.map(n => <li key={n.t}><time>{n.y}</time><a href={n.u} target="_blank" rel="noopener noreferrer">{n.t}</a></li>)}</ul></section>;
};
export default News;
