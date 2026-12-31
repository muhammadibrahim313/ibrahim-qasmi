import CardLink from '@/components/CardLink';

type Box = { name: string; role: string; text: string; links?: [string, string][] };
const CHECK = 'https://quiz.ideagist.com/ideagist-certificate/?cert_hash=';

// The first link also opens with a click on the box. No link means there is no public page or certificate
const GROUPS: { title: string; list: Box[] }[] = [
  { title: 'Host × Judge × Organiser', list: [
    { name: 'WebMind Innovation Hackathon', role: 'Lead organiser, host and judge, 2025', text: 'My own hackathon about AI ideas for the web. 256 people took part, in tracks such as AI visibility, design analysis and web accessibility.', links: [['Devpost', 'https://webmind-innovation-hackathon.devpost.com/'], ['Winners and judges', 'https://www.linkedin.com/posts/ibrahimqasmi313_webmindhackathon-innovation-ai-ugcPost-7386143640701632512--K0F/']] },
    { name: 'OBSCURA (Satellite AI Competition)', role: 'Host, organiser and judge, 2026', text: 'Can AI read the air above a factory it has never seen? Teams predicted signals in the atmosphere from satellite data and wrote a research report. 210 people registered on Devpost, 56 research projects came in, and 88 teams were ranked on Kaggle.', links: [['Kaggle', 'https://www.kaggle.com/competitions/obscura'], ['Devpost', 'https://obscura.devpost.com/'], ['Results and certificates', 'https://btaji-crew.ibrahimqasmi.com/competitions/obscura']] },
    { name: 'StormCost (Storm Damage Prediction)', role: 'Co-host, organiser and judge, 2026', text: 'How much damage did a storm do? Models read the written report of a storm and predict the cost in dollars. 35 teams sent in 751 solutions.', links: [['Kaggle', 'https://www.kaggle.com/competitions/storm-cost/overview'], ['Results and certificates', 'https://btaji-crew.ibrahimqasmi.com/competitions/storm-cost']] },
  ] },
  { title: 'Judge', list: [
    { name: 'Teens in AI Global Challenge', role: 'Judge, 2026 to 2027', text: 'A challenge for young people who build with AI. Projects are due in February 2027.', links: [['Devpost', 'https://teens-in-ai.devpost.com/']] },
    { name: 'NASA Space Apps Challenge', role: 'Local judge, 2026', text: 'The yearly hackathon of NASA. I judged in Faisalabad, with 500+ people in 110+ teams.', links: [['Certificate', '/certificates/nasa-judge.jpg'], ['Event', 'https://www.spaceappschallenge.org/']] },
    { name: 'HEC Generative AI, Cohort 3', role: 'Judge, instructor and mentor, March to May 2026', text: 'The largest round, with 400+ projects from engineers, teachers and researchers. The certificate carries the Noble Service Recognition.', links: [['Certificate', '/certificates/hec.jpg'], ['Check it', CHECK + '215c0ff5a37accd3']] },
    { name: 'HEC Generative AI, Cohort 2', role: 'Judge', text: 'The second round of the same training. 170+ projects came in.', links: [['My post', 'https://www.linkedin.com/posts/ibrahimqasmi313_generative-ai-instructor-mentor-4x-judge-share-7471519137865854976-I2HU/']] },
    { name: 'HEC Generative AI, Cohort 1', role: 'Judge, instructor and mentor, October and November 2025', text: 'National AI training of the Higher Education Commission. 330+ projects came in, and I judged 100+ of them.', links: [['Certificate', '/certificates/hec-cohort-1.jpg'], ['Check it', CHECK + 'b3383151ca4c64a0']] },
  ] },
  { title: 'Founder and Trainer', list: [
    { name: 'BTAJI Crew', role: 'Founder', text: 'My community. We learn together: Kaggle, research and shared projects. Seven research sessions in Urdu are free to watch.', links: [['Website', 'https://btaji-crew.ibrahimqasmi.com/'], ['Research sessions', 'https://github.com/muhammadibrahim313/btaji-crew-research-lab']] },
    { name: 'PEC Generative AI, Cohort 3', role: 'Trainer and mentor, August and September 2025', text: 'Six weeks with 2,000+ engineers, and a 48-hour hackathon of 65 teams.', links: [['Certificate', '/certificates/pec.jpg'], ['Check it', CHECK + 'd481db6de913a5f9']] },
  ] },
];

// Counted from the roles above
const times = (role: RegExp) => GROUPS.flatMap(g => g.list).filter(b => role.test(b.role)).length;
const COUNTS: [number, string][] = [[times(/host/i), 'Host'], [times(/organiser/i), 'Organiser'], [times(/judge/i), 'Judge']];

const Boxes = ({ list }: { list: Box[] }) => (
  <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${list.length === 2 ? '' : list.length === 5 ? 'lg:grid-cols-6' : 'lg:grid-cols-3'}`}>
    {list.map(({ name, role, text, links = [] }, i) => (
      <article key={name} className={`group relative flex flex-col rounded-lg border border-border bg-card/50 p-5 pb-3 hover:border-primary hover:bg-card transition-colors duration-300 ${list.length !== 5 ? '' : i < 2 ? 'lg:col-span-3' : i === 4 ? 'md:max-lg:col-span-2 lg:col-span-2' : 'lg:col-span-2'}`}>
        <h4 className="text-lg text-foreground">{links[0] ? <CardLink href={links[0][1]} label={`${name}, ${links[0][0]}`}>{name}</CardLink> : name}</h4>
        <p className="text-sm text-primary mt-1">{role}</p>
        <p className="text-sm text-muted-foreground mt-2">{text}</p>
        <div className="mt-auto pt-2 flex flex-wrap gap-x-5">
          {links.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${name}`} className="relative z-10 inline-flex items-center min-h-[44px] text-sm font-semibold text-primary"><span className="grow-line">{label}</span></a>)}
        </div>
      </article>
    ))}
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
