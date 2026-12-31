import type { ReactNode } from 'react';
import berkeley from '@/assets/contests/berkeley.webp';
import harvard from '@/assets/contests/harvard.webp';
import mit from '@/assets/contests/mit.webp';
import stanford from '@/assets/contests/stanford.webp';
import arcPrize from '@/assets/logos/arc-prize.webp';
import csiro from '@/assets/logos/csiro.webp';
import deepPast from '@/assets/logos/deep-past.webp';
import groq from '@/assets/logos/groq.webp';
import hec from '@/assets/logos/hec.webp';
import ijcai from '@/assets/logos/ijcai.webp';
import physionet from '@/assets/logos/physionet.webp';
import recod from '@/assets/logos/recod.webp';
import rsna from '@/assets/logos/rsna.webp';
import { LOGOS } from '@/data/logos';

const KAGGLE = 'https://kaggle.ibrahimqasmi.com/competitions', PROOF = 'https://research.ibrahimqasmi.com/assets/', LAB = 'https://lablab.build/ai-hackathons/';
/** The brand colours, a little lighter where they are too dark for the dark page. OpenAI, Cursor, GitHub and ElevenLabs are black or white, so they take the colour of the text */
const COLOURS: Record<string, string> = { Meta: '#0a8cff', NASA: '#fc3d21', Replit: '#f26207', NVIDIA: '#76b900', IBM: '#2f7bff', 'Google DeepMind': '#4285f4', Solana: 'url(#solana)', Kaggle: '#20beff', DeepSeek: '#4d6bfe', Trae: '#22c56e', Perplexity: '#1fa3b5', SAP: '#0faaff', 'Mistral AI': '#fa520f' };
const mark = (name: string) => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 text-foreground">
    {name === 'Solana' && <linearGradient id="solana" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#9945ff" /><stop offset="1" stopColor="#14f195" /></linearGradient>}
    <path fill={COLOURS[name] ?? 'currentColor'} d={LOGOS[name]} />
  </svg>
);
/** The four colours of Google, one shape each */
const google = (
  <svg viewBox="0 0 48 48" className="h-8 w-8">
    <path fill="#ea4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285f4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#fbbc05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34a853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);
const picture = (src: string) => <img src={src} alt="" className="h-8 w-auto rounded" />;

/** Name, logo, what I did there, and the page that shows it. Only events with a proof, and never "worked with" */
const NAMES: [string, ReactNode, string, string][] = [
  // The first line
  ['OpenAI', mark('OpenAI'), 'Hackathon with GPT-5', LAB + 'co-creating-with-gpt-5'],
  ['Stanford', picture(stanford), 'LLM x Law Hackathon', 'https://lnkd.in/p/d3sZtV2d'],
  ['Kaggle', mark('Kaggle'), '3× Grandmaster', 'https://kaggle.ibrahimqasmi.com/journey'],
  ['CSIRO', picture(csiro), 'Silver medal', KAGGLE + '/csiro-biomass'],
  ['Meta', mark('Meta'), 'Hacker Cup, Round 2', PROOF + 'proof-9.jpg'],
  ['NASA', mark('NASA'), 'Space Apps, builder and judge', PROOF + 'proof-nasa-2026.jpg'],
  ['Harvard', picture(harvard), 'CS50x Puzzle Day', 'https://cs50.harvard.edu/certificates/e9f7c238-bbd4-4277-94fe-a6b30836cc7f'],
  ['IJCAI', picture(ijcai), 'Silver medal, NeuroGolf', KAGGLE + '/neurogolf-2026'],
  ['Cursor', mark('Cursor'), '1st place', LAB + 'replit-and-cursor-hackathon'],
  ['NVIDIA', mark('NVIDIA'), 'ODSC Hackathon', PROOF + 'proof-nvidia.jpg'],
  ['Recod.ai', picture(recod), 'Silver medal', KAGGLE + '/recodai-luc-scientific-image-forgery-detection'],
  ['Google DeepMind', mark('Google DeepMind'), 'MedGemma Challenge', KAGGLE + '#med-gemma-impact-challenge'],
  ['Perplexity', mark('Perplexity'), 'Sponsor of the RAG-a-thon', '/events/ragathon-1.jpg'],
  ['ElevenLabs', mark('ElevenLabs'), 'Partner of Internet of Agents', LAB + 'internet-of-agents'],
  ['RSNA', picture(rsna), 'Aneurysm Detection', KAGGLE + '#rsna-intracranial-aneurysm-detection'],
  // The second line
  ['Google', google, 'Nano Banana Hackathon', KAGGLE + '#banana'],
  ['MIT', picture(mit), 'Informatics Tournament', PROOF + 'proof-10.jpg'],
  ['Replit', mark('Replit'), '1st place', LAB + 'replit-and-cursor-hackathon'],
  ['IBM', mark('IBM'), 'watsonx and Granite', 'https://lablab.build/u/@qasmi92/ai-hackathons/generative-ai-hackathon-with-ibm-granite/certificate'],
  ['Deep Past', picture(deepPast), 'Silver medal', KAGGLE + '/deep-past-initiative-machine-translation'],
  ['GitHub', mark('GitHub'), 'The code of my projects', 'https://github.com/muhammadibrahim313'],
  ['UC Berkeley', picture(berkeley), 'CALICO, bronze tier', PROOF + 'proof-7.jpg'],
  ['HEC Pakistan', picture(hec), 'Judge and mentor, AI hackathon', '/certificates/hec.jpg'],
  ['DeepSeek', mark('DeepSeek'), 'Hackathon with DeepSeek', LAB + 'fall-in-love-with-deepseek'],
  ['PhysioNet', picture(physionet), 'Bronze medal', KAGGLE + '/physionet-ecg-image-digitization'],
  ['ARC Prize', picture(arcPrize), 'ARC-AGI-2', KAGGLE + '#arc-prize-2026-arc-agi-2'],
  ['Mistral AI', mark('Mistral AI'), 'Partner of Internet of Agents', LAB + 'internet-of-agents'],
  ['Solana', mark('Solana'), 'Pitched at the Shark Tank', 'https://lablab.build/u/@qasmi92/ai-hackathons/internet-of-agents/certificate'],
  ['SAP', mark('SAP'), 'Sponsor of the RAG-a-thon', '/events/ragathon-1.jpg'],
  ['Groq', picture(groq), 'Sponsor of the RAG-a-thon', '/events/ragathon-1.jpg'],
  ['Trae', mark('Trae'), 'Zero Limits Hackathon', LAB + 'code-craft-ai-x-dev-hackathon'],
];

const LINES = [NAMES.slice(0, 15), NAMES.slice(15)];

/** Two slow lines of names that never end, one to the left and one to the right. A line stops under the mouse and for the keyboard, and both stand still for people who want no motion */
const Names = () => (
  <section aria-labelledby="names-title" className="names border-y border-border bg-card/30 py-7">
    <h2 id="names-title" className="px-4 text-center text-base text-muted-foreground">Names from the hackathons, contests and competitions I took part in</h2>
    <div className="mt-5 space-y-3">
      {LINES.map((names, i) => (
        <div key={i} className="names-window overflow-hidden">
          <div className={`names-line flex w-max ${i ? 'names-back' : ''}`}>
            {[0, 1].map(copy => (
              <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
                {names.map(([name, logo, what, href]) => (
                  <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} className="group mx-6 sm:mx-8 flex min-h-[48px] items-center gap-3 text-muted-foreground transition-colors duration-500 hover:text-foreground">
                    <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:scale-110">{logo}</span>
                    <span className="whitespace-nowrap"><span className="block text-lg leading-tight text-foreground">{name}</span><span className="block text-xs">{what}</span></span>
                  </a></li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Names;
