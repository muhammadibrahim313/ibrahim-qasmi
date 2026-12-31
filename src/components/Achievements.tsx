import Go from '@/components/Go';
import { ReactNode, useState } from 'react';
import harvardLogo from '@/assets/contests/harvard.webp';
import mitLogo from '@/assets/contests/mit.webp';
import berkeleyLogo from '@/assets/contests/berkeley.webp';
import csiroLogo from '@/assets/logos/csiro.webp';
import ijcaiLogo from '@/assets/logos/ijcai.webp';
import recodLogo from '@/assets/logos/recod.webp';
import deepPastLogo from '@/assets/logos/deep-past.webp';
import physionetLogo from '@/assets/logos/physionet.webp';
import { BRAND, LOGOS } from '@/data/logos';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import HackathonTrail from '@/components/HackathonTrail';
import Film, { type Shot } from '@/components/Film';
import KaggleJourney from '@/components/KaggleJourney';
import CardLink from '@/components/CardLink';
import { ArrowRight, Trophy, Award, Medal, Code } from 'lucide-react';

import periodCare from '@/assets/projects/hackathons/periodcare.webp';
import humansToMars from '@/assets/projects/humans-to-mars.jpg';
import wordSprint from '@/assets/projects/hackathons/wordsprint.webp';
import drWell from '@/assets/projects/hackathons/dr-well.webp';
import aurora from '@/assets/projects/hackathons/aurora-ai.webp';
import pulsePrism from '@/assets/projects/hackathons/pulse-prism.webp';

// Import achievement images
import adventImage from '@/assets/advent.jpeg';
import hackathonGoldImage from '@/assets/hackathon_gold.jpg';
import topmateLogo from '@/assets/topmate-logo.jpg';
import numberOneImage from '@/assets/journey/2026-06-04.webp';
import kaggleGMImage from '@/assets/journey/2024-05-30.webp';
import calcioCertImage from '@/assets/certificate_calcio_fall_24.jpg';
import harvardCertImage from '@/assets/certificates_harvard.jpg';
import aiAstronatImage from '@/assets/ai_astronat_hack.jpg';
import gpt5HackImage from '@/assets/gpt_5_hack_most_like_dpost_one.jpg';
import wordSprintImage from '@/assets/wordsprint_hackathon.jpg';
import mitInfornaticsImage from '@/assets/mit_infornatics.jpg';
import nationalHackImage from '@/assets/national_hack_1.jpg';
import top6HackImage from '@/assets/top6_hack.jpg';
import womensHealthImage from '@/assets/womens_health_hackathon.jpg';
import metaHackerCupImage from '@/assets/meta_hacker_cup.jpg';

// Import Kaggle competition images
import extremismDetectionImage from '@/assets/kaggle-competitions/extremism-detection.webp';
import neurogolfImage from '@/assets/kaggle-competitions/neurogolf-2026.png';
import image2BiomassImage from '@/assets/kaggle-competitions/image2biomass.jpeg';
import ecgDigitizationImage from '@/assets/kaggle-competitions/ecg-digitization.jpeg';
import forgeryDetectionImage from '@/assets/kaggle-forgery-detection.jpeg';
import deepPastImage from '@/assets/kaggle-competitions/deep-past.jpg';


const Mark = ({ d, color }: { d: string; color: string }) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-9 w-9" style={{ color }}><path d={d} /></svg>;

const NEW_YORK: Shot[] = [
  { src: '/events/times-square-side.webp', alt: 'Times Square in New York, with my portrait on a pink billboard', at: '25% 42%', zoom: 1.14 },
  { src: '/events/times-square-people.webp', alt: 'The crowd in Times Square below the billboard with my portrait', at: '60% 56%', zoom: 1.75 },
  { src: '/events/times-square-close.webp', alt: 'The billboard from close: my portrait, my name and my Topmate page', at: '53% 55%', zoom: 1.1 },
];
const KAGGLE: Shot[] = [
  { src: kaggleGMImage, alt: 'My Kaggle profile on 30 May 2024: Grandmaster in datasets, notebooks and discussions', at: '84% 85%', zoom: 1.1 },
  { src: numberOneImage, alt: 'My Kaggle profile on 4 June 2026: number one in the world in datasets', at: '48% 36%', zoom: 1.35 },
];

const LABLAB = 'https://lablab.build/ai-hackathons/';

