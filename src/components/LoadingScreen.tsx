import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Sparkles, ChevronRight } from 'lucide-react';
import { Logo } from './Logo';

interface LoadingScreenProps {
  onComplete: () => void;
  businessName?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  businessName = 'OFC GYM',
}) => {
  const [progress, setProgress] = useState(0);
  const [taglineIndex, setTaglineIndex] = useState(0);

  const taglines = [
    'MUMBAI STRENGTH & FITNESS',
    'OPPOSITE CHOWPATTY BEACH',
    'HEAVY DUTY EQUIPMENT',
    'UNLEASH YOUR POTENTIAL',
  ];

  useEffect(() => {
    // Cycle taglines
    const taglineInterval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 600);

    // Progress counter
    const startTime = Date.now();
    const duration = 1800; // 1.8 seconds

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(timer);
        clearInterval(taglineInterval);
        setTimeout(() => {
          onComplete();
        }, 300);
      }
    }, 30);

    return () => {
      clearInterval(timer);
      clearInterval(taglineInterval);
    };
  }, [onComplete, taglines.length]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-[#050505] text-[#F5F5F5] flex flex-col justify-between p-6 sm:p-12 overflow-hidden select-none cursor-default"
    >
      {/* Background Animated Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,78,0,0.12)_0%,transparent_65%)] pointer-events-none" />
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      {/* Top Header */}
      <div className="flex items-center justify-between z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-[#FF4E00] flex items-center justify-center font-black italic text-black text-sm">
            OFC
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            CHOWPATTY • MUMBAI
          </span>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          onClick={onComplete}
          className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-[#FF4E00] transition-colors flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1.5"
        >
          <span>SKIP ENTRANCE</span>
          <ChevronRight className="w-3 h-3" />
        </motion.button>
      </div>

      {/* Center Main Loader Visual */}
      <div className="flex flex-col items-center justify-center text-center z-10 my-auto py-8">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <Logo size="xl" animated={true} showSubtitle={false} />
        </motion.div>

        {/* Cycling Taglines */}
        <div className="h-8 mt-2 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={taglineIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#FF4E00] flex items-center gap-2 font-display"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{taglines[taglineIndex]}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Percentage Counter */}
        <div className="mt-8 flex items-baseline gap-1 font-display">
          <span className="text-5xl sm:text-7xl font-black italic text-white tracking-tighter tabular-nums">
            {progress}
          </span>
          <span className="text-xl sm:text-2xl font-black text-[#FF4E00]">%</span>
        </div>
      </div>

      {/* Bottom Loading Progress Bar */}
      <div className="z-10 max-w-xl w-full mx-auto space-y-3">
        <div className="h-1.5 w-full bg-white/10 overflow-hidden relative border border-white/5">
          <motion.div
            className="h-full bg-[#FF4E00] shadow-[0_0_15px_#FF4E00]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'linear' }}
          />
        </div>

        <div className="flex justify-between items-center text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
          <span>INITIALIZING GYM EXPERIENCE</span>
          <span>EST. MUMBAI</span>
        </div>
      </div>
    </motion.div>
  );
};
