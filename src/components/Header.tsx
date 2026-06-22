import { motion } from 'motion/react';
import { Mail, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onScrollToSection, activeSection }: HeaderProps) {
  const navItems = [
    { id: 'work', label: 'WORK' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'about', label: 'ABOUT ME' },
    { id: 'contact', label: 'CONTACT' }
  ];

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-4 left-0 w-full z-50 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div id="nav-container" className="flex items-center justify-between bg-[#0F0F0F]/90 backdrop-blur-md border border-white/10 rounded-2xl py-3 px-6 shadow-xl transition-all">
          {/* Brand Logo & Name */}
          <button 
            id="logo-button"
            onClick={() => onScrollToSection('hero')}
            className="flex items-center gap-3 group text-left cursor-pointer text-white"
          >
            <div className="w-9 h-9 bg-[#BCFF00] rounded-lg flex items-center justify-center font-display font-bold text-black text-lg tracking-wider transition-all duration-300 md:group-hover:scale-105">
              SA
            </div>
            <span className="font-display font-bold text-white text-sm tracking-widest hidden sm:inline-block">
              DESIGN BY <span className="text-[#BCFF00] group-hover:text-white transition-colors">SAHIL AROTE</span>
            </span>
            <span className="font-display font-bold text-white text-sm tracking-widest sm:hidden">
              SAHIL
            </span>
          </button>

          {/* Center Navigation Actions */}
          <nav id="navbar-links" className="hidden md:flex items-center gap-4 text-xs font-display font-medium tracking-widest text-white/50">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <div key={item.id} className="flex items-center gap-4">
                  {index > 0 && <span className="text-white/10 select-none">/</span>}
                  <button
                    onClick={() => onScrollToSection(item.id)}
                    className={`relative py-1 cursor-pointer transition-all uppercase duration-300 hover:text-[#BCFF00] ${
                      isActive ? 'text-[#BCFF00] font-bold' : ''
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span 
                        layoutId="active-dot" 
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#BCFF00] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right Action Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onScrollToSection('contact')}
              id="hire-me-button"
              className="px-5 py-2 rounded-xl text-xs font-display font-medium tracking-widest text-[#BCFF00] border border-[#BCFF00]/80 hover:bg-[#BCFF00] hover:text-black transition-all duration-300 cursor-pointer flex items-center gap-2 group shadow-sm hover:shadow-md"
            >
              <span>HIRE ME</span>
              <motion.span
                animate={{ y: [0, -1, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              >
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.span>
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
