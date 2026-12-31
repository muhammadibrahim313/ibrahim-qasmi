import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import CardLink from '@/components/CardLink';
import webmind from '@/assets/community/webmind.webp';
import obscura from '@/assets/community/obscura.webp';
import stormcost from '@/assets/community/stormcost.webp';
import satellite from '@/assets/community/satellite.webp';
import paper from '@/assets/lab/3.webp';
import experiment from '@/assets/lab/6.webp';
import logo from '@/assets/community/btaji.webp';
import light from '@/assets/community/light.webp';
import hec from '@/assets/logos/hec.webp';
import pec from '@/assets/logos/pec.webp';
import { BRAND, LOGOS } from '@/data/logos';

type Box = { name: string; role: string; text: string; links?: [string, string][]; banner?: string; logo?: ReactNode };
const mark = (name: string, color: string) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-10 w-10" style={{ color }}><path d={LOGOS[name]} /></svg>;
const badge = (src: string) => <img src={src} alt="" className="h-10 w-10 rounded-md" />;
const CHECK = 'https://quiz.ideagist.com/ideagist-certificate/?cert_hash=';

// The first link also opens with a click on the box. No link means there is no public page or certificate
const GROUPS: { title: string; list: Box[] }[] = [
  { title: 'Host × Judge × Organiser', list: [
    { name: 'WebMind Innovation Hackathon', banner: webmind, role: 'Lead organiser, host and judge, 2025', text: 'My own hackathon about AI ideas for the web. 256 people took part, in tracks such as AI visibility, design analysis and web accessibility.', links: [['Devpost', 'https://webmind-innovation-hackathon.devpost.com/'], ['Winners and judges', 'https://www.linkedin.com/posts/ibrahimqasmi313_webmindhackathon-innovation-ai-ugcPost-7386143640701632512--K0F/']] },
    { name: 'OBSCURA (Satellite AI Competition)', banner: obscura, role: 'Host, organiser and judge, 2026', text: 'Can AI read the air above a factory it has never seen? Teams predicted signals in the atmosphere from satellite data and wrote a research report. 210 people registered on Devpost, 56 research projects came in, and 88 teams were ranked on Kaggle.', links: [['Kaggle', 'https://www.kaggle.com/competitions/obscura'], ['Devpost', 'https://obscura.devpost.com/'], ['Results and certificates', 'https://btaji-crew.ibrahimqasmi.com/competitions/obscura']] },
    { name: 'StormCost (Storm Damage Prediction)', banner: stormcost, role: 'Co-host, organiser and judge, 2026', text: 'How much damage did a storm do? Models read the written report of a storm and predict the cost in dollars. 35 teams sent in 751 solutions.', links: [['Kaggle', 'https://www.kaggle.com/competitions/storm-cost/overview'], ['Results and certificates', 'https://btaji-crew.ibrahimqasmi.com/competitions/storm-cost']] },
  ] },
  { title: 'Judge × Mentor', list: [
    { name: 'Teens in AI Global Challenge', logo: mark('Devpost', BRAND.Devpost), role: 'Judge, 2026 to 2027', text: 'A challenge for young people who build with AI. Projects are due in February 2027.', links: [['Devpost', 'https://teens-in-ai.devpost.com/']] },
    { name: 'NASA Space Apps Challenge', logo: mark('NASA', '#fc3d21'), role: 'Local judge, 2026', text: 'The yearly hackathon of NASA. I judged for the event in Faisalabad, online. 500+ people in 110+ teams took part.', links: [['Certificate', '/certificates/nasa-judge.jpg'], ['Event', 'https://www.spaceappschallenge.org/']] },
    { name: 'HEC Generative AI, Cohort 3', logo: badge(hec), role: 'Judge, instructor and mentor, March to May 2026', text: 'The largest round, with 400+ projects from engineers, teachers and researchers. The certificate carries the Noble Service Recognition.', links: [['Certificate', '/certificates/hec.jpg'], ['Check it', CHECK + '215c0ff5a37accd3']] },
    { name: 'HEC Generative AI, Cohort 2', logo: badge(hec), role: 'Judge', text: 'The second round of the same training. 170+ projects came in.', links: [['My post', 'https://www.linkedin.com/posts/ibrahimqasmi313_generative-ai-instructor-mentor-4x-judge-share-7471519137865854976-I2HU/']] },
    { name: 'HEC Generative AI, Cohort 1', logo: badge(hec), role: 'Judge, instructor and mentor, October and November 2025', text: 'National AI training of the Higher Education Commission. 330+ projects came in, and I judged 100+ of them.', links: [['Certificate', '/certificates/hec-cohort-1.jpg'], ['Check it', CHECK + 'b3383151ca4c64a0']] },
    { name: 'PEC Generative AI, Cohort 3', logo: badge(pec), role: 'Mentor and trainer, August and September 2025', text: 'Six weeks with 2,000+ engineers, and a 48-hour hackathon of 65 teams.', links: [['Certificate', '/certificates/pec.jpg'], ['Check it', CHECK + 'd481db6de913a5f9']] },
  ] },
];

