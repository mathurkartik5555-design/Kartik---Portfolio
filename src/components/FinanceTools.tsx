import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ParallaxDataLayer } from './ParallaxDataLayer';
import { StickyCard002, StickyProjectCardData } from './ui/skiper-ui/skiper17';

export const FinanceTools: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;

  const projectCards: StickyProjectCardData[] = useMemo(() => {
    return projects.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      headline: p.headline,
      description: p.description,
      features: p.features,
      tags: p.tags,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl,
      statusBadge: p.statusBadge,
      disclaimer: p.disclaimer,
      accentColor: p.accentColor,
      image: p.imagePreview ?? p.screenshotUrl ?? '',
      alt: `${p.title} platform interface preview`,
      pipeline: p.pipeline,
    }));
  }, [projects]);

  return (
    <section
      id="projects"
      className="pt-20 sm:pt-24 bg-[#0B0C0E] relative border-t border-white/15 overflow-x-clip"
    >
      <ParallaxDataLayer speed={0.1} />

      {/* Section Intro Header */}
      <div className="portfolio-container relative z-10 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="grid-12 items-end"
        >
          <div className="col-span-12 lg:col-span-8 space-y-4">
            <div className="type-label inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181B20] border border-white/15 uppercase tracking-[0.2em] text-[#F4F4F5]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F5] animate-pulse" />
              <span>Quantitative &amp; Research Engineering</span>
            </div>

            <h2 className="type-heading text-white tracking-tight">
              Finance Tools &amp; AI Platforms
            </h2>

            <p className="type-body text-[#A1A1AA]">
              Custom AI platforms built to eliminate equity research bottlenecks: parsing earnings call transcripts, auditing 400+ page SEBI DRHP filings, computing F&amp;O Greeks, and clustering pre-market news.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
            <div className="type-label inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#181B20] border border-white/15 text-[#A1A1AA]">
              <span className="w-2 h-2 rounded-full bg-[#F4F4F5]" />
              <span>Scroll through 04 Fit-to-Screen Platforms</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Skiper17 Fit-to-Screen Scroll-Driven Project Stack */}
      <div className="relative z-10">
        <StickyCard002 cards={projectCards} />
      </div>
    </section>
  );
};
