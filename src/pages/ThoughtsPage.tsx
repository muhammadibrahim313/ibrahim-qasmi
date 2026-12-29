import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import ModeSwitch from '@/components/ModeSwitch';
import portrait from '@/assets/profile-image.png';
import AskBox from '@/components/AskBox';
import { ANSWERS, THOUGHTS } from '@/data/thoughts';

const ThoughtsPage = () => {
  useEffect(() => { document.title = 'Thoughts | Ibrahim Qasmi'; }, []);
  return (
    <div className="min-h-screen bg-background">
      <ModeSwitch />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-7 pb-24">
        <a href="/" className="inline-flex items-center gap-3 min-h-[48px] font-semibold text-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /><img src={portrait} alt="" className="h-10 w-10 rounded-full object-cover object-top" />Ibrahim Qasmi</a>
        <h1 className="mt-12 text-4xl sm:text-6xl text-foreground">Thoughts</h1>
        <p className="text-lg text-muted-foreground pt-4">What is on my mind. Short, and not perfect.</p>
        <div className="mt-10 space-y-4">
          {THOUGHTS.map((n, i) => (
            <article key={n.d} className={`rounded-xl border bg-card/50 p-6 sm:p-7 hover:border-primary ${i ? 'border-border' : 'border-primary/60'}`}>
              <p className="text-sm font-semibold text-primary">{n.d}</p>
              <p className="mt-2 text-xl sm:text-2xl leading-snug text-foreground" style={{ fontFamily: 'Philosopher, Georgia, serif' }}>{n.t}</p>
              {n.u && <a href={n.u} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-muted-foreground hover:text-primary">The whole post <ArrowUpRight className="h-4 w-4" /></a>}
            </article>
          ))}
        </div>

        <h2 className="mt-20 text-3xl sm:text-4xl text-foreground">Ask me something</h2>
        <p className="text-muted-foreground pt-3">Kaggle, research, studies, anything. You don’t have to say who you are.</p>
        <AskBox />
        <div className="mt-6 space-y-4">
          {ANSWERS.map(n => (
            <article key={n.q} className="rounded-xl border border-border bg-card/50 p-6 hover:border-primary">
              <p className="text-sm font-semibold text-primary">{n.d}</p>
              <h3 className="mt-1 text-xl text-foreground">{n.q}</h3>
              <p className="mt-2 text-muted-foreground">{n.a}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ThoughtsPage;
