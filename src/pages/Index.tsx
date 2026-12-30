import { useEffect } from 'react';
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
import Names from '@/components/Names';
import ServicesBand from '@/components/ServicesBand';
import CommunityLeadership from '@/components/CommunityLeadership';
import Publications from '@/components/Publications';
import ImageViewer from '@/components/ImageViewer';
import ModeSwitch from '@/components/ModeSwitch';
import { BRAND, LOGOS, WHITE_INSIDE } from '@/data/logos';
import { CardClicks } from '@/components/CardLink';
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
  ['Medium', 'https://medium.com/@ibrahim313'],
  ['Devpost', 'https://devpost.com/oppoibrahim23'],
  ['LeetCode', 'https://leetcode.com/u/Muhammad_Ibrahim_Qasmi/'],
  ['X', 'https://x.com/ibrahim_qasmi92'],
  ['Facebook', 'https://web.facebook.com/profile.php?id=61560872765839'],
];

const Index = () => {
  // The page is drawn by React, so a link such as /#mentorship has to be followed once the section exists
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    go();
    if (document.readyState === 'complete') return;
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <SocialLinks />
      <ScrollToTop />
      <ModeSwitch />
      <ImageViewer />
      <CardClicks />
      
      <main id="main-content" className="pt-20">
        <Hero />
        <About />
        <Names />
        <News />
        <Achievements />
        <Skills />
        <Projects />
        <KaggleGallery />
        
        <Experience />
        <ServicesBand />
        <MentorshipVolunteering />
        <StudentNotes />
        <CommunityLeadership />
        <Publications />
        <Blogs />
        <Education />
        <Recommendations />
        <Testimonials />

        <Contact />
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8 sm:py-12 mb-14 lg:mb-0">
        <div className="container-custom max-w-4xl mx-auto px-4">
          <div className="text-center space-y-6">
            {/* Profiles */}
            <nav aria-label="Profiles" className="grid grid-cols-2 pl-6 sm:pl-0 sm:flex sm:flex-wrap sm:justify-center gap-x-7 text-foreground">
              {PROFILES.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[44px] hover:text-primary hover:underline underline-offset-4"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6 shrink-0" style={{ color: BRAND[name] }}>{WHITE_INSIDE.includes(name) && <circle cx="12" cy="12" r={name === 'YouTube' ? 6 : 10.5} fill="#fff" />}<path d={LOGOS[name]} /></svg>{name}</a>
              ))}
            </nav>
            
            {/* Copyright */}
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Muhammad Ibrahim Qasmi. All rights reserved.
            </p>
            
            {/* Tagline */}
            <p className="text-muted-foreground text-sm">
              Data Scientist & 3× Kaggle Grandmaster | 7× Hackathon Winner
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
