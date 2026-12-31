import type { ReactNode } from 'react';
import { Flame, MessagesSquare, Waypoints } from 'lucide-react';
import stanford from '@/assets/contests/stanford.webp';
import Go from '@/components/Go';
import { LOGOS } from '@/data/logos';
import CardLink from './CardLink';

const GITHUB = 'https://github.com/muhammadibrahim313/';
const icon = 'h-6 w-6';
const mark = (name: string, color: string) => <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" style={{ color }}><path d={LOGOS[name]} /></svg>;
const NOTES: [string, string, string, ReactNode][] = [
  ['GRIT', 'Data science from zero: Python, SQL, NumPy, pandas, charts and machine learning.', 'GRIT', <Flame className={icon} />],
  ['ML Interview Questions', '150 questions in 30 days, each with the answer explained.', 'ml-interview-questions-challenge', <MessagesSquare className={icon} />],
  ['90-Day DSA Roadmap', 'From the basics of Python to coding interviews.', '90-day-dsa-datascience-roadmap', <Waypoints className={icon} />],
  ['How LLMs Work', 'A nine-week plan through the Stanford lectures.', 'llm-foundations-stanford-series', <img src={stanford} alt="" className="h-full w-full rounded-lg" />],
  ['Docker for Data Scientists', 'A small model as an API, packed into a container.', 'docker-for-data-scientists', mark('Docker', '#2496ed')],
  ['Pandas Guide', 'One notebook with the pandas you need for data science.', 'pandas-complete-guide-for-data-science', mark('pandas', '#e70488')],
];

const StudentNotes = () => (
  <section id="student-notes" className="section-padding">
    <div className="container-custom max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl text-foreground mb-3">Free Notes for <span className="text-primary">Students</span></h2>
        <p className="text-muted-foreground text-lg">Open on GitHub, learn at your own speed.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {NOTES.map(([name, line, repo, logo]) => (
          <article key={repo} className="group relative rounded-lg border border-border bg-card/50 p-5 hover:border-primary hover:bg-card transition-colors">
            <h3 className="flex items-center gap-3.5 text-lg text-foreground group-hover:text-primary transition-colors"><span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">{logo}</span><CardLink href={GITHUB + repo}>{name}</CardLink><span className="ml-auto"><Go /></span></h3>
            <p className="text-sm text-muted-foreground mt-3">{line}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default StudentNotes;
