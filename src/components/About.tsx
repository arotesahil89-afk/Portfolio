import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Sparkles, Terminal, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section 
      id="about" 
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0B1220] text-[#F5F5F5] border-t border-white/[0.06] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-3 sm:gap-4">
          <div className="space-y-1.5 sm:space-y-2">
            <span className="font-mono text-[11px] sm:text-xs tracking-widest text-[#E76A3C] uppercase block font-bold">
              // PROFILE IN FOCUS
            </span>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
              Who is Sahil Arote?
            </h2>
          </div>
          <div className="max-w-md text-[#A8AFB8] font-display text-xs sm:text-sm leading-relaxed">
            Full-stack developer specializing in Python, Node.js, and React. Passionate about building robust web applications and solving real-world challenges.
          </div>
        </div>

        {/* Bento Board Layout */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.08 }}
          id="about-bento-grid" 
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6"
        >
          {/* Main Biography Block (8/12 spanning desktop) */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="lg:col-span-8 bg-white/[0.03] backdrop-blur-xl p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/[0.08] flex flex-col justify-between space-y-6 sm:space-y-8 shadow-xl group hover:bg-white/[0.05] hover:border-[#E76A3C]/30 hover:shadow-[0_0_40px_rgba(231,106,60,0.12)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E76A3C]/10 blur-3xl rounded-full pointer-events-none" />
            <div className="space-y-3 sm:space-y-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#E76A3C] to-[#B35C3B] text-white flex items-center justify-center font-bold shadow-md">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
                Philosophy: Build with absolute intent
              </h3>
              <p className="text-[#F5F5F5]/90 font-sans text-xs sm:text-base leading-relaxed">
                {PERSONAL_INFO.about}
              </p>
              <p className="text-[#A8AFB8] font-sans text-xs sm:text-base leading-relaxed">
                I believe that modern website interactions shouldn&apos;t just communicate information; they should respond physically to the visitor. Smooth frame rates, cohesive design languages, and structured information models turn digital interactions into memorable brand stories.
              </p>
            </div>

            <div className="pt-4 sm:pt-6 border-t border-white/10 flex flex-wrap gap-2 sm:gap-3">
              <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 bg-[#171C2E] border border-white/10 rounded-full text-[10px] sm:text-xs font-mono text-[#A8AFB8] hover:border-[#E76A3C] hover:text-[#FF8A4C] transition-colors shadow-sm">
                #PixelPrecision
              </span>
              <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 bg-[#171C2E] border border-white/10 rounded-full text-[10px] sm:text-xs font-mono text-[#A8AFB8] hover:border-[#E76A3C] hover:text-[#FF8A4C] transition-colors shadow-sm">
                #ResponsiveArchitecture
              </span>
              <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 bg-[#171C2E] border border-white/10 rounded-full text-[10px] sm:text-xs font-mono text-[#A8AFB8] hover:border-[#E76A3C] hover:text-[#FF8A4C] transition-colors shadow-sm">
                #FullStackCraft
              </span>
            </div>
          </motion.div>

          {/* Quick Metrics Column (4/12 spanning desktop) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3 sm:gap-4">
            {PERSONAL_INFO.stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6, rotateX: 5, rotateY: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="bg-white/[0.03] backdrop-blur-xl text-white p-4 sm:p-6 rounded-2xl flex flex-col justify-between h-32 sm:h-44 shadow-lg border border-white/[0.08] hover:bg-white/[0.05] hover:border-[#E76A3C]/30 hover:shadow-[0_0_30px_rgba(231,106,60,0.12)] relative"
                style={{ perspective: 1000 }}
              >
                <div className="text-[#A8AFB8]/60 font-mono text-[9px] sm:text-[10px] tracking-wider uppercase">
                  {stat.label}
                </div>
                <div className="font-mono text-2xl sm:text-4xl font-extrabold tracking-tight text-[#FF8A4C] leading-none">
                  {stat.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Internship Experience Block (6/12 spanning desktop) */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="lg:col-span-6 bg-white/[0.03] backdrop-blur-xl p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/[0.08] flex flex-col justify-between space-y-4 sm:space-y-6 shadow-xl group hover:bg-white/[0.05] hover:border-[#E76A3C]/30 hover:shadow-[0_0_40px_rgba(231,106,60,0.12)]"
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#E76A3C] to-[#FF8A4C] text-white flex items-center justify-center font-bold shadow-md">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[11px] sm:text-xs tracking-widest text-[#E76A3C] uppercase block font-bold">
                  // NexBuild Technologies
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
                  Full Stack Developer Intern
                </h3>
              </div>
              <ul className="space-y-2 text-[#A8AFB8] font-sans text-xs sm:text-sm leading-relaxed list-none pl-0">
                <li className="flex items-start gap-2">
                  <span className="text-[#E76A3C] font-mono mt-0.5 select-none">▪</span>
                  <span>Developed and maintained full-stack web applications using modern backend and frontend libraries.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E76A3C] font-mono mt-0.5 select-none">▪</span>
                  <span>Built responsive user interfaces and integrated robust APIs with database management.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E76A3C] font-mono mt-0.5 select-none">▪</span>
                  <span>Participated in end-to-end debugging, unit testing, and deployment workflows.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E76A3C] font-mono mt-0.5 select-none">▪</span>
                  <span>Collaborated with engineering teams to craft scalable product solutions.</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Education Block (6/12 spanning desktop) */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="lg:col-span-6 bg-white/[0.03] backdrop-blur-xl p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/[0.08] flex flex-col justify-between space-y-4 sm:space-y-6 shadow-xl group hover:bg-white/[0.05] hover:border-[#E76A3C]/30 hover:shadow-[0_0_40px_rgba(231,106,60,0.12)]"
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#E76A3C] to-[#D9A15B] text-white flex items-center justify-center font-bold shadow-md">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[11px] sm:text-xs tracking-widest text-[#E76A3C] uppercase block font-bold">
                  // ACADEMIC CREDENTIALS
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
                  Education
                </h3>
              </div>
              <div className="space-y-3.5 sm:space-y-4 pt-1 sm:pt-2">
                <div className="border-l-2 border-[#E76A3C] pl-3.5 sm:pl-4 py-0.5 space-y-0.5 sm:space-y-1">
                  <h4 className="font-display font-bold text-white text-xs sm:text-base uppercase">
                    B.Sc. Information Technology
                  </h4>
                  <p className="text-[#A8AFB8] text-[11px] sm:text-xs font-sans">
                    Vidyalankar School of Information Technology (Expected 2027)
                  </p>
                </div>

                <div className="border-l-2 border-white/20 pl-3.5 sm:pl-4 py-0.5 space-y-0.5 sm:space-y-1">
                  <h4 className="font-display font-semibold text-[#A8AFB8] text-xs sm:text-sm uppercase">
                    Higher Secondary Certificate (HSC)
                  </h4>
                  <p className="text-[#A8AFB8]/60 text-[11px] sm:text-xs font-sans">
                    N. G. Acharya &amp; D. K. Marathe College
                  </p>
                </div>

                <div className="border-l-2 border-white/20 pl-3.5 sm:pl-4 py-0.5 space-y-0.5 sm:space-y-1">
                  <h4 className="font-display font-semibold text-[#A8AFB8] text-xs sm:text-sm uppercase">
                    Secondary School Certificate (SSC)
                  </h4>
                  <p className="text-[#A8AFB8]/60 text-[11px] sm:text-xs font-sans">
                    Kartik High School
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Additional Highlights Block (full horizontal scale) */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="lg:col-span-12 bg-[#171C2E] text-white p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/[0.08] flex flex-col md:flex-row justify-between items-start md:items-center gap-5 sm:gap-6 shadow-2xl hover:border-[#E76A3C]/30 hover:shadow-[0_0_40px_rgba(231,106,60,0.12)]"
          >
            <div className="space-y-2.5 sm:space-y-3 block">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-[#E76A3C] font-mono" />
                <span className="font-mono text-[9px] sm:text-[10px] text-[#A8AFB8]/60 uppercase tracking-widest">
                  Active Stack Deployment
                </span>
              </div>
              <h4 className="font-display text-lg sm:text-2xl font-bold tracking-tight uppercase text-white">
                Interested in collaborating on a software solution?
              </h4>
              <p className="text-[#A8AFB8] text-xs sm:text-sm max-w-2xl leading-relaxed">
                I build robust backend logic using Python/Django and Node.js/Express, construct structured SQL and NoSQL database schemas, and engineer clean frontend interfaces in React.js. Let's work together to launch your next project.
              </p>
            </div>

            <a
              href="#contact"
              className="w-full md:w-auto px-6 py-3.5 bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] hover:from-[#FF8A4C] hover:to-[#E76A3C] text-white rounded-xl font-display font-bold text-[10px] tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(231,106,60,0.3)] text-center hover:scale-[1.02] active:scale-[0.98]"
            >
              INITIATE PROJECT
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
