import { ArrowUpRight } from 'lucide-react';
import CardLink from './CardLink';

const GITHUB = 'https://github.com/muhammadibrahim313/';
const NOTES = [
  ['GRIT', 'Data science from zero: Python, SQL, NumPy, pandas, charts and machine learning.', 'GRIT'],
  ['ML Interview Questions', '150 questions in 30 days, each with the answer explained.', 'ml-interview-questions-challenge'],
  ['90-Day DSA Roadmap', 'From the basics of Python to coding interviews.', '90-day-dsa-datascience-roadmap'],
  ['How LLMs Work', 'A nine-week plan through the Stanford lectures.', 'llm-foundations-stanford-series'],
  ['Docker for Data Scientists', 'A small model as an API, packed into a container.', 'docker-for-data-scientists'],
  ['Pandas Guide', 'One notebook with the pandas you need for data science.', 'pandas-complete-guide-for-data-science'],
];

const StudentNotes = () => (
  <section id="student-notes" className="section-padding">
    <div className="container-custom max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl text-foreground mb-3">Free Notes for <span className="text-primary">Students</span></h2>
        <p className="text-muted-foreground text-lg">Open on GitHub, learn at your own speed.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {NOTES.map(([name, line, repo]) => (
          <article key={repo} className="group relative rounded-lg border border-border bg-card/50 p-5 hover:border-primary hover:bg-card transition-colors">
            <h3 className="flex items-start justify-between gap-3 text-lg text-foreground group-hover:text-primary transition-colors"><CardLink href={GITHUB + repo}>{name}</CardLink><ArrowUpRight className="h-4 w-4 mt-1.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors duration-300" aria-hidden="true" /></h3>
            <p className="text-sm text-muted-foreground mt-2">{line}</p>
          </article>
        ))}
      </div>
      <p className="text-center text-muted-foreground mt-8">
        Want help or company? <a href="https://chat.whatsapp.com/LYWuNFqjhZs9CNRGdCgfJG" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline underline-offset-4">Join my community, BTAJI Crew</a>: free research sessions, Kaggle and shared projects.
      </p>
    </div>
  </section>
);

export default StudentNotes;
