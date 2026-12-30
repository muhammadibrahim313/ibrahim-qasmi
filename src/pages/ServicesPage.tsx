import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Contact from '@/components/Contact';
import Go from '@/components/Go';
import ImageViewer from '@/components/ImageViewer';
import ModeSwitch from '@/components/ModeSwitch';
import { SERVICES } from '@/data/services';
import portrait from '@/assets/profile-image.png';

const STEPS = [['You write', 'A few lines are enough: what you have, and what you want.'], ['We talk', 'I ask questions. If I am not the right person, I say so.'], ['We agree', 'What, when and for how much, in writing, before any work.'], ['You see it grow', 'You get something to look at early, not only at the end.']];

const ServicesPage = () => {
  const [topic, setTopic] = useState('Work or a project');
  useEffect(() => {
    document.title = 'Services | Ibrahim Qasmi';
    // The band on the main page leads to one service, such as /services#research
    const chosen = SERVICES.find(s => s.id === window.location.hash.slice(1));
    if (chosen) { setTopic(chosen.topic); document.getElementById(chosen.id)?.scrollIntoView({ block: 'center' }); }
  }, []);
  const ask = (t: string) => { setTopic(t); document.getElementById('contact')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  return (
    <div className="min-h-screen bg-background">
      <ModeSwitch />
      <ImageViewer />
      <main className="pt-7">
        <div className="px-4 sm:px-6 lg:px-8"><div className="max-w-7xl mx-auto">
          <a href="/" className="inline-flex items-center gap-3 min-h-[48px] font-semibold text-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /><img src={portrait} alt="" className="h-10 w-10 rounded-full object-cover object-top" />Ibrahim Qasmi</a>
          <h1 className="mt-12 sm:mt-16 text-4xl sm:text-6xl text-foreground">What do you need?</h1>
          <p className="pt-4 max-w-3xl text-lg text-muted-foreground">Find your sentence. Under it is what I can do for you, and a proof that I have done it before.</p>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map(({ icon: Icon, ...s }) => (
              <article key={s.id} id={s.id} className="group relative flex flex-col rounded-xl border border-border bg-card/50 p-6 hover:border-primary hover:bg-card focus-within:border-primary target:border-primary">
                <p className="hand text-[1.7rem] leading-tight text-primary">“{s.need}”</p>
                <h2 className="mt-4 flex items-center gap-3 text-2xl text-foreground"><Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />{s.name}</h2>
                <ul className="mt-3 mb-5 space-y-1.5 text-muted-foreground list-disc pl-5 marker:text-primary">{s.get.map(g => <li key={g}>{g}</li>)}</ul>
                <a href={s.href} {...(s.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="relative z-10 mt-auto inline-flex min-h-[44px] items-center self-start text-sm text-foreground hover:text-primary"><span className="grow-line">{s.proof}</span></a>
                <button type="button" onClick={() => ask(s.topic)} aria-label={`Ask about ${s.name}`} className="mt-2 flex min-h-[48px] items-center justify-between border-t border-border pt-3 text-left font-semibold text-primary after:absolute after:inset-0"><span className="grow-line">Ask about this</span><Go /></button>
              </article>
            ))}
          </div>

          <h2 className="mt-20 text-3xl sm:text-4xl text-foreground">How it works</h2>
          <ol className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
            {STEPS.map(([name, text], i) => <li key={name} className="border-t border-primary/50 pt-4"><span aria-hidden="true" className="hand text-3xl text-primary">{i + 1}</span><h3 className="text-xl text-foreground">{name}</h3><p className="pt-1 text-muted-foreground">{text}</p></li>)}
          </ol>
        </div></div>
        <Contact topic={topic} title="Tell me about it" text="What do you have, what do you want, and when do you need it? A few lines are enough. I read every message." />
      </main>
    </div>
  );
};

export default ServicesPage;
