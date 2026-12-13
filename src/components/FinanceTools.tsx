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
      className="pt-20 sm:pt-24 bg-finance-base relative border-t border-finance-teal/20 overflow-x-clip"
    >
      <ParallaxDataLayer speed={0.1} />

      {/* Section Intro Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-6 sm:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-finance-petrol/60 border border-finance-teal/30 text-xs font-mono uppercase tracking-[0.2em] text-finance-teal mb-3 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-finance-teal animate-pulse" />
              <span>Quantitative & Research Engineering</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.08] mb-3">
              Finance Tools & AI Platforms
            </h2>

            <p className="text-sm sm:text-base text-finance-mist/85 leading-relaxed font-sans max-w-2xl">
              Custom AI platforms built to eliminate equity research bottlenecks: parsing earnings call transcripts, auditing 400+ page SEBI DRHP filings, computing F&O Greeks, and clustering pre-market news.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-finance-petrol/55 border border-finance-teal/30 text-xs font-mono text-finance-lavender self-start lg:self-end shrink-0">
            <span className="w-2 h-2 rounded-full bg-finance-jade" />
            <span>Scroll through 04 Fit-to-Screen Platforms</span>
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
