import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import ImageViewer from '@/components/ImageViewer';
import ModeSwitch from '@/components/ModeSwitch';
import ScrollToTop from '@/components/ScrollToTop';
import portrait from '@/assets/profile-image.webp';
import { YEARS } from '@/data/news';

const isPicture = (u: string) => /\.(jpe?g|png|webp)$/i.test(u);
/** Where a line leads, in words */
const where = (u: string) => isPicture(u) ? 'See the picture' : /linkedin\.com\/(posts|feed)|lnkd\.in/.test(u) ? 'See my post' : /github\.com/.test(u) ? 'See the code' : /doi\.org|arxiv\.org|mdpi\.com/.test(u) ? 'Read the paper' : /youtube\.com/.test(u) ? 'Open the channel' : 'Open the page';

const NewsPage = () => {
  const [newest, setNewest] = useState(true);
  useEffect(() => { document.title = 'News | Ibrahim Qasmi'; }, []);
  const years = YEARS;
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
            <p className="text-lg text-muted-foreground pt-4">What happened, year by year. Every line has a link.</p>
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
              {/* One line from month to month. The big moments have a full dot and larger letters */}
              <ol className="relative mt-8 ml-[7px] border-l border-border">
                {list.map((n, i) => {
                  const picture = n.p ?? (isPicture(n.u) ? n.u : undefined), big = !!n.text;
                  return (
                    <li key={n.t} className={`news-line group relative flex gap-4 rounded-r-lg pr-2 hover:bg-primary/5 transition-colors duration-500 ${big ? 'items-start' : 'items-center'} ${n.more ? 'flex-wrap' : ''}`}>
                      <span aria-hidden="true" className={`absolute rounded-full border-2 border-primary transition-transform duration-500 ease-out group-hover:scale-125 ${big ? '-left-[8px] top-[1.7rem] h-[15px] w-[15px] bg-primary' : '-left-[5.5px] top-1/2 -mt-[5px] h-2.5 w-2.5 bg-background'}`} />
                      <a href={n.u} target="_blank" rel="noopener noreferrer" className={`grid min-w-0 flex-1 sm:grid-cols-[7rem_1fr] gap-x-4 pl-7 ${big ? 'py-5' : 'py-2.5'}`}>
                        <span className={`text-sm text-muted-foreground max-sm:empty:hidden ${big ? 'sm:pt-1.5' : 'sm:pt-0.5'}`}>{n.d === list[i - 1]?.d ? '' : n.d}</span>
                        <span className="min-w-0">
                          {big ? <h3 className="text-2xl leading-snug text-foreground group-hover:text-primary transition-colors duration-500">{n.t}</h3> : <span className="text-foreground group-hover:text-primary transition-colors duration-500"><span className="grow-line">{n.t}</span><ArrowUpRight className="news-arrow" aria-hidden="true" /></span>}
                          {big && <span className="block mt-1 text-muted-foreground">{n.text}</span>}
                          {big && <span className="mt-2 flex items-center gap-1 text-sm font-semibold text-primary"><span className="grow-line">{where(n.u)}</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>}
                        </span>
                      </a>
                      {picture && <a href={picture} target="_blank" rel="noopener noreferrer" aria-label={`${n.t}, open the picture`} className={`print news-print ${big ? 'big' : ''}`}><img src={picture} alt="" loading="lazy" /></a>}
                      {n.more && <div className="flex w-full gap-3 pb-5 pl-7 sm:pl-[9.75rem]">{n.more.map(([src, words]) => <a key={src} href={src} target="_blank" rel="noopener noreferrer" aria-label={`${words}, open the picture`} title={words} className="print news-print more"><img src={src} alt="" loading="lazy" /></a>)}</div>}
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </main>
    </div>
  );
};

export default NewsPage;
