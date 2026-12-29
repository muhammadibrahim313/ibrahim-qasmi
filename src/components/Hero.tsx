import { ArrowRight } from 'lucide-react';
import profileImage from '@/assets/profile-image.png';
const Hero = () => {
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-x-clip pt-16 sm:pt-6 pb-16">
      {/* Content */}
      <div className="relative z-10 container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Text Content (60%) */}
          <div className="lg:col-span-3 space-y-8">
            <h1 className="hero-line text-foreground fade-in"><b>Ibrahim Qasmi</b> solves real problems with AI, and teaches what he learns.</h1>
            <div className="hero-thin text-foreground/80 slide-up">
              <p>Youngest 3× Kaggle Grandmaster, <a href="#kaggle-journey">#1 in Datasets <ArrowRight className="h-5 w-5" /></a></p>
              <p>7× hackathon winner and Top 0.1% mentor on Topmate</p>
              <p className="mt-6 flex flex-wrap gap-x-10 gap-y-2">
                <a href="https://topmate.io/ibrahim_qasmi" target="_blank" rel="noopener noreferrer">Book a session <ArrowRight className="h-5 w-5" /></a>
                <a href="#contact">Get in touch <ArrowRight className="h-5 w-5" /></a>
              </p>
            </div>
          </div>

          {/* Right Column - Profile Image (40%) */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end order-first lg:order-last">
            <img src={profileImage} alt="Muhammad Ibrahim Qasmi" className="w-56 sm:w-72 lg:w-96 aspect-square object-cover rounded-2xl" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Positioned Lower */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center opacity-80 hover:opacity-100 transition-opacity">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>;
};
export default Hero;