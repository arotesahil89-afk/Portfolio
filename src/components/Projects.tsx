import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ArrowUpRight, X, ExternalLink, Github, Zap } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  // Dynamically extract categories
  const categories = ['All', ...Array.from(new Set(PROJECTS.map(p => p.category)))];

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section 
      id="work" 
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0B1220] text-[#F5F5F5] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-4">
          <div className="space-y-1.5 sm:space-y-2">
            <span className="font-mono text-[11px] sm:text-xs tracking-widest text-[#E76A3C] uppercase block font-bold">
              // ARCHIVE & LAUNCHES
            </span>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
              Selected Projects
            </h2>
          </div>

          {/* Categories Selector Chips — Swipeable on Mobile */}
          <div className="flex overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap gap-2 pt-2 md:pt-0 max-w-full">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-display font-medium tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                  activeFilter === category 
                    ? 'bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] text-white font-bold shadow-[0_0_15px_rgba(231,106,60,0.3)]' 
                    : 'bg-[#171C2E] text-[#A8AFB8] hover:text-white hover:bg-white/[0.08] border border-white/[0.08]'
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid */}
        <motion.div 
          layout
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.08 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                variants={{ hidden: { opacity: 0, y: 30, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white/[0.03] backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.08] hover:bg-white/[0.05] hover:border-[#E76A3C]/40 hover:shadow-[0_0_35px_rgba(231,106,60,0.15)] shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                {/* Visual Cover Wrapper */}
                <div className="aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#10131A] relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-110 duration-700 ease-out transition-transform"
                  />
                  {/* Absolute Category Tags */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="text-[9px] font-mono tracking-widest font-extrabold uppercase bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] text-white py-1 px-2.5 sm:py-1.5 sm:px-3.5 rounded-full border border-black/10 shadow-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content Panel */}
                <div className="p-5 sm:p-8 space-y-3 sm:space-y-4 bg-transparent relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B1220]/60 pointer-events-none" />
                  <div className="relative z-10">
                    <div className="flex justify-between items-start gap-3 sm:gap-4">
                    <h3 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#FF8A4C] transition-colors uppercase">
                      {project.title}
                    </h3>
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 text-white flex items-center justify-center group-hover:bg-[#E76A3C] group-hover:text-white group-hover:border-[#E76A3C] transition-all duration-300 shadow-md flex-shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>

                  <p className="text-[#A8AFB8] text-xs sm:text-sm leading-relaxed line-clamp-2 mt-1.5 sm:mt-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2.5 sm:pt-3">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span 
                        key={tag}
                        className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#171C2E] text-[#F5F5F5]/80 rounded-lg text-[10px] sm:text-xs font-mono border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#171C2E] text-[#A8AFB8]/60 rounded-lg text-[10px] sm:text-xs font-mono border border-white/5">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Immersive Expanded Description Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 30, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="bg-[#0B1220]/95 backdrop-blur-2xl rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-white/[0.08] my-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Hero Banner inside the Modal */}
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#10131A] overflow-hidden">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 w-8 h-8 sm:w-9 sm:h-9 bg-black/90 backdrop-blur-md border border-white/10 text-white rounded-full flex items-center justify-center hover:bg-[#E76A3C] hover:text-white transition-colors cursor-pointer shadow-md"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

                {/* Body Details panel inside Modal */}
                <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
                  <div className="space-y-1 sm:space-y-2">
                    <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#E76A3C] font-bold uppercase block">
                      {selectedProject.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-3xl font-black tracking-tight text-white uppercase">
                      {selectedProject.title}
                    </h3>
                  </div>

                  {selectedProject.impact && (
                    <div className="bg-[#E76A3C]/10 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 border-l-4 border-[#E76A3C] border-y border-r border-white/5">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-[#E76A3C] to-[#FF8A4C] text-white flex items-center justify-center font-bold shadow-md flex-shrink-0">
                        <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <div>
                        <span className="text-[9px] sm:text-[10px] text-[#FF8A4C] font-mono tracking-wider font-bold block">MEASURABLE IMPACT SUMMARY</span>
                        <p className="text-xs sm:text-sm font-sans font-medium text-white">{selectedProject.impact}</p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 sm:space-y-4">
                    <h4 className="font-display font-bold text-white text-xs sm:text-base">PROJECT INSIGHTS</h4>
                    <p className="text-[#A8AFB8] text-xs sm:text-base leading-relaxed">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  <div className="space-y-2 sm:space-y-3 pt-1 sm:pt-2">
                    <h4 className="font-display font-semibold text-[#A8AFB8]/60 text-xs sm:text-sm">DEVELOPMENT TOOLSET</h4>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="px-2.5 py-1 bg-[#171C2E] text-white/80 border border-white/5 rounded-xl text-[10px] sm:text-xs font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Buttons Trigger */}
                  <div className="pt-4 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                    <a
                      href={selectedProject.demoUrl || '#'}
                      onClick={(e) => {
                        if (selectedProject.demoUrl === '#') e.preventDefault();
                      }}
                      className="flex-1 py-3 bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] hover:from-[#FF8A4C] hover:to-[#E76A3C] text-white rounded-xl transition-all text-center text-xs font-display tracking-widest font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(231,106,60,0.3)]"
                    >
                      <span>LIVE PREVIEW</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={selectedProject.githubUrl || '#'}
                      onClick={(e) => {
                        if (selectedProject.githubUrl === '#') e.preventDefault();
                      }}
                      className="flex-1 py-3 bg-transparent border border-white/20 text-white rounded-xl hover:bg-[#171C2E] transition-colors text-center text-xs font-display tracking-widest font-bold flex items-center justify-center gap-2"
                    >
                      <span>SOURCE CODE</span>
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
