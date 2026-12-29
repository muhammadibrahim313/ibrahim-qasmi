import { useEffect } from 'react';
import { Award, ExternalLink, Github, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const REPO = 'https://github.com/muhammadibrahim313/';

/** Hackathons that happened in a room, with the photos from the day. */
const onSite = [
  {
    title: 'Daira 2025, Google Developer Hackathon',
    place: 'FAST University, Chiniot-Faisalabad',
    result: 'Finalist',
    text: 'My first hackathon on site. We built Global Buyer Scout, which finds buyers for a business in other countries.',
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
    text: 'We entered Legal Buddy, which reads legal documents. Our teammate was in the room to pitch it, and the rest of us worked from Pakistan.',
    photos: [
      { src: '/events/ragathon-1.jpg', alt: 'Poster of the Agentic Startup RAG-a-thon, May 16 to 18' },
      { src: '/events/ragathon-2.jpg', alt: 'Teams at work at the RAG-a-thon in Palo Alto' },
      { src: '/events/ragathon-3.jpg', alt: 'The main hall of the RAG-a-thon in Palo Alto' },
    ],
    links: [
      { label: 'Code', href: REPO + 'legalbuddy-black-ponds-hack' },
      { label: 'Event page', href: 'https://luma.com/ragathon' },
    ],
  },
];

type Entry = { event: string; cert?: string; built?: string; repo?: string; result?: string };

const LABLAB = 'https://lablab.build/u/@qasmi92';

/** LabLab.ai hackathons. `cert` is the name of the event on the public certificate page. */
const lablab: Entry[] = [
  { event: 'Build Fast, Ship Fast with Replit & Cursor', cert: 'replit-and-cursor-hackathon', result: '1st place' },
  { event: 'AIstronauts: Space Agents on a Mission', cert: 'aistronauts-space-agents-on-a-mission', built: 'Humans to Mars', repo: 'Humans-to-Mars', result: '2nd place' },
  { event: 'Co-Creating with GPT-5', cert: 'co-creating-with-gpt-5', built: 'Aurora AI', repo: 'aurora-ai', result: 'Most liked post' },
  { event: 'Aria & Allegro Multimodal Hackathon', cert: 'aria-multimodal-hackathon', built: 'Pulse & Prism', repo: 'aria-and-allegro-hackathon', result: 'Top 6' },
  { event: 'Internet of Agents @ Solana Skyline', cert: 'internet-of-agents', built: 'Agent Force', repo: 'Agent-Force-' },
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
];

const HackathonTrail = () => {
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
    <div id="hackathons" className="mb-16 scroll-mt-24 lg:pr-14 2xl:pr-0">
      <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
        <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
        In the Room
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-12">
        {onSite.map((event) => (
          <Card key={event.title} className="border-0 bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col">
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
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h4 className="text-lg font-semibold leading-tight">{event.title}</h4>
              <p className="text-sm text-primary mt-1">{event.place}</p>
              <Badge variant="secondary" className="mt-3 text-xs w-fit">{event.result}</Badge>
              <p className="text-sm text-muted-foreground mt-3 mb-4">{event.text}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                {event.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
        <Award className="h-6 w-6 text-primary flex-shrink-0" />
        {lablab.length} Hackathons on LabLab.ai
      </h3>
      <p className="text-muted-foreground mb-6 max-w-3xl">
        Part of the 50+ hackathons I have entered. I have a certificate from each of these, and most of them left a project you can open.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-border">
        {lablab.map((h) => (
          <li key={h.event} className="flex items-baseline justify-between gap-4 py-3 border-b border-border">
            <span className="text-sm sm:text-base">
              {h.event}
              {(h.result || h.cert) && (
                <span className="block text-xs mt-0.5">
                  {h.result && <span className="font-semibold text-primary mr-3">{h.result}</span>}
                  {h.cert && (
                    <a href={`${LABLAB}/ai-hackathons/${h.cert}/certificate`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline underline-offset-2 hover:text-primary" aria-label={`Certificate: ${h.event}`}>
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
      <p className="text-sm text-muted-foreground mt-6">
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
