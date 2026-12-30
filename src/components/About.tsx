import Go from '@/components/Go';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const TIMES = ['10 sec', '70 sec', '3 min'];
// Every number leads to its proof
const FACTS: [string, string, string][] = [
  ['3×', 'Kaggle Grandmaster', '#kaggle-journey'],
  ['#1', 'In the world, Kaggle Datasets', '#kaggle-journey'],
  ['7×', 'Hackathon Winner', '#hackathon-wins'],
  ['9×', 'Hackathon Judge', '#community-leadership'],
  ['3×', 'Competition Host', '#community-leadership'],
  ['50+', 'Hackathons and competitions', '#hackathons'],
  ['100+', 'AI Projects', '#projects'],
  ['500+', 'Mentorship Hours', '#mentorship'],
];
const YEARS: [string, string][] = [
  ['2023', 'I found Kaggle. My first notebook took me two days.'],
  ['2024', 'Three Grandmaster titles in 50 days, and my first hackathons.'],
  ['2025', 'Teams, my own classes, and a billboard in Times Square.'],
  ['2026', 'Number one in the world, and a paper in Scientific Reports.'],
];

const About = () => {
  const [time, setTime] = useState(0);
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl md:text-4xl text-foreground">About Me</h2>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-muted-foreground">How much time do you have?</span>
            <div role="group" aria-label="How much time do you have?" className="inline-flex rounded-full border border-border p-1">
              {TIMES.map((t, i) => <button key={t} type="button" aria-pressed={time === i} onClick={() => setTime(i)} className={`min-h-[44px] px-4 sm:px-5 rounded-full text-sm font-semibold transition-colors duration-300 ${time === i ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{t}</button>)}
            </div>
          </div>
        </div>

        <div key={time} className="mt-10 min-h-[15rem] animate-in fade-in slide-in-from-bottom-2 duration-700">
          {time === 0 && <h3 className="text-3xl sm:text-5xl !leading-[1.2] text-foreground max-w-5xl">I learn in public, build in teams, and teach what I learn. At 19 that made me Pakistan’s first <span className="text-primary">3× Kaggle Grandmaster</span>.</h3>}
          {time === 1 && (
            <div className="grid md:grid-cols-3 gap-8 text-base leading-relaxed text-muted-foreground">
              <p>At 19, I became Pakistan's youngest and first-ever 3× Kaggle Grandmaster, and in June 2026 my datasets ranked <span className="text-primary font-semibold">#1 in the world</span>. I've entered 50+ hackathons and competitions, won several of them, and I judge, host and organize AI events.</p>
              <p>I've participated in prestigious coding competitions including UC Berkeley CALICO, Meta Hacker Cup, MIT Winter Informatics and Harvard CS50, and in Advent of Code 2024 I was <span className="text-primary font-semibold">22nd in the world</span>. I work across the full AI stack—from classical ML and deep learning to modern LLMs, RAG systems, and agentic AI.</p>
              <p>Currently, I'm a full-time Data Scientist at Blu Whale Studios (US-based startup). When I'm not coding, I'm teaching the next generation of AI engineers who want to become well-rounded data scientists, not just prompt engineers.</p>
            </div>
          )}
          {time === 2 && (
            <div>
              {/* One line through the years: it draws itself, then the dots come */}
              <ol className="years relative grid sm:grid-cols-4 gap-x-8 gap-y-7 max-sm:pl-7">
                {YEARS.map(([y, t], i) => <li key={y} className="relative sm:pt-9"><span aria-hidden="true" className="dot absolute top-2 -left-7 sm:top-0 sm:left-0 h-[15px] w-[15px] rounded-full border-2 border-primary bg-background" style={{ animationDelay: `${0.25 + i * 0.28}s` }} /><h3 className="text-3xl text-foreground">{y}</h3><p className="mt-1.5 text-muted-foreground">{t}</p></li>)}
              </ol>
              <a href="/news" className="group mt-7 inline-flex items-center gap-2 min-h-[44px] font-semibold text-primary hover:underline underline-offset-4">Read my complete story <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></a>
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FACTS.map(([number, label, to]) => (
            <a key={label} href={to} className="group relative rounded-lg border border-border bg-card/60 p-4 hover:border-primary hover:-translate-y-1 transition-[transform,border-color] duration-500 ease-out">
              <span className="absolute right-2.5 top-2.5"><Go /></span>
              <span className="block text-3xl font-bold text-primary">{number}</span>
              <span className="mt-1 block text-sm leading-snug text-muted-foreground">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
