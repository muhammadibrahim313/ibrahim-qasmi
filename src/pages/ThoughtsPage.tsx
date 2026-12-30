import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Linkedin, MessageCircle, Reply, X } from 'lucide-react';
import AskBox from '@/components/AskBox';
import ImageViewer from '@/components/ImageViewer';
import ModeSwitch from '@/components/ModeSwitch';
import portrait from '@/assets/profile-image.png';
import { ANSWERS, THOUGHTS } from '@/data/thoughts';

const LONG = 170;

/** One thought: a photo if there is one, the words, and a way to answer. The newest one is large */
const Thought = ({ n, large, onReply }: { n: typeof THOUGHTS[number]; large?: boolean; onReply: () => void }) => {
  const [open, setOpen] = useState(false);
  const long = !large && n.t.length > LONG;
  return (
    <article className={`group overflow-hidden rounded-2xl border border-border bg-card/50 hover:border-primary/60 ${large ? `grid ${n.p ? 'md:grid-cols-[1.15fr_1fr]' : ''}` : 'mb-5 break-inside-avoid'}`}>
      <div className={`flex flex-col ${large ? 'p-7 sm:p-10' : 'p-6 pb-3'} ${n.p && !large ? 'order-2' : ''}`}>
        <p className="text-sm text-primary">{n.d}</p>
        <p className={`text-foreground ${large ? 'thought mt-4 max-w-4xl text-2xl sm:text-[2.1rem] !leading-[1.35]' : 'thought mt-2.5 text-xl !leading-[1.45]'} ${long && !open ? 'line-clamp-4' : ''}`}>{n.t}</p>
        {long && <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-1 self-start min-h-[44px] text-sm font-semibold text-primary"><span className="grow-line">{open ? 'See less' : 'See more'}</span></button>}
        <p className={`flex items-center gap-6 text-sm text-muted-foreground ${large ? 'mt-auto pt-6' : 'mt-1'}`}>
          <button type="button" onClick={onReply} className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors duration-300"><Reply className="h-4 w-4" aria-hidden="true" /> Reply</button>
          {n.u && <a href={n.u} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors duration-300"><Linkedin className="h-4 w-4" aria-hidden="true" /> My post</a>}
        </p>
      </div>
      {n.p && <a href={n.p[0]} target="_blank" rel="noopener noreferrer" aria-label={`${n.p[1]}, open the picture`} className={`block cursor-zoom-in overflow-hidden ${large ? 'min-h-[16rem] md:min-h-[24rem] relative' : 'aspect-[16/10] order-1'}`}><img src={n.p[0]} alt={n.p[1]} loading="lazy" className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${large ? 'absolute inset-0' : ''}`} /></a>}
    </article>
  );
};

const ThoughtsPage = () => {
  const [about, setAbout] = useState('');
  const panel = useRef<HTMLDialogElement>(null);
  useEffect(() => { document.title = 'Thoughts | Ibrahim Qasmi'; }, []);
  const ask = (t = '') => { setAbout(t); panel.current?.showModal(); };
  const [newest, ...older] = THOUGHTS;
  return (
    <div className="min-h-screen bg-background">
      <ModeSwitch />
      <ImageViewer />
      <main className="px-4 sm:px-6 lg:px-8 pt-7 pb-32"><div className="max-w-7xl mx-auto">
        <a href="/" className="inline-flex items-center gap-3 min-h-[48px] font-semibold text-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /><img src={portrait} alt="" className="h-10 w-10 rounded-full object-cover object-top" />Ibrahim Qasmi</a>
        <h1 className="mt-10 sm:mt-14 text-4xl sm:text-6xl text-foreground">Thoughts</h1>
        <p className="pt-3 text-lg text-muted-foreground">What is on my mind. Short, and not perfect.</p>

        <div className="mt-10"><Thought n={newest} large onReply={() => ask(newest.t)} /></div>

        {ANSWERS.length > 0 && <section aria-labelledby="answers" className="mt-14">
          <h2 id="answers" className="text-3xl text-foreground">You asked</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">{ANSWERS.map(n => <article key={n.q} className="rounded-2xl border border-border bg-card/50 p-6"><p className="text-sm text-primary">{n.d}</p><h3 className="mt-2 text-xl text-foreground">{n.q}</h3><p className="mt-2 text-muted-foreground">{n.a}</p></article>)}</div>
        </section>}

        <section aria-label="Older thoughts" className="mt-5 gap-5 sm:columns-2 lg:columns-3">
          {older.map(n => <Thought key={n.t} n={n} onReply={() => ask(n.t)} />)}
        </section>
      </div></main>

      <button type="button" onClick={() => ask()} className="fixed bottom-6 right-4 sm:right-8 z-30 inline-flex min-h-[56px] items-center gap-3 rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-xl shadow-black/30 transition-transform duration-500 ease-out hover:-translate-y-1"><MessageCircle className="h-5 w-5" aria-hidden="true" /> Ask me anything</button>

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
