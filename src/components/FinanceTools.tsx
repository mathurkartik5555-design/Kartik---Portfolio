import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Cpu,
  ArrowUpRight,
  TrendingUp,
  Newspaper,
  FileText,
  CheckCircle2,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { ParallaxDataLayer } from './ParallaxDataLayer';
import { CoverflowDrag, CoverflowItem } from './ui/CoverflowDrag';

const PROJECT_ICONS: Record<string, React.ReactNode> = {
  'the-concall': <Cpu className="w-5 h-5 text-finance-jade" />,
  'drhp-analyzer': <FileText className="w-5 h-5 text-finance-brass" />,
  'optionforge': <TrendingUp className="w-5 h-5 text-finance-jade" />,
  'news-aggregator': <Newspaper className="w-5 h-5 text-finance-teal" />,
};

const PROJECT_PIPELINES: Record<string, { input: string; output: string }> = {
  'the-concall': {
    input: 'Earnings Call Audio / PDF',
    output: '2-Min Capex & Guidance Brief',
  },
  'drhp-analyzer': {
    input: '400+ Page SEBI DRHP Filing',
    output: 'Red-Flag Audit & Valuation Summary',
  },
  'optionforge': {
    input: 'NSE F&O Option Chains',
    output: 'Real-Time Greeks & Payoff Curves',
  },
  'news-aggregator': {
    input: 'BSE, NSE, Reuters & Mint Feeds',
    output: 'Sector-Clustered Pre-Market Intel',
  },
};

