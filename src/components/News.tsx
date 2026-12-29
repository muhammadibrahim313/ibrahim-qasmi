import { useEffect, useState } from 'react';

type Item = { y: string; t: string; u: string };
// The list lives in the research site (site/data.js, NEWS). These three show until it has loaded, or if it can't be reached.
const LATEST: Item[] = [
  { y: 'December 2026', t: 'I am one of the judges of the Teens in AI Global Challenge 2027', u: 'https://teens-in-ai.devpost.com/' },
  { y: 'November 2026', t: 'Our paper on extremist posts is out in Scientific Reports', u: 'https://doi.org/10.1038/s41598-026-80011-4' },
  { y: 'November 2026', t: 'Local judge at the NASA Space Apps Challenge', u: 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg' },
];
const isItem = (n: Item) => [n?.y, n?.t].every(v => typeof v === 'string') && /^https:\/\//.test(n?.u);

const News = () => {
  const [items, setItems] = useState(LATEST);
  useEffect(() => {
    fetch('https://research.ibrahimqasmi.com/news.json')
      .then(r => (r.ok ? r.json() : []))
      .then((list: Item[]) => { const good = Array.isArray(list) ? list.filter(isItem).slice(0, 3) : []; if (good.length === 3) setItems(good); })
      .catch(() => undefined);
  }, []);
  return (
    <section id="news" className="py-10 px-3 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">News</h2>
          <a href="https://research.ibrahimqasmi.com/#news" target="_blank" rel="noopener noreferrer" className="text-primary font-medium hover:underline underline-offset-4">All news</a>
        </div>
        <ul className="border-b border-border">
          {items.map(n => (
            <li key={n.t} className="grid sm:grid-cols-[10rem_minmax(0,1fr)] gap-x-6 py-3 border-t border-border">
              <span className="text-muted-foreground">{n.y}</span>
              <a href={n.u} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary hover:underline underline-offset-4">{n.t}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default News;
