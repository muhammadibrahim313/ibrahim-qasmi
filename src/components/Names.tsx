import type { ReactNode } from 'react';
import berkeley from '@/assets/contests/berkeley.webp';
import harvard from '@/assets/contests/harvard.webp';
import mit from '@/assets/contests/mit.webp';
import stanford from '@/assets/contests/stanford.webp';
import arcPrize from '@/assets/logos/arc-prize.webp';
import csiro from '@/assets/logos/csiro.webp';
import deepPast from '@/assets/logos/deep-past.webp';
import ijcai from '@/assets/logos/ijcai.webp';
import physionet from '@/assets/logos/physionet.webp';
import recod from '@/assets/logos/recod.webp';
import rsna from '@/assets/logos/rsna.webp';
import { LOGOS } from '@/data/logos';

const KAGGLE = 'https://kaggle.ibrahimqasmi.com/competitions', PROOF = 'https://research.ibrahimqasmi.com/assets/', LAB = 'https://lablab.build/ai-hackathons/';
const mark = (name: string) => <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8"><path d={LOGOS[name]} /></svg>;
const picture = (src: string) => <img src={src} alt="" className="h-8 w-auto rounded" />;

/** Name, logo, what I did there, and the page that shows it. Only events with a proof, and never "worked with" */
const NAMES: [string, ReactNode, string, string][] = [
  ['OpenAI', mark('OpenAI'), 'Hackathon with GPT-5', LAB + 'co-creating-with-gpt-5'],
  ['Stanford', picture(stanford), 'LLM x Law Hackathon', 'https://lnkd.in/p/d3sZtV2d'],
  ['CSIRO', picture(csiro), 'Silver medal', KAGGLE + '/csiro-biomass'],
  ['Meta', mark('Meta'), 'Hacker Cup, Round 2', PROOF + 'proof-9.jpg'],
  ['NASA', mark('NASA'), 'Space Apps, builder and judge', PROOF + 'proof-nasa-2026.jpg'],
  ['Harvard', picture(harvard), 'CS50x Puzzle Day', 'https://cs50.harvard.edu/certificates/e9f7c238-bbd4-4277-94fe-a6b30836cc7f'],
  ['Google', mark('Google'), 'Nano Banana Hackathon', KAGGLE + '#banana'],
  ['IJCAI', picture(ijcai), 'Silver medal, NeuroGolf', KAGGLE + '/neurogolf-2026'],
  ['Cursor', mark('Cursor'), '1st place', LAB + 'replit-and-cursor-hackathon'],
  ['Replit', mark('Replit'), '1st place', LAB + 'replit-and-cursor-hackathon'],
  ['MIT', picture(mit), 'Informatics Tournament', PROOF + 'proof-10.jpg'],
  ['NVIDIA', mark('NVIDIA'), 'ODSC Hackathon', PROOF + 'proof-nvidia.jpg'],
  ['Recod.ai', picture(recod), 'Silver medal', KAGGLE + '/recodai-luc-scientific-image-forgery-detection'],
  ['UC Berkeley', picture(berkeley), 'CALICO, bronze tier', PROOF + 'proof-7.jpg'],
  ['Google DeepMind', mark('Google DeepMind'), 'MedGemma Challenge', KAGGLE + '#med-gemma-impact-challenge'],
  ['Deep Past', picture(deepPast), 'Silver medal', KAGGLE + '/deep-past-initiative-machine-translation'],
  ['IBM', mark('IBM'), 'watsonx and Granite', 'https://lablab.build/u/@qasmi92/ai-hackathons/generative-ai-hackathon-with-ibm-granite/certificate'],
  ['RSNA', picture(rsna), 'Aneurysm Detection', KAGGLE + '#rsna-intracranial-aneurysm-detection'],
  ['PhysioNet', picture(physionet), 'Bronze medal', KAGGLE + '/physionet-ecg-image-digitization'],
  ['ARC Prize', picture(arcPrize), 'ARC-AGI-2', KAGGLE + '#arc-prize-2026-arc-agi-2'],
  ['Solana', mark('Solana'), 'Pitched at the Shark Tank', 'https://lablab.build/u/@qasmi92/ai-hackathons/internet-of-agents/certificate'],
];

/** One slow line of names that never ends. It stops under the mouse and for the keyboard, and stands still for people who want no motion */
const Names = () => (
  <section aria-labelledby="names-title" className="names border-y border-border bg-card/30 py-7">
    <h2 id="names-title" className="px-4 text-center text-base text-muted-foreground">Names from the hackathons, contests and competitions I took part in</h2>
    <div className="names-window mt-5 overflow-hidden">
      <div className="names-line flex w-max">
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
            {NAMES.map(([name, logo, what, href]) => (
              <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} className="group mx-6 sm:mx-8 flex min-h-[48px] items-center gap-3 text-muted-foreground transition-colors duration-500 hover:text-foreground">
                <span aria-hidden="true" className="opacity-80 grayscale transition-[filter,opacity] duration-500 group-hover:opacity-100 group-hover:grayscale-0">{logo}</span>
                <span className="whitespace-nowrap"><span className="block text-lg leading-tight text-foreground">{name}</span><span className="block text-xs">{what}</span></span>
              </a></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
);

export default Names;
