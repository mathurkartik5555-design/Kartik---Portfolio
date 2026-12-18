import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { ScrollDissolveReveal } from './ScrollDissolveReveal';
import { ParallaxDataLayer } from './ParallaxDataLayer';

export const Skills: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-24 sm:py-32 bg-[#0B0C0E] relative border-t border-white/15 overflow-hidden">
      <ParallaxDataLayer speed={0.1} />

      <div className="portfolio-container relative z-10 space-y-4">
        {/* Section Header */}
        <div className="grid-12 mb-12">
          <ScrollDissolveReveal className="col-span-12 lg:col-span-8 space-y-4">
            <div className="type-label inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181B20] border border-white/15 uppercase tracking-[0.2em] text-[#F4F4F5]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F5]" />
              <span>Capabilities Matrix</span>
            </div>

            <h2 className="type-heading text-white tracking-tight">
              Analytical Skills &amp; Competencies
            </h2>

            <p className="type-body text-[#A1A1AA]">
              Core institutional competencies across business forensics, three-statement financial modeling, DCF valuation, and derivatives risk mechanics.
            </p>
          </ScrollDissolveReveal>
        </div>

        {/* Skills Clusters Grid */}
        <div className="grid-12">
          {skills.map((cluster, cIdx) => (
            <motion.div
              key={cluster.category}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: cIdx * 0.1 }}
              className="col-span-12 md:col-span-6"
            >
              <SpotlightCard
                enableTilt
                maxTilt={3}
                glassLevel="2"
                spotlightColor="rgba(255, 255, 255, 0.08)"
                className="rounded-2xl p-6 sm:p-8 h-full bg-[#121418] border border-white/15 hover:border-white/30 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/15">
                    <h3 className="type-title text-white">
                      {cluster.category}
                    </h3>
                    <span className="type-label text-[#F4F4F5] bg-[#181B20] px-3 py-1.5 rounded-lg border border-white/15 tabular-nums">
                      {cluster.skills.length}+ Competencies
                    </span>
                  </div>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-4">
                    {cluster.skills.map((skill) => (
                      <motion.div
                        key={skill}
                        whileHover={{ scale: 1.03, y: -2 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                        className="type-body inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#181B20] hover:bg-[#272A32] border border-white/15 hover:border-white/30 text-[#F4F4F5] hover:text-white transition-colors duration-200 cursor-default group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A1A1AA] group-hover:bg-white transition-colors" />
                        <span>{skill}</span>
                      </motion.div>
                    ))}

                    {/* Non-exhaustive indicator pill */}
                    <div className="type-label inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1E2128] border border-white/15 text-[#A1A1AA]">
                      <Sparkles className="w-3.5 h-3.5 text-[#F4F4F5]" />
                      <span>+ etc. &amp; expanded frameworks</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 type-label text-[#71717A] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  <span>Non-exhaustive institutional toolkit</span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Global Non-exhaustive Summary Banner */}
        <div className="grid-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-12 p-5 rounded-2xl bg-[#121418] border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="type-body text-[#A1A1AA] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F4F4F5] animate-pulse shrink-0" />
              <span>Comprehensive coverage across fundamental equity research, relative valuation, concall synthesis, and LBO/Private Equity modeling frameworks.</span>
            </div>
            <span className="type-label text-[#F4F4F5] shrink-0 uppercase tracking-wider">
              Continually Expanded
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
