import React from 'react';
import { motion } from 'framer-motion';
import { Compass, BarChart3, Calculator, Cpu } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { ParallaxDataLayer } from './ParallaxDataLayer';

export const ResearchIdentity: React.FC = () => {
  const { researchIdentity } = PORTFOLIO_DATA;

  const iconMap: Record<string, React.ReactNode> = {
    Compass: <Compass className="w-5 h-5 text-[#F4F4F5]" />,
    BarChart3: <BarChart3 className="w-5 h-5 text-[#F4F4F5]" />,
    Calculator: <Calculator className="w-5 h-5 text-[#F4F4F5]" />,
    Cpu: <Cpu className="w-5 h-5 text-[#F4F4F5]" />,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="research" className="py-24 sm:py-32 bg-[#0B0C0E] relative border-t border-white/15 overflow-hidden">
      <ParallaxDataLayer speed={0.12} />

      <div className="portfolio-container relative z-10 space-y-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="grid-12 mb-12"
        >
          <div className="col-span-12 lg:col-span-8 space-y-4">
            <div className="type-label inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181B20] border border-white/15 uppercase tracking-[0.2em] text-[#F4F4F5]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F5]" />
              <span>Research Identity</span>
            </div>

            <h2 className="type-heading text-white tracking-tight">
              {researchIdentity.headline}
            </h2>

            <p className="type-body text-[#A1A1AA]">
              {researchIdentity.shortCopy}
            </p>
          </div>
        </motion.div>

        {/* 4 Interactive 3D Spotlight Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid-12"
        >
          {researchIdentity.pillars.map((pillar, idx) => (
            <motion.div key={pillar.id} variants={itemVariants} className="col-span-12 md:col-span-6 lg:col-span-3 h-full">
              <SpotlightCard
                enableTilt
                maxTilt={6}
                glassLevel="2"
                spotlightColor="rgba(255, 255, 255, 0.08)"
                className="rounded-2xl p-6 flex flex-col justify-between gap-4 h-full bg-[#121418] border border-white/15 hover:border-white/30 group"
              >
                <div className="space-y-4">
                  {/* Corner Indicator */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#181B20] border border-white/15 flex items-center justify-center group-hover:border-white/30 transition-colors">
                      {iconMap[pillar.iconName]}
                    </div>
                    <span className="type-label text-[#71717A] group-hover:text-[#F4F4F5] transition-colors tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="type-label tracking-[0.18em] uppercase text-[#A1A1AA]">
                      {pillar.subtitle}
                    </div>

                    <h3 className="type-title text-white group-hover:text-[#F4F4F5] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="type-body text-[#A1A1AA]">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                {/* Analytical Tags */}
                <div className="pt-4 border-t border-white/15 flex flex-wrap gap-4">
                  {pillar.metrics.map((m) => (
                    <span
                      key={m}
                      className="type-label px-3 py-1 rounded-lg bg-[#181B20] text-[#F4F4F5] border border-white/15"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
