import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import EnergyStream from './ui/EnergyStream';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-x-clip pt-20 pb-12"
    >
      <div className="absolute inset-0 z-0">
        <EnergyStream />
      </div>
      <div className="portfolio-container w-full relative flex flex-col justify-center items-center min-h-[82vh]">
        <div className="w-full flex items-center justify-between pointer-events-none select-none z-0 px-2 md:px-6">
          <motion.span
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[13vw] lg:text-[10vw] leading-none tracking-tight hero-name-glow text-[#F5F2EB] whitespace-nowrap"
          >
            Kartik
          </motion.span>

          <motion.span
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[13vw] lg:text-[10vw] leading-none tracking-tight hero-name-glow text-[#F5F2EB] whitespace-nowrap"
          >
            Mathur
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:absolute lg:inset-x-0 lg:bottom-0 h-[62vh] lg:h-[90vh] flex items-end justify-center pointer-events-none select-none z-10"
        >
          <img
            src="/assets/images/kartik_cutout.png"
            alt="Kartik Mathur"
            className="h-full w-auto max-w-none object-contain object-bottom"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="lg:absolute lg:bottom-8 lg:left-6 z-20 flex flex-col items-start gap-4 mt-6 lg:mt-0"
        >
          <p className="type-heading text-[#C8C3B8]">
            Equity Research Analyst
          </p>
          <button
            onClick={() => scrollTo('vrl-logistics')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D4A853] text-[#0B0C0E] font-medium text-sm whitespace-nowrap hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]"
          >
            <span>View Featured Research</span>
            <ArrowUpRight className="w-4 h-4 stroke-[1.75] shrink-0" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
