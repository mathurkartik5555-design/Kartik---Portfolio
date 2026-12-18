import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Download,
  Table,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Network,
  Scale,
  ShieldCheck,
  TrendingUp,
  FileSpreadsheet,
  Building2,
  BookOpen,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { ScrollDissolveReveal } from './ScrollDissolveReveal';
import { SpotlightCard } from './SpotlightCard';
import { AnimatedCounter } from './AnimatedCounter';
import { ParallaxDataLayer } from './ParallaxDataLayer';

export const FeaturedResearch: React.FC = () => {
  const { featuredResearch } = PORTFOLIO_DATA;
  const [activeStage, setActiveStage] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const readingPercentage = useTransform(scrollYProgress, (v) =>
    Math.min(100, Math.max(0, Math.round(v * 100)))
  );
  const [progressPercent, setProgressPercent] = useState<number>(0);

  React.useEffect(() => {
    return readingPercentage.on('change', (latest) => {
      setProgressPercent(latest);
    });
  }, [readingPercentage]);

  const stageIcons = [
    <Network className="w-4 h-4 text-[#F4F4F5]" />,
    <BarChart3 className="w-4 h-4 text-[#F4F4F5]" />,
    <Scale className="w-4 h-4 text-[#F4F4F5]" />,
    <TrendingUp className="w-4 h-4 text-[#F4F4F5]" />,
    <ShieldCheck className="w-4 h-4 text-[#F4F4F5]" />,
    <FileSpreadsheet className="w-4 h-4 text-[#F4F4F5]" />,
  ];

  const stagesFlow = [
    'Business',
    'Industry',
    'Financials',
    'Valuation',
    'Governance & Risk',
    'Research Conclusion',
  ];

  const renderMetricValue = (label: string, rawValue: string) => {
    if (label.includes('Length')) {
      return <AnimatedCounter value={34} suffix=" Pages" duration={1.2} />;
    }
    if (label.includes('Revenue')) {
      return (
        <span className="flex items-center">
          <AnimatedCounter prefix="₹" value={3221} suffix=" Cr" duration={1.4} />
        </span>
      );
    }
    if (label.includes('Margin')) {
      return <AnimatedCounter value={20.8} decimals={1} suffix="%" duration={1.3} />;
    }
    if (label.includes('ROE')) {
      return <AnimatedCounter value={21.0} decimals={1} suffix="%" duration={1.3} />;
    }
    if (label.includes('Fleet')) {
      return <AnimatedCounter value={77} suffix="%" duration={1.2} />;
    }
    return <span className="tabular-nums">{rawValue}</span>;
  };

  return (
    <section
      ref={sectionRef}
      id="vrl-logistics"
      className="py-24 sm:py-32 bg-[#0B0C0E] relative border-t border-white/15 overflow-hidden"
    >
      {/* Sticky Editorial Reading Depth Progress Tracker */}
      <div className="sticky top-0 left-0 right-0 z-40 bg-[#0B0C0E]/90 backdrop-blur-xl border-b border-white/15 py-2 transition-all">
        <div className="portfolio-container flex items-center justify-between gap-4">
          <div className="type-label flex items-center gap-2 text-[#A1A1AA] truncate">
            <BookOpen className="w-3.5 h-3.5 text-[#F4F4F5] shrink-0" />
            <span className="text-[#F4F4F5] uppercase tracking-wider shrink-0">RESEARCH DOSSIER:</span>
            <span className="text-white truncate">VRL Logistics Ltd. (NSE: VRLLOG) Initiating Coverage</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="type-label text-[#71717A] uppercase tracking-widest hidden sm:inline">
              Reading Depth
            </span>
            <span className="type-label tabular-nums text-[#F4F4F5] bg-[#181B20] px-2.5 py-0.5 rounded border border-white/15">
              {progressPercent}%
            </span>
          </div>
        </div>

        {/* Dynamic reading depth progress bar */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E4E4E7] origin-left pointer-events-none"
        />
      </div>

      {/* Parallax Background Data & Micro-Grid Layers */}
      <div className="absolute inset-0 bg-financial-grid opacity-20 pointer-events-none" />
      <ParallaxDataLayer speed={0.15} />

      <div className="portfolio-container relative z-10 pt-8 space-y-4">
        {/* Academic Project Label & Header */}
        <div className="grid-12 mb-12">
          <ScrollDissolveReveal className="col-span-12 lg:col-span-9 space-y-4">
            <div className="type-label inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181B20] border border-white/15 text-[#F4F4F5]">
              <Building2 className="w-3.5 h-3.5 text-[#F4F4F5]" />
              <span className="tracking-wide">Academic &amp; Cohort Research Project · The Valuation School</span>
            </div>

            <h2 className="type-heading text-white tracking-tight">
              {featuredResearch.title}
            </h2>

            <div className="type-title text-[#F4F4F5]">
              &ldquo;{featuredResearch.subtitle}&rdquo;
            </div>

            <p className="type-body text-[#A1A1AA]">
              {featuredResearch.overview}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="type-label bg-[#181B20] text-white px-3 py-1 rounded-md border border-white/15">
                {featuredResearch.ticker}
              </span>
              <span className="type-label text-[#F4F4F5]">Initiating Coverage (34 Pages)</span>
              <span className="type-label text-[#A1A1AA]">Mentor: {featuredResearch.mentor}</span>
              <span className="type-label text-[#71717A]">{featuredResearch.date}</span>
            </div>
          </ScrollDissolveReveal>
        </div>

        {/* Sequential Metric Reveal Cards */}
        <div className="grid-12 mb-12">
          {featuredResearch.keyMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="col-span-6 sm:col-span-4 lg:col-span-2"
            >
              <SpotlightCard
                glassLevel="2"
                spotlightColor="rgba(255, 255, 255, 0.08)"
                className="rounded-xl p-4 h-full flex flex-col justify-between gap-4 bg-[#121418] border border-white/15 hover:border-white/30 transition-colors"
              >
                <div className="space-y-4">
                  <div className="type-label uppercase tracking-[0.16em] text-[#71717A] truncate">
                    {metric.label}
                  </div>
                  <div className="type-title text-white">
                    {renderMetricValue(metric.label, metric.value)}
                  </div>
                </div>
                <div className="type-label text-[#A1A1AA] truncate">
                  {metric.detail}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Scroll-Animated Research Flow Line & Stages */}
        <div className="grid-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="col-span-12 bg-[#121418] rounded-2xl p-6 sm:p-8 border border-white/15 space-y-4"
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/15">
              <div className="space-y-4">
                <div className="type-label uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Research Methodology Sequence
                </div>
                <h3 className="type-title text-white">
                  Sequential Analysis &amp; Thesis Construction
                </h3>
              </div>

              <div className="type-label text-[#F4F4F5] bg-[#181B20] px-3.5 py-1.5 rounded-lg border border-white/15 self-start md:self-auto tabular-nums">
                Stage 0{activeStage + 1} of 06
              </div>
            </div>

            {/* SVG Animated Flow Line Connecting Stages */}
            <div className="relative hidden md:block py-2">
              <svg viewBox="0 0 800 24" className="w-full h-6 overflow-visible">
                <line x1="20" y1="12" x2="780" y2="12" stroke="#272A32" strokeWidth="2" strokeDasharray="4 4" />
                <motion.line
                  x1="20"
                  y1="12"
                  x2="780"
                  y2="12"
                  stroke="#E4E4E7"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
              </svg>
            </div>

            {/* Illuminated Stages Selector Buttons */}
            <div className="grid-12">
              {featuredResearch.modules.map((mod, idx) => {
                const isSelected = activeStage === idx;
                return (
                  <button
                    key={mod.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`col-span-6 sm:col-span-4 lg:col-span-2 p-4 rounded-xl text-left transition-all duration-200 focus:outline-none relative overflow-hidden space-y-4 ${
                      isSelected
                        ? 'bg-[#1E2128] border border-white/40 text-white'
                        : 'bg-[#181B20] hover:bg-[#1E2128] border border-white/15 text-[#A1A1AA]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="type-label text-[#F4F4F5] tabular-nums">
                        {mod.step}
                      </span>
                      {stageIcons[idx]}
                    </div>
                    <div className="type-label truncate text-white">
                      {stagesFlow[idx]}
                    </div>
                    {isSelected && (
                      <motion.div
                        layoutId="active-stage-line"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F4F4F5]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="bg-[#181B20] border border-white/15 rounded-2xl p-6 space-y-4"
              >
                <div className="type-label text-[#A1A1AA] flex items-center gap-2 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F5]" />
                  <span>Stage 0{activeStage + 1} Analytical Focus:</span>
                </div>

                <h4 className="type-title text-white">
                  {featuredResearch.modules[activeStage].name}
                </h4>

                <p className="type-body text-[#A1A1AA]">
                  {featuredResearch.modules[activeStage].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Verified Analytical Topics Grid */}
            <div className="grid-12">
              <div className="col-span-12 md:col-span-6 lg:col-span-4 flex items-start gap-2 bg-[#0B0C0E] p-4 rounded-xl border border-white/15 type-body text-[#F4F4F5]">
                <CheckCircle2 className="w-4 h-4 text-[#F4F4F5] shrink-0 mt-1" />
                <span>Linked 3-statement model &amp; revenue schedule linking</span>
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 flex items-start gap-2 bg-[#0B0C0E] p-4 rounded-xl border border-white/15 type-body text-[#F4F4F5]">
                <CheckCircle2 className="w-4 h-4 text-[#F4F4F5] shrink-0 mt-1" />
                <span>Unlevered DCF with WACC &amp; terminal sensitivity matrices</span>
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 flex items-start gap-2 bg-[#0B0C0E] p-4 rounded-xl border border-white/15 type-body text-[#F4F4F5]">
                <CheckCircle2 className="w-4 h-4 text-[#F4F4F5] shrink-0 mt-1" />
                <span>DuPont analysis benchmarking ROE, ROCE &amp; margins</span>
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 flex items-start gap-2 bg-[#0B0C0E] p-4 rounded-xl border border-white/15 type-body text-[#F4F4F5]">
                <CheckCircle2 className="w-4 h-4 text-[#F4F4F5] shrink-0 mt-1" />
                <span>Indian road freight TAM ($178B → $429B at 6.48% CAGR)</span>
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 flex items-start gap-2 bg-[#0B0C0E] p-4 rounded-xl border border-white/15 type-body text-[#F4F4F5]">
                <CheckCircle2 className="w-4 h-4 text-[#F4F4F5] shrink-0 mt-1" />
                <span>Quarterly concall tracking &amp; guidance shifts</span>
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 flex items-start gap-2 bg-[#0B0C0E] p-4 rounded-xl border border-white/15 type-body text-[#F4F4F5]">
                <CheckCircle2 className="w-4 h-4 text-[#F4F4F5] shrink-0 mt-1" />
                <span>Promoter holding, KMP remuneration &amp; governance audit</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Peer Comps & Direct Document Download Block */}
        <div className="grid-12 items-stretch mb-12">
          {/* Peer Comps Table (7 Cols) */}
          <div className="col-span-12 lg:col-span-7">
            <SpotlightCard
              glassLevel="2"
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-4 bg-[#121418] border border-white/15"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="type-label uppercase tracking-[0.18em] text-[#F4F4F5] flex items-center gap-2">
                    <Scale className="w-4 h-4 text-[#F4F4F5]" />
                    <span>Peer Benchmarking Framework</span>
                  </div>
                  <span className="type-label text-[#A1A1AA]">Multiples: EV/EBIT &amp; EV/Rev</span>
                </div>

                <p className="type-body text-[#A1A1AA]">
                  VRL Logistics Ltd. was compared across operational efficiency, margin durability, and enterprise multiples against global freight networks and domestic leaders:
                </p>

                <div className="space-y-4">
                  {featuredResearch.peersAnalyzed.map((peer) => (
                    <div
                      key={peer.name}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#181B20] border border-white/15 hover:border-white/30 transition-colors"
                    >
                      <div className="type-body text-white">{peer.name}</div>
                      <div className="type-label text-[#A1A1AA]">{peer.type}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 type-label text-[#71717A]">
                Comparative metrics: EV/EBITDA, ROE, ROCE, Capex Intensity &amp; Fleet Debt Profile.
              </div>
            </SpotlightCard>
          </div>

          {/* Download Action Card (5 Cols) */}
          <div className="col-span-12 lg:col-span-5">
            <SpotlightCard
              glassLevel="3"
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-4 bg-[#121418] border border-white/15 relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="type-label uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Official Report Assets
                </div>
                <h3 className="type-title text-white">
                  Download Initiating Coverage Report
                </h3>
                <p className="type-body text-[#A1A1AA]">
                  Access the verified 34-page institutional initiation document and the linked financial model.
                </p>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#181B20] border border-white/15">
                  <div className="w-14 h-20 rounded-lg overflow-hidden border border-white/15 bg-[#0B0C0E] shrink-0">
                    <img
                      src={featuredResearch.coverImage}
                      alt="VRL Logistics Initiating Coverage Cover"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="space-y-4 min-w-0">
                    <div className="type-body text-white truncate">VRL Logistics Report.pdf</div>
                    <div className="type-label text-[#A1A1AA]">Format: PDF · 34 Pages · 1.2 MB</div>
                    <div className="type-label text-[#71717A]">Cohort Research Document</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {/* Accent Occurrence #2 */}
                <a
                  href={featuredResearch.pdfUrl}
                  download="VRL_Logistics_Initiating_Coverage_Report_Kartik_Mathur.pdf"
                  data-accent="primary-cta-report"
                  className="type-body w-full py-4 px-6 rounded-xl bg-[#D4A853] text-[#0B0C0E] hover:brightness-110 transition-all inline-flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-[#0B0C0E]" />
                  <span>Download Coverage Report (PDF)</span>
                </a>

                <MagneticButton
                  variant="secondary"
                  href={featuredResearch.excelUrl}
                  download="VRL_Logistics_Financial_Model_Kartik_Mathur.xlsx"
                  className="type-body w-full py-4 bg-[#181B20] hover:bg-[#272A32] text-[#F4F4F5] border border-white/15"
                >
                  <Table className="w-4 h-4 text-[#F4F4F5]" />
                  <span>Financial Model (.xlsx)</span>
                </MagneticButton>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Academic Disclaimer Box */}
        <div className="grid-12">
          <div className="col-span-12 p-5 rounded-2xl bg-[#121418] border border-white/15 flex items-start gap-4">
            <AlertTriangle className="w-4 h-4 text-[#A1A1AA] shrink-0 mt-1" />
            <div className="type-label text-[#A1A1AA]">
              <span className="text-[#F4F4F5] uppercase tracking-wider mr-2">
                Academic &amp; Portfolio Research Project Disclaimer:
              </span>
              <span>
                This academic research project was conducted as part of the Equity Research Cohort at The Valuation School. It is presented for educational and portfolio demonstration purposes only and does not constitute professional employment experience, investment advice, a target price, or a recommendation to buy, sell, or hold any security.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
