import { useEffect } from 'react';
import Bar from '@/site/Bar';
import Contact from '@/site/Contact';
import Contests from '@/site/Contests';
import Dots from '@/site/Dots';
import Hero from '@/site/Hero';
import Kinds from '@/site/Kinds';
import Months from '@/site/Months';
import News from '@/site/News';
import Projects from '@/site/Projects';
import Reading from '@/site/Reading';
import Teaching from '@/site/Teaching';
import Words from '@/site/Words';
import World from '@/site/World';

/** Links from before the new design still lead to the right section. */
const OLD: Record<string, string> = { home: 'top', about: 'top', achievements: 'contests', hackathons: 'contests', 'competitive-programming': 'contests', 'kaggle-competitions': 'contests', 'kaggle-journey': 'work', skills: 'work', experience: 'work', education: 'work', mentorship: 'teaching', 'community-leadership': 'teaching', publications: 'research', blogs: 'writing', testimonials: 'words', recommendations: 'words' };

const Index = () => {
  useEffect(() => { const to = OLD[location.hash.slice(1)]; if (to) { history.replaceState(null, '', '#' + to); document.getElementById(to)?.scrollIntoView(); } }, []);
  return (
    <Dots>
      <a className="skip" href="#main">Skip to content</a>
      <Bar home />
      <main id="main">
        <Hero />
        <News />
        <Kinds />
        <Contests />
        <Projects />
        <Teaching />
        <Words />
        <Reading />
        <World />
        <Months />
        <Contact />
      </main>
    </Dots>
  );
};
export default Index;
