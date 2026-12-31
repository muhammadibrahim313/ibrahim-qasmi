import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const primaryNavItems = [{
    id: 'home',
    label: 'Home'
  }, {
    id: 'about',
    label: 'About'
  }, {
    id: 'skills',
    label: 'Skills'
  }, {
    id: 'projects',
    label: 'Projects'
  }];
  const secondaryNavItems = [{
    id: 'kaggle-journey',
    label: 'Kaggle Journey'
  }, {
    id: 'kaggle-site',
    label: 'Kaggle Gallery'
  }, {
    id: 'blogs',
    label: 'Blog & Articles'
  }, {
    id: 'competitive-programming',
    label: 'Competitive Programming'
  }, {
    id: 'kaggle-competitions',
    label: 'Kaggle Competitions'
  }, {
    id: 'mentorship',
    label: 'Mentorship & Volunteering'
  }, {
    id: 'community-leadership',
    label: 'Community Leadership'
  }, {
    id: 'publications',
    label: 'Publications'
  }, {
    id: 'testimonials',
    label: 'Testimonials'
  }, {
    id: 'experience',
    label: 'Professional Experience'
  }, {
    id: 'contact',
    label: 'Get in Touch'
  }];
  const allNavItems = [...primaryNavItems, ...secondaryNavItems];
  useEffect(() => {
    const handleScroll = () => {
      const sections = allNavItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(allNavItems[i].id);
          break;
        }
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      const navbar = document.getElementById('expandable-navbar');
      const target = event.target as Node;
      
      // Only close if clicking completely outside the navbar
      if (navbar && !navbar.contains(target)) {
        // Use a small delay for smoother transition
        setTimeout(() => {
          setIsExpanded(false);
          setIsDropdownOpen(false);
        }, 150);
      }
    };
    
    // The menu stays open after a choice. It goes away when somebody moves on in the page
    let moved = 0;
    const handleMove = (event: Event) => {
      if (document.getElementById('expandable-navbar')?.contains(event.target as Node)) return;
      moved += event instanceof WheelEvent ? Math.abs(event.deltaY) : 12;
      if (moved < 120) return;
      moved = 0;
      setIsExpanded(false);
      setIsDropdownOpen(false);
    };
    const handleStart = () => { moved = 0; };
    
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsExpanded(false);
        setIsDropdownOpen(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('wheel', handleMove, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });
    document.addEventListener('pointerdown', handleStart);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('wheel', handleMove);
      window.removeEventListener('touchmove', handleMove);
      document.removeEventListener('pointerdown', handleStart);
    };
  }, []);
  const handleNavbarMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      setIsExpanded(true);
    }
  };
  const handleNavbarClick = () => {
    if (window.innerWidth < 1024) {
      setIsExpanded(true);
    }
  };
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Gliding through half of the page is slow and stutters. From far away: jump near, then glide the rest
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const way = element.getBoundingClientRect().top, near = window.innerHeight * 0.9;
      if (!calm && Math.abs(way) > window.innerHeight * 2.5) {
        window.scrollTo({ top: window.scrollY + way - Math.sign(way) * near, behavior: 'instant' });
        document.getElementById('main-content')?.animate({ opacity: [0, 1] }, { duration: 450, easing: 'ease-out' });
      }
      element.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    }
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  };
  return <>
      <a href="#main-content" className="skip-link" onFocus={e => e.currentTarget.focus()}>
        Skip to Content
      </a>
      
      <nav id="expandable-navbar" className="fixed top-6 left-1/2 transform -translate-x-1/2 z-40" onMouseEnter={handleNavbarMouseEnter} onClick={handleNavbarClick}>
        <div className={`
            glass menu relative ${isExpanded ? 'wide' : ''}`}>
          {/* Collapsed State - Logo Only */}
          {!isExpanded && <div className="menu-name flex items-center justify-center h-14">
              <button onClick={e => {
            e.stopPropagation();
            setIsExpanded(true);
          }} className="h-full w-full text-lg lg:text-xl font-bold text-primary hover:text-primary/80 transition-colors" aria-label="Ibrahim Qasmi, open the menu" aria-expanded={false}>
                <span className="hidden sm:inline">Ibrahim Qasmi</span>
                <span className="sm:hidden">IQ</span>
              </button>
            </div>}

          {/* Expanded State - Full Navigation */}
          {isExpanded && <div className="menu-in">
              <div className="flex items-center justify-between h-16 px-6">
                <button onClick={e => {
              e.stopPropagation();
              scrollToSection('home');
            }} aria-label="Go to top" style={{
              animation: 'slideInLeft 0.4s cubic-bezier(.22,1,.36,1) 0.06s both'
            }} className="font-bold text-primary hover:text-primary/80 transition-colors text-3xl">MIQ
            </button>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-1 relative">
                  {primaryNavItems.map((item, index) => <button key={item.id} onClick={e => {
                e.stopPropagation();
                scrollToSection(item.id);
              }} className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${activeSection === item.id ? 'text-primary bg-primary/10' : 'text-foreground hover:text-primary hover:bg-primary/5'}`} aria-label={`Navigate to ${item.label} section`} style={{
                animation: `slideInRight 0.4s cubic-bezier(.22,1,.36,1) ${0.08 + index * 0.03}s both`
              }}>
                      {item.label}
                    </button>)}
                  
                  <a href="/services" onClick={e => e.stopPropagation()} className="px-3 py-2 text-sm font-medium rounded-md text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200" style={{ animation: 'slideInRight 0.4s cubic-bezier(.22,1,.36,1) 0.2s both' }}>Services</a>

                  {/* More dropdown */}
                  <div className="relative">
                    <button id="nav-more-button" onClick={e => {
                  e.stopPropagation();
                  setIsDropdownOpen(!isDropdownOpen);
                }} className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200" aria-label="More navigation options" aria-expanded={isDropdownOpen} style={{
                  animation: `slideInRight 0.4s cubic-bezier(.22,1,.36,1) 0.2s both`
                }}>
                      More
                      <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isDropdownOpen && <div id="nav-dropdown" className="absolute right-0 top-12 w-60 glass-list rounded-xl animate-in fade-in-0 slide-in-from-top-2 duration-300">
                        <div className="py-2 space-y-1">
                          {secondaryNavItems.map((item, index) => <button key={item.id} onClick={e => {
                      e.stopPropagation();
                      scrollToSection(item.id);
                    }} className={`w-full text-left px-5 py-2 text-sm font-medium transition-all duration-200 hover:text-primary hover:bg-primary/5 ${activeSection === item.id ? 'text-primary bg-primary/10' : 'text-foreground'}`} aria-label={`Navigate to ${item.label} section`} style={{
                      animation: `fadeInUp 0.3s cubic-bezier(.22,1,.36,1) ${index * 0.018}s both`
                    }}>
                              {item.label}
                            </button>)}
                        </div>
                      </div>}
                  </div>
                </div>

                {/* Mobile Menu Items */}
                <div className="lg:hidden flex flex-wrap items-center gap-2 max-w-xs">
                  {primaryNavItems.slice(0, 2).map((item, index) => <button key={item.id} onClick={e => {
                e.stopPropagation();
                scrollToSection(item.id);
              }} className={`px-2 py-1 text-xs font-medium rounded transition-all duration-200 ${activeSection === item.id ? 'text-primary bg-primary/10' : 'text-foreground hover:text-primary hover:bg-primary/5'}`} aria-label={`Navigate to ${item.label} section`} style={{
                animation: `slideInRight 0.4s cubic-bezier(.22,1,.36,1) ${0.08 + index * 0.03}s both`
              }}>
                      {item.label}
                    </button>)}
                  <a href="/services" onClick={e => e.stopPropagation()} className="px-2 py-1 text-xs font-medium rounded text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200" style={{ animation: 'slideInRight 0.4s cubic-bezier(.22,1,.36,1) 0.2s both' }}>Services</a>
                  <button onClick={e => {
                e.stopPropagation();
                setIsDropdownOpen(!isDropdownOpen);
              }} className="px-2 py-1 text-xs font-medium rounded text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200" style={{
                animation: `slideInRight 0.4s cubic-bezier(.22,1,.36,1) 0.2s both`
              }}>
                    More
                  </button>
                </div>
              </div>

              {/* Mobile Dropdown */}
              {isDropdownOpen && <div className="lg:hidden border-t border-foreground/10">
                  <div className="py-4 px-6 space-y-1 max-h-60 overflow-y-auto">
                    {[...primaryNavItems.slice(2), ...secondaryNavItems].map((item, index) => <button key={item.id} onClick={e => {
                e.stopPropagation();
                scrollToSection(item.id);
                setIsDropdownOpen(false);
              }} className={`w-full text-left px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${activeSection === item.id ? 'text-primary bg-primary/10' : 'text-foreground hover:text-primary hover:bg-primary/5'}`} aria-label={`Navigate to ${item.label} section`} style={{
                animation: `fadeInUp 0.3s cubic-bezier(.22,1,.36,1) ${index * 0.018}s both`
              }}>
                        {item.label}
                      </button>)}
                  </div>
                </div>}
            </div>}
        </div>
      </nav>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .skip-link {
          position: absolute;
          top: -40px;
          left: 6px;
          background: hsl(var(--primary));
          color: hsl(var(--primary-foreground));
          padding: 8px;
          border-radius: 4px;
          text-decoration: none;
          z-index: 100;
          transition: top 0.3s;
        }

        .skip-link:focus {
          top: 6px;
        }
      `}</style>
    </>;
};
export default Navigation;