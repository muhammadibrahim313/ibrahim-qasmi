import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import RecordedClasses from '@/components/RecordedClasses';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  BookOpen, 
  Video, 
  Brain, 
  ExternalLink, 
  Github, 
  Calendar,
  Award,
  Heart,
  TrendingUp
} from 'lucide-react';

const MentorshipVolunteering = () => {
  const mentorshipActivities: { title: string; role: string; organization: string; duration: string; topics: string[]; impact: string; icon: JSX.Element; link: string; linkText: string; seal?: { src: string; alt: string }; second?: { href: string; text: string } }[] = [
    {
      title: "Data Structures & Algorithms Bootcamp",
      role: "Moderator & Trainer",
      organization: "I Code Guru",
      duration: "6 weeks intensive program",
      topics: ["DSA fundamentals", "Problem-solving", "Competitive programming"],
      impact: "50+ students trained",
      icon: <BookOpen className="h-6 w-6" />,
      link: "https://github.com/muhammadibrahim313/Learn-Data-Structures-and-Algorithms-from-Scratch",
      linkText: "View Repository"
    },
    {
      title: "Python for Beginners",
      role: "Trainer & Moderator",
      organization: "I Code Guru",
      duration: "4 weeks, November and December 2025",
      topics: ["Python basics", "Strings", "Small projects"],
      impact: "30+ beginners started coding journey",
      icon: <Brain className="h-6 w-6" />,
      link: "https://github.com/muhammadibrahim313/Python-for-beginners-bootcamp-iCodeGuru",
      linkText: "Course Materials"
    },
    {
      title: "Data Science Webinar Series",
      role: "Keynote Speaker, Data Fest 2024,",
      organization: "Data Seekho",
      duration: "4 sessions",
      topics: ["How to Start with Kaggle", "Path to Kaggle Grandmaster"],
      impact: "200+ data science enthusiasts",
      icon: <Video className="h-6 w-6" />,
      link: "https://www.youtube.com/watch?v=gAiWzB0RuLs",
      linkText: "Watch the Kaggle Talk",
      seal: { src: "/events/data-seekho-badge.png", alt: "Data Seekho badge: keynote speaker, Data Fest 2024" }
    },
    {
      title: "Generative AI Workshop",
      role: "Technical Speaker",
      organization: "I Code Guru",
      duration: "2-day intensive workshop",
      topics: ["NLP", "Fine-tuning", "Text cleaning", "Practical applications"],
      impact: "Hands-on AI training for professionals",
      icon: <Brain className="h-6 w-6" />,
      link: "https://github.com/muhammadibrahim313/genai-cohort-labs",
      linkText: "Workshop Materials"
    },
    {
      title: "IELTS for Fully Funded Scholarships",
      role: "Trainer",
      organization: "an online evening course",
      duration: "5 weeks, from April 2026",
      topics: ["Listening", "Reading", "Writing"],
      impact: "For students applying abroad",
      icon: <BookOpen className="h-6 w-6" />,
      link: "https://docs.google.com/spreadsheets/d/1yBLoG2HLaSK4049EbX3NKPrGURE1-tEoZ5X8R9HyLcg/edit?gid=1295405553#gid=1295405553",
      linkText: "Course Plan and Lectures"
    },
    {
      title: "Research from Zero, in Urdu",
      role: "Founder & Trainer",
      organization: "BTAJI Crew",
      duration: "7 recorded sessions, 2026",
      topics: ["Reading papers", "Finding a gap", "First experiment", "Publishing"],
      impact: "Free and open to everyone",
      icon: <Users className="h-6 w-6" />,
      link: "https://github.com/muhammadibrahim313/btaji-crew-research-lab",
      linkText: "Slides and Recordings"
    },
    {
      title: "Latest Trends in Technology 2025",
      role: "Guest Speaker",
      organization: "UET Lahore and ITU",
      duration: "September and October 2025",
      topics: ["Generative AI", "AI agents", "Workflows"],
      impact: "With IEEE Women in Engineering and Women in STEM Pakistan",
      icon: <Video className="h-6 w-6" />,
      link: "/certificates/uet.jpg",
      linkText: "UET Certificate",
      second: { href: "/certificates/itu.jpg", text: "ITU Certificate" }
    },
    {
      title: "Python Deep Dive, Final Week",
      role: "Trainer",
      organization: "I Code Guru",
      duration: "I led the last of four weeks, 2024",
      topics: ["Files and errors", "Apps with a GUI", "Git and GitHub", "Streamlit"],
      impact: "Finance tracker, weather checker, QR code maker",
      icon: <Brain className="h-6 w-6" />,
      link: "https://github.com/muhammadibrahim313/Python-Deep-Dive-Course",
      linkText: "Course Materials"
    },
    {
      title: "Start Your Data Science Journey",
      role: "Trainer",
      organization: "I Code Guru",
      duration: "Four Sunday workshops, December 2024",
      topics: ["Exploring data", "Charts", "A full analysis", "Preparing data for a model"],
      impact: "Taught with Asim Khan, Tayyab Sajjad and Muhammad Bilal",
      icon: <BookOpen className="h-6 w-6" />,
      link: "https://github.com/muhammadibrahim313/Start-Your-Data-Science-Journey",
      linkText: "Workshop Materials"
    },
    {
      title: "Kickstart Your Machine Learning Journey",
      role: "Trainer",
      organization: "I Code Guru",
      duration: "90 minutes, 30 November 2024",
      topics: ["Classification", "Regression", "Live coding"],
      impact: "Asim Khan taught the ideas, I led the hands-on part",
      icon: <Brain className="h-6 w-6" />,
      link: "https://github.com/muhammadibrahim313/Workshop-resources-November",
      linkText: "Slides and Notebooks"
    }
  ];

  const topmateStats = [
    { number: "70+", label: "Sessions Conducted" },
    { number: "500+", label: "Mentorship Hours" },
    { number: "Top 0.1%", label: "Mentor Badge" },
    { number: "95%", label: "Success Rate" }
  ];

  return (
    <section id="mentorship" className="section-padding bg-card/30">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
            Mentorship & Volunteering
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Empowering the next generation through knowledge sharing and community impact
          </p>
        </div>

        {/* Main Mentorship Activities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
          {mentorshipActivities.map((activity, index) => (
            <Card key={index} className="p-6 card-hover neon-border slide-up group transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 flex flex-col h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
              <CardHeader className="relative">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{activity.title}</CardTitle>
                    <CardDescription className="text-primary font-medium text-base">
                      {activity.role} at {activity.organization}
                    </CardDescription>
                    <Badge variant="outline" className="mt-2 border-primary/20">
                      {activity.duration}
                    </Badge>
                  </div>
                  {activity.seal && (
                    <img src={activity.seal.src} alt={activity.seal.alt} loading="lazy" className="w-16 sm:w-20 rounded-md bg-white p-1 flex-shrink-0" />
                  )}
                </div>
              </CardHeader>
              <CardContent className="relative flex-1 flex flex-col">
                <div className="flex flex-col flex-1 gap-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Topics Covered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.topics.map((topic, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-primary">
                    <TrendingUp className="h-4 w-4" />
                    <span className="font-medium">{activity.impact}</span>
                  </div>

                  <div className="mt-auto pt-2">
                    <Button asChild variant="outline" size="sm" className="w-full border-primary/20 hover:bg-primary/10">
                      <a href={activity.link} target="_blank" rel="noopener noreferrer">
                        {activity.link.includes("github.com") && <Github className="mr-2 h-4 w-4" />}
                        {activity.linkText}
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
                    {activity.second && (
                      <Button asChild variant="outline" size="sm" className="w-full mt-2 border-primary/20 hover:bg-primary/10">
                        <a href={activity.second.href} target="_blank" rel="noopener noreferrer">
                          {activity.second.text}
                          <ExternalLink className="ml-2 h-3 w-3" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <RecordedClasses />

        {/* Topmate Stats */}
        <div className="mb-16">
          <Card className="p-8 card-hover neon-border bg-card/50 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl mb-2 flex items-center justify-center gap-3">
                <Users className="h-6 w-6 text-primary" />
                Topmate Mentorship Impact
              </CardTitle>
              <CardDescription className="text-base">
                Comprehensive career guidance and technical mentorship
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                {topmateStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2 impact-stat">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center space-y-4">
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Kaggle Competitions
                  </Badge>
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Career Guidance
                  </Badge>
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Hackathon Strategies
                  </Badge>
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    Technical Interviews
                  </Badge>
                </div>
                
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <a 
                    href="https://topmate.io/ibrahim_qasmi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    Book a Session
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Volunteer Work Highlight */}
        <div>
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Heart className="h-6 w-6 text-primary" />
            Volunteer Work
          </h3>
          
          <Card className="p-6 card-hover neon-border slide-up group transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
            <CardHeader className="relative">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Award className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">
                    DataKind - Financial Inclusion DataKit Event
                  </CardTitle>
                  <CardDescription className="text-primary font-medium text-base">
                    Data Science Volunteer
                  </CardDescription>
                  <Badge variant="outline" className="mt-2 border-primary/20">
                    March 18 - April 30, 2025
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Contributed to economic opportunity analysis through data science methodologies, 
                  helping improve financial inclusion initiatives for underserved communities.
                </p>
                
                <div className="flex items-center gap-2 text-primary">
                  <TrendingUp className="h-4 w-4" />
                  <span className="font-medium">Economic opportunity analysis impact</span>
                </div>

                <div className="pt-4">
                  <div className="text-center">
                    <a href="/certificates/datakind.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open the DataKind certificate" className="block w-40 mx-auto mb-4 rounded-lg overflow-hidden border border-primary/20 hover:border-primary/60 transition-colors">
                        <img src="/certificates/datakind.jpg" alt="DataKind certificate for Muhammad Ibrahim Qasmi" width="1500" height="1061" loading="lazy" className="w-full h-auto" />
                      </a>
                    <p className="text-sm text-muted-foreground">
                      DataKind Certificate
                      <br />
                      <span className="text-xs">(Click to view)</span>
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </section>
  );
};

export default MentorshipVolunteering;