// Counted from the roles above
const times = (role: RegExp) => GROUPS.flatMap(g => g.list).filter(b => role.test(b.role)).length;
const COUNTS: [number, string][] = [[times(/host/i), 'Host'], [times(/organiser/i), 'Organiser'], [times(/judge/i), 'Judge']];

const Boxes = ({ list }: { list: Box[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {list.map(({ name, role, text, links = [], banner, logo }) => (
      <article key={name} className={`group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card/50 hover:border-primary hover:bg-card transition-colors duration-300 ${banner ? 'md:last:col-span-2 lg:last:col-span-1' : ''}`}>
        {banner && <div className="aspect-[20/11] overflow-hidden md:max-lg:group-last:aspect-[3/1]"><img src={banner} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" /></div>}
        <div className="flex flex-1 flex-col p-5 pb-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="text-lg text-foreground">{links[0] ? <CardLink href={links[0][1]} label={`${name}, ${links[0][0]}`}>{name}</CardLink> : name}</h4>
              <p className="text-sm text-primary mt-1">{role}</p>
            </div>
            {logo && <span className="shrink-0">{logo}</span>}
          </div>
          <p className="text-sm text-muted-foreground mt-2">{text}</p>
          <div className="mt-auto pt-2 flex flex-wrap gap-x-5">
            {links.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${name}`} className="relative z-10 inline-flex items-center min-h-[44px] text-sm font-semibold text-primary"><span className="grow-line">{label}</span></a>)}
          </div>
        </div>
      </article>
    ))}
  </div>
);

const WHATSAPP = 'https://chat.whatsapp.com/LYWuNFqjhZs9CNRGdCgfJG', CREW = 'https://btaji-crew.ibrahimqasmi.com/';

/** My community, as large as it is for me. The light behind it has the colours of its own pictures */
const Crew = () => (
  <div className="crew relative mb-12 overflow-hidden rounded-2xl border border-white/10 text-[#e6e3dd]">
    <img src={light} alt="" aria-hidden="true" loading="lazy" className="crew-light" />
    <div className="relative grid items-center gap-x-12 gap-y-9 p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:p-14">
      <div>
        <p className="flex items-center gap-3.5 text-sm font-semibold text-[#4fd8ea]"><img src={logo} alt="" className="h-11 w-auto rounded-lg border border-white/25" />My community, since 2024</p>
        <h3 aria-label="BTAJI Crew" className="crew-name title mt-2">{[...'BTAJI'].map((l, i) => <span key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>{l}</span>)}<small aria-hidden="true">Crew</small></h3>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#d2cec6]">Nobody should learn alone. We code, compete on Kaggle, build at hackathons and read papers together, in Urdu and English. And whoever finds something useful shares it.</p>
        <ul aria-label="Our groups" className="mt-5 flex flex-wrap gap-2">
          {['Coding', 'Kaggle', 'Hackathons', 'Research', 'Good info'].map(g => <li key={g} className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1 text-sm text-[#e6e3dd]">{g}</li>)}
        </ul>
        <ul className="mt-6 flex gap-x-5 sm:gap-x-9">
          {[['3', 'competitions hosted'], ['7', 'research sessions'], ['0', 'rupees to join']].map(([n, what]) => <li key={what}><span className="title block text-4xl text-[#4fd8ea]">{n}</span><span className="text-sm text-[#d2cec6]">{what}</span></li>)}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#26c4d9] px-7 font-semibold text-[#0d1c1d] transition-transform duration-500 ease-out hover:-translate-y-1"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5"><path d={LOGOS.WhatsApp} /></svg>Join the community</a>
          <a href={CREW} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-[48px] items-center gap-2 font-semibold"><span className="grow-line">See our website</span><ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" /></a>
        </div>
      </div>
      <div className="crew-pictures" aria-hidden="true">{[satellite, paper, experiment].map(src => <img key={src} src={src} alt="" loading="lazy" />)}</div>
    </div>
  </div>
);

const CommunityLeadership = () => {
  return (
    <section id="community-leadership" className="py-12 sm:py-16 md:py-20 px-3 sm:px-6 lg:px-8 bg-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
            Community Leadership
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Building and empowering the tech community
          </p>
          <ul className="flex justify-center gap-3 sm:gap-4 mt-6">
            {COUNTS.map(([n, role]) => <li key={role} className="rounded-lg border border-border bg-card/50 px-4 sm:px-6 py-2.5"><span className="text-2xl font-bold text-primary">{n}×</span> <span className="text-foreground">{role}</span></li>)}
          </ul>
        </div>

        <Crew />

        {GROUPS.map(({ title, list }) => (
          <div key={title} className="mb-10">
            <h3 className="sub mb-5">{title}</h3>
            <Boxes list={list} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommunityLeadership;
