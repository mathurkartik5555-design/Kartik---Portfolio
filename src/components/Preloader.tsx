import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

// Some browsers block storage. The site must still open, so ignore the error.
const wasSeen = () => {
  try {
    return sessionStorage.getItem('km_preloader_seen') === 'true';
  } catch {
    return false;
  }
};
const markSeen = () => {
  try {
    sessionStorage.setItem('km_preloader_seen', 'true');
  } catch {
    /* nothing to save */
  }
};

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || wasSeen()) {
      onComplete();
      return;
    }

    const duration = 2200;
    const step = 30;
    const inc = 100 / (duration / step);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + inc;
        if (next >= 100) {
          clearInterval(timer);
          markSeen();
          setTimeout(onComplete, 220);
          return 100;
        }
        return next;
      });
    }, step);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[100] bg-[#0B0C0E] text-[#F5F2EB] flex flex-col items-center justify-center overflow-hidden"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-55"
        src="/assets/videos/preloader-bg.mp4"
      />
      <div className="absolute inset-0 bg-[#0B0C0E]/55" />

      <div className="relative z-10 w-full max-w-md px-6 space-y-5">
        <div className="flex items-center justify-between text-sm font-['Hanken_Grotesk'] text-[#FFC43D]">
          <span>Equity research portfolio</span>
          <span className="tabular-nums">{Math.round(progress)}%</span>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-['Cabinet_Grotesk'] text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F5F2EB]">
            Kartik Mathur
          </h1>
          <p className="text-base font-['Hanken_Grotesk'] text-[#C8C3B8]">
            Investment Research Intern · CFA Level I Candidate
          </p>
        </div>

        <div className="h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-[#FFC43D]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};
