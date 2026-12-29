import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import KaggleGallery from '@/components/KaggleGallery';
import StudentNotes from '@/components/StudentNotes';
import Contact from '@/components/Contact';
import SocialLinks from '@/components/SocialLinks';
import Blogs from '@/components/Blogs';
import Testimonials from '@/components/Testimonials';
import Recommendations from '@/components/Recommendations';
import Experience from '@/components/Experience';
import News from '@/components/News';
import Achievements from '@/components/Achievements';
import Education from '@/components/Education';
import MentorshipVolunteering from '@/components/MentorshipVolunteering';
import CommunityLeadership from '@/components/CommunityLeadership';
import Publications from '@/components/Publications';
import ImageViewer from '@/components/ImageViewer';
import ModeSwitch from '@/components/ModeSwitch';
import { LOGOS } from '@/data/logos';
import ScrollToTop from '@/components/ScrollToTop';


const PROFILES = [
  ['GitHub', 'https://github.com/muhammadibrahim313'],
  ['LinkedIn', 'https://www.linkedin.com/in/ibrahimqasmi313/'],
  ['Kaggle', 'https://kaggle.ibrahimqasmi.com/'],
  ['Google Scholar', 'https://scholar.google.com/citations?user=vo4psiEAAAAJ'],
  ['ORCID', 'https://orcid.org/0009-0006-5392-0873'],
  ['Hugging Face', 'https://huggingface.co/Ibrahim313'],
  ['Linktree', 'https://linktr.ee/ibrahim_qasmi'],
  ['YouTube', 'https://www.youtube.com/@Btajicrew'],
  ['Facebook', 'https://web.facebook.com/profile.php?id=61560872765839'],
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <SocialLinks />
      <ScrollToTop />
      <ModeSwitch />
      <ImageViewer />
      
      <main id="main-content" className="pt-20">
        <div id="home"><Hero /></div>
        <div id="about"><About /></div>
        <News />
        <Achievements />
        <div id="skills"><Skills /></div>
        <div id="projects"><Projects /></div>
        <KaggleGallery />
        
        <div id="experience"><Experience /></div>
        <div id="mentorship"><MentorshipVolunteering /></div>
        <StudentNotes />
        <div id="community-leadership"><CommunityLeadership /></div>
        <div id="publications"><Publications /></div>
        <Recommendations />
        <div id="blogs"><Blogs /></div>
        <Education />
        <div id="testimonials"><Testimonials /></div>

        <div id="contact"><Contact /></div>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8 sm:py-12 mb-14 lg:mb-0">
        <div className="container-custom max-w-4xl mx-auto px-4">
          <div className="text-center space-y-6">
            {/* Profiles */}
            <nav aria-label="Profiles" className="flex flex-wrap justify-center gap-x-6 text-muted-foreground">
              {PROFILES.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] hover:text-primary hover:underline underline-offset-4"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0"><path d={LOGOS[name]} /></svg>{name}</a>
              ))}
            </nav>
            
            {/* Copyright */}
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Muhammad Ibrahim Qasmi. All rights reserved.
            </p>
            
            {/* Tagline */}
            <p className="text-muted-foreground text-sm">
              AI Engineer & 3× Kaggle Grandmaster | 7× Hackathon Winner
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
