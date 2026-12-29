import { ArrowRight } from 'lucide-react';
import AnimatedGridBackground from './AnimatedGridBackground';
import profileImage from '@/assets/profile-image.png';
const Hero = () => {
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-6 pb-16">
      {/* Animated Grid Background */}
      <AnimatedGridBackground />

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
            <div className="relative group">
              {/* Connecting Particles */}
              <div className="absolute -left-20 top-1/2 transform -translate-y-1/2 hidden lg:block">
                <div className="flex space-x-4">
                  {Array.from({
                  length: 5
                }).map((_, i) => <div key={i} className="w-2 h-2 bg-primary/30 rounded-full animate-pulse" style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: '2s'
                }} />)}
                </div>
              </div>

              {/* Image Container with Effects */}
              <div className="relative">
                {/* Backdrop Blur */}
                <div className="absolute inset-0 bg-primary/5 backdrop-blur-sm rounded-3xl transform rotate-3 scale-105" />
                
                {/* Gradient Border Frame */}
                <div className="relative p-1 rounded-3xl bg-gradient-to-r from-primary via-accent to-primary animate-pulse">
                  <div className="bg-background/10 backdrop-blur-md rounded-3xl p-2">
                    <img src={profileImage} alt="Muhammad Ibrahim Qasmi - AI Engineer" className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-80 lg:h-80 object-cover rounded-2xl transition-all duration-500 group-hover:scale-105" style={{
                    animation: 'float 6s ease-in-out infinite',
                    filter: 'drop-shadow(0 20px 40px rgba(8, 145, 178, 0.3))'
                  }} loading="lazy" onError={e => {
                    e.currentTarget.style.display = 'none';
                  }} />
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-xl group-hover:blur-2xl transition-all duration-500 -z-10" />
                
                {/* Floating Geometric Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 border-2 border-primary/50 rounded-full animate-spin" style={{
                animationDuration: '8s'
              }} />
                <div className="absolute -bottom-6 -left-6 w-6 h-6 bg-primary/30 rounded-full animate-bounce" style={{
                animationDelay: '1s'
              }} />
              </div>
            </div>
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