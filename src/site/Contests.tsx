import { count, THINGS } from '@/data/everything';
import { BANDS } from '@/dots/layouts';
import stanford from '@/assets/room-stanford.webp';
import daira from '@/assets/room-daira.webp';
import ragathon from '@/assets/room-ragathon.webp';
import Dotted from './Dotted';
import { id, kind, Lines, out, usePoint } from './parts';

/** place, name, what it was, and its title in the list of all things */
const WINS: [string, string, string, string][] = [
  ['1st', 'Cursor × Replit Hackathon', 'of 109 teams, with PeriodCare', 'Cursor × Replit Hackathon'],
  ['1st', 'Extremism Detection, Kaggle', 'of 164 teams, and it became a paper', 'Social Media Extremism Detection Challenge'],
  ['1st', 'ULEFUSA Generative AI', '2nd overall, with Dr. Well', 'ULEFUSA Generative AI Hackathon'],
  ['2nd', 'AIstronauts: Space Agents', 'of 126 teams, with Humans to Mars', 'AIstronauts: Space Agents on a Mission'],
  ['2nd', 'WordSprint 5.0', 'with a WordPress plugin', 'WordSprint Hackathon 5.0'],
  ['2nd', 'Women’s Health Hackathon', 'with HerPeriod', 'Women’s Health Hackathon'],
  ['Top 6', 'Aria & Allegro Multimodal', 'of 63 teams, with Pulse & Prism', 'Aria & Allegro Multimodal Hackathon'],
  ['Most liked', 'Co-Creating with GPT-5', 'of 785 teams, with Aurora AI', 'Co-Creating with GPT-5'],
];
const MEDALS: [string, string, string][] = [
  ['Silver', 'NeuroGolf 2026, 26th of 2,963', 'The 2026 NeuroGolf Championship'],
  ['Silver', 'CSIRO biomass, 33rd of 3,802', 'CSIRO - Image2Biomass Prediction'],
  ['Silver', 'Image forgery, 65th of 1,564', 'Recod.ai/LUC - Scientific Image Forgery Detection'],
  ['Silver', 'Akkadian to English, 79th of 2,674', 'Deep Past Challenge - Translate Akkadian to English'],
  ['Bronze', 'ECG images, 141st of 1,428', 'PhysioNet - Digitization of ECG Images'],
];
const ROOMS: [string, string, string, string][] = [
  [stanford, 'Stanford, April 2025', 'LLM x Law Hackathon. One of us was there, three of us worked from Pakistan.', 'LLM x Law Hackathon, Stanford'],
  [daira, 'FAST University, 2025', 'Daira, my first hackathon on site. We reached the final.', 'Daira 2025, FAST University'],
  [ragathon, 'Palo Alto, May 2025', 'RAG-a-thon, 215 people, by application only. We just missed the final.', 'Agentic Startup RAG-a-thon, Palo Alto'],
];
const link = (title: string) => THINGS[id(title)]?.u;

const Contests = () => {
  const point = usePoint();
  return (
    <section className="contests" id="contests" style={kind('compete')}>
      <div className="two">
        <div className="head">
          <h2><Dotted>How close to first</Dotted></h2>
          <p className="lead">{count('compete')} contests. The closer a dot is to the middle, the better we did. Clockwise is time, from August 2024 to now.</p>
        </div>
        <figure className="target" data-stage="target" aria-label={`A target with ${count('compete')} dots. The middle is for first and second places.`}>
          <svg viewBox="-500 -500 1000 1000" aria-hidden="true">
            {BANDS.map(([, z], i) => <circle key={z} r={z * 500 - 1} className={i === 0 ? 'bull' : i === 7 ? 'far' : undefined} />)}
            {BANDS.map(([a, z, name], i) => i > 0 && <text key={name} y={-(a + z) / 2 * 500 + 9} textAnchor="middle" className={i % 2 ? undefined : 'odd'}>{name}</text>)}
            <text y="8" textAnchor="middle" className="mid">1st</text>
          </svg>
        </figure>
        <div className="body"><Lines lines={WINS.map(([big, name, text, t]) => ({ big, name, text, href: link(t), dots: [id(t)] }))} /></div>
      </div>
      <h3>Medals on Kaggle</h3>
      <ul className="medals">{MEDALS.map(([m, t, key]) => <li key={t} {...point([id(key)])}><b data-medal={m}>{m}</b><a href={link(key)} {...out}>{t}</a></li>)}</ul>
      <p className="aside">And in coding contests: Round 2 of the Meta Hacker Cup, a bronze brick at Berkeley’s CALICO, 65th place at MIT and 2nd in Pakistan in Advent of Code.</p>
      <div className="three">
        {ROOMS.map(([src, t, d, key]) => <figure key={t}><img src={src} width="900" height="675" alt={`${t}: the hackathon`} loading="lazy" /><figcaption><a href={link(key)} {...out}>{t}</a><span>{d}</span></figcaption></figure>)}
      </div>
    </section>
  );
};
export default Contests;
