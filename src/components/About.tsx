import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Sparkles, Terminal, Award, HelpCircle } from 'lucide-react';

export default function About() {
  return (
    <section 
      id="about" 
      className="py-24 px-4 sm:px-6 md:px-12 bg-[#0F0F0F] text-white border-t border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="space-y-2">
            <span className="font-mono text-xs tracking-widest text-[#BCFF00] uppercase block">
              // PROFILE IN FOCUS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
              Who is Sahil Arote?
            </h2>
          </div>
          <div className="max-w-md text-white/50 font-display text-sm leading-relaxed">
            Integrating engineering integrity with flawless aesthetic interfaces. Dedicated to creating high-performance tools for web users worldwide.
          </div>
        </div>

        {/* Bento Board Layout */}
        <div id="about-bento-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Biography Block (8/12 spanning desktop) */}
          <motion.div 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-8 bg-[#161616] p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col justify-between space-y-8 shadow-xl group"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#BCFF00] text-black flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white uppercase">
                Philosophy: Build with absolute intent
              </h3>
              <p className="text-white/80 font-sans text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.about}
              </p>
              <p className="text-white/50 font-sans text-sm sm:text-base leading-relaxed">
                I believe that modern website interactions shouldn&apos;t just communicate information; they should respond physically to the visitor. Smooth frame rates, cohesive design languages, and structured information models turn digital interactions into memorable brand stories.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap gap-3">
              <span className="px-3.5 py-1.5 bg-[#0A0A0A] border border-white/10 rounded-full text-xs font-mono text-white/70 hover:border-[#BCFF00] transition-colors shadow-sm">
                #PixelPrecision
              </span>
              <span className="px-3.5 py-1.5 bg-[#0A0A0A] border border-white/10 rounded-full text-xs font-mono text-white/70 hover:border-[#BCFF00] transition-colors shadow-sm">
                #ResponsiveArchitecture
              </span>
              <span className="px-3.5 py-1.5 bg-[#0A0A0A] border border-white/10 rounded-full text-xs font-mono text-white/70 hover:border-[#BCFF00] transition-colors shadow-sm">
                #FullStackCraft
              </span>
            </div>
          </motion.div>

          {/* Quick Metrics Column (4/12 spanning desktop) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.03, borderColor: '#BCFF00' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-[#0A0A0A] text-white p-6 rounded-2xl flex flex-col justify-between h-40 sm:h-44 shadow-lg border border-white/10"
              >
                <div className="text-white/40 font-mono text-[10px] tracking-wider uppercase">
                  {stat.label}
                </div>
                <div className="font-mono text-3xl sm:text-4xl font-extrabold tracking-tight text-[#BCFF00] leading-none">
                  {stat.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Highlights Block (full horizontal scale) */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="lg:col-span-12 bg-[#121212] text-white p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xl"
          >
            <div className="space-y-3 block">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#BCFF00] font-mono" />
                <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                  Active Stack Deployment
                </span>
              </div>
              <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight uppercase text-white">
                Interested in shipping a high fidelity workspace?
              </h4>
              <p className="text-white/50 text-sm max-w-2xl leading-relaxed">
                I assist design studios, remote startups, and product innovators build fast React modules, interactive layouts, and solid APIs. All source codes are written in TypeScript with maximum durability.
              </p>
            </div>

            <a
              href="#contact"
              className="px-6 py-3.5 bg-[#BCFF00] text-black rounded-xl font-display font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-white transition-colors duration-300 shadow-md self-stretch md:self-auto text-center"
            >
              INITIATE PROJECT
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
