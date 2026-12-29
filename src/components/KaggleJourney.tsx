import { useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, ExternalLink, Heart, Linkedin, Notebook, Search, Sprout, TrendingUp, Youtube, type LucideIcon } from 'lucide-react';
import expert from '@/assets/journey/2024-04-10.webp';
import master2 from '@/assets/journey/2024-04-21.webp';
import master3 from '@/assets/journey/2024-04-26.webp';
import grandmaster from '@/assets/journey/2024-05-01.webp';
import grandmaster2 from '@/assets/journey/2024-05-07.webp';
import grandmaster3 from '@/assets/journey/2024-05-30.webp';
import first from '@/assets/journey/2026-06-04.webp';

type Step = { title: string; mark: string; label: string; short: string; date: string; image?: string; ranks: string[]; words: string; post: string };

const POST = 'https://www.linkedin.com/posts/ibrahimqasmi313_';
// One step per LinkedIn post. The ranks are on the screenshot in that post, and the date is the day it was posted.
const steps: Step[] = [
  { title: 'Beginner', mark: '', label: 'Beginner', short: '2023', date: '2023, how it began', ranks: ['Not ranked yet'], words: 'I was curious about improving my skills. That’s when I discovered Kaggle and published my first notebook (which took 2 days because I was new to it!).', post: POST + '1stpakistani-88th-python-share-7201843356413444098-rF8B/' },
  { title: 'Datasets Expert', mark: '1×', label: 'Expert', short: '10 Apr 2024', date: '10 April 2024', image: expert, ranks: ['Datasets 392nd of 15,323'], words: 'This achievement feels really good, and I want to thank the friendly Kaggle community.', post: POST + 'kaggle-datasetexpert-keeplearning-share-7183846370456264706-vCpI/' },
  { title: '2× Master', mark: '2×', label: 'Master', short: '21 Apr', date: '21 April 2024', image: master2, ranks: ['Datasets 160th of 15,395', 'Notebooks 40th of 58,208'], words: 'From learning new skills to overcoming challenges, every step of the way has been made possible by the collective knowledge and encouragement of this amazing community!', post: POST + '2xmaster-share-7187654986653175809-OJ8o/' },
  { title: '3× Master', mark: '3×', label: 'Master', short: '26 Apr', date: '26 April 2024', image: master3, ranks: ['Datasets 97th', 'Notebooks 32nd', 'Discussions 32nd'], words: 'I’m thrilled to have been a part of this journey and can’t wait to see what the future holds! (GM)', post: POST + '3x-share-7189575829926924290-SKzj/' },
  { title: 'Grandmaster', mark: '1×', label: 'Grandmaster', short: '1 May', date: '1 May 2024', image: grandmaster, ranks: ['Discussions 25th of 30,458'], words: 'I’m grateful for the exceptional support and mentorship from the Kaggle community, and the comprehensive 6-month AI and Data Science course by Dr. Muhammad Aammar Tufail that helped me excel.', post: POST + 'grandmaster-kagglegrandmaster-ai-share-7191536475446927360-XBEZ/' },
  { title: '2× Grandmaster', mark: '2×', label: 'Grandmaster', short: '7 May', date: '7 May 2024', image: grandmaster2, ranks: ['Datasets 22nd', 'Notebooks 21st', 'Discussions 20th'], words: 'I’ve climbed the mountain and planted my flag on Kaggle - #2XGrandmaster!', post: POST + '2xgrandmaster-share-7193641222299627520-w4IC/' },
  { title: '3× Grandmaster', mark: '3×', label: 'Grandmaster', short: '30 May', date: '30 May 2024', image: grandmaster3, ranks: ['Datasets 18th', 'Notebooks 13th', 'Discussions 17th'], words: 'Stay consistent, determined, motivated and trust yourself. You’ll be amazed at what you can achieve!', post: POST + '1stpakistani-88th-python-share-7201843356413444098-rF8B/' },
  { title: 'Number One in the World', mark: '#1', label: 'Number one', short: '4 June 2026', date: '4 June 2026', image: first, ranks: ['Datasets 1st', 'Notebooks 8th at best', 'Competitions Expert'], words: 'I remember every single day that built up to it. The days nobody cared. The uploads with zero views. The weeks where I questioned if any of it mattered. It all mattered.', post: POST + 'rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz' },
];

// How it began, before the first title
const BEGINNING: [LucideIcon, string][] = [
  [Youtube, 'Codanics and CampusX taught me the basics'],
  [Search, 'Then I found Kaggle'],
  [Notebook, 'My first notebook took me two days'],
  [Heart, 'I still remember it'],
];

// Where each step stands, in percent of the drawing. The way goes up a little faster towards the end
const points = steps.map((_, i) => ({ x: ((i + 0.5) / steps.length) * 100, y: 80 - 66 * Math.pow(i / (steps.length - 1), 1.15) }));
// The line ends at the third Grandmaster title. Two years lie between that and number one
const line = points.slice(0, -1).map((p, i, all) => {
  if (!i) return `M${p.x} ${p.y}`;
  const half = (all[i - 1].x + p.x) / 2;
  return `C${half} ${all[i - 1].y} ${half} ${p.y} ${p.x} ${p.y}`;
}).join(' ');
const last = points[steps.length - 2];

