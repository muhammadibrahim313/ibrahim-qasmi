import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';

const TIMES = ['10 seconds', '1 minute', 'The whole story'];
// Every number leads to its proof
const FACTS: [string, string, string][] = [
  ['3×', 'Kaggle Grandmaster', '#kaggle-journey'],
  ['#1', 'In the world, Kaggle Datasets', '#kaggle-journey'],
  ['7×', 'Hackathon Winner', '#hackathon-wins'],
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
      <div className="max-w-6xl mx-auto">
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
              <p>I've participated in prestigious coding competitions including UC Berkeley CALICO, Meta Hacker Cup, Advent of Code, MIT Winter Informatics, and Harvard CS50. I work across the full AI stack—from classical ML and deep learning to modern LLMs, RAG systems, and agentic AI.</p>
              <p>Currently, I'm a full-time Data Scientist at Blu Whale Studios (US-based startup). When I'm not coding, I'm teaching the next generation of AI engineers who want to become well-rounded data scientists, not just prompt engineers.</p>
            </div>
          )}
          {time === 2 && (
            <div>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
                {YEARS.map(([y, t]) => <li key={y} className="border-t-2 border-primary pt-4"><h3 className="text-3xl text-foreground">{y}</h3><p className="mt-2 text-muted-foreground">{t}</p></li>)}
              </ol>
              <a href="/news" className="group mt-7 inline-flex items-center gap-2 min-h-[44px] font-semibold text-primary hover:underline underline-offset-4">Read it month by month <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></a>
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {FACTS.map(([number, label, to]) => (
            <a key={label} href={to} className="group relative rounded-lg border border-border bg-card/60 p-4 hover:border-primary hover:-translate-y-1 transition-[transform,border-color] duration-500 ease-out">
              <ArrowUpRight className="absolute right-3 top-3 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
              <span className="block text-3xl font-bold text-primary">{number}</span>
              <span className="mt-1 block text-sm leading-snug text-muted-foreground">{label}</span>
            </a>
          ))}
        </div>
        <a href="https://drive.google.com/file/d/1sLtg4vr4zjvbf39W14sOC_6MCJDpY7ni/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-colors"><FileText className="h-5 w-5" /> View my CV</a>
      </div>
    </section>
  );
};

export default About;
