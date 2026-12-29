import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CardLink from '@/components/CardLink';
import { Button } from '@/components/ui/button';
import { ExternalLink, Target } from 'lucide-react';

const JUDGED = [
  ['NASA Space Apps Challenge', 'Local judge, 2026', 'The yearly hackathon of NASA, with teams in cities all over the world.', '/certificates/nasa-judge.jpg', 'See the certificate'],
  ['StormCost', 'Co-host and judge, 2026', 'A Kaggle competition that I hosted with others. 35 teams took part.', 'https://www.kaggle.com/competitions/storm-cost/overview', 'See the competition'],
  ['Teens in AI Global Challenge', 'Judge, 2026 to 2027', 'A challenge for young people who build with AI. Projects are due in February 2027.', 'https://teens-in-ai.devpost.com/', 'See the judges'],
];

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mx-auto">
          {/* Card 1: WebMind Hackathon */}
          <Card className="group border-0 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
            <CardHeader className="relative">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Target className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">WebMind Innovation Hackathon</CardTitle>
                  <CardDescription className="text-primary font-medium text-base">
                    Judge, Organizer & Host
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Organizing and judging a national-level hackathon focused on AI innovation. 
                  Mentoring participating teams and evaluating innovative solutions.
                </p>

                <Button asChild variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                  <a href="https://webmind-innovation-hackathon.devpost.com/" target="_blank" rel="noopener noreferrer">
                    View Hackathon
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <div className="text-sm font-medium text-primary">
                  <a href="https://www.linkedin.com/posts/ibrahimqasmi313_webmindhackathon-innovation-ai-ugcPost-7386143640701632512--K0F/" target="_blank" rel="noopener noreferrer" className="hover:underline">The winners and the judges</a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 2: PEC Generative AI Cohort 3 */}
          <Card className="group border-0 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
            <CardHeader className="relative">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Target className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">PEC Generative AI Training</CardTitle>
                  <CardDescription className="text-primary font-medium text-base">
                    Trainer, Mentor & Judge
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Judged 100+ projects in Cohort 1. Trained and mentored in Cohort 3, a six-week course of the Pakistan Engineering Council with 2,000+ engineering professionals and a 48-hour hackathon of 65 teams.
                </p>

                <Button asChild variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                  <a href="/certificates/pec.jpg" target="_blank" rel="noopener noreferrer">
                    View Certificate
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <div className="text-sm font-medium text-primary">
                  <a href="https://www.linkedin.com/posts/muhammmad-talha_growth-collaboration-vision-activity-7375776637398896641-qODW/" target="_blank" rel="noopener noreferrer" className="hover:underline">The hackathon and its mentors</a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 3: HEC Generative AI Training */}
          <Card className="group border-0 bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
            <CardHeader className="relative">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Target className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">HEC Generative AI Training</CardTitle>
                  <CardDescription className="text-primary font-medium text-base">
                    Instructor, Mentor & Judge
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Taught, mentored teams and judged in the national training of the Higher Education Commission. Its three cohorts, 2025 to 2026, brought in 900+ projects from engineering, healthcare, education and more.
                </p>

                <Button asChild variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                  <a href="/certificates/hec.jpg" target="_blank" rel="noopener noreferrer">
                    View Certificate
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-primary">
                  <a href="/certificates/hec-cohort-1.jpg" target="_blank" rel="noopener noreferrer" className="hover:underline">Cohort 1 certificate</a>
                  <a href="https://quiz.ideagist.com/ideagist-certificate/?cert_hash=215c0ff5a37accd3" target="_blank" rel="noopener noreferrer" className="hover:underline">Check it with the issuer</a>
                  <a href="https://www.linkedin.com/posts/ibrahimqasmi313_generative-ai-instructor-mentor-4x-judge-activity-7471519139463921664--U_O/" target="_blank" rel="noopener noreferrer" className="hover:underline">Read my post</a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-6">Also a Judge at</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {JUDGED.map(([event, role, text, href, label]) => (
            <article key={event} className="group relative rounded-lg border border-border bg-card/50 p-5 pb-3 hover:border-primary hover:bg-card transition-colors duration-300">
              <h4 className="text-lg text-foreground group-hover:text-primary transition-colors"><CardLink href={href} label={`${event}, ${label}`}>{event}</CardLink></h4>
              <p className="text-sm text-primary mt-1">{role}</p>
              <p className="text-sm text-muted-foreground mt-2">{text}</p>
              <p className="text-sm font-semibold text-primary py-3 group-hover:underline underline-offset-4">{label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityLeadership;
