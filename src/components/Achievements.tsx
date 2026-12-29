import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import HackathonTrail from '@/components/HackathonTrail';
import KaggleJourney from '@/components/KaggleJourney';
import CardLink from '@/components/CardLink';
import { Trophy, Award, Medal, Star, Target, Code, Users, Globe, ExternalLink } from 'lucide-react';

// Import achievement images
import newyorkImage from '@/assets/newyork.jpg';
import adventImage from '@/assets/advent.jpeg';
import hackathonGoldImage from '@/assets/hackathon_gold.jpg';
import kaggleGMImage from '@/assets/kagglegm.jpg';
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
import extremismDetectionImage from '@/assets/kaggle-competitions/extremism-detection.png';
import neurogolfImage from '@/assets/kaggle-competitions/neurogolf-2026.png';
import image2BiomassImage from '@/assets/kaggle-competitions/image2biomass.jpeg';
import ecgDigitizationImage from '@/assets/kaggle-competitions/ecg-digitization.jpeg';
import forgeryDetectionImage from '@/assets/kaggle-forgery-detection.jpeg';
import deepPastImage from '@/assets/kaggle-competitions/deep-past.jpg';


const Achievements = () => {
  const majorAchievements = [
    {
      title: "Featured on Times Square NYC",
      subtitle: "Topmate Top 0.1% Mentor",
      description: "Global recognition for exceptional mentorship and AI expertise",
      image: newyorkImage,
      icon: <Globe className="h-6 w-6" />,
      badge: "Global Recognition",
      badgeColor: "bg-gradient-to-r from-purple-500 to-pink-500"
    },
    {
      title: "3× Kaggle Grandmaster",
      subtitle: "Notebooks • Discussions • Datasets",
      description: "First Pakistani and 88th person in the world to reach all three, at 19",
      image: kaggleGMImage,
      icon: <Trophy className="h-6 w-6" />,
      badge: "Kaggle Elite",
      badgeColor: "bg-gradient-to-r from-cyan-500 to-blue-500"
    }
  ];

  const hackathonWins: { title: string; result: string; description: string; image: string; icon: JSX.Element; href?: string }[] = [
    {
      title: "Cursor × Replit Hackathon",
      result: "🥇 Gold Medal (1st of 109 teams)",
      description: "836 people in 109 teams, all building with AI coding tools",
      image: hackathonGoldImage,
      icon: <Medal className="h-5 w-5" />
    },
    {
      title: "AI Astronauts: Space Agents",
      result: "🥈 Silver Medal",
      description: "1,056 people in 126 teams. We built Humans to Mars, with AI agents that plan a life on Mars",
      image: aiAstronatImage,
      icon: <Star className="h-5 w-5" />
    },
    {
      title: "WordSprint Hackathon",
      result: "🥈 2nd Place",
      description: "WordPress plugin innovation competition with streamlined development workflow tools",
      image: wordSprintImage,
      icon: <Code className="h-5 w-5" />
    },
    {
      title: "ULEFUSA Generative AI Training Hackathon",
      result: "🏆 1st at ULEFUSA, 2nd overall",
      description: "Dr. Well, a health dashboard with AI advice, came 1st in the ULEFUSA group and 2nd in the joint ranking with Aptech. Run by Pak Angels, iCodeGuru and ASPIRE Pakistan.",
      image: nationalHackImage,
      icon: <Trophy className="h-5 w-5" />
    },
    {
      title: "Women's Health Hackathon",
      result: "🥈 2nd Place",
      description: "With Team B-taji at the first Women's Health Hackathon, run by Auvra and Project Hysterica. We built HerPeriod, which tracks the cycle and mood and helps to find a doctor or pharmacy. The organisers wrote: “Impressed us with their understanding and efforts of breaking period stigma.”",
      href: "/certificates/womens-health-result.jpg",
      image: womensHealthImage,
      icon: <Award className="h-5 w-5" />
    },
    {
      title: "Co-Creating with GPT-5",
      result: "🏆 Most Liked Post Winner",
      description: "Competed against 3,736 participants across 785 teams in this cutting-edge GPT-5 innovation challenge",
      image: gpt5HackImage,
      icon: <Target className="h-5 w-5" />
    },
    {
      title: "Aria & Allegro Multimodal Hackathon",
      result: "🏅 Top 6 Finalist",
      description: "Selected from 511 participants and 63 teams, building cutting-edge multimodal AI applications",
      image: top6HackImage,
      icon: <Users className="h-5 w-5" />
    }
  ];

  const competitiveProgramming = [
    {
      title: "UC Berkeley Calico Fall",
      result: "Bronze Tier (Team BeTa Force)",
      description: "Berkeley's competitive programming contest",
      image: calcioCertImage,
      icon: <Medal className="h-5 w-5" />
    },
    {
      title: "Harvard CS50x Puzzle Day 2025/2026",
      result: "Certificate of Completion",
      description: "Harvard's computer science puzzle challenge",
      image: harvardCertImage,
      icon: <Award className="h-5 w-5" />
    },
    {
      title: "Meta Hacker Cup 2024/2025",
      result: "Advanced to Round 2",
      description: "Reached Round 2 in 2024 and Round 1 in 2025",
      image: metaHackerCupImage,
      icon: <Target className="h-5 w-5" />
    },
    {
      title: "MIT Winter Informatics",
      result: "65th/500+ (Team BeTa Degree)",
      description: "Prestigious MIT programming competition",
      image: mitInfornaticsImage,
      icon: <Trophy className="h-5 w-5" />
    },
    {
      title: "Advent of Code 2024",
      result: "22nd Global | 2nd Pakistan",
      description: "Annual programming puzzle competition",
      image: adventImage,
      icon: <Code className="h-5 w-5" />
    }
  ];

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
            <Card key={index} className="group relative overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="aspect-video relative overflow-hidden rounded-t-lg">
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${achievement.badgeColor} text-white border-0`}>
                      {achievement.badge}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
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
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        <KaggleJourney />

        {/* Hackathon Victories */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Trophy className="h-6 w-6 text-primary" />
            Hackathon Victories (7× International Winner)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {hackathonWins.map((win, index) => (
              <Card key={index} className="group relative border-0 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                {win.image && (
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img
                      src={win.image}
                      alt={win.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                )}
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-3">
                    <div className="text-primary mt-1">{win.icon}</div>
                    <div>
                      <CardTitle className="text-lg leading-tight"><CardLink href={win.href ?? win.image} label={`${win.title}, open the picture`}>{win.title}</CardLink></CardTitle>
                      <Badge variant="secondary" className="mt-2 text-xs">
                        {win.result}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{win.description}</p>
                  {win.href && (
                    <p className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-primary group-hover:underline">
                      See the announcement
                      <ExternalLink className="h-3.5 w-3.5" />
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <HackathonTrail />

        {/* Competitive Programming */}
        <div id="competitive-programming">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Code className="h-6 w-6 text-primary" />
            Competitive Programming & Contests
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {competitiveProgramming.map((contest, index) => (
              <Card key={index} className="group relative border-0 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                {contest.image && (
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img
                      src={contest.image}
                      alt={contest.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                )}
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-3">
                    <div className="text-primary mt-1">{contest.icon}</div>
                    <div>
                      <CardTitle className="text-lg leading-tight"><CardLink href={contest.image} label={`${contest.title}, open the picture`}>{contest.title}</CardLink></CardTitle>
                      <Badge variant="outline" className="mt-2 text-xs border-primary/20">
                        {contest.result}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{contest.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Kaggle Competition Achievements */}
        <div id="kaggle-competitions" className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold flex items-center justify-center gap-3 mb-3">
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
                <div className="min-w-0">
                  <h4 className="font-semibold leading-tight group-hover:text-primary transition-colors"><CardLink href={competition.resources[0].href} label={`${competition.title}, ${competition.resources[0].label}`}>{competition.title}</CardLink></h4>
                  <p className="mt-1 text-sm text-foreground">{competition.result} <span className="text-muted-foreground">{competition.rank ? `${competition.rank} of ${competition.teams}` : competition.teams}</span></p>
                  <p className="mt-1 flex flex-wrap gap-x-4">
                    {competition.resources.map((resource) => (
                      <a key={resource.href} href={resource.href} target="_blank" rel="noopener noreferrer" aria-label={`${resource.label} for ${competition.title}`} className="relative z-10 text-sm font-medium text-primary py-1 hover:underline underline-offset-4">{resource.label}</a>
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
              View All Competitions <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
