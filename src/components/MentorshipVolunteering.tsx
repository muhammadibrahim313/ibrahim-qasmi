import CardLink from '@/components/CardLink';
import RecordedClasses from '@/components/RecordedClasses';
import { ArrowUpRight, Heart } from 'lucide-react';

const link = 'relative z-10 inline-flex items-center min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4';

const MentorshipVolunteering = () => {
  const mentorshipActivities: { title: string; role: string; organization: string; duration: string; topics: string[]; impact: string; link: string; linkText: string; second?: { href: string; text: string } }[] = [
    {
      title: "Data Structures & Algorithms Bootcamp",
      role: "Moderator & Trainer",
      organization: "I Code Guru",
      duration: "6 weeks intensive program",
      topics: ["DSA fundamentals", "Problem-solving", "Competitive programming"],
      impact: "50+ students trained",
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
      link: "https://www.youtube.com/watch?v=gAiWzB0RuLs",
      linkText: "Watch the Kaggle Talk",
      second: { href: "/events/data-seekho-badge.png", text: "Badge" }
    },
    {
      title: "Generative AI Workshop",
      role: "Technical Speaker",
      organization: "I Code Guru",
      duration: "2-day intensive workshop",
      topics: ["NLP", "Fine-tuning", "Text cleaning", "Practical applications"],
      impact: "Hands-on AI training for professionals",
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
      link: "/certificates/uet.jpg",
      linkText: "UET Certificate",
      second: { href: "/certificates/itu.jpg", text: "ITU Certificate" }
    },
    {
      title: "Python Deep Dive",
      role: "Trainer",
      organization: "I Code Guru",
      duration: "Last of four weeks, 2024",
      topics: ["Files and errors", "Apps with a GUI", "Git and GitHub", "Streamlit"],
      impact: "Finance tracker, weather checker, QR code maker",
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
      link: "https://github.com/muhammadibrahim313/Workshop-resources-November",
      linkText: "Slides and Notebooks"
    }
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
        {[
          { name: 'Courses and Workshops with iCodeGuru', list: mentorshipActivities.filter((a) => a.organization === 'I Code Guru') },
          { name: 'Talks, Research and IELTS', list: mentorshipActivities.filter((a) => a.organization !== 'I Code Guru') },
        ].map((group) => (
          <div key={group.name} className="mb-12 sm:mb-16">
            <h3 className="text-2xl font-bold mb-6">{group.name}</h3>
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${group.list.length === 4 ? '' : 'lg:grid-cols-3'}`}>
              {group.list.map((activity) => (
                <article key={activity.title} className="group relative flex flex-col rounded-lg border border-border bg-card/50 p-5 pb-3 hover:border-primary hover:bg-card transition-colors duration-300">
                  <h4 className="text-lg text-foreground group-hover:text-primary transition-colors"><CardLink href={activity.link} label={`${activity.title}, ${activity.linkText}`}>{activity.title}</CardLink></h4>
                  <p className="text-sm text-primary mt-1">{activity.role}{group.list.length === 4 && ` ${/,$/.test(activity.role) ? '' : 'at '}${activity.organization}`}</p>
                  <p className="text-sm text-muted-foreground mt-2">{activity.duration}. {activity.impact}.</p>
                  <p className="text-sm text-muted-foreground mt-1">{activity.topics.join(' · ')}</p>
                  <div className="mt-auto pt-2 flex flex-wrap gap-x-5">
                    <a href={activity.link} target="_blank" rel="noopener noreferrer" className={link}>{activity.linkText}</a>
                    {activity.second && <a href={activity.second.href} target="_blank" rel="noopener noreferrer" className={link}>{activity.second.text}</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        <RecordedClasses />

        {/* One to one, and for free: beside each other */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4">
          <article className="group relative flex flex-col rounded-xl border border-border bg-card/50 p-6 sm:p-8 hover:border-primary">
            <h3 className="text-2xl text-foreground">One to one, on Topmate</h3>
            <p className="mt-1.5 text-muted-foreground">Kaggle, careers, hackathons and interviews. You bring the question, we solve it together.</p>
            <dl className="my-7 grid grid-cols-3 gap-4">
              {[['4.9 of 5', 'from 78 ratings'], ['Top 0.1%', 'of all mentors'], ['500+', 'hours of mentoring']].map(([n, l]) => <div key={l}><dt className="text-2xl sm:text-3xl font-bold text-primary">{n}</dt><dd className="mt-1 text-sm text-muted-foreground">{l}</dd></div>)}
            </dl>
            <p className="mt-auto inline-flex items-center gap-1.5 font-semibold text-primary"><CardLink href="https://topmate.io/ibrahim_qasmi">Read the reviews and book</CardLink> <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></p>
          </article>
          <article className="group relative flex flex-col rounded-xl border border-border bg-card/50 p-6 sm:p-8 hover:border-primary">
            <h3 className="flex items-center gap-2.5 text-2xl text-foreground"><Heart className="h-5 w-5 text-primary" aria-hidden="true" /> Volunteer work</h3>
            <div className="mt-5 flex items-start gap-4">
              <img src="/certificates/datakind.jpg" alt="" width="1500" height="1061" loading="lazy" className="w-24 sm:w-28 h-auto shrink-0 rounded-md" />
              <div>
                <h4 className="text-lg leading-snug text-foreground">DataKind, Financial Inclusion DataKit</h4>
                <p className="mt-1 text-sm text-primary">March and April 2025</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">I analysed data about economic opportunity, to help bring financial services to people who are left out.</p>
            <p className="mt-auto pt-5 inline-flex items-center gap-1.5 font-semibold text-primary"><CardLink href="/certificates/datakind.jpg">See the certificate</CardLink> <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></p>
          </article>
        </div>
        </div>
      </div>
    </section>
  );
};

export default MentorshipVolunteering;