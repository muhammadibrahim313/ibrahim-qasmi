import { ArrowRight } from 'lucide-react';
import { YEARS } from '@/data/news';

// The three newest lines of my story (src/data/news.ts). Research news has its own list on research.ibrahimqasmi.com
const LATEST = YEARS.flatMap(y => y.list.map(n => ({ ...n, when: `${n.d} ${y.year}`.trim() }))).slice(-3).reverse();

const News = () => (
  <section id="news" className="py-10 px-3 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <h2 className="mb-4 text-2xl md:text-3xl font-bold text-foreground">Latest</h2>
      <ul className="border-b border-border">
        {LATEST.map(n => (
          <li key={n.t} className="grid sm:grid-cols-[10rem_minmax(0,1fr)] gap-x-6 py-3 border-t border-border">
            <span className="text-muted-foreground">{n.when}</span>
            <a href={n.u} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary hover:underline underline-offset-4">{n.t}</a>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex flex-wrap gap-x-8">
        <a href="/news" className="group inline-flex items-center gap-2 min-h-[44px] text-primary font-medium hover:underline underline-offset-4">My whole story, from the first notebook on <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></a>
        <a href="https://research.ibrahimqasmi.com/#news" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 min-h-[44px] text-primary font-medium hover:underline underline-offset-4">Research news <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></a>
      </p>
    </div>
  </section>
);

export default News;
