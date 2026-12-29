import { ArrowUpRight, Github } from 'lucide-react';
import CardLink from './CardLink';
import { Card } from '@/components/ui/card';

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
// Six more in one line each: name, line, code, demo
const MORE: [string, string, string, string?][] = [
  ['Neural Hydrology Explorer', 'Rain in, river out: two models predict six American rivers.', 'neural-hydrology-explorer', 'https://neural-hydrology-explorer.streamlit.app/'],
  ['CPM-Bench', 'Measures what the same meaning costs in 20 languages.', 'cpm-bench', 'https://doi.org/10.5281/zenodo.20380913'],
  ['AI Post Creator', 'Takes a news topic, checks the story and writes the post.', 'AI-Post-Creator2', 'https://ai-post-creator2-btaji.streamlit.app/'],
  ['DataVue', 'Upload a dataset, get a first analysis and learn on the way.', 'DataVue', 'https://data-vue.streamlit.app/'],
  ['Examinator', 'Practice for entrance exams on WhatsApp, with real past questions.', 'Examinator', 'https://brilliant-praline-0da92f.netlify.app/'],
  ['Clinic Que', 'Patients join the queue of a free clinic by text message.', 'Clinic_Que'],
];
const link = 'relative z-10 inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4';

const Projects = () => (
  <section id="projects" className="section-padding bg-card/30 overflow-x-clip">
    <div className="container-custom max-w-7xl mx-auto">
      <div className="text-center mb-10 fade-in">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-3">Featured <span className="text-primary">Projects</span></h2>
        <p className="font-playfair text-muted-foreground text-lg">Each picture shows the idea of the app.</p>
      </div>

      {/* The same card as the hackathon wins: a picture that fills the top, the text below */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {PROJECTS.map(p => (
          <Card key={p.name} className="group relative flex flex-col border-0 bg-card/50 hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div className="aspect-video overflow-hidden rounded-t-lg bg-gradient-to-br from-[#17405a] to-[#0b2136]">
              <img src={drawings[`../assets/drawings/${p.picture}.webp`]} alt="" width="800" height="629" loading="lazy" className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex flex-1 flex-col p-6 pb-4">
              <h3 className="text-lg text-foreground"><CardLink href={p.demo ?? p.code} label={`${p.name}, ${p.demo ? (p.demoText ?? 'demo') : 'code'}`}>{p.name}</CardLink></h3>
              <p className="text-sm text-muted-foreground mt-2">{p.line}</p>
              <div className="flex gap-5 mt-auto pt-2">
                {p.demo && <a className={link} href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.demoText ?? 'Demo'} of ${p.name}`}>{p.demoText ?? 'Demo'} <ArrowUpRight className="h-4 w-4" /></a>}
                <a className={link} href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`Code of ${p.name}`}>Code <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <h3 className="text-2xl text-foreground mt-12 mb-6">Six more</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MORE.map(([name, line, repo, demo]) => (
          <article key={name} className="group relative rounded-lg border border-border bg-card/50 px-5 py-4 hover:border-primary hover:bg-card transition-colors">
            <h4 className="text-foreground group-hover:text-primary transition-colors"><CardLink href={demo ?? `${GITHUB}/${repo}`}>{name}</CardLink></h4>
            <p className="text-sm text-muted-foreground mt-1">{line}</p>
            <a className={link} href={`${GITHUB}/${repo}`} target="_blank" rel="noopener noreferrer" aria-label={`Code of ${name}`}>Code <ArrowUpRight className="h-4 w-4" /></a>
          </article>
        ))}
      </div>

      <div className="text-center mt-8">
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