const Achievements = () => {
  const [newYork, setNewYork] = useState(NEW_YORK[0].src), [kaggle, setKaggle] = useState(KAGGLE[0].src);
  const majorAchievements = [
    {
      title: "Featured on Times Square NYC",
      subtitle: "Topmate Top 0.1% Mentor",
      description: "My portrait on a billboard in New York, August 2025",
      image: newYork,
      icon: <img src={topmateLogo} alt="" className="h-11 w-11 rounded-lg object-cover" />,
      shots: NEW_YORK,
      onChange: setNewYork,
      links: [['My post', 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7367005967646969856/'], ['My Topmate page', 'https://topmate.io/ibrahim_qasmi']]
    },
    {
      title: "3× Kaggle Grandmaster",
      subtitle: "Notebooks • Discussions • Datasets",
      description: "First Pakistani and 88th person in the world to reach all three, at 19. Number one in Datasets in June 2026",
      image: kaggle,
      icon: <Mark d={LOGOS.Kaggle} color={BRAND.Kaggle} />,
      shots: KAGGLE,
      onChange: setKaggle,
      links: [['My post', 'https://www.linkedin.com/posts/ibrahimqasmi313_1stpakistani-88th-python-share-7201843356413444098-rF8B/'], ['The whole journey', 'https://kaggle.ibrahimqasmi.com/journey']]
    }
  ];

  // The picture shows what we built. A click opens the proof: the certificate or the announcement
  const hackathonWins: { title: string; result: string; built: string; text: string; image: string; proof: string; event?: string }[] = [
    { title: 'Cursor × Replit Hackathon', result: '1st of 109 teams', built: 'PeriodCare', text: '836 people took part. We built a tracker for the cycle that gives personal health advice.', image: periodCare, proof: hackathonGoldImage, event: LABLAB + 'replit-and-cursor-hackathon' },
    { title: 'AIstronauts: Space Agents', result: '2nd of 126 teams', built: 'Humans to Mars', text: 'AI agents that plan a life on Mars. 1,056 people took part.', image: humansToMars, proof: aiAstronatImage, event: LABLAB + 'aistronauts-space-agents-on-a-mission' },
    { title: 'WordSprint', result: '2nd place', built: 'WordSprint plugin', text: 'A WordPress plugin that shows a maintenance notice, page by page.', image: wordSprint, proof: wordSprintImage },
    { title: 'Women’s Health Hackathon', result: '2nd place', built: 'HerPeriod', text: 'The organisers wrote: “Impressed us with their understanding and efforts of breaking period stigma.”', image: womensHealthImage, proof: '/certificates/womens-health-result.jpg' },
    { title: 'Co-Creating with GPT-5', result: 'Most liked post', built: 'Aurora AI', text: '785 teams and 3,736 people took part.', image: aurora, proof: gpt5HackImage, event: LABLAB + 'co-creating-with-gpt-5' },
    { title: 'Aria & Allegro Hackathon', result: 'Top 6 of 63 teams', built: 'Pulse & Prism', text: 'It turns a few words into a video: a poem, a voice and the pictures.', image: pulsePrism, proof: top6HackImage, event: LABLAB + 'aria-multimodal-hackathon' },
    { title: 'Generative AI Hackathon, Pak Angels', result: '1st at ULEFUSA, 2nd overall', built: 'Dr. Well', text: 'A health dashboard with AI advice. Run by Pak Angels, iCodeGuru and ASPIRE Pakistan.', image: drWell, proof: nationalHackImage },
  ];

  const contests: { title: string; result: string; detail: string; logo: ReactNode; image: string; links: [string, string][] }[] = [
    { title: 'Advent of Code 2024', result: '22nd in the world', detail: 'and 2nd in Pakistan, on the overall leaderboard', logo: <Mark d={LOGOS['Advent of Code']} color={BRAND['Advent of Code']} />, image: adventImage, links: [['Official leaderboard', 'https://adventofcode.com/2024/leaderboard'], ['Picture', adventImage]] },
    { title: 'Harvard CS50x Puzzle Day', result: 'All 9 puzzles', detail: 'solved, in 2025 and again in 2026', logo: <img src={harvardLogo} alt="" className="h-9 w-auto" />, image: harvardCertImage, links: [['Certificate 2025', harvardCertImage], ['Certificate 2026', '/certificates/cs50-2026.jpg'], ['Our photo in CS50’s article', 'https://cs50.medium.com/this-was-cs50x-puzzle-day-2026-a7f82bc512a3'], ['My post', 'https://www.linkedin.com/feed/update/urn:li:share:7454807938944208896/']] },
    { title: 'MIT Winter Informatics Tournament', result: '65th', detail: 'of 500+ teams, with team BTAJI Crew', logo: <img src={mitLogo} alt="" className="h-9 w-9" />, image: mitInfornaticsImage, links: [['Ranking', mitInfornaticsImage]] },
    { title: 'UC Berkeley CALICO, Fall 2024', result: 'Bronze tier', detail: 'with team BEta-Force', logo: <img src={berkeleyLogo} alt="" className="h-9 w-9" />, image: calcioCertImage, links: [['Certificate', calcioCertImage]] },
    { title: 'Meta Hacker Cup', result: 'Round 2', detail: 'in 2024, and Round 1 in 2025', logo: <Mark d={LOGOS.Meta} color={BRAND.Meta} />, image: metaHackerCupImage, links: [['Certificate', metaHackerCupImage]] },
  ];

  // The logo of the host. A competition without one of its own has the sign of Kaggle
  const hosts: Record<string, string> = { 'The 2026 NeuroGolf Championship': ijcaiLogo, 'CSIRO - Image2Biomass Prediction': csiroLogo, 'Recod.ai/LUC - Scientific Image Forgery Detection': recodLogo, 'The Deep Past Challenge': deepPastLogo, 'PhysioNet - Digitization of ECG Images': physionetLogo };

  const kaggleCompetitions = [
    {
      title: "Social Media Extremism Detection Challenge",
      result: "🥇",
      description: "Machine Learning model to classify social media text as extremist or non-extremist. Won $100 prize!",
      teams: "164 teams",
      rank: "1st",
      image: extremismDetectionImage,
      icon: <Trophy className="h-5 w-5" />,
      medalColor: "border-[#FFD700] shadow-[0_0_15px_rgba(255,215,0,0.3)]",
      resources: [
        {
          label: "Certificate",
          href: extremismDetectionImage
        },
        {
          label: "1st Place Write-up",
          href: "https://www.kaggle.com/competitions/social-media-extremism-detection-challenge/writeups/social-media-extremism-detection-1st-place-solut"
        }
      ]
    },
    {
      title: "The 2026 NeuroGolf Championship",
      result: "🥈 Silver Medal",
      description: "Designed the smallest possible neural networks to solve ARC-AGI image transformations. Submitted ONNX-formatted networks jointly minimizing size and parameter count. Part of IJCAI-ECAI 2026 Competitions Track ($50K prize pool).",
      teams: "2963 teams",
      rank: "26th",
      image: neurogolfImage,
      icon: <Medal className="h-5 w-5" />,
      medalColor: "border-[#C0C0C0] shadow-[0_0_15px_rgba(192,192,192,0.3)]",
      resources: [
        {
          label: "Certificate",
          href: "https://www.kaggle.com/certification/competitions/ibrahimqasimi/neurogolf-2026"
        },
        {
          label: "Solution Write-up",
          href: "https://www.kaggle.com/competitions/neurogolf-2026/writeups/neurogolf-26th-place-solution-writeup"
        }
      ]
    },
    {
      title: "CSIRO - Image2Biomass Prediction",
      result: "🥈 Silver Medal",
      description: "Predict biomass using provided pasture images for agricultural analysis.",
      teams: "3802 teams",
      rank: "33rd",
      image: image2BiomassImage,
      icon: <Medal className="h-5 w-5" />,
      medalColor: "border-[#C0C0C0] shadow-[0_0_15px_rgba(192,192,192,0.3)]",
      resources: [
        {
          label: "Certificate",
          href: "https://www.kaggle.com/certification/competitions/ibrahimqasimi/csiro-biomass"
        },
        {
          label: "Solution Write-up",
          href: "https://www.kaggle.com/competitions/csiro-biomass/writeups/33rd-place-silver-medal-solution"
        },
        {
          label: "Medium Article",
          href: "https://medium.com/@ibrahim313/csiro-image2biomass-prediction-33rd-place-silver-medal-solution-b34f6c349e06"
        }
      ]
    },
    {
      title: "Recod.ai/LUC - Scientific Image Forgery Detection",
      result: "🥈 Silver",
      description: "Develop methods that can accurately detect and segment copy-move forgeries within biomedical research images.",
      teams: "1564 teams",
      rank: "65th",
      image: forgeryDetectionImage,
      icon: <Medal className="h-5 w-5" />,
      medalColor: "border-gray-400 shadow-[0_0_15px_rgba(192,192,192,0.3)]",
      resources: [
        {
          label: "Certificate",
          href: "https://www.kaggle.com/certification/competitions/ibrahimqasimi/recodai-luc-scientific-image-forgery-detection"
        },
        {
          label: "Solution Write-up",
          href: "https://www.kaggle.com/competitions/recodai-luc-scientific-image-forgery-detection/writeups/65th-place-solution-dinov2-with-a-tiny-convolu"
        }
      ]
    },
    {
      title: "The Deep Past Challenge",
      result: "🥈 Silver Medal",
      description: "Translated 4,000-year-old Old Assyrian Akkadian into English using AI. Fine-tuned ByT5 on 70-80K extracted parallel rows with MBR ensembling.",
      teams: "2674 teams",
      rank: "79th",
      image: deepPastImage,
      icon: <Medal className="h-5 w-5" />,
      medalColor: "border-[#C0C0C0] shadow-[0_0_15px_rgba(192,192,192,0.3)]",
      resources: [
        {
          label: "Zenodo Record",
          href: "https://zenodo.org/records/22170624"
        },
        {
          label: "Reproducibility Package",
          href: "https://github.com/muhammadibrahim313/AkkadNMT-75K-reproducibility-package"
        }
      ]
    },
    {
      title: "PhysioNet - Digitization of ECG Images",
      result: "🥉 Bronze Medal",
      description: "Extract ECG time-series data from scans and photographs of paper printouts.",
      teams: "1428 teams",
      rank: "141st",
      image: ecgDigitizationImage,
      icon: <Award className="h-5 w-5" />,
      medalColor: "border-[#CD7F32] shadow-[0_0_15px_rgba(205,127,50,0.3)]",
      resources: [
        {
          label: "Certificate",
          href: "https://www.kaggle.com/certification/competitions/ibrahimqasimi/physionet-ecg-image-digitization"
        }
      ]
    },
  ];


  return (
    <section id="achievements" className="py-12 sm:py-16 md:py-20 px-3 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
            Achievements & Recognition
          </h2>
          <p className="font-playfair text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-2">
            A collection of competitive victories, global recognition, and technical achievements 
            spanning hackathons, programming contests, and industry acknowledgments.
          </p>
        </div>

        {/* Major Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
          {majorAchievements.map((achievement, index) => (
            <Card key={index} className="group relative overflow-hidden border-0 bg-card/50 hover:bg-card/70 transition-colors duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="aspect-video relative">
                  <Film name={achievement.title} shots={achievement.shots} onChange={achievement.onChange} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
                <CardHeader className="pt-9">
                  <div className="flex items-center gap-3">
                    <div className="text-primary">{achievement.icon}</div>
                    <div>
                      <CardTitle className="text-lg sm:text-xl md:text-2xl"><CardLink href={achievement.image} label={`${achievement.title}, open the picture`}>{achievement.title}</CardLink></CardTitle>
                      <CardDescription className="text-lg font-medium text-primary">
                        {achievement.subtitle}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{achievement.description}</p>
                  <div className="mt-2 flex flex-wrap gap-x-5">{achievement.links.map(([text, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center min-h-[44px] text-sm font-semibold text-primary"><span className="grow-line">{text}</span></a>)}</div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        <KaggleJourney />

        {/* Hackathon Victories */}
        <div id="hackathon-wins" className="mb-16">
          <h3 className="sub mb-2 flex items-center gap-3">
            <Trophy aria-hidden="true" className="h-6 w-6 text-primary" />
            Hackathon Victories (7× International Winner)
          </h3>
          <p className="mb-7 text-muted-foreground">Seven projects we built. A click opens the certificate or the announcement.</p>
          {/* Laptop: two boxes, three, two, so that every row is full. The outer rows have one wider box. On a tablet all of them stand in pairs */}
          <div className="grid gap-4 sm:grid-cols-2 lg:block lg:space-y-4">
            {[[0, 2, 'lg:grid-cols-[61fr_39fr]'], [2, 5, 'lg:grid-cols-3'], [5, 7, 'lg:grid-cols-[39fr_61fr]']].map(([from, to, columns]) => (
              <div key={columns} className={`contents lg:grid lg:gap-4 ${columns}`}>
                {hackathonWins.slice(+from, +to).map((win, i) => (
                  <article key={win.title} className={`group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card/50 hover:border-primary hover:bg-card focus-within:border-primary ${+from + i === 6 ? 'sm:max-lg:col-span-2' : ''}`}>
                    <div className={`overflow-hidden bg-[#171615] aspect-video ${from === 2 ? '' : 'lg:aspect-auto lg:h-[18.5rem]'} ${+from + i === 6 ? 'sm:aspect-auto sm:h-[17rem]' : ''}`}>
                      <img src={win.image} alt="" loading="lazy" className="block h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-sm font-semibold text-primary">{win.result}</span>
                      <h4 className="mt-1 text-xl leading-snug text-foreground"><CardLink href={win.proof} label={`${win.title}, see the proof`}>{win.title}</CardLink></h4>
                      <p className="mt-1.5 mb-3 text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">{win.built}.</span> {win.text}</p>
                      <p className="mt-auto flex items-center gap-6 min-h-[44px] text-sm font-semibold text-primary">
                        <span aria-hidden="true" className="group/open inline-flex items-center min-h-[44px]"><span className="grow-line">See the proof</span></span>
                        {win.event && <a href={win.event} target="_blank" rel="noopener noreferrer" aria-label={`Event page of ${win.title}`} className="relative z-10 inline-flex items-center min-h-[44px]"><span className="grow-line">Event page</span></a>}
                        <span className="ml-auto"><Go /></span>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        <HackathonTrail />

        {/* Competitive Programming */}
        <div id="competitive-programming">
          <h3 className="sub mb-7 flex items-center gap-3">
            <Code className="h-6 w-6 text-primary" />
            Competitive Programming & Contests
          </h3>
          {/* The same box as the Kaggle competitions below */}
          <div className="grid md:grid-cols-2 xl:grid-cols-6 gap-4">
            {contests.map((c, i) => (
              <article key={c.title} className={`group relative flex gap-4 rounded-lg border border-border bg-card/50 p-3 hover:border-primary hover:bg-card ${i ? '' : 'md:max-xl:col-span-2'} ${i < 2 ? 'xl:col-span-3' : 'xl:col-span-2'}`}>
                <a href={c.image} target="_blank" rel="noopener noreferrer" aria-label={`${c.title}, open the picture`} className="relative z-10 w-32 h-24 shrink-0 rounded-md overflow-hidden cursor-zoom-in"><img src={c.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></a>
                <div className="min-w-0 flex-1">
                  <span aria-hidden="true" className="float-right ml-3 flex h-9 items-center">{c.logo}</span>
                  <h4 className="text-lg leading-tight text-foreground group-hover:text-primary transition-colors"><CardLink href={c.links[0][1]} label={`${c.title}, ${c.links[0][0]}`}>{c.title}</CardLink></h4>
                  <p className="mt-1 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{c.result}</span> {c.detail}</p>
                  <p className="mt-1 flex flex-wrap gap-x-4">{c.links.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} for ${c.title}`} className="relative z-10 py-1 text-sm font-medium text-primary"><span className="grow-line">{label}</span></a>)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Kaggle Competition Achievements */}
        <div id="kaggle-competitions" className="mt-16">
          <div className="text-center mb-8">
            <h3 className="sub flex items-center justify-center gap-3 mb-3">
              <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0" />
              Kaggle Competition Achievements
            </h3>
            <p className="text-muted-foreground max-w-3xl mx-auto mb-2">
              I am a 3× Kaggle Grandmaster and a Competitions Expert, and in June 2026 my datasets ranked <span className="text-primary font-semibold">#1 in the world</span>. In competitions I have four silver medals, two bronze and a first place.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {kaggleCompetitions.map((competition) => (
              <article key={competition.title} className="group relative flex gap-4 rounded-lg border border-border bg-card/50 p-3 hover:border-primary hover:bg-card transition-colors">
                <a href={competition.image} target="_blank" rel="noopener noreferrer" aria-label={`${competition.title}, open the picture`} className="relative z-10 w-24 h-24 flex-shrink-0 rounded-md overflow-hidden cursor-zoom-in"><img src={competition.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" /></a>
                <div className="min-w-0 flex-1">
                  <span aria-hidden="true" className="float-right ml-3 flex h-9 items-center">{hosts[competition.title] ? <img src={hosts[competition.title]} alt="" className="h-9 w-9 rounded-md" /> : <Mark d={LOGOS.Kaggle} color={BRAND.Kaggle} />}</span>
                  <h4 className="font-semibold leading-tight group-hover:text-primary transition-colors"><CardLink href={competition.resources[0].href} label={`${competition.title}, ${competition.resources[0].label}`}>{competition.title}</CardLink></h4>
                  <p className="mt-1 text-sm text-foreground">{competition.result} <span className="text-muted-foreground">{competition.rank ? `${competition.rank} of ${competition.teams}` : competition.teams}</span></p>
                  <p className="mt-1 flex flex-wrap gap-x-4">
                    {competition.resources.map((resource) => (
                      <a key={resource.href} href={resource.href} target="_blank" rel="noopener noreferrer" aria-label={`${resource.label} for ${competition.title}`} className="relative z-10 text-sm font-medium text-primary py-1"><span className="grow-line">{resource.label}</span></a>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <a
              href="https://kaggle.ibrahimqasmi.com/competitions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(0,188,212,0.3)] transition-all duration-300 font-medium"
            >
              View All Competitions <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
