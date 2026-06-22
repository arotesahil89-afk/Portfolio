import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import InquiriesHub from './components/InquiriesHub';
import { PERSONAL_INFO } from './data/portfolioData';
import { Github, Linkedin, Twitter, ArrowUp, Mail, Heart } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showInquiriesHub, setShowInquiriesHub] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scrolling to highlight correct nav link
  useEffect(() => {
    const handleScroll = () => {
      // Show back to top button when scrolled 600px
      if (window.scrollY > 600) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Track sections
      const sections = ['hero', 'about', 'work', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth slide scroll function
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop;
      window.scrollTo({
        top: offsetTop - 40, // Slight offset for floating header margin
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#0A0A0A] text-white selection:bg-[#BCFF00] selection:text-black min-h-screen font-sans flex flex-col justify-between">
      {/* Absolute Header Overlay */}
      <Header 
        activeSection={activeSection} 
        onScrollToSection={scrollToSection} 
      />

      <main className="w-full">
        {/* Hero Landing Stage Section */}
        <Hero onScrollToNext={() => scrollToSection('about')} />

        {/* Biography Block Grid Section */}
        <About />

        {/* Selected Projects Showcase */}
        <Projects />

        {/* Technology Cluster Stack Section */}
        <Skills />

        {/* Contact Submission Box Section */}
        <Contact onToggleInquiriesHub={() => setShowInquiriesHub(true)} />
      </main>

      {/* Global Compact Footer Section */}
      <footer className="bg-[#0A0A0A] text-white py-12 px-4 sm:px-6 md:px-12 border-t border-white/5 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Trademark info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#BCFF00] text-black rounded bg-clip-border flex items-center justify-center font-display font-extrabold text-sm tracking-wider">
              SA
            </div>
            <p className="text-xs text-white/40 font-mono tracking-wider uppercase">
              &copy; {new Date().getFullYear()} SAHIL AROTE. DESIGNED &amp; ENGINEERED FROM INTEGRITY.
            </p>
          </div>

          {/* Social connections shortcuts */}
          <div className="flex items-center gap-5">
            <a 
              href={PERSONAL_INFO.socials.github} 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-full bg-[#161616] hover:bg-[#BCFF00] hover:text-black transition-colors flex items-center justify-center border border-white/10"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={PERSONAL_INFO.socials.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-full bg-[#161616] hover:bg-[#BCFF00] hover:text-black transition-colors flex items-center justify-center border border-white/10"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href={PERSONAL_INFO.socials.twitter} 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-full bg-[#161616] hover:bg-[#BCFF00] hover:text-black transition-colors flex items-center justify-center border border-white/10"
              title="Twitter Profile"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a 
              href={`mailto:${PERSONAL_INFO.socials.email}`} 
              className="w-9 h-9 rounded-full bg-[#161616] hover:bg-[#BCFF00] hover:text-black transition-colors flex items-center justify-center border border-white/10"
              title="Send Direct Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Pure Love Credit line */}
        <div id="credit-container" className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 text-center flex justify-center items-center gap-1.5 text-[10px] text-white/30 font-mono tracking-widest uppercase">
          <span>COMPILED WITH</span>
          <Heart className="w-3 h-3 text-[#BCFF00] fill-current animate-pulse" />
          <span>IN INDIA</span>
        </div>
      </footer>

      {/* Floating Back to Top button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-[#BCFF00] hover:bg-white text-black transition-all flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 z-40"
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Slidable Inquiries Logs Ledger Hub Drawer panel */}
      <InquiriesHub 
        isOpen={showInquiriesHub} 
        onClose={() => setShowInquiriesHub(false)} 
      />
    </div>
  );
}
