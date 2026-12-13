import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || sessionStorage.getItem('km_preloader_seen') === 'true') {
      onComplete();
      return;
    }

    const duration = 1100;
    const step = 25;
    const inc = 100 / (duration / step);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + inc;
        if (next >= 100) {
          clearInterval(timer);
          sessionStorage.setItem('km_preloader_seen', 'true');
          setTimeout(onComplete, 180);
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
      exit={{ y: '-100%', transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[100] bg-[#0B1120] text-[#DCE6EA] flex flex-col items-center justify-center px-6"
    >
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between text-xs font-mono text-[#65B89B]">
          <span>KM // EQUITY RESEARCH</span>
          <span className="tabular-nums">{Math.round(progress)}%</span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Kartik Mathur
          </h1>
          <p className="text-sm font-mono text-[#B7B9D6]">
            Portfolio &amp; Equity Research Dossier
          </p>
        </div>

        <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-[#65B89B]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};