const KaggleJourney = () => {
  const [at, setAt] = useState(steps.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = steps[at];
  const go = (to: number) => setAt((to + steps.length) % steps.length);
  const keys = (e: React.KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: steps.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
    tabs.current[(to + steps.length) % steps.length]?.focus();
  };

  return (
    <div id="kaggle-journey" className="mb-16 scroll-mt-24">
      <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
        <TrendingUp className="h-6 w-6 text-primary shrink-0" />
        My Kaggle Journey: From Not Even Ranked to Number One in the World
      </h3>
      <p className="text-muted-foreground mb-8">Three Grandmaster titles in 50 days. Two years later, number one in Datasets. Choose a step to see the post I wrote that day.</p>

      <Card className="border-0 bg-card/50 p-4 sm:p-6 lg:p-8 grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-10 items-end">
        <div role="tablist" aria-label="Steps of the journey" onKeyDown={keys} className="relative h-64 sm:h-80 lg:h-[27rem] lg:self-center">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full text-primary">
            <defs><linearGradient id="journey-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity="0.2" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient><linearGradient id="journey-fade"><stop offset="0.6" stopColor="#fff" /><stop offset="0.98" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id="journey-mask"><path d={`${line} L${last.x} 100 L${points[0].x} 100 Z`} fill="url(#journey-fade)" /></mask></defs>
            <path d={`${line} L${last.x} 100 L${points[0].x} 100 Z`} fill="url(#journey-shade)" mask="url(#journey-mask)" />
            <path d={line} fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          {steps.map((s, i) => {
            const on = i === at, top = i === steps.length - 1;
            return (
              <button
                key={s.title}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`journey-tab-${i}`}
                aria-selected={on}
                aria-controls="journey-panel"
                aria-label={`${s.title}, ${s.date}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setAt(i)}
                style={{ left: `${points[i].x}%`, top: `${points[i].y}%`, width: `${100 / steps.length}%` }}
                className="group absolute -translate-x-1/2 -mt-[18px] sm:-mt-7 flex flex-col items-center rounded-md"
              >
                <span className={`flex items-center justify-center rounded-full border-2 font-bold transition-[transform,background-color,border-color,color] duration-500 ease-out group-hover:scale-110 h-9 w-9 sm:h-14 sm:w-14 text-xs sm:text-lg ${on ? 'bg-primary border-primary text-primary-foreground scale-110' : 'bg-card border-primary/60 text-primary group-hover:border-primary'} ${top ? 'ring-4 ring-primary/20' : ''}`}>
                  {s.mark || <Sprout className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />}
                </span>
                <span className={`hidden sm:block mt-2.5 text-xs font-semibold leading-tight transition-colors duration-300 ${on ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>{s.label}</span>
                <span className="hidden sm:block mt-0.5 text-[11px] leading-tight text-muted-foreground">{s.short}</span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="journey-panel" aria-labelledby={`journey-tab-${at}`} className="min-w-0">
          <div key={at} className="animate-in fade-in duration-300">
            <div className={`${step.image ? 'bg-[#1b1d20]' : 'bg-primary/10'} h-52 sm:h-64 rounded-lg overflow-hidden flex items-center justify-center`}>
              {step.image
                ? <img src={step.image} alt={`Kaggle on ${step.date}: ${step.title}. ${step.ranks.join(', ')}`} className="max-w-full max-h-full object-contain" />
                : <ol className="w-full px-6 sm:px-10 space-y-2.5 sm:space-y-4 text-foreground">
                    {BEGINNING.map(([Icon, text]) => <li key={text} className="flex items-center gap-3 sm:gap-4 text-sm sm:text-lg"><Icon className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-primary" aria-hidden="true" />{text}</li>)}
                  </ol>}
            </div>
            <p className="text-sm text-muted-foreground mt-5">{step.date}</p>
            <h4 className="text-xl font-bold text-foreground">{step.title}</h4>
            <ul className="flex flex-wrap gap-2 mt-3">
              {step.ranks.map((r) => <li key={r} className="text-xs rounded-full bg-muted px-3 py-1 text-foreground">{r}</li>)}
            </ul>
            <p className="text-muted-foreground mt-4 min-h-[9rem] sm:min-h-[6rem]">“{step.words}”</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
            <a href={step.post} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              <Linkedin className="h-4 w-4" /> {step.image ? `See my post from ${step.date}` : 'See the LinkedIn post where I wrote about it'}
            </a>
            <span className="flex gap-2">
              <button onClick={() => go(at - 1)} aria-label="Previous step" className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"><ChevronLeft className="h-5 w-5" /></button>
              <button onClick={() => go(at + 1)} aria-label="Next step" className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"><ChevronRight className="h-5 w-5" /></button>
            </span>
          </div>
        </div>
      </Card>

      <a href="https://kaggle.ibrahimqasmi.com/journey" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 text-primary font-semibold hover:underline">
        The whole journey, post by post <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  );
};

export default KaggleJourney;
