import { ArrowUpRight, Github } from 'lucide-react';
import { useState } from 'react';
import CardLink from './CardLink';
import { MORE_PROJECTS } from '@/data/moreProjects';
import legalBuddy from '@/assets/projects/legal-buddy.jpg';
import dsbro from '@/assets/projects/dsbro.jpg';
import nanoBanana from '@/assets/projects/nano-banana.jpg';
import eduNexus from '@/assets/projects/edunexus.jpg';
import hydrology from '@/assets/projects/neural-hydrology.jpg';
import dataVue from '@/assets/projects/datavue.jpg';
import { Card } from '@/components/ui/card';

const GITHUB = 'https://github.com/muhammadibrahim313';
// Six with their own picture. All the others open with "See more" and are on GitHub.
const PROJECTS: { name: string; line: string; image: string; code: string; demo?: string; demoText?: string }[] = [
  { name: 'Legal Buddy', line: 'Reads a contract, scores the risk and answers your questions about it.', image: legalBuddy, code: `${GITHUB}/legalbuddy-black-ponds-hack`, demo: 'https://legal-buddy-v3-frontend-deployed.vercel.app/' },
  { name: 'dsbro', line: 'My Python package: the usual start of a data notebook in one import.', image: dsbro, code: `${GITHUB}/dsbro`, demo: 'https://pypi.org/project/dsbro/', demoText: 'PyPI' },
  { name: 'Nano Banana Studio', line: 'One product photo becomes a post, a story and a banner.', image: nanoBanana, code: `${GITHUB}/Nano-Banana-Product-Marketing`, demo: 'https://nano-banana-appuct-marketing.streamlit.app/' },
  { name: 'EduNexus', line: 'A study plan, summaries and answers for students in one app.', image: eduNexus, code: `${GITHUB}/EDUNEXUS-2.0`, demo: 'https://edunexus-2.streamlit.app/' },
  { name: 'Neural Hydrology Explorer', line: 'Rain in, river out: two models predict six American rivers.', image: hydrology, code: `${GITHUB}/neural-hydrology-explorer`, demo: 'https://neural-hydrology-explorer.streamlit.app/' },
  { name: 'DataVue', line: 'Upload a dataset, get a first analysis and learn on the way.', image: dataVue, code: `${GITHUB}/DataVue`, demo: 'https://data-vue.streamlit.app/' },
];
const link = 'relative z-10 inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4';

const Projects = () => {
  const [open, setOpen] = useState(false);
  return (
  <section id="projects" className="section-padding bg-card/30 overflow-x-clip">
    <div className="container-custom max-w-7xl mx-auto">
      <div className="text-center mb-10 fade-in">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-3">Featured <span className="text-primary">Projects</span></h2>
        <p className="font-playfair text-muted-foreground text-lg">Apps and tools I built, alone or with a team.</p>
      </div>

      {/* The same card as the hackathon wins: a picture that fills the top, the text below */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {PROJECTS.map(p => (
          <Card key={p.name} className="group relative flex flex-col border-0 bg-card/50 hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div className="aspect-video overflow-hidden rounded-t-lg">
              <img src={p.image} alt="" loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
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

      {open && (
        <ul id="more-projects" className="grid md:grid-cols-2 gap-x-10 mt-10">
          {MORE_PROJECTS.map(([name, line, code, demo]) => (
            <li key={name} className="group relative border-t border-border py-3">
              <h3 className="text-lg text-foreground group-hover:text-primary transition-colors"><CardLink href={code}>{name}</CardLink></h3>
              <p className="text-sm text-muted-foreground mt-0.5">{line}</p>
              {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${/zenodo/.test(demo) ? 'Data' : 'Demo'} of ${name}`} className="absolute right-0 top-2 z-10 inline-flex items-center gap-1 py-2 text-sm font-semibold text-primary hover:underline underline-offset-4">{/zenodo/.test(demo) ? 'Data' : 'Demo'} <ArrowUpRight className="h-4 w-4" /></a>}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="more-projects" className="min-h-[48px] px-6 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">{open ? 'Show less' : 'See more projects'}</button>
        <a href={`${GITHUB}/ai-builder-evidence/blob/main/projects.md`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-colors">
          <Github className="h-5 w-5" /> See all on GitHub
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
};

export default Projects;
