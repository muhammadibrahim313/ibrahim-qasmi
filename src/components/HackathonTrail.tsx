import { useState } from 'react';
import { Award, Baby, Banana, Clapperboard, ChevronDown, Github, GraduationCap, HeartHandshake, HeartPulse, Landmark, Megaphone, MessageCircle, MapPin, Network, PenLine, RadioTower, Rocket, Satellite, ScanLine, Scale, SlidersHorizontal, Target, Trophy, Users, Video, Waves, ChartColumn, type LucideIcon } from 'lucide-react';
import lablabLogo from '@/assets/lablab-logo.png';
import global500Logo from '@/assets/logos/500-global.webp';
import stanfordLogo from '@/assets/contests/stanford.webp';
import fastLogo from '@/assets/contests/fast.webp';
import { BRAND, LOGOS } from '@/data/logos';
import { Badge } from '@/components/ui/badge';

const REPO = 'https://github.com/muhammadibrahim313/';

/** Hackathons that happened in a room, with the photos from the day. */
const onSite = [
  {
    title: 'LLM x Law Hackathon @ Stanford #5',
    place: 'Stanford Law School, California',
    logo: stanfordLogo,
    result: 'VC Track, 6 April 2025',
    text: 'Legal Buddy reads a contract, finds the risks and answers questions. Rosanna Mannan stood there for our team, three of us worked from Pakistan.',
    photos: [
      { src: '/events/stanford-1.jpg', alt: 'Poster: LLM x Law Hackathon #5, April 6, 2025, at Stanford Law School' },
      { src: '/events/stanford-2.jpg', alt: 'The prizes being announced in the hall at Stanford' },
      { src: '/events/stanford-3.jpg', alt: 'Teams at work in a lecture room at Stanford Law School' },
    ],
    links: [
      { label: 'Code', href: REPO + 'legalbuddy-black-ponds-hack' },
      { label: 'Demo', href: 'https://legal-buddy-v3-frontend-deployed.vercel.app/' },
      { label: 'Our entry', href: '/events/stanford-legal-buddy.jpg' },
      { label: 'Event page', href: 'https://law.stanford.edu/events-archive/llm-x-law-hackathon-stanford-5/' },
      { label: 'My post', href: 'https://lnkd.in/p/d3sZtV2d' },
    ],
  },
  {
    title: 'Daira 2025, Google Developer Hackathon',
    place: 'FAST University, Chiniot-Faisalabad',
    logo: fastLogo,
    result: 'Finalist',
    text: 'My first hackathon on site. Global Buyer Scout finds buyers for a business in other countries.',
    photos: [
      { src: '/events/daira-1.jpg', alt: 'The teams of the Google Developer Hackathon at Daira 2025, standing in the lecture hall' },
      { src: '/events/daira-2.jpg', alt: 'The teams sitting in the lecture hall at Daira 2025' },
      { src: '/events/daira-certificate.jpg', alt: 'Daira 2025 certificate of recognition for Muhammad Ibrahim Qasmi' },
    ],
    links: [
      { label: 'Code', href: REPO + 'global-buyer-scout' },
      { label: 'Certificate', href: '/events/daira-certificate.jpg' },
    ],
  },
  {
    title: 'Agentic Startup RAG-a-thon',
    place: '500 Global, Palo Alto, California',
    logo: global500Logo,
    result: '16 to 18 May 2025',
    text: 'One month after Stanford, with a better Legal Buddy. 215 people, by application only, and we just missed the finals.',
    photos: [
      { src: '/events/ragathon-1.jpg', alt: 'Poster of the Agentic Startup RAG-a-thon, May 16 to 18' },
      { src: '/events/ragathon-2.jpg', alt: 'Teams at work at the RAG-a-thon in Palo Alto' },
      { src: '/events/ragathon-3.jpg', alt: 'The main hall of the RAG-a-thon in Palo Alto' },
    ],
    links: [
      { label: 'Code', href: REPO + 'legalbuddy-black-ponds-hack' },
      { label: 'Event page', href: 'https://agentic-rag-a-thon.devpost.com/' },
      { label: 'My post', href: 'https://lnkd.in/p/d4r35aVZ' },
    ],
  },
];