export const FinanceTools: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [viewMode, setViewMode] = useState<'coverflow' | 'grid'>('coverflow');
  const [activeProjectIdx, setActiveProjectIdx] = useState<number>(0);

  // Convert projects to Coverflow items (memoized)
  const coverflowItems: CoverflowItem[] = useMemo(() => {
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
      disclaimer: p.disclaimer,
      accentColor: p.accentColor,
      screenshotUrl: p.screenshotUrl,
      image: p.screenshotUrl,
      alt: p.title,
      pipeline: p.pipeline ?? PROJECT_PIPELINES[p.id],
    }));
  }, [projects]);

  const activeProject = projects[activeProjectIdx] ?? projects[0];

  return (
    <section id="projects" className="py-24 sm:py-32 bg-finance-base relative border-t border-finance-teal/20 overflow-hidden">
      <ParallaxDataLayer speed={0.12} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header & View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-finance-petrol/60 border border-finance-teal/30 text-xs font-mono uppercase tracking-[0.2em] text-finance-teal mb-4 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-finance-teal animate-pulse" />
              <span>Quantitative & Research Engineering</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.08] mb-5">
              Finance Tools & AI Platforms
            </h2>

            <p className="text-base sm:text-lg text-finance-mist/85 leading-relaxed font-sans max-w-2xl">
              Custom software platforms built to eliminate research bottlenecks: parsing corporate earnings calls, auditing 400+ page DRHP filings, computing derivatives risk parameters, and synthesizing pre-market news feeds.
            </p>
          </motion.div>

          {/* View Mode Toggle Controls */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-finance-petrol/70 border border-finance-teal/30 backdrop-blur-md self-start lg:self-end"
          >
            <button
              type="button"
              onClick={() => setViewMode('coverflow')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                viewMode === 'coverflow'
                  ? 'bg-finance-jade text-finance-base shadow-glow-jade'
                  : 'text-finance-mist hover:text-white hover:bg-finance-teal/30'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>3D Coverflow</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-finance-jade text-finance-base shadow-glow-jade'
                  : 'text-finance-mist hover:text-white hover:bg-finance-teal/30'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Spec Grid</span>
            </button>
          </motion.div>
        </div>

        {/* View 1: 3D Coverflow Showcase */}
        {viewMode === 'coverflow' && (
          <motion.div
            key="coverflow-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {/* Coverflow Deck Container */}
            <div className="relative rounded-3xl p-3 sm:p-6 bg-gradient-to-b from-finance-petrol/40 via-finance-base/60 to-finance-base/90 border border-finance-teal/30 shadow-institutional">
              <div className="h-[520px] sm:h-[560px] w-full">
                <CoverflowDrag
                  items={coverflowItems}
                  cardHeight={88}
                  cardWidth={115}
                  spread={1.05}
                  gap={0}
                  radius={22}
                  dim={0.9}
                  ringColor="#65B89B"
                  sensitivity={5.2}
                  onActiveChange={(idx) => setActiveProjectIdx(idx)}
                />
              </div>
            </div>

            {/* Focused Platform Quick Breakdown */}
            {activeProject && (
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="p-6 sm:p-8 rounded-3xl bg-finance-surface/80 border border-finance-teal/30 shadow-institutional backdrop-blur-md"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-finance-teal/20 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-finance-petrol/80 border border-finance-teal/40 flex items-center justify-center shrink-0">
                      {PROJECT_ICONS[activeProject.id]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono uppercase tracking-widest text-finance-jade font-semibold">
                          Active Focus
                        </span>
                        <span className="text-finance-teal/60">·</span>
                        <span className="text-xs font-mono text-finance-lavender">
                          {activeProject.category}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                        {activeProject.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl text-xs font-semibold text-finance-base bg-finance-jade hover:bg-finance-jade/90 transition-all shadow-md active:scale-95"
                    >
                      <span>Launch Platform</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-finance-petrol/70 hover:bg-finance-teal/30 border border-finance-teal/30 text-finance-mist hover:text-white transition-all shrink-0 active:scale-95"
                      title="Inspect Source Code on GitHub"
                      aria-label="Inspect Source Code on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Core Capabilities Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {activeProject.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-3.5 rounded-2xl bg-finance-base/60 border border-finance-teal/20 flex items-start gap-2.5 text-xs text-finance-mist/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-finance-jade shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* View 2: Full Specification Grid */}
        {viewMode === 'grid' && (
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          >
            {projects.map((project, idx) => {
              const pipeline = project.pipeline ?? PROJECT_PIPELINES[project.id];

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex"
                >
                  <SpotlightCard
                    enableTilt
                    maxTilt={4}
                    spotlightColor={
                      idx === 0
                        ? "rgba(101, 184, 155, 0.18)"
                        : idx === 1
                        ? "rgba(197, 164, 109, 0.18)"
                        : idx === 2
                        ? "rgba(101, 184, 155, 0.18)"
                        : "rgba(57, 124, 120, 0.18)"
                    }
                    glassLevel="2"
                    className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between w-full border border-finance-teal/30 hover:border-finance-jade/50 transition-all shadow-institutional"
                  >
                    <div>
                      {/* Top Status & Category Row */}
                      <div className="flex items-center justify-between pb-4 border-b border-finance-teal/20 mb-5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-finance-petrol/80 border border-finance-teal/30 flex items-center justify-center">
                            {PROJECT_ICONS[project.id]}
                          </div>
                          <div>
                            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-finance-lavender block">
                              Platform 0{idx + 1}
                            </span>
                            <span className="text-xs font-mono font-semibold text-white truncate max-w-[140px] block">
                              {project.category}
                            </span>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 font-semibold shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Live</span>
                        </span>
                      </div>

                      {/* Project Title & Short Purpose */}
                      <h3 className="font-display font-bold text-lg text-white mb-2 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-finance-mist/85 leading-relaxed font-sans mb-5">
                        {project.description}
                      </p>

                      {/* Architecture Pipeline Flow */}
                      {pipeline && (
                        <div className="p-3 rounded-xl bg-finance-base/80 border border-finance-teal/20 mb-5 space-y-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-finance-lavender/80 block font-semibold">
                            Workflow Pipeline:
                          </span>
                          <div className="flex items-center justify-between text-[11px] font-mono text-finance-mist/90 gap-1.5">
                            <span className="truncate bg-finance-petrol/60 px-2 py-0.5 rounded border border-finance-teal/20 text-finance-mist">
                              {pipeline.input}
                            </span>
                            <span className="text-finance-teal shrink-0 font-bold">→</span>
                            <span className="truncate bg-finance-petrol/60 px-2 py-0.5 rounded border border-finance-teal/20 text-finance-jade font-semibold">
                              {pipeline.output}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Key Technical Capabilities */}
                      <div className="space-y-2 mb-5">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-finance-lavender/80 block font-semibold">
                          Core Capabilities:
                        </span>
                        {project.features.slice(0, 3).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs text-finance-mist/85">
                            <CheckCircle2 className="w-3.5 h-3.5 text-finance-jade shrink-0 mt-0.5" />
                            <span className="leading-snug">{feat}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Chips */}
                      <div className="flex flex-wrap gap-1 mb-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-finance-petrol/50 text-finance-lavender border border-finance-teal/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="pt-4 border-t border-finance-teal/20 flex items-center justify-between gap-2.5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-finance-base bg-finance-jade hover:bg-finance-jade/90 transition-all shadow-md active:scale-95"
                      >
                        <span>Launch App</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-finance-petrol/70 hover:bg-finance-teal/30 border border-finance-teal/30 text-finance-mist hover:text-white transition-all shrink-0 active:scale-95"
                        title="Inspect Source Code on GitHub"
                        aria-label="Inspect Source Code on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        )}

      </div>
    </section>
  );
};
