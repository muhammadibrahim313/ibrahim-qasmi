import { THOUGHTS } from '@/data/thoughts';
import { FileText, Coffee, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedGridBackground from './AnimatedGridBackground';
import profileImage from '@/assets/profile-image.png';
const Hero = () => {
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-x-clip pt-16 sm:pt-6 pb-16">
      {/* Animated Grid Background */}
      <AnimatedGridBackground />

      {/* Content */}
      <div className="relative z-10 container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Text Content (60%) */}
          <div className="lg:col-span-3 space-y-8">
            {/* Main Heading */}
            <div className="space-y-4 fade-in">
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-left lg:text-left">
                <span className="block bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent hover:from-primary hover:to-accent transition-all duration-500 ease-out">
                  Muhammad Ibrahim Qasmi
                </span>
              </h1>
              
              <p className="font-playfair text-xl md:text-2xl lg:text-3xl text-muted-foreground font-semibold text-left lg:text-left"><span className="text-foreground">Data Scientist</span> <span className="text-primary">·</span> Youngest 3× Kaggle Grandmaster</p>
            </div>

            {/* Description */}
            <div className="space-y-6 slide-up">
              <p className="font-playfair text-lg leading-relaxed text-muted-foreground/90 text-left lg:text-left tracking-wider">
                Solving real problems with <span className="text-primary font-semibold">AI</span>. Sharing what I learn with students who want to grow in <span className="text-primary font-semibold">data science</span>.
              </p>
              
              <div className="flex flex-wrap gap-3 items-center text-left lg:text-left">
                <a href="#hackathon-wins" className="text-base font-semibold hover:underline underline-offset-4">
                  <span className="text-primary text-lg">7×</span> <span className="text-foreground">Hackathon Winner</span>
                </a>
                <span className="text-muted-foreground">•</span>
                <a href="#kaggle-journey" className="text-base font-semibold hover:underline underline-offset-4">
                  <span className="text-primary text-lg">Rank #1</span> <span className="text-foreground">Globally on Kaggle</span>
                </a>
                <span className="text-muted-foreground">•</span>
                <a href="https://topmate.io/ibrahim_qasmi" target="_blank" rel="noopener noreferrer" className="text-base font-semibold hover:underline underline-offset-4">
                  <span className="text-primary text-lg">Top 0.1%</span> <span className="text-foreground">Topmate Mentor</span>
                </a>
              </div>
              
              <p className="flex items-center gap-2.5 text-base text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary"><MapPin className="h-4 w-4" aria-hidden="true" /></span>
                Sahiwal, Pakistan
              </p>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4 items-start slide-up">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground neon-glow transition-all duration-300 hover:scale-105">
                <a href="https://topmate.io/ibrahim_qasmi/1438919" target="_blank" rel="noopener noreferrer" aria-label="Chai with Ibrahim, book a free 23-minute call on Topmate" title="A free 23-minute call">
                  <Coffee className="mr-2 h-5 w-5" />
                  Chai with Ibrahim
                </a>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 transition-all duration-300">
                <a href="/Ibrahim-Qasmi-CV.pdf" target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-5 w-5" />
                  View my CV
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column - Profile Image (40%) */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative group max-lg:mb-16">
              {/* Image Container with Effects */}
              <div className="relative">
                {/* Backdrop Blur */}
                <div className="absolute inset-0 bg-primary/5 backdrop-blur-sm rounded-3xl transform rotate-3 scale-105" />
                
                {/* Gradient Border Frame */}
                <div className="relative p-1 rounded-3xl bg-gradient-to-r from-primary via-accent to-primary animate-pulse">
                  <div className="bg-background/10 backdrop-blur-md rounded-3xl p-2">
                    <img src={profileImage} alt="Muhammad Ibrahim Qasmi, data scientist" className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-2xl transition-all duration-500 group-hover:scale-105" style={{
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
                {/* The newest thought */}
                <a href="/thoughts" className="group/mind absolute z-10 -bottom-12 sm:-bottom-10 -right-2 sm:-right-6 w-56 sm:w-72 rounded-2xl rounded-tr-sm border border-primary/60 bg-card p-4 text-left shadow-xl transition-transform duration-500 ease-out hover:-translate-y-1">
                  <span className="block text-xs font-semibold text-primary">On my mind</span>
                  <span className="hand mt-0.5 text-xl !leading-snug text-foreground line-clamp-2 group-hover/mind:line-clamp-none">{THOUGHTS[0].t}</span>
                </a>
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