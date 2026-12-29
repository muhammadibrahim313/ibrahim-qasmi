import { useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, ExternalLink, Linkedin, TrendingUp } from 'lucide-react';
import expert from '@/assets/journey/2024-04-10.webp';
import master2 from '@/assets/journey/2024-04-21.webp';
import master3 from '@/assets/journey/2024-04-26.webp';
import grandmaster from '@/assets/journey/2024-05-01.webp';
import grandmaster2 from '@/assets/journey/2024-05-07.webp';
import grandmaster3 from '@/assets/journey/2024-05-30.webp';
import first from '@/assets/journey/2026-06-04.webp';

type Tier = 'Expert' | 'Master' | 'Grandmaster';
type Step = { title: string; short: string; date: string; tier: Tier; image: string; ranks: string[]; words: string; post: string };

const POST = 'https://www.linkedin.com/posts/ibrahimqasmi313_';
// One step per LinkedIn post. The ranks are on the screenshot in that post, and the date is the day it was posted.
const steps: Step[] = [
  { title: 'Datasets Expert', short: 'Expert', date: '10 April 2024', tier: 'Expert', image: expert, ranks: ['Datasets 392nd of 15,323'], words: 'This achievement feels really good, and I want to thank the friendly Kaggle community.', post: POST + 'kaggle-datasetexpert-keeplearning-share-7183846370456264706-vCpI/' },
  { title: '2× Master', short: '2× Master', date: '21 April 2024', tier: 'Master', image: master2, ranks: ['Datasets 160th of 15,395', 'Notebooks 40th of 58,208'], words: 'From learning new skills to overcoming challenges, every step of the way has been made possible by the collective knowledge and encouragement of this amazing community!', post: POST + '2xmaster-share-7187654986653175809-OJ8o/' },
  { title: '3× Master', short: '3× Master', date: '26 April 2024', tier: 'Master', image: master3, ranks: ['Datasets 97th', 'Notebooks 32nd', 'Discussions 32nd'], words: 'I’m thrilled to have been a part of this journey and can’t wait to see what the future holds! (GM)', post: POST + '3x-share-7189575829926924290-SKzj/' },
  { title: 'Grandmaster', short: 'GM', date: '1 May 2024', tier: 'Grandmaster', image: grandmaster, ranks: ['Discussions 25th of 30,458'], words: 'I’m grateful for the exceptional support and mentorship from the Kaggle community, and the comprehensive 6-month AI and Data Science course by Dr. Muhammad Aammar Tufail that helped me excel.', post: POST + 'grandmaster-kagglegrandmaster-ai-share-7191536475446927360-XBEZ/' },
  { title: '2× Grandmaster', short: '2× GM', date: '7 May 2024', tier: 'Grandmaster', image: grandmaster2, ranks: ['Datasets 22nd', 'Notebooks 21st', 'Discussions 20th'], words: 'I’ve climbed the mountain and planted my flag on Kaggle - #2XGrandmaster!', post: POST + '2xgrandmaster-share-7193641222299627520-w4IC/' },
  { title: '3× Grandmaster', short: '3× GM', date: '30 May 2024', tier: 'Grandmaster', image: grandmaster3, ranks: ['Datasets 18th', 'Notebooks 13th', 'Discussions 17th'], words: 'That’s when I discovered Kaggle and published my first notebook (which took 2 days because I was new to it!).', post: POST + '1stpakistani-88th-python-share-7201843356413444098-rF8B/' },
  { title: 'Number One in the World', short: '#1', date: '4 June 2026', tier: 'Grandmaster', image: first, ranks: ['Datasets 1st', 'Notebooks 8th at best', 'Competitions Expert'], words: 'I remember every single day that built up to it. The days nobody cared. The uploads with zero views. The weeks where I questioned if any of it mattered. It all mattered.', post: POST + 'rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz' },
];

const look: Record<Tier, { petals: number; colour: string }> = { Expert: { petals: 5, colour: '#a78bfa' }, Master: { petals: 6, colour: '#ee5a3a' }, Grandmaster: { petals: 8, colour: '#e8b32a' } };

/** A flower whose petals count the tier, the same one as on kaggle.ibrahimqasmi.com. */
const Flower = ({ tier, size }: { tier: Tier; size: number }) => {
  const { petals, colour } = look[tier];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <g fill="none" stroke={colour} strokeWidth="3.4">
        {Array.from({ length: petals }, (_, i) => <ellipse key={i} cx="32" cy="15" rx={petals > 6 ? 5 : 6.4} ry="12" transform={`rotate(${(360 / petals) * i} 32 32)`} />)}
      </g>
      <circle cx="32" cy="32" r="6.5" fill={colour} />
    </svg>
  );
};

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
        <div role="tablist" aria-label="Steps of the journey" onKeyDown={keys} className="grid grid-cols-7 items-end gap-1 sm:gap-2 h-72 sm:h-80 lg:h-[26rem]">
          {steps.map((s, i) => {
            const on = i === at;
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
                className="group flex flex-col justify-end items-center h-full min-w-0 rounded-md"
              >
                <Flower tier={s.tier} size={i === steps.length - 1 ? 44 : 30} />
                <span className={`mt-2 mb-2 text-[11px] sm:text-sm font-semibold leading-tight text-center ${on ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                  {s.short}
                </span>
                <span
                  className="w-full rounded-t-md transition-[background-color,box-shadow] duration-300"
                  style={{
                    height: `${14 + i * 9.5}%`,
                    borderTop: `3px solid ${look[s.tier].colour}`,
                    background: `linear-gradient(to bottom, hsl(var(--primary) / ${on ? 0.42 : 0.16}), hsl(var(--primary) / ${on ? 0.12 : 0.03}))`,
                    boxShadow: on ? '0 0 26px hsl(var(--primary) / 0.28)' : undefined,
                  }}
                />
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="journey-panel" aria-labelledby={`journey-tab-${at}`} className="min-w-0">
          <div key={at} className="animate-in fade-in duration-300">
            <div className="h-52 sm:h-64 rounded-lg overflow-hidden bg-[#1b1d20] flex items-center justify-center">
              <img src={step.image} alt={`Kaggle on ${step.date}: ${step.title}. ${step.ranks.join(', ')}`} className="max-w-full max-h-full object-contain" />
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
              <Linkedin className="h-4 w-4" /> See my post from {step.date}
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
