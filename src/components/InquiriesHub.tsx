import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Inquiry } from '../types';
import { X, Trash2, CheckCircle, RefreshCw, Archive, FolderOpen, ExternalLink, Download } from 'lucide-react';

interface InquiriesHubProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiriesHub({ isOpen, onClose }: InquiriesHubProps) {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Load inquiries from localStorage
  const loadInquiries = () => {
    try {
      const stored = localStorage.getItem('sahil_portfolio_inquiries');
      if (stored) {
        setInquiries(JSON.parse(stored));
      } else {
        // Pre-seed mock inquiries if empty to showcase capabilities
        const mocks: Inquiry[] = [
          {
            id: 'inq-sample1',
            name: 'Sarah Jenkins (Airbnb Design)',
            email: 'sjenkins@airbnb.com',
            projectType: 'Product Design',
            message: 'Hi Sahil! I came across your portfolio mockup and absolutely love your attention to responsive layout and overlapping backdrop typography. We are looking for a freelance UI architect to assist with a new redesign sprint starting in Q3 2026. Let us know if you have availability to chat next Tuesday!',
            date: '2026-06-21',
            status: 'new'
          },
          {
            id: 'inq-sample2',
            name: 'Markus Vance (Veloce Lab)',
            email: 'm.vance@velocelab.io',
            projectType: 'Full Stack Web',
            message: 'We require a high performance dashboard leveraging D3.js and Recharts, structured completely inside custom React.js wrapper scopes inside an Express container. Setup looks identical or superior to your Veloce project showcase. Please review our deck and provide a cost assessment.',
            date: '2026-06-20',
            status: 'replied'
          }
        ];
        localStorage.setItem('sahil_portfolio_inquiries', JSON.stringify(mocks));
        setInquiries(mocks);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadInquiries();
    }
  }, [isOpen]);

  const updateStatus = (id: string, status: 'new' | 'replied' | 'archived') => {
    const updated = inquiries.map(inq => {
      if (inq.id === id) {
        return { ...inq, status };
      }
      return inq;
    });
    localStorage.setItem('sahil_portfolio_inquiries', JSON.stringify(updated));
    setInquiries(updated);
  };

  const deleteInquiry = (id: string) => {
    const filtered = inquiries.filter(inq => inq.id !== id);
    localStorage.setItem('sahil_portfolio_inquiries', JSON.stringify(filtered));
    setInquiries(filtered);
  };

