import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onScrollToNext: () => void;
}

export default function Hero({ onScrollToNext }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] sm:min-h-screen bg-[#0A0A0A] text-white pt-28 pb-16 px-4 sm:px-6 md:px-12 flex flex-col justify-between overflow-hidden"
    >
      {/* Absolute Decorative SVG Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="150" r="180" stroke="white" strokeWidth="1" className="opacity-10" />
          <circle cx="1200" cy="700" r="350" stroke="#BCFF00" strokeWidth="1" className="opacity-20" />
          <path d="M-100,450 C300,550 700,200 1540,500" stroke="white" strokeWidth="1" className="opacity-10" />
        </svg>
      </div>

      {/* Top Floating Content Indicators */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start pt-8 sm:pt-12">
        {/* Left Hand Text Info */}
        <motion.div 
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="space-y-3 mt-4 sm:mt-0"
        >
          <div className="inline-block px-3 py-1 border border-[#BCFF00] text-[#BCFF00] text-[10px] uppercase tracking-[0.22em] font-bold">
            PORTFOLIO 2026
          </div>
          <span className="block font-display text-lg sm:text-xl md:text-2xl font-light tracking-wide italic text-white/60">
            Freelance
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Designer &amp; Developer
          </h1>
        </motion.div>
      </div>

      {/* Extreme Giant Backdrop Typography Section & Center Portrait Overlap */}
      <div className="relative w-full max-w-7xl mx-auto flex-grow flex items-center justify-center my-6 md:my-0 z-0 select-none">
        {/* Background Giant Text block */}
        <div className="absolute w-full flex items-center justify-center pointer-events-none z-0 overflow-hidden">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="font-display font-black text-white/[0.04] text-[16vw] leading-none tracking-tighter uppercase select-none w-full text-center truncate whitespace-nowrap flex justify-center text-stroke-white"
          >
            SAHIL AROTE
          </motion.div>
        </div>

        {/* Foreground Portrait Overlap */}
        <motion.div 
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="relative z-10 w-64 sm:w-80 md:w-[26rem] h-80 sm:h-[26rem] md:h-[32rem] overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl border-4 border-[#BCFF00]/40 md:hover:scale-[1.02] transition-transform duration-500 cursor-pointer group"
        >
          <img 
            src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&h=1000&w=750&q=80"
            alt="Sahil Arote Portfolio Portrait" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 group-hover:scale-100"
          />
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
      </div>

      {/* Bottom Information Bar */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-end">
        {/* Short philosophy widget */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="hidden md:block max-w-xs text-left"
        >
          <p className="text-[10px] text-white/40 font-mono tracking-widest leading-relaxed uppercase">
            // SPECIALIZING IN EMBEDDED MOTION, BENTO LAYOUTS, AND COGNITIVE DESIGN PATTERNS.
          </p>
        </motion.div>

        {/* Animated Bouncing Scroll Trigger at bottom right */}
        <motion.button 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          onClick={onScrollToNext}
          className="ml-auto flex flex-col items-center gap-2 group cursor-pointer text-right"
        >
          <span className="font-display font-medium text-xs sm:text-sm tracking-widest text-[#BCFF00]/90 group-hover:text-white transition-colors">
            SCROLL DOWN
          </span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-10 h-10 rounded-full border border-white/20 group-hover:border-[#BCFF00] flex items-center justify-center transition-colors shadow-sm bg-[#161616]/45"
          >
            <ArrowDown className="w-4 h-4 text-[#BCFF00] group-hover:text-white transition-colors" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
