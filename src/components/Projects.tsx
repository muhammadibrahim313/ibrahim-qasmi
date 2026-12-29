import { ArrowUpRight, Github } from 'lucide-react';
import { useRef, useState } from 'react';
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
// Screenshots for the list, by the name of the project: src/assets/previews/aurora-ai.webp
const PREVIEWS = import.meta.glob<string>('@/assets/previews/*.webp', { eager: true, import: 'default' });
const preview = (name: string) => Object.entries(PREVIEWS).find(([path]) => path.endsWith(`/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`))?.[1];
const link = 'relative z-10 inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4';

const Projects = () => {
  const [open, setOpen] = useState(false), [field, setField] = useState('All');
  const [shown, setShown] = useState<string>();
  const peek = useRef<HTMLImageElement>(null);
  // The screenshot floats beside the pointer and stays inside the window
  const follow = (e: React.PointerEvent) => {
    if (!peek.current || e.pointerType !== 'mouse') return;
    const w = 380, h = 238, x = e.clientX + 28 + w > innerWidth ? e.clientX - w - 28 : e.clientX + 28;
    peek.current.style.translate = `${x}px ${Math.min(Math.max(e.clientY - h / 2, 12), innerHeight - h - 12)}px`;
  };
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
                <a className={link} href={p.code} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`}>GitHub <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {open && (
        <div id="more-projects" className="mt-10">
          <div className="flex flex-wrap justify-center gap-2 mb-6" role="group" aria-label="Show projects by field">
            {['All', ...FIELDS].map(name => <button key={name} type="button" aria-pressed={field === name} onClick={() => setField(name)} className={`min-h-[40px] px-4 rounded-full border text-sm font-medium transition-colors ${field === name ? 'bg-primary border-primary text-primary-foreground' : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'}`}>{name}</button>)}
          </div>
          <ul className="grid md:grid-cols-2 gap-x-10" onPointerMove={follow} onPointerLeave={() => setShown(undefined)}>
            {MORE_PROJECTS.filter(p => field === 'All' || p[1] === field).map(([name, , line, code, demo]) => (
              <li key={name} onPointerEnter={e => { follow(e); setShown(e.pointerType === 'mouse' ? preview(name) : undefined); }} className="group relative border-t border-border py-3">
                <h3 className="text-lg text-foreground pr-36 group-hover:text-primary transition-colors"><CardLink href={demo ?? code}>{name}</CardLink></h3>
                <p className="text-sm text-muted-foreground mt-0.5">{line}</p>
                <span className="absolute right-0 top-2 z-10 flex gap-4 text-sm font-semibold text-primary">
                  {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${/zenodo/.test(demo) ? 'Data' : 'Demo'} of ${name}`} className="py-2 hover:underline underline-offset-4">{/zenodo/.test(demo) ? 'Data' : 'Demo'}</a>}
                  <a href={code} target="_blank" rel="noopener noreferrer" aria-label={`${name} on GitHub`} className="py-2 hover:underline underline-offset-4">GitHub</a>
                </span>
              </li>
            ))}
          </ul>
          <img ref={peek} src={shown ?? Object.values(PREVIEWS)[0]} alt="" aria-hidden="true" className={`fixed left-0 top-0 z-40 w-[380px] aspect-[8/5] object-cover rounded-lg border border-primary/50 shadow-2xl pointer-events-none transition-opacity duration-200 ${shown ? 'opacity-100' : 'opacity-0'}`} />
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
