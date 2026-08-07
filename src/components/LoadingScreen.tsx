import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  progress: number;
  isLoaded: boolean;
}

export default function LoadingScreen({ progress, isLoaded }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1220] text-white"
        >
          {/* Centered Initials with Pulse */}
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="font-display font-black text-6xl md:text-8xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#E76A3C] via-[#FF8A4C] to-[#D9A15B]"
          >
            SA
          </motion.div>
          
          {/* Progress Container */}
          <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4 px-8">
            <div className="font-mono text-sm tracking-widest text-[#A8AFB8]/70">
              {Math.round(progress)}%
            </div>
            
            {/* Thin Progress Bar */}
            <div className="h-[2px] w-full max-w-md bg-white/10 overflow-hidden relative rounded-full">
              <motion.div 
                className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
