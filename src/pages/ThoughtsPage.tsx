import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Linkedin, MessageCircle, Reply, X } from 'lucide-react';
import AskBox from '@/components/AskBox';
import ImageViewer from '@/components/ImageViewer';
import ScrollToTop from '@/components/ScrollToTop';
import ModeSwitch from '@/components/ModeSwitch';
import portrait from '@/assets/profile-image.webp';
import { ANSWERS, THOUGHTS } from '@/data/thoughts';

const FIRST = 9;

/** The pens a visitor can write with: name, font, its weight, and its size next to the first one (index.css has the files) */
const PENS: [string, string, number, number][] = [['Architect', 'Architects Daughter', 400, 1], ['Friendly', 'Playpen Sans', 300, 0.96], ['Letter', 'Homemade Apple', 400, 0.86], ['Neat', 'Handlee', 400, 1.06], ['Thin pen', 'Kalam', 300, 1.06]];
const saved = () => { try { return Math.min(PENS.length - 1, Math.max(0, Number(localStorage.getItem('pen')) || 0)); } catch { return 0; } };

/** One entry in the notebook: the day in the margin, the words, and small prints of the photos at the right */
const Entry = ({ n, newest, onReply }: { n: typeof THOUGHTS[number]; newest?: boolean; onReply: () => void }) => (
  <li className="entry group relative grid gap-x-10 pl-8 md:grid-cols-[8.5rem_minmax(0,1fr)_15rem] md:pl-0 py-7 sm:py-9">
    <span aria-hidden="true" className={`absolute left-0 md:left-[8.5rem] top-[2.35rem] sm:top-[2.85rem] -translate-x-1/2 rounded-full border-2 border-primary transition-transform duration-500 ease-out group-hover:scale-150 ${newest ? 'h-3.5 w-3.5 bg-primary' : 'h-2.5 w-2.5 bg-background'}`} />
    <p className="text-sm text-muted-foreground md:pt-1.5 md:pr-4">{n.d}</p>
    <div className="min-w-0 max-md:mt-1">
      {/* The newest one is written while you look at it */}
      <p aria-label={newest ? n.t : undefined} className={`pen text-foreground ${newest ? 'large' : ''}`}>{newest ? n.t.split(' ').map((w, k) => <span key={k} aria-hidden="true" className="written" style={{ animationDelay: `${0.3 + k * 0.09}s` }}>{w} </span>) : n.t}</p>
      <p className="mt-1.5 flex items-center gap-6 text-sm text-muted-foreground">
        <button type="button" onClick={onReply} className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors duration-300"><Reply className="h-4 w-4" aria-hidden="true" /> Reply</button>
        {n.u && <a href={n.u} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors duration-300"><Linkedin className="h-4 w-4" aria-hidden="true" /> My post</a>}
      </p>
    </div>
    {n.p && <div className={`prints max-md:mt-3 ${n.p.length > 1 ? 'two' : ''}`}>{n.p.map(([src, alt]) => <a key={src} href={src} target="_blank" rel="noopener noreferrer" aria-label={`${alt}, open the picture`} className="print"><img src={src} alt={alt} loading="lazy" /></a>)}</div>}
  </li>
);

const ThoughtsPage = () => {
  const [about, setAbout] = useState('');
  const panel = useRef<HTMLDialogElement>(null);
  useEffect(() => { document.title = 'Thoughts | Ibrahim Qasmi'; }, []);
  const ask = (t = '') => { setAbout(t); panel.current?.showModal(); };
  const [all, setAll] = useState(false), [pen, setPen] = useState(saved);
  const take = (i: number) => { setPen(i); try { localStorage.setItem('pen', String(i)); } catch { /* it works without saving too */ } };
  const [, font, weight, size] = PENS[pen];
  return (
    <div className="min-h-screen bg-background">
      <ModeSwitch />
      <ImageViewer />
      <ScrollToTop />
      <main className="px-4 sm:px-6 lg:px-8 pt-7 pb-32"><div className="max-w-6xl mx-auto">
        <a href="/" className="inline-flex items-center gap-3 min-h-[48px] font-semibold text-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /><img src={portrait} alt="" className="h-10 w-10 rounded-full object-cover object-top" />Ibrahim Qasmi</a>
        <div className="mt-10 sm:mt-14 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div><h1 className="text-4xl sm:text-6xl text-foreground">Thoughts</h1><p className="pt-3 text-lg text-muted-foreground">What is on my mind. Short, and not perfect.</p></div>
          <div role="group" aria-label="Choose a handwriting" className="flex items-center gap-1.5">
            <span className="mr-2 text-sm text-muted-foreground">Change the pen</span>
            {PENS.map(([name, f, w], i) => <button key={f} type="button" onClick={() => take(i)} aria-pressed={pen === i} aria-label={name} title={name} style={{ '--pen': `"${f}"`, fontWeight: w } as React.CSSProperties} className={`pen-choice flex h-11 w-11 items-center justify-center rounded-full border text-base transition-colors duration-500 ${pen === i ? 'border-primary bg-primary/10 text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>Aa</button>)}
          </div>
        </div>

        <ol className="journal relative mt-8 sm:mt-10" style={{ '--pen': `"${font}"`, '--pen-weight': weight, '--pen-size': size } as React.CSSProperties}>
          {THOUGHTS.slice(0, all ? undefined : FIRST).map((n, i) => <Entry key={n.t} n={n} newest={!i} onReply={() => ask(n.t)} />)}
        </ol>
        {!all && THOUGHTS.length > FIRST && <button type="button" onClick={() => setAll(true)} className="group mt-2 ml-8 md:ml-[11rem] inline-flex min-h-[48px] items-center gap-2 font-semibold text-primary"><span className="grow-line">See more</span><ChevronDown className="h-5 w-5 transition-transform duration-500 group-hover:translate-y-1" aria-hidden="true" /></button>}

        {ANSWERS.length > 0 && <section aria-labelledby="answers" className="mt-14">
          <h2 id="answers" className="text-3xl text-foreground">You asked</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">{ANSWERS.map(n => <article key={n.q} className="rounded-2xl border border-border bg-card/50 p-6"><p className="text-sm text-primary">{n.d}</p><h3 className="mt-2 text-xl text-foreground">{n.q}</h3><p className="mt-2 text-muted-foreground">{n.a}</p></article>)}</div>
        </section>}
      </div></main>

      <button type="button" onClick={() => ask()} aria-label="Ask me anything" className="group fixed bottom-6 right-4 sm:right-8 z-30 inline-flex min-h-[48px] sm:min-h-[56px] items-center gap-2.5 rounded-full border-[1.5px] border-primary bg-card px-5 sm:px-6 sm:text-lg font-semibold text-foreground shadow-xl shadow-black/30 transition duration-500 ease-out hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground"><MessageCircle className="h-5 w-5 text-primary transition-colors duration-500 group-hover:text-primary-foreground" aria-hidden="true" /><span>Ask me<span className="max-sm:hidden"> anything</span></span></button>

      <dialog ref={panel} aria-labelledby="ask" onClick={e => { if (e.target === panel.current) panel.current.close(); }} className="ask-panel">
        <div className="flex items-start justify-between gap-4">
          <div><h2 id="ask" className="text-3xl text-foreground">{about ? 'Your reply' : 'Ask me anything'}</h2><p className="mt-2 text-muted-foreground">{about ? 'It comes to me by email. I like to read what others think.' : 'Any question, any thought. For an answer by email, add your address.'}</p></div>
          <button type="button" onClick={() => panel.current?.close()} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"><X className="h-5 w-5" /></button>
        </div>
        <AskBox about={about} onClear={() => setAbout('')} />
      </dialog>
    </div>
  );
};

export default ThoughtsPage;
