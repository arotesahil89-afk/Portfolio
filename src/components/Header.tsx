import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onScrollToSection, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  const navItems = [
    { id: 'work', label: 'WORK' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'about', label: 'ABOUT ME' },
    { id: 'contact', label: 'CONTACT' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show/hide based on scroll direction
      if (currentScrollY > 300) {
        if (currentScrollY > lastScrollY.current + 5) {
          setIsHidden(true);
        } else if (currentScrollY < lastScrollY.current - 5) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }

      setIsScrolled(currentScrollY > 80);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    onScrollToSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{
          y: isHidden ? -100 : 0,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-4 left-0 w-full z-50 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div
            id="nav-container"
            className={`flex items-center justify-between rounded-2xl py-3 px-6 transition-all duration-500 ${
              isScrolled
                ? 'bg-[#0B1220]/85 backdrop-blur-2xl border border-white/[0.08] shadow-2xl shadow-black/40'
                : 'bg-transparent border border-transparent'
            }`}
          >
            {/* Brand Logo & Name */}
            <button
              id="logo-button"
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-3 group text-left text-white"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#E76A3C] to-[#FF8A4C] rounded-lg flex items-center justify-center font-display font-bold text-white text-lg tracking-wider transition-all duration-300 md:group-hover:scale-110 md:group-hover:rotate-3 shadow-md">
                SA
              </div>
              <span className="font-display font-bold text-white text-sm tracking-widest hidden sm:inline-block">
                DESIGN BY <span className="text-[#E76A3C] group-hover:text-[#FF8A4C] transition-colors duration-300">SAHIL AROTE</span>
              </span>
              <span className="font-display font-bold text-white text-sm tracking-widest sm:hidden">
                SAHIL
              </span>
            </button>

            {/* Center Navigation — Desktop */}
            <nav id="navbar-links" className="hidden md:flex items-center gap-1 text-xs font-display font-medium tracking-widest text-[#A8AFB8]/60">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <div key={item.id} className="flex items-center gap-1">
                    {index > 0 && <span className="text-white/10 select-none mx-2">/</span>}
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`relative py-2 px-3 rounded-lg transition-all duration-300 uppercase ${
                        isActive
                          ? 'text-[#FF8A4C] font-bold'
                          : 'hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-indicator"
                          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#E76A3C] rounded-full shadow-[0_0_8px_#E76A3C]"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  </div>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Hire Me — Desktop */}
              <button
                onClick={() => handleNavClick('contact')}
                id="hire-me-button"
                className="hidden md:flex px-5 py-2.5 rounded-xl text-xs font-display font-medium tracking-widest text-[#FF8A4C] border border-[#E76A3C]/40 hover:bg-gradient-to-r hover:from-[#E76A3C] hover:to-[#FF8A4C] hover:text-white hover:border-transparent transition-all duration-300 items-center gap-2 group ripple-button shadow-[0_0_15px_rgba(231,106,60,0.15)]"
              >
                <span>HIRE ME</span>
                <motion.span
                  animate={{ y: [0, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </motion.span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.05] transition-all"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0B1220]/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            <nav className="flex flex-col items-center gap-2">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: index * 0.08, duration: 0.3 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNavClick(item.id);
                    }}
                    className={`text-2xl font-display font-bold tracking-widest uppercase py-3 px-8 rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'text-[#FF8A4C] bg-[#E76A3C]/10 border border-[#E76A3C]/20'
                        : 'text-[#A8AFB8] hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}

              {/* Mobile Hire Me */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: navItems.length * 0.08, duration: 0.3 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNavClick('contact');
                }}
                className="mt-6 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] text-white font-display font-bold text-sm tracking-widest flex items-center gap-3 shadow-[0_0_20px_rgba(231,106,60,0.3)]"
              >
                HIRE ME
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
