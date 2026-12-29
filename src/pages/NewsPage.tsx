import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-7 pb-24">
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
          const list = order(y.list);
          return (
            <section key={y.year} aria-labelledby={`y${y.year}`} className="mt-16 sm:mt-20">
              <h2 id={`y${y.year}`} className="flex flex-wrap items-baseline gap-x-5 text-foreground"><span className="text-5xl sm:text-6xl">{y.year}</span><span className="text-2xl sm:text-3xl">{y.title}</span></h2>
              {y.story && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{y.story}</p>}
              {/* One line from month to month. The big moments have a full dot and larger letters */}
              <ol className="relative mt-8 ml-[7px] border-l border-border">
                {list.map((n, i) => (
                  <li key={n.t}>
                    <a href={n.u} target="_blank" rel="noopener noreferrer" className={`group relative grid sm:grid-cols-[7rem_1fr] gap-x-4 pl-7 rounded-r-lg hover:bg-primary/5 transition-colors duration-500 ${n.text ? 'py-5' : 'py-2.5'}`}>
                      <span aria-hidden="true" className={`absolute rounded-full border-2 border-primary transition-transform duration-500 ease-out group-hover:scale-125 ${n.text ? '-left-[8px] top-[1.7rem] h-[15px] w-[15px] bg-primary' : '-left-[5.5px] top-[1.05rem] h-2.5 w-2.5 bg-background'}`} />
                      <span className={`text-sm text-muted-foreground max-sm:empty:hidden ${n.text ? 'sm:pt-1.5' : 'sm:pt-0.5'}`}>{n.d === list[i - 1]?.d ? '' : n.d}</span>
                      <span className="min-w-0">
                        {n.text ? <h3 className="text-2xl leading-snug text-foreground group-hover:text-primary transition-colors duration-500">{n.t}</h3> : <span className="text-foreground group-hover:text-primary transition-colors duration-500">{n.t}</span>}
                        {n.text && <span className="block mt-1 text-muted-foreground">{n.text}</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </main>
    </div>
  );
};

export default NewsPage;
