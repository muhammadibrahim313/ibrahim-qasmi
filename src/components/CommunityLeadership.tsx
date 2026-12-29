import CardLink from '@/components/CardLink';

type Box = { name: string; role: string; text: string; links: [string, string][] };
const POST = 'https://www.linkedin.com/posts/', CHECK = 'https://quiz.ideagist.com/ideagist-certificate/?cert_hash=';

// One box for each time I judged or led. The first link also opens with a click on the box
const LED: Box[] = [
  { name: 'WebMind Innovation Hackathon', role: 'Lead organiser, host and judge, 2025', text: 'My own hackathon about AI ideas for the web, with 256 participants.', links: [['Hackathon', 'https://webmind-innovation-hackathon.devpost.com/'], ['Winners and judges', POST + 'ibrahimqasmi313_webmindhackathon-innovation-ai-ugcPost-7386143640701632512--K0F/']] },
  { name: 'PEC Generative AI, Cohort 1', role: 'Judge', text: 'I judged 100+ projects in the national AI training of the Pakistan Engineering Council.', links: [['Read my post', POST + 'ibrahimqasmi313_generativeai-pec-aieducation-share-7400049963289788419-l-JQ/']] },
  { name: 'PEC Generative AI, Cohort 3', role: 'Trainer and mentor, August and September 2025', text: 'Six weeks with 2,000+ engineers, and a 48-hour hackathon of 65 teams.', links: [['Certificate', '/certificates/pec.jpg'], ['Check it', CHECK + 'd481db6de913a5f9'], ['The mentors', POST + 'muhammmad-talha_growth-collaboration-vision-activity-7375776637398896641-qODW/']] },
  { name: 'HEC Generative AI, Cohort 1', role: 'Instructor, mentor and judge, October and November 2025', text: 'National AI training of the Higher Education Commission. 330+ projects came in.', links: [['Certificate', '/certificates/hec-cohort-1.jpg'], ['Check it', CHECK + 'b3383151ca4c64a0'], ['My post', POST + 'ibrahimqasmi313_trainer-mentor-judge-this-one-feels-special-share-7417580867004383232-Acv6/']] },
  { name: 'HEC Generative AI, Cohort 2', role: 'Judge', text: 'The second round of the same training. 170+ projects came in.', links: [['Read my post', POST + 'ibrahimqasmi313_generative-ai-instructor-mentor-4x-judge-share-7471519137865854976-I2HU/']] },
  { name: 'HEC Generative AI, Cohort 3', role: 'Instructor, mentor and judge, March to May 2026', text: 'The largest round, with 400+ projects from engineers, teachers and researchers.', links: [['Certificate', '/certificates/hec.jpg'], ['Check it', CHECK + '215c0ff5a37accd3'], ['My post', POST + 'ibrahimqasmi313_generative-ai-instructor-mentor-4x-judge-share-7471519137865854976-I2HU/']] },
];
const JUDGED: Box[] = [
  { name: 'NASA Space Apps Challenge', role: 'Local judge, 2026', text: 'The yearly hackathon of NASA, with teams in cities all over the world.', links: [['Certificate', '/certificates/nasa-judge.jpg'], ['Event', 'https://www.spaceappschallenge.org/']] },
  { name: 'StormCost', role: 'Co-host and judge, 2026', text: 'A Kaggle competition that I hosted with others. 35 teams took part.', links: [['Competition', 'https://www.kaggle.com/competitions/storm-cost/overview']] },
  { name: 'Teens in AI Global Challenge', role: 'Judge, 2026 to 2027', text: 'A challenge for young people who build with AI. Projects are due in February 2027.', links: [['Judges', 'https://teens-in-ai.devpost.com/']] },
];

const Boxes = ({ list }: { list: Box[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {list.map(({ name, role, text, links }) => (
      <article key={name} className="group relative flex flex-col rounded-lg border border-border bg-card/50 p-5 pb-3 hover:border-primary hover:bg-card transition-colors duration-300">
        <h4 className="text-lg text-foreground"><CardLink href={links[0][1]} label={`${name}, ${links[0][0]}`}>{name}</CardLink></h4>
        <p className="text-sm text-primary mt-1">{role}</p>
        <p className="text-sm text-muted-foreground mt-2">{text}</p>
        <div className="mt-auto pt-2 flex flex-wrap gap-x-5">
          {links.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${name}`} className="relative z-10 inline-flex items-center min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4">{label}</a>)}
        </div>
      </article>
    ))}
  </div>
);

const CommunityLeadership = () => {
  return (
    <section id="community-leadership" className="py-12 sm:py-16 md:py-20 px-3 sm:px-6 lg:px-8 bg-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
            Community Leadership
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Building and empowering the tech community
          </p>
        </div>

        <Boxes list={LED} />
        <h3 className="text-2xl font-bold mt-12 mb-6">Also a Judge at</h3>
        <Boxes list={JUDGED} />
      </div>
    </section>
  );
};

export default CommunityLeadership;
