import { useEffect, useState } from 'react';
import { ArrowLeft, Linkedin, Reply } from 'lucide-react';
import CardLink from '@/components/CardLink';
import ModeSwitch from '@/components/ModeSwitch';
import portrait from '@/assets/profile-image.png';
import AskBox from '@/components/AskBox';
import { ANSWERS, THOUGHTS } from '@/data/thoughts';

const ThoughtsPage = () => {
  const [about, setAbout] = useState('');
  useEffect(() => { document.title = 'Thoughts | Ibrahim Qasmi'; }, []);
  return (
    <div className="min-h-screen bg-background">
      <ModeSwitch />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-7 pb-24">
        <a href="/" className="inline-flex items-center gap-3 min-h-[48px] font-semibold text-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /><img src={portrait} alt="" className="h-10 w-10 rounded-full object-cover object-top" />Ibrahim Qasmi</a>
        <h1 className="mt-10 text-4xl sm:text-5xl text-foreground">Thoughts</h1>
        <p className="text-muted-foreground pt-3">What is on my mind. Short, and not perfect.</p>

        <div className="mt-8 grid lg:grid-cols-[1.25fr_1fr] gap-5 items-start">
          {/* Questions: first on a phone, at the right on a laptop */}
          <section aria-labelledby="ask" className="lg:order-last lg:sticky lg:top-24 rounded-xl border border-primary/50 bg-card/50 p-4 sm:p-5">
            <h2 id="ask" className="text-xl text-foreground">Questions</h2>
            <p className="text-sm text-muted-foreground mt-1">Kaggle, research, studies, anything. If you want an answer by email, add your address.</p>
            <AskBox about={about} onClear={() => setAbout('')} />
            {ANSWERS.map(n => (
              <article key={n.q} className="mt-3 rounded-lg border border-border bg-background/60 p-4 hover:border-primary">
                <p className="text-xs text-muted-foreground">{n.d}</p>
                <h3 className="hand mt-1 text-2xl text-foreground">{n.q}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{n.a}</p>
              </article>
            ))}
          </section>

          <section aria-labelledby="now" className="rounded-xl border border-border bg-card/50 p-4 sm:p-5">
            <h2 id="now" className="text-xl text-foreground">Current thoughts</h2>
            <div className="mt-4 space-y-5">
              {THOUGHTS.map((n, i) => (
                <article key={n.t} className="note group relative rounded-lg border border-border px-5 pb-4 pt-4 pl-12 hover:border-primary">
                  <p className="text-xs text-muted-foreground">{n.d}</p>
                  {/* The newest one is written while you look at it */}
                  <p aria-label={n.t} className="hand mt-1 text-[1.4rem] text-foreground">{i ? n.t : n.t.split(' ').map((w, k) => <span key={k} aria-hidden="true" className="written" style={{ animationDelay: `${0.35 + k * 0.07}s` }}>{w} </span>)}</p>
                  {n.p && <img src={n.p[0]} alt={n.p[1]} loading="lazy" className="my-3 max-h-72 w-full rounded-md object-cover" />}
                  <p className="-mb-3 flex items-center gap-6 text-xs font-semibold text-muted-foreground">
                    <button type="button" onClick={() => setAbout(n.t)} className="relative z-10 inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors duration-300"><Reply className="h-3.5 w-3.5" aria-hidden="true" /> Reply</button>
                    {n.u && <CardLink href={n.u}><span className="inline-flex items-center gap-1.5 group-hover:text-primary transition-colors duration-500"><Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> From my LinkedIn</span></CardLink>}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ThoughtsPage;
