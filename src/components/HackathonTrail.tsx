import { useEffect, useState } from 'react';
import { Award, Baby, Banana, Clapperboard, ChevronDown, Github, GraduationCap, HeartHandshake, HeartPulse, Landmark, Megaphone, MessageCircle, MapPin, Network, PenLine, RadioTower, Rocket, Satellite, ScanLine, Scale, SlidersHorizontal, Target, Trophy, Users, Video, Waves, ChartColumn, type LucideIcon } from 'lucide-react';
import lablabLogo from '@/assets/lablab-logo.png';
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
      { label: 'Code', href: REPO + 'Global_Buyer_Scout' },
      { label: 'Certificate', href: '/events/daira-certificate.jpg' },
    ],
  },
  {
    title: 'Agentic Startup RAG-a-thon',
    place: '500 Global, Palo Alto, California',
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
  'Agent-Force-': Users, 'Third-Chair': Scale, 'Deep-Love': HeartHandshake, 'SPOT-CONNECT': Satellite, 'Network-Log-Translator': Network, TeleGuide: RadioTower, OmniBoost: Megaphone, 'EDUNEXUS-2.0': GraduationCap, DataVue: ChartColumn, LegalBuddy_o1: Scale, 'Llama_impact-3.2': Landmark, 'Humans-to-Mars': Rocket, 'aurora-ai': Target, 'aria-and-allegro-hackathon': Clapperboard, 'Tech-Flow-ai': MessageCircle, 'Nasa-Flood-Infrastructure-Platform': Waves, 'Nvidia-ODSC-Hackathon': SlidersHorizontal, 'Nano-Banana-Product-Marketing': Banana, 'CT2Path-Medgemma-GoogleDeepmind-hackathon': ScanLine, Examinator: GraduationCap, My_Baby: Baby, 'Sehat-Connect': HeartPulse, 'Video-Rag-VideoDB': Video, 'AI-Post-Creator2': PenLine,
};

type Entry = { event: string; cert?: string; certUrl?: string; built?: string; repo?: string; result?: string };

const LABLAB = 'https://lablab.build/u/@qasmi92';

/** LabLab.ai hackathons. `cert` is the name of the event on the public certificate page. */
const lablab: Entry[] = [
  { event: 'Internet of Agents @ Solana Skyline', cert: 'internet-of-agents', built: 'Agent Force', repo: 'Agent-Force-', result: 'Pitched at the AI/ML API Shark Tank' },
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

const FEW = 6;

const HackathonTrail = () => {
  const [open, setOpen] = useState<string[]>([]);
  const toggle = (name: string) => setOpen(open.includes(name) ? open.filter(n => n !== name) : [...open, name]);
  // The page is drawn by React, so a link to #hackathons has to be followed once the section exists.
  useEffect(() => {
    if (window.location.hash === '#hackathons') {
      const go = () => document.getElementById('hackathons')?.scrollIntoView();
      go();
      window.addEventListener('load', go, { once: true });
      return () => window.removeEventListener('load', go);
    }
  }, []);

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
              <p className="text-sm text-primary mt-2 flex items-center gap-2.5">{event.logo ? <img src={event.logo} alt="" className="h-7 w-7 shrink-0 rounded" /> : <MapPin className="h-7 w-7 p-1 shrink-0" aria-hidden="true" />}{event.place}</p>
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

      <h3 className="sub mb-3 flex items-center gap-3">
        <Award className="h-6 w-6 text-primary flex-shrink-0" />
        {lablab.length + elsewhere.length + CARDS_ABOVE} Hackathons You Can Check
      </h3>
      <p className="text-muted-foreground mb-6 max-w-3xl">
        I have entered more than 50 hackathons and competitions: 19 on LabLab.ai, 29 on Devpost, and others in person or on Kaggle. These are the ones with a certificate, a project or a photo to show: {CARDS_ABOVE} are in the cards above, the rest are in these two lists.
      </p>
      {[
        { name: 'LabLab.ai', logo: <img src={lablabLogo} alt="" className="h-7 w-7 rounded" />, link: LABLAB, linkText: 'My LabLab profile', list: lablab },
        { name: 'Devpost, Kaggle and others', logo: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-7 w-7" style={{ color: BRAND.Devpost }}><path d={LOGOS.Devpost} /></svg>, link: 'https://devpost.com/oppoibrahim23', linkText: 'My Devpost profile', list: elsewhere },
      ].map((group) => (
      <div key={group.name} className="mb-6 overflow-hidden rounded-xl border border-border bg-card/40">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border bg-primary/10 pl-4 sm:pl-5 pr-3 py-2">
        <h4 className="text-xl">
          <button type="button" aria-expanded={open.includes(group.name)} onClick={() => toggle(group.name)} className="group/list flex items-center gap-3 min-h-[44px] text-left hover:text-primary transition-colors duration-300">
            {group.logo}{group.name}
            <span className="flex items-center gap-1.5 rounded-full border border-primary/40 px-3 py-1 text-sm font-semibold text-primary group-hover/list:bg-primary group-hover/list:text-primary-foreground transition-colors duration-300">{group.list.length} <ChevronDown className={`h-4 w-4 transition-transform duration-500 ease-out ${open.includes(group.name) ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
          </button>
        </h4>
        <a href={group.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] px-2 text-sm font-semibold text-primary"><span className="grow-line">{group.linkText}</span></a>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 px-2 sm:px-3">
        {group.list.slice(0, open.includes(group.name) ? undefined : FEW).map((h) => (
          <li key={h.event} className="flex items-start gap-3 py-3 px-2 border-b border-border hover:bg-primary/5 transition-colors duration-300 animate-in fade-in duration-500">
            {(() => { const Icon = ICONS[h.repo ?? ''] ?? Trophy; return <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>; })()}
            <span className="flex-1 min-w-0 text-sm sm:text-base">
              {h.event}
              {(h.result || h.cert || h.certUrl) && (
                <span className="block text-xs mt-0.5">
                  {h.result && <span className="font-semibold text-primary mr-3">{h.result}</span>}
                  {(h.cert || h.certUrl) && (
                    <a href={h.certUrl ?? `${LABLAB}/ai-hackathons/${h.cert}/certificate`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline underline-offset-2 hover:text-primary" aria-label={`Certificate: ${h.event}`}>
                      Certificate
                    </a>
                  )}
                </span>
              )}
            </span>
            {h.repo && (
              <a
                href={REPO + h.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline whitespace-nowrap"
              >
                <Github className="h-3.5 w-3.5" />
                {h.built}
              </a>
            )}
          </li>
        ))}
      </ul>
      <button type="button" aria-expanded={open.includes(group.name)} aria-label={`${open.includes(group.name) ? 'Show less' : 'See all'}: ${group.name}`} onClick={() => toggle(group.name)} className="mx-4 sm:mx-5 my-1 min-h-[48px] text-primary font-semibold"><span className="grow-line">{open.includes(group.name) ? 'Show less' : `See all ${group.list.length}`}</span></button>
      </div>
      ))}
      <p className="text-sm text-muted-foreground">
        More certificates, from NASA, Harvard, Cohere Labs and others, are on my{' '}
        <a href="https://research.ibrahimqasmi.com/#awards" target="_blank" rel="noopener noreferrer" className="text-primary font-medium hover:underline">
          research site
        </a>
        .
      </p>
    </div>
  );
};

export default HackathonTrail;
