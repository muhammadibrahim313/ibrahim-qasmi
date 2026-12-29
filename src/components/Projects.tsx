import { ArrowUpRight, Github } from 'lucide-react';
import CardLink from './CardLink';

const drawings = import.meta.glob('../assets/drawings/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
const GITHUB = 'https://github.com/muhammadibrahim313';
// The best six, one line each. The hackathon winners are in Achievements, all the others are listed on GitHub.
const PROJECTS: { name: string; line: string; picture: string; code: string; demo?: string; demoText?: string }[] = [
  { name: 'Legal Buddy', line: 'Reads a contract, scores the risk and answers your questions about it.', picture: 'legal-buddy', code: `${GITHUB}/legalbuddy-black-ponds-hack`, demo: 'https://legal-buddy-v3-frontend-deployed.vercel.app/' },
  { name: 'dsbro', line: 'My Python package: the usual start of a data notebook in one import.', picture: 'dsbro', code: `${GITHUB}/dsbro`, demo: 'https://pypi.org/project/dsbro/', demoText: 'PyPI' },
  { name: 'Nano Banana Studio', line: 'One product photo becomes a post, a story and a banner.', picture: 'nano-banana', code: `${GITHUB}/Nano-Banana-Product-Marketing`, demo: 'https://nano-banana-appuct-marketing.streamlit.app/' },
  { name: 'EduNexus', line: 'A study plan, summaries and answers for students in one app.', picture: 'edunexus', code: `${GITHUB}/EDUNEXUS-2.0`, demo: 'https://edunexus-2.streamlit.app/' },
  { name: 'Kaggle Kernel Clone', line: 'Kaggle notebooks on your own servers, one pod for each notebook.', picture: 'kernel-clone', code: `${GITHUB}/k8s-kaggle-kernel-clone` },
  { name: 'Kaggle MCP', line: 'Enter a Kaggle competition from a chat, without opening Kaggle.', picture: 'kaggle-mcp', code: `${GITHUB}/Kaggle-Competitions-mcp`, demo: 'https://medium.com/@ibrahim313/how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63', demoText: 'Guide' },
];
const link = 'relative z-10 inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4';

const Projects = () => (
  <section id="projects" className="section-padding bg-card/30 overflow-x-clip">
    <div className="container-custom max-w-7xl mx-auto">
      <div className="text-center mb-10 fade-in">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-3">Featured <span className="text-primary">Projects</span></h2>
        <p className="font-playfair text-muted-foreground text-lg">Each picture shows the idea of the app.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9">
        {PROJECTS.map(p => (
          <article key={p.name} className="group relative lg:[&:nth-child(3n+2)]:translate-y-10 lg:[&:nth-child(3n)]:translate-y-20">
            <div className="rounded-xl border border-border bg-card px-6 py-4 transition-colors duration-300 group-hover:border-primary/60"><img src={drawings[`../assets/drawings/${p.picture}.webp`]} alt="" width="800" height="629" loading="lazy" className="w-full h-auto transition-transform duration-300 group-hover:scale-105" /></div>
            <h3 className="font-playfair text-xl font-semibold text-foreground mt-4 group-hover:text-primary transition-colors"><CardLink href={p.demo ?? p.code} label={`${p.name}, ${p.demo ? (p.demoText ?? 'demo') : 'code'}`}>{p.name}</CardLink></h3>
            <p className="font-playfair text-muted-foreground mt-1">{p.line}</p>
            <div className="flex gap-5">
              {p.demo && <a className={link} href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.demoText ?? 'Demo'} of ${p.name}`}>{p.demoText ?? 'Demo'} <ArrowUpRight className="h-4 w-4" /></a>}
              <a className={link} href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`Code of ${p.name}`}>Code <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center mt-8 lg:mt-28">
        <a href={`${GITHUB}/ai-builder-evidence/blob/main/projects.md`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-colors">
          <Github className="h-5 w-5" /> All my projects on GitHub
        </a>
      </div>

      {/* The notebooks and datasets live on their own site */}
      <a id="kaggle-site" href="https://kaggle.ibrahimqasmi.com/" target="_blank" rel="noopener noreferrer" className="group mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-xl bg-primary text-primary-foreground p-6 sm:p-8">
        <span>
          <strong className="block font-playfair text-2xl md:text-3xl">My Kaggle has its own site</strong>
          <span className="block mt-2 max-w-2xl">Read 85 notebooks, open 17 datasets and see all 71 competitions.</span>
        </span>
        <span className="inline-flex items-center gap-1 font-semibold whitespace-nowrap group-hover:underline underline-offset-4">kaggle.ibrahimqasmi.com <ArrowUpRight className="h-5 w-5" /></span>
      </a>
    </div>
  </section>
);

export default Projects;