/** An icon for each project, the same as in the list of projects where it is there too */
const ICONS: Record<string, LucideIcon> = {
  'agent-force-multi-agent': Users, 'Third-Chair': Scale, 'Deep-Love': HeartHandshake, 'SPOT-CONNECT': Satellite, 'Network-Log-Translator': Network, TeleGuide: RadioTower, OmniBoost: Megaphone, 'EDUNEXUS-2.0': GraduationCap, DataVue: ChartColumn, LegalBuddy_o1: Scale, 'Llama_impact-3.2': Landmark, 'Humans-to-Mars': Rocket, 'aurora-ai': Target, 'aria-and-allegro-hackathon': Clapperboard, 'Tech-Flow-ai': MessageCircle, 'Nasa-Flood-Infrastructure-Platform': Waves, 'Nvidia-ODSC-Hackathon': SlidersHorizontal, 'Nano-Banana-Product-Marketing': Banana, 'CT2Path-Medgemma-GoogleDeepmind-hackathon': ScanLine, Examinator: GraduationCap, My_Baby: Baby, 'Sehat-Connect': HeartPulse, 'Video-Rag-VideoDB': Video, 'AI-Post-Creator2': PenLine,
};

type Entry = { event: string; cert?: string; certUrl?: string; built?: string; repo?: string; result?: string };

const LABLAB = 'https://lablab.build/u/@qasmi92';

/** LabLab.ai hackathons. `cert` is the name of the event on the public certificate page. */
const lablab: Entry[] = [
  { event: 'Internet of Agents @ Solana Skyline', cert: 'internet-of-agents', built: 'Agent Force', repo: 'agent-force-multi-agent', result: 'Pitched at the AI/ML API Shark Tank' },
  { event: 'Trae AI IDE: Zero Limits', cert: 'code-craft-ai-x-dev-hackathon', built: 'Third Chair', repo: 'Third-Chair' },
  { event: 'Fall in Love with DeepSeek', cert: 'fall-in-love-with-deepseek', built: 'Deep Love', repo: 'Deep-Love' },
  { event: 'AI for Connectivity II: Resilient Networks', cert: 'ai-for-connectivity-hackathon-building-resilient-networks', built: 'SPOT Connect', repo: 'SPOT-CONNECT' },
  { event: 'AI for Connectivity', cert: 'ai-for-connectivity-hackathon', built: 'Network Log Translator', repo: 'Network-Log-Translator' },
  { event: 'Edge Runners 3.2', cert: 'edge-runners-3-point-2', built: 'TeleGuide', repo: 'TeleGuide' },
  { event: 'Generative AI Hackathon with IBM Granite', cert: 'generative-ai-hackathon-with-ibm-granite', built: 'OmniBoost', repo: 'OmniBoost' },
  { event: 'IBM watsonx Assistant', cert: 'ibm-watsonx-assistant', built: 'EduNexus', repo: 'EDUNEXUS-2.0' },
  { event: 'AI Agents Hack with LabLab and MindsDB', cert: 'ai-agents-hack-with-lablab-and-mindsdb', built: 'DataVue', repo: 'DataVue' },
  { event: 'Reasoning with o1', cert: 'strawberry-reasoning-with-o1', built: 'Legal Buddy', repo: 'LegalBuddy_o1' },
  { event: 'Generative AI Hackathon with IBM watsonx', cert: 'ibm-watsonx-challenge' },
  { event: 'Llama Impact Hackathon', built: 'GovEase', repo: 'Llama_impact-3.2' },
  // The four below also have a card of their own above, so they come last
  { event: 'Build Fast, Ship Fast with Replit & Cursor', cert: 'replit-and-cursor-hackathon', result: '1st place' },
  { event: 'AIstronauts: Space Agents on a Mission', cert: 'aistronauts-space-agents-on-a-mission', built: 'Humans to Mars', repo: 'Humans-to-Mars', result: '2nd place' },
  { event: 'Co-Creating with GPT-5', cert: 'co-creating-with-gpt-5', built: 'Aurora AI', repo: 'aurora-ai', result: 'Most liked post' },
  { event: 'Aria & Allegro Multimodal Hackathon', cert: 'aria-multimodal-hackathon', built: 'Pulse & Prism', repo: 'aria-and-allegro-hackathon', result: 'Top 6' },
];

