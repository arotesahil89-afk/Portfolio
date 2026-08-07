import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Inquiry } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, CheckCircle, Send, ArrowRight, Loader2, Sparkles, FolderLock } from 'lucide-react';

interface ContactProps {
  onToggleInquiriesHub: () => void;
}

export default function Contact({ onToggleInquiriesHub }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Product Design');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const projectTypes = [
    'Product Design',
    'Full Stack Web',
    'Mobile Application',
    'Brand Experience',
    'Consultation'
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMessage('Please completely fill in name, email, and your query details.');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    // Simulate clean server response latency
    setTimeout(() => {
      try {
        const newInquiry: Inquiry = {
          id: 'inq-' + Math.random().toString(36).substr(2, 9),
          name: name.trim(),
          email: email.trim().toLowerCase(),
          projectType,
          message: message.trim(),
          date: new Date().toISOString().split('T')[0],
          status: 'new'
        };

        const existingStr = localStorage.getItem('sahil_portfolio_inquiries');
        const existing: Inquiry[] = existingStr ? JSON.parse(existingStr) : [];
        existing.unshift(newInquiry);
        localStorage.setItem('sahil_portfolio_inquiries', JSON.stringify(existing));

        setIsSuccess(true);
        setIsSubmitting(false);

        // Reset variables
        setName('');
        setEmail('');
        setMessage('');
        setProjectType('Product Design');
      } catch (err) {
        setIsSubmitting(false);
        setErrorMessage('Failed to submit form. Please check your storage settings and try again.');
      }
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0B1220] text-[#F5F5F5] border-t border-white/[0.06] relative"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          
          {/* Left Column Description Detail Area (5/12 spanned) */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-1.5 sm:space-y-2">
              <span className="font-mono text-[11px] sm:text-xs tracking-widest text-[#E76A3C] uppercase block font-bold">
                // GET IN TOUCH & COLLABORATE
              </span>
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
                Let&apos;s build the next product.
              </h2>
            </div>
            
            <p className="text-[#A8AFB8] font-sans text-xs sm:text-base leading-relaxed">
              Have an interactive layout concept, code specification, or business inquiry? Leave a message below, and I will get back to you within 24 working hours.
            </p>

            <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
              <motion.div 
                whileHover={{ x: 4 }}
                className="flex items-center gap-3.5 sm:gap-4 bg-white/[0.03] backdrop-blur-xl p-3.5 sm:p-4 rounded-2xl border border-white/[0.08] shadow-xl group hover:bg-white/[0.05] hover:border-[#E76A3C]/30 transition-colors"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#10131A] text-[#E76A3C] flex items-center justify-center font-bold border border-white/5 shadow-inner flex-shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[9px] sm:text-[10px] tracking-widest font-mono text-[#A8AFB8]/40 block uppercase">
                    DIRECT MAIL SPEC
                  </span>
                  <a 
                    href={`mailto:${PERSONAL_INFO.socials.email}`}
                    className="font-display font-medium text-xs sm:text-sm text-white group-hover:text-[#FF8A4C] transition-colors truncate block"
                  >
                    {PERSONAL_INFO.socials.email}
                  </a>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 4 }}
                className="flex items-center gap-3.5 sm:gap-4 bg-white/[0.03] backdrop-blur-xl p-3.5 sm:p-4 rounded-2xl border border-white/[0.08] shadow-xl group hover:bg-white/[0.05] hover:border-[#E76A3C]/30 transition-colors"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#10131A] text-[#E76A3C] flex items-center justify-center font-bold border border-white/5 shadow-inner flex-shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] tracking-widest font-mono text-[#A8AFB8]/40 block uppercase">
                    AVAILABILITY SLATE
                  </span>
                  <p className="font-display font-medium text-xs sm:text-sm text-white uppercase">
                    Accepting freelance consultancies &mdash; Q3 2026 Ready
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Special Client Portal Link */}
            <div className="pt-4 sm:pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={onToggleInquiriesHub}
                className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-wider text-[#A8AFB8] hover:text-[#FF8A4C] transition-colors bg-[#171C2E] hover:bg-white/[0.08] px-3.5 py-2.5 sm:px-4 sm:py-2 rounded-xl border border-white/10 shadow-md cursor-pointer w-full sm:w-auto justify-center sm:justify-start"
              >
                <FolderLock className="w-3.5 h-3.5 text-[#E76A3C]" />
                <span>Sahil&apos;s Inquiries Dashboard [Admin View]</span>
              </button>
              <p className="text-[9px] sm:text-[10px] text-[#A8AFB8]/40 font-mono mt-2 ml-1">
                *Mock/sandbox admin panel powered by localStorage to browse submissions locally.
              </p>
            </div>
          </div>

          {/* Right Column Interactive Form (7/12 spanned) */}
          <div className="lg:col-span-7 bg-white/[0.03] backdrop-blur-xl p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/[0.08] shadow-2xl relative overflow-hidden">
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#E76A3C]/10 blur-[100px] rounded-full pointer-events-none" />
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 sm:space-y-6"
                >
                  {/* Error Notification Banner */}
                  {errorMessage && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-rose-950/40 text-rose-200 text-xs px-4 py-3 rounded-xl border border-rose-900/30 font-sans font-medium"
                    >
                      {errorMessage}
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {/* Name Input */}
                    <div className="space-y-1.5 sm:space-y-2">
                      <label htmlFor="name" className="text-[11px] sm:text-xs font-display font-semibold text-[#A8AFB8] tracking-wider uppercase block">
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#10131A] border border-white/[0.08] focus:outline-none focus:ring-0 focus:border-[#E76A3C] focus:shadow-[0_0_20px_rgba(231,106,60,0.15)] font-sans text-xs sm:text-sm text-white placeholder-white/20 transition-all shadow-inner"
                        required
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5 sm:space-y-2">
                      <label htmlFor="email" className="text-[11px] sm:text-xs font-display font-semibold text-[#A8AFB8] tracking-wider uppercase block">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#10131A] border border-white/[0.08] focus:outline-none focus:ring-0 focus:border-[#E76A3C] focus:shadow-[0_0_20px_rgba(231,106,60,0.15)] font-sans text-xs sm:text-sm text-white placeholder-white/20 transition-all shadow-inner"
                        required
                      />
                    </div>
                  </div>

                  {/* Project Type Chips Selector */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <span className="text-[11px] sm:text-xs font-display font-semibold text-[#A8AFB8] tracking-wider uppercase block">
                      Scope of Collaboration
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-display font-medium border transition-all cursor-pointer ${
                            projectType === type 
                              ? 'bg-[#E76A3C]/15 text-white border-[#E76A3C]/50 shadow-[0_0_15px_rgba(231,106,60,0.2)]' 
                              : 'bg-[#10131A] text-[#A8AFB8] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1]'
                          }`}
                        >
                          {type.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="message" className="text-[11px] sm:text-xs font-display font-semibold text-[#A8AFB8] tracking-wider uppercase block">
                      Project Specifications
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Share a brief brief regarding your deliverables, milestones, tech stack or budget constraints..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#10131A] border border-white/[0.08] focus:outline-none focus:ring-0 focus:border-[#E76A3C] focus:shadow-[0_0_20px_rgba(231,106,60,0.15)] font-sans text-xs sm:text-sm text-white placeholder-white/20 transition-all resize-none shadow-inner"
                      required
                    />
                  </div>

                  {/* Submit Button Trigger */}
                  <button
                    id="submit-form-button"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 sm:py-4 bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] hover:from-[#FF8A4C] hover:to-[#E76A3C] text-white rounded-xl text-xs font-display font-bold tracking-widest disabled:bg-white/10 disabled:text-white/40 transition-all cursor-pointer flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(231,106,60,0.35)] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>PROCESSING INQUIRY...</span>
                      </>
                    ) : (
                      <>
                        <span>TRANSMIT DETAILS</span>
                        <Send className="w-3.5 h-3.5 animate-pulse" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  className="py-8 sm:py-12 flex flex-col items-center justify-center text-center space-y-4 sm:space-y-6"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2, damping: 12, stiffness: 200 }}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#E76A3C]/10 text-[#FF8A4C] flex items-center justify-center border border-[#E76A3C]/30 shadow-[0_0_30px_rgba(231,106,60,0.25)]"
                  >
                    <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8" />
                  </motion.div>
                  
                  <div className="space-y-1.5 sm:space-y-2 max-w-md">
                    <h3 className="font-display text-xl sm:text-2xl font-black tracking-tight text-white uppercase">
                      Transmission Successful!
                    </h3>
                    <p className="text-[#A8AFB8] font-sans text-xs sm:text-sm leading-relaxed">
                      Thank you. Your project brief has been added to our localized local file ledger database successfully. Sahil will follow up with you shortly.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setErrorMessage('');
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] hover:from-[#FF8A4C] hover:to-[#E76A3C] text-white text-xs font-display font-bold tracking-widest rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>SUBMIT ANOTHER BRIEF</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