  const clearAll = () => {
    if (confirm('Are you absolutely sure you want to purge all inquiries? This action cannot be undone.')) {
      localStorage.removeItem('sahil_portfolio_inquiries');
      setInquiries([]);
    }
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(inquiries, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `sahil-inquiries-${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Drawer Panel Sliding in from Right */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="w-full max-w-xl md:max-w-2xl bg-[#0F0F0F]/95 backdrop-blur-2xl text-white h-full shadow-2xl flex flex-col justify-between border-l border-white/[0.06]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Block inside Drawer */}
            <div id="hub-header" className="p-6 md:p-8 border-b border-white/[0.06] flex items-center justify-between bg-transparent relative">
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-black text-[#BCFF00] flex items-center justify-center font-bold">
                  <FolderOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-white text-lg sm:text-xl uppercase">
                    Inquiries Hub
                  </h3>
                  <p className="font-mono text-[10px] text-[#BCFF00] tracking-wider uppercase mt-0.5">
                    // LOCAL STORAGE DATALAKE LEDGER
                  </p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-9 h-9 border border-white/20 hover:bg-[#BCFF00] hover:text-black transition-all duration-300 text-white rounded-full flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inquiries List View Body */}
            <div className="flex-grow overflow-y-auto p-6 md:p-8 space-y-6">
              {inquiries.length > 0 ? (
                inquiries.map((inq) => (
                  <div 
                    key={inq.id} 
                    className="p-6 bg-white/[0.03] backdrop-blur-xl rounded-3xl border border-white/[0.06] relative group space-y-4 shadow-xl hover:bg-white/[0.05] hover:border-[#BCFF00]/30 hover:shadow-[0_0_30px_rgba(188,255,0,0.06)] transition-all duration-300"
                  >
                    {/* Top details */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display font-bold text-white text-sm sm:text-base uppercase">
                          {inq.name}
                        </h4>
                        <a 
                          href={`mailto:${inq.email}`} 
                          className="font-mono text-xs text-white/40 hover:text-[#BCFF00] transition-colors inline-block"
                        >
                          {inq.email}
                        </a>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Status badges */}
                        <span className={`px-2.5 py-1 text-[9px] font-mono tracking-widest font-bold rounded-md border uppercase ${
                          inq.status === 'new' 
                            ? 'bg-[#BCFF00]/10 text-[#BCFF00] border-[#BCFF00]/20' 
                            : inq.status === 'replied'
                            ? 'bg-emerald-900/30 text-emerald-400 border-emerald-500/10'
                            : 'bg-neutral-800 text-neutral-400 border-neutral-700'
                        }`}>
                          {inq.status}
                        </span>
                        <span className="text-[10px] text-white/30 font-mono">
                          {inq.date}
                        </span>
                      </div>
                    </div>

                    {/* Scope Project Type Tag */}
                    <div>
                      <span className="text-[9px] font-mono tracking-widest font-bold uppercase bg-black text-[#BCFF00] py-1 px-2.5 rounded-md border border-white/5 shadow-xs">
                        SCOPE: {inq.projectType.toUpperCase()}
                      </span>
                    </div>

                    {/* Message Details */}
                    <p className="text-white/75 text-xs sm:text-sm leading-relaxed bg-[#0A0A0A] p-4 rounded-xl border border-white/5 whitespace-pre-wrap font-sans">
                      {inq.message}
                    </p>

                    {/* Quick State Manipulators */}
                    <div className="flex items-center justify-end gap-2 pt-2">
                      {inq.status !== 'replied' && (
                        <button
                          onClick={() => updateStatus(inq.id, 'replied')}
                          title="Mark as Replied"
                          className="p-2 text-emerald-400 hover:bg-emerald-950/40 border border-emerald-500/20 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 cursor-pointer bg-[#0A0A0A]"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Mark Replied</span>
                        </button>
                      )}
                      {inq.status !== 'archived' && (
                        <button
                          onClick={() => updateStatus(inq.id, 'archived')}
                          title="Archive Inquiry"
                          className="p-2 text-white/50 hover:bg-[#202020] border border-white/10 rounded-lg text-xs font-mono flex items-center gap-1.5 cursor-pointer bg-[#0A0A0A]"
                        >
                          <Archive className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Archive</span>
                        </button>
                      )}
                      <button
                        onClick={() => deleteInquiry(inq.id)}
                        title="Delete Permanently"
                        className="p-2 text-rose-400 hover:bg-rose-950/30 border border-rose-900/20 rounded-lg text-xs font-mono flex items-center gap-1.5 cursor-pointer bg-[#0A0A0A]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-96 flex flex-col items-center justify-center text-center space-y-4">
                  <FolderOpen className="w-12 h-12 text-white/25" />
                  <div className="space-y-1">
                    <h4 className="font-display font-semibold text-white/85 uppercase">No active inquiries</h4>
                    <p className="text-white/40 text-xs max-w-sm leading-relaxed">
                      Go ahead and submit a creative inquiry in the Contact section to witness localized database synchronization live!
                    </p>
                  </div>
                  <button 
                    onClick={loadInquiries}
                    className="px-4 py-2 bg-[#161616] text-white/70 hover:bg-[#202020] hover:text-[#BCFF00] border border-white/10 text-xs font-mono rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Samples</span>
                  </button>
                </div>
              )}
            </div>

            {/* Footer Control Panel */}
            {inquiries.length > 0 && (
              <div id="hub-footer" className="p-6 md:p-8 border-t border-white/[0.06] bg-transparent flex items-center justify-between gap-4 relative">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
                <button
                  onClick={clearAll}
                  className="px-4 py-2.5 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-900/30 text-rose-400 text-xs font-mono rounded-xl transition-all cursor-pointer"
                >
                  Clear Database
                </button>
                <button
                  onClick={exportJSON}
                  className="px-4 py-3 bg-[#BCFF00] hover:bg-white text-black text-xs font-display font-bold tracking-[0.15em] rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md uppercase"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>EXPORT SYSTEM DATA</span>
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