/** Hackathons on other platforms that left a project. */
const elsewhere: Entry[] = [
  { event: 'AsterHacks 2025', built: 'TechFlow AI', repo: 'Tech-Flow-ai', result: 'Asters Achievement Award' },
  { event: 'NASA Space Apps Challenge 2025', built: 'Flood Infrastructure Platform', repo: 'Nasa-Flood-Infrastructure-Platform', result: 'Galactic Problem Solver' },
  { event: 'ODSC West 2024 Hackathon with NVIDIA', built: 'NemoTron Fine-tuning', repo: 'Nvidia-ODSC-Hackathon' },
  { event: 'Nano Banana Hackathon, Google DeepMind', built: 'Nano Banana Studio', repo: 'Nano-Banana-Product-Marketing' },
  { event: 'MedGemma hackathon, Google DeepMind', built: 'CT2Path', repo: 'CT2Path-Medgemma-GoogleDeepmind-hackathon' },
  { event: 'World\'s Largest Hackathon by Bolt', built: 'Examinator', repo: 'Examinator' },
  { event: 'United Hacks V4', certUrl: 'https://certificate.givemycertificate.com/c/46e9687a-ef97-4fc7-97a7-6d939bb40b1a', built: 'My Baby', repo: 'My_Baby' },
  { event: 'GPT-4o: Code & Conquer', certUrl: 'https://credsverse.com/credentials/9ed5f954-60dd-4f7c-8058-acced29764c1', built: 'Sehat Connect', repo: 'Sehat-Connect' },
  { event: 'AI Demos x VideoDB', built: 'Video RAG', repo: 'Video-Rag-VideoDB' },
  { event: 'Generative AI Community Hackathon', built: 'AI Post Creator', repo: 'AI-Post-Creator2' },
  { event: 'Build with AI Hackathon 2024', certUrl: 'https://api.badgr.io/public/assertions/0On2iImIR3C6-X9bC_almQ' },
  { event: 'AI Innovation Challenge', built: 'TechFlow AI', repo: 'Tech-Flow-ai' },
];

/** Shown as cards above: Women's Health, WordSprint, ULEFUSA and the three on-site ones. */
const CARDS_ABOVE = 6;

/** The icons next to the button */
const FAN = ['Third-Chair', 'Deep-Love', 'TeleGuide', 'DataVue', 'Humans-to-Mars'];

