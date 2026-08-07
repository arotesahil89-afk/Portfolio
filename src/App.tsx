import { useState, useEffect, type ReactNode } from 'react';
import Header from './components/Header';
import CinematicHero from './components/CinematicHero';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import InquiriesHub from './components/InquiriesHub';
import { useImageSequence } from './hooks/useImageSequence';
import { PERSONAL_INFO } from './data/portfolioData';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, ArrowUp, Mail, Heart } from 'lucide-react';

// Section reveal animation wrapper
const SectionReveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showInquiriesHub, setShowInquiriesHub] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Image sequence preloader
  const { frames, isLoaded, progress } = useImageSequence({
    basePath: '/sequence/',
    prefix: 'ezgif-frame-',
    extension: 'png',
    startIndex: 1,
    endIndex: 50,
    padLength: 3
  });

  // Monitor scrolling to highlight correct nav link
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      const sections = ['hero', 'about', 'work', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;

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

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop;
      window.scrollTo({
        top: offsetTop - 40,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#0B1220] text-[#F5F5F5] min-h-screen font-sans flex flex-col justify-between">
      {/* Custom Cursor — desktop only */}
      <CustomCursor />

      {/* Loading Screen */}
      <LoadingScreen progress={progress} isLoaded={isLoaded} />

      {/* Header */}
      <Header
        activeSection={activeSection}
        onScrollToSection={scrollToSection}
      />

      <main className="w-full">
        {/* Cinematic Scroll Hero */}
        <CinematicHero frames={frames} />

        {/* Content Sections */}
        <SectionReveal>
          <About />
        </SectionReveal>

        <SectionReveal>
          <Projects />
        </SectionReveal>

        <SectionReveal>
          <Skills />
        </SectionReveal>

        <SectionReveal>
          <Contact onToggleInquiriesHub={() => setShowInquiriesHub(true)} />
        </SectionReveal>
      </main>

      {/* Premium Footer */}
      <footer className="bg-[#0B1220] text-white py-16 px-4 sm:px-6 md:px-12 relative border-t border-white/[0.06]">
        {/* Gradient separator */}
        <div className="gradient-separator mb-12" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Trademark */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-[#E76A3C] to-[#FF8A4C] text-white rounded-lg flex items-center justify-center font-display font-extrabold text-sm tracking-wider shadow-md">
              SA
            </div>
            <p className="text-xs text-[#A8AFB8]/40 font-mono tracking-wider uppercase">
              &copy; {new Date().getFullYear()} SAHIL AROTE. DESIGNED &amp; ENGINEERED FROM INTEGRITY.
            </p>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-4"
          >
            {[
              { href: PERSONAL_INFO.socials.github, icon: Github, title: 'GitHub Profile' },
              { href: PERSONAL_INFO.socials.linkedin, icon: Linkedin, title: 'LinkedIn Profile' },
              { href: PERSONAL_INFO.socials.twitter, icon: Twitter, title: 'Twitter Profile' },
              { href: `mailto:${PERSONAL_INFO.socials.email}`, icon: Mail, title: 'Send Direct Email' }
            ].map(({ href, icon: Icon, title }) => (
              <motion.a
                key={title}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noreferrer'}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-[#A8AFB8] hover:text-[#FF8A4C] hover:border-[#E76A3C]/40 transition-all duration-300"
                title={title}
                whileHover={{ y: -3, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Credit line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          id="credit-container"
          className="max-w-7xl mx-auto mt-10 pt-8 text-center flex justify-center items-center gap-1.5 text-[10px] text-[#A8AFB8]/30 font-mono tracking-widest uppercase"
        >
          <div className="gradient-separator w-full absolute left-0 right-0" style={{ marginTop: '-2rem' }} />
          <span>COMPILED WITH</span>
          <Heart className="w-3 h-3 text-[#E76A3C] fill-current animate-pulse" />
          <span>IN INDIA</span>
        </motion.div>
      </footer>

      {/* Floating Back to Top */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] hover:from-[#FF8A4C] hover:to-[#E76A3C] text-white transition-all flex items-center justify-center shadow-[0_0_20px_rgba(231,106,60,0.35)] hover:scale-110 z-40"
          title="Scroll to Top"
          whileHover={{ y: -2 }}
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>
      )}

      {/* Inquiries Hub Drawer */}
      <InquiriesHub
        isOpen={showInquiriesHub}
        onClose={() => setShowInquiriesHub(false)}
      />
    </div>
  );
}
