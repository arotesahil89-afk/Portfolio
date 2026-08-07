import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS } from '../data/portfolioData';
import { Layers, Database, Compass, Code } from 'lucide-react';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Frontend' | 'Backend' | 'Design' | 'Others'>('All');

  const filteredSkills = selectedCategory === 'All' 
    ? SKILLS 
    : SKILLS.filter(s => s.category === selectedCategory);

  const categories = [
    { id: 'All', label: 'All STACK', icon: Code },
    { id: 'Frontend', label: 'FRONTEND', icon: Layers },
    { id: 'Backend', label: 'BACKEND', icon: Database },
    { id: 'Others', label: 'DB & TOOLS', icon: Compass }
  ];

  return (
    <section 
      id="skills" 
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0B1220] text-[#F5F5F5] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Block Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-3 sm:gap-4">
          <div className="space-y-1.5 sm:space-y-2">
            <span className="font-mono text-[11px] sm:text-xs tracking-widest text-[#E76A3C] uppercase block font-bold">
              // TOOLBOX & EXPERT APPLICATION
            </span>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
              Technical Stack
            </h2>
          </div>
          <div className="max-w-md text-[#A8AFB8] font-display text-xs sm:text-sm leading-relaxed">
            Hands-on technical stack built around Python, JavaScript, Django, Node.js, relational (MySQL/PostgreSQL) and NoSQL (MongoDB) databases, and API development.
          </div>
        </div>

        {/* Category Toggles Panel Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-12">
          {categories.map((cat) => {
            const CatIcon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border text-left flex flex-col justify-between gap-4 sm:gap-6 cursor-pointer duration-300 transition-all ${
                  isSelected 
                    ? 'bg-white/[0.05] backdrop-blur-xl text-white border-[#E76A3C]/50 shadow-[0_0_30px_rgba(231,106,60,0.12)]' 
                    : 'bg-white/[0.03] backdrop-blur-xl text-[#A8AFB8] border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.1] hover:shadow-[0_0_35px_rgba(231,106,60,0.08)]'
                }`}
              >
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center ${
                  isSelected ? 'bg-gradient-to-br from-[#E76A3C] to-[#FF8A4C] text-white shadow-[0_0_15px_rgba(231,106,60,0.4)]' : 'bg-[#10131A] text-[#F5F5F5]/80 shadow-sm border border-white/[0.06]'
                }`}>
                  <CatIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <span className={`font-mono text-[8px] sm:text-[9px] tracking-widest font-extrabold block uppercase ${isSelected ? 'text-[#FF8A4C]' : 'text-[#A8AFB8]/40'}`}>
                    CATEGORY
                  </span>
                  <span className="font-display font-bold text-xs sm:text-sm tracking-widest block mt-0.5 uppercase text-white truncate">
                    {cat.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Floating Skill cards List */}
        <motion.div 
          layout 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                key={skill.name}
                className="bg-white/[0.03] backdrop-blur-xl px-5 py-4 sm:px-6 sm:py-5 rounded-2xl border border-white/[0.06] flex flex-col justify-between gap-3.5 sm:gap-4 group transition-colors duration-350 hover:bg-white/[0.05] hover:border-[#E76A3C]/30 hover:shadow-[0_0_30px_rgba(231,106,60,0.12)]"
              >
                {/* Header Information */}
                <div className="flex justify-between items-center">
                  <span className="font-display font-medium text-white text-xs sm:text-base uppercase tracking-wide">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs text-[#FF8A4C] font-bold">
                    {skill.level}%
                  </span>
                </div>

                <div className="w-full bg-[#10131A] h-1.5 rounded-full overflow-hidden border border-white/[0.04]">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.03, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] shadow-[0_0_10px_rgba(231,106,60,0.4)]"
                  />
                </div>

                {/* Badge Indicator category */}
                <span className="font-mono text-[8px] sm:text-[9px] tracking-widest font-semibold text-[#A8AFB8]/40 block uppercase">
                  // {skill.category} MODULE
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Interactive Sandbox Widget */}
        <div id="interactive-sandbox-preview" className="mt-10 sm:mt-16 bg-white/[0.03] backdrop-blur-xl text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 border border-white/[0.06] shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-8 hover:bg-white/[0.04] transition-colors">
          <div className="space-y-2 sm:space-y-3 max-w-xl">
            <span className="font-mono text-[11px] sm:text-xs text-[#E76A3C] tracking-widest uppercase block font-bold">
              // RECENTLY MERGED DESIGN PATTERN
            </span>
            <h3 className="font-display text-lg sm:text-2xl font-bold tracking-tight uppercase">
              Modular Component Architecture
            </h3>
            <p className="text-[#A8AFB8] text-xs sm:text-sm leading-relaxed">
              Every project listed here uses state capsule wrappers, atomic style scopes, and lazy image mounts with full responsive viewport fallbacks. This avoids loading freezes and maintains layout speeds under slow 3G networks.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 flex-shrink-0 w-full lg:w-auto">
            <span className="px-3 py-1.5 bg-[#171C2E] border border-white/[0.08] rounded-lg text-[11px] sm:text-xs font-mono text-[#A8AFB8]">
              Vite Setup (1.4s)
            </span>
            <span className="px-3 py-1.5 bg-[#171C2E] border border-white/[0.08] rounded-lg text-[11px] sm:text-xs font-mono text-[#A8AFB8]">
              Tailwind v4 (Compressed)
            </span>
            <span className="px-3 py-1.5 bg-[#171C2E] border border-white/[0.08] rounded-lg text-[11px] sm:text-xs font-mono text-[#A8AFB8]">
              Framer Engine (FPS: 60)
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
