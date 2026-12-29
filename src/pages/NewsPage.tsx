import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import CardLink from '@/components/CardLink';
import ImageViewer from '@/components/ImageViewer';
import ModeSwitch from '@/components/ModeSwitch';
import ScrollToTop from '@/components/ScrollToTop';
import portrait from '@/assets/profile-image.png';
import { YEARS, type NewsItem } from '@/data/news';

const known = new Set(YEARS.flatMap(y => y.list).map(n => n.u));

const NewsPage = () => {
  const [newest, setNewest] = useState(true), [extra, setExtra] = useState<(NewsItem & { year: string })[]>([]);
  useEffect(() => { document.title = 'News | Ibrahim Qasmi'; }, []);
  // A line that is only in the list of my research site (site/data.js, NEWS) shows here too
  useEffect(() => {
    fetch('https://research.ibrahimqasmi.com/news.json').then(r => (r.ok ? r.json() : [])).then((list: { y: string; t: string; u: string }[]) => {
      if (!Array.isArray(list)) return;
      setExtra(list.filter(n => [n?.y, n?.t, n?.u].every(v => typeof v === 'string') && /^https:\/\//.test(n.u) && /^\w+ \d{4}$/.test(n.y) && !known.has(n.u)).reverse().map(n => ({ d: n.y.split(' ')[0], year: n.y.split(' ')[1], t: n.t, u: n.u })));
    }).catch(() => undefined);
  }, []);
  const years = [...YEARS, ...[...new Set(extra.map(n => n.year))].filter(y => !YEARS.some(o => o.year === y)).map(year => ({ year, title: '', story: '', list: [] }))]
    .map(y => ({ ...y, list: [...y.list, ...extra.filter(n => n.year === y.year)] }));
  const order = <T,>(list: T[]) => (newest ? [...list].reverse() : list);

  return (
    <div className="min-h-screen bg-background">
      <ModeSwitch />
      <ImageViewer />
      <ScrollToTop />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-24">
        <a href="/" className="inline-flex items-center gap-3 min-h-[48px] font-semibold text-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /><img src={portrait} alt="" className="h-10 w-10 rounded-full object-cover object-top" />Ibrahim Qasmi</a>

        <header className="mt-14 sm:mt-20 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl sm:text-6xl text-foreground">News</h1>
            <p className="text-lg text-muted-foreground pt-4">From my first notebook to number one in the world.</p>
          </div>
          <div role="group" aria-label="Order" className="inline-flex rounded-full border border-border p-1">
            {[true, false].map(v => <button key={String(v)} type="button" aria-pressed={newest === v} onClick={() => setNewest(v)} className={`min-h-[44px] px-5 rounded-full text-sm font-semibold transition-colors duration-300 ${newest === v ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{v ? 'Newest first' : 'From the start'}</button>)}
          </div>
        </header>

        {order(years).map(y => {
          const big = order(y.list.filter(n => n.pic)), small = order(y.list.filter(n => !n.pic));
          return (
            <section key={y.year} aria-labelledby={`y${y.year}`} className="mt-16 sm:mt-24">
              <h2 id={`y${y.year}`} className="flex flex-wrap items-baseline gap-x-5 text-foreground"><span className="text-5xl sm:text-6xl text-primary">{y.year}</span><span className="text-2xl sm:text-3xl">{y.title}</span></h2>
              {y.story && <p className="max-w-3xl mt-4 text-lg leading-relaxed text-muted-foreground">{y.story}</p>}
              {big.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-7">
                  {big.map(n => (
                    <article key={n.t} className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card/50 hover:border-primary hover:bg-card transition-colors duration-500">
                      <div className="aspect-[16/10] overflow-hidden bg-muted"><img src={n.pic} alt={n.alt} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
                      <div className="p-5">
                        <p className="text-sm font-semibold text-primary">{n.d}</p>
                        <h3 className="text-xl text-foreground mt-1"><CardLink href={n.u}>{n.t}</CardLink></h3>
                        <p className="text-sm text-muted-foreground mt-2">{n.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
              <ul className="mt-6 border-b border-border">
                {small.map((n, i) => (
                  <li key={n.t} className="border-t border-border">
                    <a href={n.u} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[1fr_auto] sm:grid-cols-[8rem_1fr_auto] items-center gap-x-4 py-3.5 px-2 hover:bg-primary/5 transition-colors duration-300">
                      <span className="text-sm text-muted-foreground max-sm:col-span-2 max-sm:empty:hidden">{n.d === small[i - 1]?.d ? '' : n.d}</span>
                      <span className="text-foreground group-hover:text-primary transition-colors duration-300">{n.t}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
    </div>
  );
};

export default NewsPage;
