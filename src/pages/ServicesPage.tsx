import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Contact from '@/components/Contact';
import Go from '@/components/Go';
import ImageViewer from '@/components/ImageViewer';
import ModeSwitch from '@/components/ModeSwitch';
import { SERVICES } from '@/data/services';
import portrait from '@/assets/profile-image.png';

const STEPS = [['You answer', 'Three short questions, so that I understand you before we talk.'], ['I read it', 'You get an answer from me by email. If I am not the right person, I say so.'], ['We talk', 'I send you a link to book a time on Topmate.'], ['We agree', 'What, when and for how much, in writing, before any work starts.']];

const ServicesPage = () => {
  const [id, setId] = useState(SERVICES[0].id);
  const service = SERVICES.find(s => s.id === id) ?? SERVICES[0];
  useEffect(() => {
    document.title = 'Services | Ibrahim Qasmi';
    // The band on the main page leads to one service, such as /services#research
    const chosen = SERVICES.find(s => s.id === window.location.hash.slice(1));
    if (chosen) { setId(chosen.id); document.getElementById(chosen.id)?.scrollIntoView({ block: 'center' }); }
  }, []);
  const ask = (to: string) => { setId(to); document.getElementById('contact')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  return (
    <div className="min-h-screen bg-background">
      <ModeSwitch />
      <ImageViewer />
      <main className="pt-7">
        <div className="px-4 sm:px-6 lg:px-8"><div className="max-w-7xl mx-auto">
          <a href="/" className="inline-flex items-center gap-3 min-h-[48px] font-semibold text-foreground hover:text-primary transition-colors"><ArrowLeft className="h-5 w-5" /><img src={portrait} alt="" className="h-10 w-10 rounded-full object-cover object-top" />Ibrahim Qasmi</a>
          <h1 className="mt-12 sm:mt-16 text-4xl sm:text-6xl text-foreground">What do you need?</h1>
          <p className="pt-4 max-w-3xl text-lg text-muted-foreground">Find your sentence. Under it is what I can do for you, and a proof that I have done it before.</p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {SERVICES.map(({ icon: Icon, ...s }) => (
              <article key={s.id} id={s.id} className="group relative flex flex-col rounded-xl border border-border bg-card/50 p-6 hover:border-primary hover:bg-card focus-within:border-primary target:border-primary">
                <p className="hand text-[1.7rem] leading-tight text-primary">“{s.need}”</p>
                <h2 className="mt-4 flex items-center gap-3 text-2xl text-foreground"><Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />{s.name}</h2>
                {s.note && <p className="mt-3 self-start rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">{s.note}</p>}
                <ul className="mt-3 mb-5 space-y-1.5 text-muted-foreground list-disc pl-5 marker:text-primary">{s.get.map(g => <li key={g}>{g}</li>)}</ul>
                <a href={s.href} {...(s.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="relative z-10 mt-auto inline-flex min-h-[44px] items-center self-start text-sm text-foreground hover:text-primary"><span className="grow-line">{s.proof}</span></a>
                <button type="button" onClick={() => ask(s.id)} aria-label={`Start with ${s.name}`} className="mt-2 flex min-h-[48px] items-center justify-between border-t border-border pt-3 text-left font-semibold text-primary after:absolute after:inset-0"><span className="grow-line">Start here</span><Go /></button>
              </article>
            ))}
          </div>

          <h2 className="mt-20 text-3xl sm:text-4xl text-foreground">How it works</h2>
          <ol className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
            {STEPS.map(([name, text], i) => <li key={name} className="border-t border-primary/50 pt-4"><span aria-hidden="true" className="hand text-3xl text-primary">{i + 1}</span><h3 className="text-xl text-foreground">{name}</h3><p className="pt-1 text-muted-foreground">{text}</p></li>)}
          </ol>
        </div></div>
        <div className="px-4 sm:px-6 lg:px-8"><p className="max-w-7xl mx-auto mt-12 text-muted-foreground">Do you plan a talk, a workshop or a hackathon, or need something else? <a href="/#contact" className="font-semibold text-primary hover:underline underline-offset-4">Write to me here.</a></p></div>
        <Contact key={service.id} topic={service.name} questions={service.questions} title={service.name} text="Three questions. I read your answers first, and then I write back to you." />
      </main>
    </div>
  );
};

export default ServicesPage;
