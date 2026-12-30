import CardLink from '@/components/CardLink';
import RecordedClasses from '@/components/RecordedClasses';
import { Dna, Github, Users, Youtube } from 'lucide-react';
import topmateLogo from '@/assets/topmate-logo.jpg';
import dataKindLogo from '@/assets/logos/datakind.webp';
import dataSeekhoLogo from '@/assets/logos/data-seekho.webp';
import iCodeGuruLogo from '@/assets/logos/icodeguru.webp';
import ieltsLogo from '@/assets/logos/icodeguru-ielts.webp';
import stanfordLogo from '@/assets/contests/stanford.webp';
import ituLogo from '@/assets/logos/itu.webp';
import uetLogo from '@/assets/logos/uet.webp';

const badge = 'h-9 w-9 rounded-md';
const sign = `${badge} bg-primary/10 p-2 text-primary`;
/** The sign of the place, at the right of the title. The classes with iCodeGuru have one logo, next to the heading */
const SIGNS: Record<string, JSX.Element> = {
  'Data Seekho': <img src={dataSeekhoLogo} alt="" className={badge} />,
  'UET Lahore and ITU': <><img src={uetLogo} alt="" className={badge} /><img src={ituLogo} alt="" className={badge} /></>,
  'Stanford University': <img src={stanfordLogo} alt="" className={badge} />,
  'BioSkillz': <Dna className={sign} />,
  'BTAJI Crew': <Users className={sign} />,
  'iCodeGuru': <img src={ieltsLogo} alt="" className="-mb-3 h-12 w-12 rounded-md" />,
};
/** GitHub and YouTube links show where they lead */
const Where = ({ href }: { href: string }) => href.includes('github.com') ? <Github className="mr-1.5 h-4 w-4" aria-hidden="true" /> : /youtu\.?be/.test(href) ? <Youtube className="mr-1.5 h-4 w-4" aria-hidden="true" /> : null;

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
      organization: "iCodeGuru",
      duration: "Online evening course, 5 weeks from April 2026",
      topics: ["Listening", "Reading", "Writing"],
      impact: "For students applying abroad",
      link: "https://docs.google.com/spreadsheets/d/1yBLoG2HLaSK4049EbX3NKPrGURE1-tEoZ5X8R9HyLcg/edit?gid=1295405553#gid=1295405553",
      linkText: "Course Plan and Lectures"
    },
    {
      title: "Code in Place X, Python",
      role: "Section Leader",
      organization: "Stanford University",
      duration: "Six weeks, from October 2026",
      topics: ["Python", "Problem solving", "Debugging"],
      impact: "I was selected to teach and mentor a group of students",
      link: "https://www.linkedin.com/feed/update/urn:li:share:7513423977185366016/",
      linkText: "My Post",
      second: { href: "https://codeinplace.stanford.edu/", text: "Website" }
    },
    {
      title: "Python Foundations, CodeStart",
      role: "Trainer of the last two sessions",
      organization: "BioSkillz",
      duration: "December 2026",
      topics: ["NumPy and pandas", "Cleaning data", "Git and GitHub"],
      impact: "A four-week course for beginners",
      link: "https://www.youtube.com/playlist?list=PLOMPeCDSq-kc",
      linkText: "Watch the Course",
      second: { href: "https://github.com/YasirQurashi/bioskillz_codestart_batch_01", text: "Notes" }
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
          { name: 'Teaching, Talks and Research', list: mentorshipActivities.filter((a) => a.organization !== 'I Code Guru') },
        ].map((group) => (
          <div key={group.name} className="mb-12 sm:mb-16">
            <h3 className="sub mb-6 flex items-center gap-3">{group.list[0].organization === 'I Code Guru' && <img src={iCodeGuruLogo} alt="" className="h-12 w-12 rounded-lg" />}{group.name}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.list.map((activity) => (
                <article key={activity.title} className="group relative flex flex-col rounded-lg border border-border bg-card/50 p-5 pb-3 hover:border-primary hover:bg-card transition-colors duration-300">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-lg text-foreground group-hover:text-primary transition-colors"><CardLink href={activity.link} label={`${activity.title}, ${activity.linkText}`}>{activity.title}</CardLink></h4>
                    {SIGNS[activity.organization] && <span aria-hidden="true" className="flex shrink-0 gap-1.5">{SIGNS[activity.organization]}</span>}
                  </div>
                  <p className="text-sm text-primary mt-1">{activity.role}{activity.organization !== 'I Code Guru' && ` ${/,$/.test(activity.role) ? '' : 'at '}${activity.organization}`}</p>
                  <p className="text-sm text-muted-foreground mt-2">{activity.duration}. {activity.impact}.</p>
                  <p className="text-sm text-muted-foreground mt-1">{activity.topics.join(' · ')}</p>
                  <div className="mt-auto pt-2 flex flex-wrap gap-x-5">
                    <a href={activity.link} target="_blank" rel="noopener noreferrer" className={link}><Where href={activity.link} />{activity.linkText}</a>
                    {activity.second && <a href={activity.second.href} target="_blank" rel="noopener noreferrer" className={link}>{activity.second.text}</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        <RecordedClasses />

        <h3 className="sub mb-6">One to One, and Volunteer Work</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: 'Mentoring on Topmate', logo: topmateLogo, role: 'Top 0.1% mentor, 281 bookings, rated 4.9 of 5', text: 'You bring the question, we solve it together: Kaggle, careers, hackathons and interviews.', label: 'Book a session', href: 'https://topmate.io/ibrahim_qasmi' },
            { title: 'DataKind, Financial Inclusion DataKit', logo: dataKindLogo, role: 'Data science volunteer, March and April 2025', text: 'I analysed data about economic opportunity, to help bring financial services to people who are left out.', label: 'Certificate', href: '/certificates/datakind.jpg' },
          ].map(b => (
            <article key={b.title} className="group relative flex flex-col rounded-lg border border-border bg-card/50 p-5 pb-3 hover:border-primary hover:bg-card">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-lg text-foreground group-hover:text-primary transition-colors"><CardLink href={b.href} label={`${b.title}, ${b.label}`}>{b.title}</CardLink></h4>
                <img src={b.logo} alt="" className={`${badge} shrink-0`} />
              </div>
              <p className="text-sm text-primary mt-1">{b.role}</p>
              <p className="text-sm text-muted-foreground mt-2">{b.text}</p>
              <p className="mt-auto pt-2 flex items-center min-h-[44px] text-sm font-semibold text-primary"><span className="grow-line">{b.label}</span></p>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default MentorshipVolunteering;