const HackathonTrail = () => {
  const [open, setOpen] = useState(false);

  return (
    <div id="hackathons" className="mb-16 scroll-mt-24">
      <h3 className="sub mb-7 flex items-center gap-3">
        <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
        On-Site Hackathons
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mb-12">
        {onSite.map((event) => (
          <article key={event.title} className="border border-border rounded-lg bg-card/50 overflow-hidden flex flex-col hover:border-primary">
            <div className="grid grid-cols-3 grid-rows-2 gap-1 h-64 sm:h-80">
              {event.photos.map((photo, i) => (
                <a
                  key={photo.src}
                  href={photo.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h4 className="text-lg font-semibold leading-tight">{event.title}</h4>
              <p className="text-sm text-primary mt-2 flex items-center gap-2.5"><img src={event.logo} alt="" className="h-8 w-8 shrink-0 rounded" />{event.place}</p>
              <Badge variant="secondary" className="mt-3 text-xs w-fit">{event.result}</Badge>
              <p className="text-sm text-muted-foreground mt-3 mb-4">{event.text}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                {event.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    <span className="grow-line">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-card/40 transition-colors duration-500 hover:border-primary/60">
        {/* The whole head opens the list, and the names in the text have links of their own */}
        <div className="group/list relative grid gap-x-8 gap-y-5 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="flex items-center gap-3 text-[1.75rem] leading-tight title text-foreground sm:text-[2.2rem]"><Award className="h-7 w-7 shrink-0 text-primary" aria-hidden="true" />My hackathons and certificates</h3>
            <p className="mt-2 max-w-2xl text-base text-muted-foreground"><b className="text-foreground">More than 50</b> hackathons and competitions: {([['19 on LabLab.ai', LABLAB], ['29 on Devpost', 'https://devpost.com/oppoibrahim23']] as const).map(([words, href], n) => <span key={href}>{n ? ', ' : ''}<a href={href} target="_blank" rel="noopener noreferrer" className="relative z-10 font-semibold text-primary grow-line">{words}</a></span>)}, and others on <a href="https://kaggle.ibrahimqasmi.com/competitions" target="_blank" rel="noopener noreferrer" className="relative z-10 font-semibold text-primary grow-line">Kaggle</a> or in person. Here you can check <b className="text-foreground">{lablab.length + elsewhere.length + CARDS_ABOVE} of them</b>: {CARDS_ABOVE} in the cards above and {lablab.length + elsewhere.length} in this list, each with a certificate or a project.</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <span className="fan flex" aria-hidden="true">{FAN.map(name => { const Icon = ICONS[name]; return <span key={name} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-card bg-[hsl(var(--muted))] text-primary"><Icon className="h-5 w-5" /></span>; })}</span>
            <button type="button" aria-expanded={open} aria-controls="all-hackathons" onClick={() => setOpen(!open)} className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-primary px-6 font-semibold text-primary-foreground after:absolute after:inset-0 after:content-['']">{open ? 'Close' : 'Open the list'}<ChevronDown className={`h-5 w-5 transition-transform duration-700 ${open ? 'rotate-180' : ''}`} aria-hidden="true" /></button>
          </div>
        </div>
        <div id="all-hackathons" className={`drawer ${open ? 'open' : ''}`}><div>
          {[
            { name: 'LabLab.ai', logo: <img src={lablabLogo} alt="" className="h-9 w-9 rounded-md" />, link: LABLAB, linkText: 'My LabLab profile', list: lablab },
            { name: 'Devpost, Kaggle and others', logo: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-9 w-9" style={{ color: BRAND.Devpost }}><path d={LOGOS.Devpost} /></svg>, link: 'https://devpost.com/oppoibrahim23', linkText: 'My Devpost profile', list: elsewhere },
          ].map((group) => (
            <div key={group.name} className="border-t border-border px-4 pb-6 pt-5 sm:px-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6">
                <h4 className="flex items-center gap-3 text-2xl text-foreground">{group.logo}{group.name} <span className="text-base text-muted-foreground">{group.list.length}</span></h4>
                <a href={group.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary"><span className="grow-line">{group.linkText}</span></a>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {group.list.map((h, i) => {
                  const Icon = ICONS[h.repo ?? ''] ?? Trophy, cert = h.certUrl ?? (h.cert && `${LABLAB}/ai-hackathons/${h.cert}/certificate`);
                  return (
                    <li key={h.event} style={{ '--i': i } as React.CSSProperties} className="flex gap-3.5 rounded-xl border border-border bg-card/60 p-4 pb-2 hover:border-primary/60 hover:bg-primary/5 lg:flex-col lg:gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="leading-snug text-foreground">{h.event}</span>
                        {h.result && <span className="mt-0.5 text-sm font-semibold text-primary">{h.result}</span>}
                        <span className="mt-auto flex flex-wrap gap-x-5">
                          {h.repo && <a href={REPO + h.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary"><Github className="h-3.5 w-3.5" aria-hidden="true" /><span className="grow-line">{h.built}</span></a>}
                          {cert && <a href={cert} target="_blank" rel="noopener noreferrer" aria-label={`Certificate: ${h.event}`} className="inline-flex min-h-[44px] items-center text-sm text-muted-foreground hover:text-primary"><span className="grow-line">Certificate</span></a>}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div></div>
      </div>
      <p className="text-sm text-muted-foreground">
        More certificates, from NASA, Harvard, Cohere Labs and others, are on my{' '}
        <a href="https://research.ibrahimqasmi.com/#awards" target="_blank" rel="noopener noreferrer" className="text-primary font-medium grow-line">
          research site
        </a>
        .
      </p>
    </div>
  );
};

export default HackathonTrail;
