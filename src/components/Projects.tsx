import { Github, Package, Play } from 'lucide-react';
import { useState } from 'react';
import CardLink from './CardLink';
import { FIELDS, MORE_PROJECTS } from '@/data/moreProjects';
import legalBuddy from '@/assets/projects/legal-buddy-cover.webp';
import dsbro from '@/assets/projects/dsbro-python.webp';
import nanoBanana from '@/assets/projects/nano-banana-cover.webp';
import eduNexus from '@/assets/projects/edunexus-cover.webp';
import hydrology from '@/assets/projects/neural-hydrology-cover.webp';
import dataVue from '@/assets/projects/datavue-cover.webp';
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
const link = 'relative z-10 inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-primary';

const Projects = () => {
  const [open, setOpen] = useState(false), [field, setField] = useState('All');
  const count = (name: string) => name === 'All' ? MORE_PROJECTS.length : MORE_PROJECTS.filter(p => p.field === name).length;
  return (
  <section id="projects" className="section-padding bg-card/30 overflow-x-clip">
    <div className="container-custom max-w-6xl mx-auto">
      <div className="text-center mb-10 fade-in">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-3">Featured <span className="text-primary">Projects</span></h2>
        <p className="font-playfair text-muted-foreground text-lg">Apps and tools I built, alone or with a team.</p>
      </div>

      {/* The same card as the hackathon wins: a picture that fills the top, the text below */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROJECTS.map(p => (
          <Card key={p.name} className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card/50 hover:border-primary hover:bg-card transition-colors duration-500">
            <div className="aspect-video overflow-hidden rounded-t-lg">
              <img src={p.image} alt="" loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="flex flex-1 flex-col p-4 pb-2">
              <h3 className="text-lg text-foreground"><CardLink href={p.demo ?? p.code} label={`${p.name}, ${p.demo ? (p.demoText ?? 'demo') : 'code'}`}>{p.name}</CardLink></h3>
              <p className="text-sm text-muted-foreground mt-1">{p.line}</p>
              <div className="flex gap-5 mt-auto pt-2">
                {p.demo && <a className={link} href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.demoText ?? 'Demo'} of ${p.name}`}>{p.demoText ? <Package className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}<span className="grow-line">{p.demoText ?? 'Demo'}</span></a>}
                <a className={link} href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`}><Github className="h-4 w-4" aria-hidden="true" /><span className="grow-line">GitHub</span></a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {open && (
        <div id="more-projects" className="mt-10">
          <div className="flex flex-wrap justify-center gap-2 mb-6" role="group" aria-label="Show projects by field">
            {['All', ...FIELDS].map(name => <button key={name} type="button" aria-pressed={field === name} onClick={() => setField(name)} className={`min-h-[40px] px-4 rounded-full border text-sm font-medium transition-colors ${field === name ? 'bg-primary border-primary text-primary-foreground' : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'}`}>{name} <span className="opacity-70">{count(name)}</span></button>)}
          </div>
          <ul className="grid md:grid-cols-2 gap-x-6">
            {MORE_PROJECTS.filter(p => field === 'All' || p.field === field).map(({ name, icon: Icon, line, tech, code, demo, data }) => (
              <li key={name} className="group relative border-t border-border px-3 pt-3 pb-4 hover:bg-primary/5 focus-within:bg-primary/5 transition-colors duration-300">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <h3 className="text-lg text-foreground group-hover:text-primary transition-colors"><CardLink href={demo ?? data ?? code}>{name}</CardLink></h3>
                  <span className="ml-auto flex shrink-0 gap-4">
                    {demo && <a className={link} href={demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo of ${name}`}><span className="grow-line">Demo</span></a>}
                    {data && <a className={link} href={data} target="_blank" rel="noopener noreferrer" aria-label={`Data of ${name}`}><span className="grow-line">Data</span></a>}
                    <a className={link} href={code} target="_blank" rel="noopener noreferrer" aria-label={`${name} on GitHub`}><span className="grow-line">GitHub</span></a>
                  </span>
                </div>
                <p className="text-sm text-muted-foreground pl-8">{line}</p>
                <ul aria-label="Technologies" className="flex flex-wrap gap-x-2 gap-y-1 pl-8 mt-2">
                  {tech.map(t => <li key={t} className="rounded bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground">{t}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="more-projects" className="min-h-[48px] px-6 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">{open ? 'Show less' : 'See more projects'}</button>
        <a href={`${GITHUB}/ai-builder-evidence/blob/main/projects.md`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-colors">
          <Github className="h-5 w-5" /> See all on GitHub
        </a>
      </div>
    </div>
  </section>
  );
};

export default Projects;
