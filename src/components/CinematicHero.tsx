import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

interface CinematicHeroProps {
  frames: HTMLImageElement[];
}

export default function CinematicHero({ frames }: CinematicHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(-1);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check window size for mobile height adaptation
  useEffect(() => {
    const handleCheckMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleCheckMobile();
    window.addEventListener('resize', handleCheckMobile);
    return () => window.removeEventListener('resize', handleCheckMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const smooth = useSmoothScroll(scrollYProgress, 0.08);

  // Draw a single frame on canvas with cover-fit scaling
  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = frames[frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    // Cover scaling — like CSS object-fit: cover
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;

    let drawW: number, drawH: number, drawX: number, drawY: number;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image — fit width, crop height
      drawW = w;
      drawH = w / imgRatio;
      drawX = 0;
      drawY = (h - drawH) / 2;
    } else {
      // Canvas is taller than image — fit height, crop width
      drawH = h;
      drawW = h * imgRatio;
      drawX = (w - drawW) / 2;
      drawY = 0;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();
  }, [frames]);

  // Set canvas size to match viewport with high DPR support
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    // Redraw current frame after resize
    if (lastFrameRef.current >= 0 && lastFrameRef.current < frames.length) {
      drawFrame(lastFrameRef.current);
    }
  }, [frames, drawFrame]);

  useEffect(() => {
    resizeCanvas();
    let timeout: number;
    const handleResize = () => {
      clearTimeout(timeout);
      timeout = window.setTimeout(resizeCanvas, 50);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeout);
    };
  }, [resizeCanvas]);

  // Draw the first frame immediately when frames arrive
  useEffect(() => {
    if (frames.length > 0 && lastFrameRef.current === -1) {
      resizeCanvas();
      drawFrame(0);
      lastFrameRef.current = 0;
    }
  }, [frames, resizeCanvas, drawFrame]);

  // Main render loop
  useEffect(() => {
    if (frames.length === 0) return;

    const render = () => {
      const progress = smooth.get();
      const totalFrames = frames.length;
      const rawIndex = progress * (totalFrames - 1);
      const frameIdx = Math.min(Math.max(Math.round(rawIndex), 0), totalFrames - 1);

      // Only redraw when frame changes
      if (frameIdx !== lastFrameRef.current) {
        drawFrame(frameIdx);
        lastFrameRef.current = frameIdx;
      }

      // Update overlay progress (throttled)
      const roundedProgress = Math.round(progress * 100) / 100;
      setCurrentProgress((prev) => {
        if (Math.abs(prev - roundedProgress) > 0.005) return roundedProgress;
        return prev;
      });

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafRef.current);
  }, [frames, smooth, drawFrame]);

  // Overlay visibility
  const showIntro = currentProgress >= 0 && currentProgress < 0.15;
  const showStatement = currentProgress >= 0.12 && currentProgress < 0.35;
  const showStack = currentProgress >= 0.32 && currentProgress < 0.55;
  const showTagline = currentProgress >= 0.52 && currentProgress < 0.75;
  const showOutro = currentProgress >= 0.72 && currentProgress <= 1.0;

  // Smooth crossfade opacities
  const introOpacity = showIntro ? Math.min(1, (0.12 - currentProgress) / 0.03 + 1) : 0;
  const statementOpacity = showStatement
    ? currentProgress < 0.15 ? (currentProgress - 0.12) / 0.03
    : currentProgress > 0.32 ? (0.35 - currentProgress) / 0.03
    : 1 : 0;
  const stackOpacity = showStack
    ? currentProgress < 0.35 ? (currentProgress - 0.32) / 0.03
    : currentProgress > 0.52 ? (0.55 - currentProgress) / 0.03
    : 1 : 0;
  const taglineOpacity = showTagline
    ? currentProgress < 0.55 ? (currentProgress - 0.52) / 0.03
    : currentProgress > 0.72 ? (0.75 - currentProgress) / 0.03
    : 1 : 0;
  const outroOpacity = showOutro
    ? currentProgress < 0.75 ? (currentProgress - 0.72) / 0.03
    : 1 : 0;

  // Parallax Y offset
  const parallaxY = (base: number) => (currentProgress - base) * -80;

  return (
    <div ref={containerRef} id="hero" className="relative w-full" style={{ height: isMobile ? '320vh' : '500vh' }}>
      {/* Sticky viewport container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#0B1220]">

        {/* Canvas — absolute positioned, fills the sticky container */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />

        {/* Subtle vignette for text readability — navy tint */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(11,18,32,0.6) 100%)'
        }} />

        {/* Overlay: Intro (0%–15%) */}
        {showIntro && (
          <div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center md:items-start md:justify-center px-4 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pointer-events-none"
            style={{ opacity: introOpacity, transform: `translateY(${parallaxY(0.07)}px)` }}
          >
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#F5F5F5] tracking-tighter uppercase mb-1 sm:mb-2 md:mb-3 text-center md:text-left leading-none drop-shadow-2xl">
              Sahil
            </h1>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#F5F5F5] tracking-tighter uppercase mb-4 sm:mb-6 text-center md:text-left leading-none drop-shadow-2xl">
              Arote
            </h1>
            <div className="glass px-4 sm:px-6 py-2 sm:py-2.5 rounded-full border border-[#E76A3C]/30 shadow-[0_0_20px_rgba(231,106,60,0.15)]">
              <span className="font-mono text-[#FF8A4C] tracking-widest text-[11px] sm:text-sm uppercase font-bold">
                Creative Developer
              </span>
            </div>
          </div>
        )}

        {/* Overlay: Statement (15%–35%) */}
        {showStatement && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-6"
            style={{ opacity: statementOpacity, transform: `translateY(${parallaxY(0.25)}px)` }}
          >
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light italic text-[#F5F5F5]/90 text-center max-w-4xl leading-tight drop-shadow-xl">
              Building scalable products.
            </h2>
          </div>
        )}

        {/* Overlay: Tech Stack (35%–55%) */}
        {showStack && (
          <div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4"
            style={{ opacity: stackOpacity, transform: `translateY(${parallaxY(0.45)}px)` }}
          >
            <h2 className="font-display text-2xl sm:text-4xl md:text-6xl font-bold text-[#F5F5F5] mb-6 sm:mb-10 text-center uppercase tracking-tight drop-shadow-xl">
              Full Stack Engineer
            </h2>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-2xl">
              {['React', 'Next.js', 'Node.js', 'Django', 'React Native'].map((tech, i) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: stackOpacity, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: 'easeOut' }}
                  className="glass px-3.5 sm:px-5 py-2 sm:py-3 rounded-full text-[#F5F5F5]/90 font-sans text-xs sm:text-base border border-white/[0.08]"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Overlay: Tagline (55%–75%) */}
        {showTagline && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-4"
            style={{ opacity: taglineOpacity, transform: `translateY(${parallaxY(0.65)}px)` }}
          >
            <h2 className="font-display text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-[#F5F5F5] text-center flex gap-2.5 sm:gap-4 md:gap-6 flex-wrap justify-center uppercase tracking-tight drop-shadow-xl">
              <span>I design.</span>
              <span>I build.</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C]">I optimize.</span>
            </h2>
          </div>
        )}

        {/* Overlay: Outro (75%–100%) */}
        {showOutro && (
          <div
            className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-14 sm:pb-24 pointer-events-none px-4"
            style={{ opacity: outroOpacity }}
          >
            <div className="glass-strong px-6 sm:px-8 py-4 sm:py-6 rounded-3xl flex flex-col items-center gap-3 sm:gap-4 border border-white/[0.1]">
              <span className="font-mono text-[#A8AFB8] tracking-widest uppercase text-[11px] sm:text-sm text-center">
                Scroll to explore my work
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E76A3C]/40 flex items-center justify-center bg-[#E76A3C]/10 text-[#FF8A4C] shadow-[0_0_15px_rgba(231,106,60,0.2)]"
              >
                <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.div>
            </div>
          </div>
        )}

        {/* Scroll progress line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.04] z-20">
          <div
            className="h-full bg-gradient-to-r from-[#E76A3C] to-[#FF8A4C] shadow-[0_0_10px_#E76A3C]"
            style={{ width: `${currentProgress * 100}%`, transition: 'none' }}
          />
        </div>
      </div>
    </div>
  );
}
