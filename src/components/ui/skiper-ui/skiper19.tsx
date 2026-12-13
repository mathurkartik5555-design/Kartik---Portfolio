"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  AlertCircle,
  Award,
  BookOpen,
  Eye,
  FileSpreadsheet,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CareerTimelineMilestone, PORTFOLIO_DATA } from "@/data/portfolioData";
import { SpotlightCard } from "@/components/SpotlightCard";

const SKIPER19_PATH_D =
  "M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655C947.587 755.413 1197.56 941.828 936.039 1140.66C745.771 1285.32 321.926 950.737 134.536 1202.19C-6.68295 1391.68 -53.4837 1655.38 131.935 1760.5C478.381 1956.91 1124.19 1515 1201.28 1997.83C1273.66 2451.23 100.805 1864.7 303.794 2668.89";

interface Skiper19TimelineProps {
  milestones?: CareerTimelineMilestone[];
  onInspectCertificate?: (certificateId: string) => void;
}

type LenisLike = {
  scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void;
};

const getMilestoneIcon = (type: string) => {
  switch (type) {
    case "education":
      return <GraduationCap className="w-4 h-4 text-finance-jade" />;
    case "cohort":
      return <Sparkles className="w-4 h-4 text-finance-brass" />;
    case "certification":
      return <ShieldCheck className="w-4 h-4 text-finance-teal" />;
    case "research":
      return <FileSpreadsheet className="w-4 h-4 text-finance-jade" />;
    case "candidacy":
      return <Award className="w-4 h-4 text-finance-brass" />;
    default:
      return <BookOpen className="w-4 h-4 text-finance-mist" />;
  }
};

const LinePath: React.FC<{
  className?: string;
  scrollYProgress: MotionValue<number>;
  prefersReducedMotion: boolean;
}> = ({ className, scrollYProgress, prefersReducedMotion }) => {
  const animatedPathLength = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <svg
      viewBox="0 0 1278 2319"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skiper19StrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#397C78" />
          <stop offset="50%" stopColor="#65B89B" />
          <stop offset="100%" stopColor="#C5A46D" />
        </linearGradient>
      </defs>

      {/* Subtle guide track */}
      <path
        d={SKIPER19_PATH_D}
        stroke="rgba(57, 124, 120, 0.16)"
        strokeWidth="16"
        strokeLinecap="round"
      />

      {/* Scroll-following illuminated stroke */}
      <motion.path
        d={SKIPER19_PATH_D}
        stroke="url(#skiper19StrokeGrad)"
        strokeWidth="16"
        strokeLinecap="round"
        style={{
          pathLength: prefersReducedMotion ? 1 : animatedPathLength,
        }}
      />
    </svg>
  );
};

export const Skiper19Timeline: React.FC<Skiper19TimelineProps> = ({
  milestones = PORTFOLIO_DATA.careerTimeline,
  onInspectCertificate,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [progressPct, setProgressPct] = useState<number>(5);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.85"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    setProgressPct(Math.round(clamped * 100));

    // Determine active milestone closest to upper-middle viewport for crisp HUD tracking
    const targetY = window.innerHeight * 0.38;
    let bestIdx = 0;
    let bestDist = Infinity;

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dist = Math.abs(rect.top - targetY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    if (itemRefs.current.some(Boolean)) {
      setActiveIndex(bestIdx);
    } else if (milestones.length > 1) {
      setActiveIndex(Math.min(milestones.length - 1, Math.floor(clamped * milestones.length)));
    }
  });

  const scrollToMilestone = (idx: number) => {
    const el = itemRefs.current[idx];
    if (!el) return;
    setActiveIndex(idx);

    const win = window as unknown as { __portfolioLenis?: LenisLike };
    const topOffset = el.getBoundingClientRect().top + window.scrollY - 170;

    if (!prefersReducedMotion && win.__portfolioLenis) {
      win.__portfolioLenis.scrollTo(topOffset, { duration: 0.9 });
      return;
    }

    window.scrollTo({
      top: topOffset,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const activeMilestone = milestones[activeIndex] ?? milestones[0];
  const totalCountStr = String(milestones.length).padStart(2, "0");
  const activeStepStr = String((activeMilestone?.step ?? activeIndex + 1)).padStart(2, "0");

  return (
    <div ref={sectionRef} className="relative w-full overflow-x-clip">
      {/* Scroll-Following Skiper19 SVG Path Layer (responsive, non-overflowing) */}
      <div className="pointer-events-none absolute inset-x-0 top-12 bottom-24 flex justify-end overflow-x-clip opacity-35 sm:opacity-45 z-0">
        <LinePath
          className="w-full max-w-[1278px] h-auto"
          scrollYProgress={scrollYProgress}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-finance-petrol/60 border border-finance-teal/30 text-xs font-mono uppercase tracking-[0.2em] text-finance-jade mb-4 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-finance-jade animate-pulse" />
            <span>Chronological Trajectory · Scroll-Following Path</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.08] mb-5">
            Education & Career Milestones
          </h2>

          <p className="text-base sm:text-lg text-finance-mist/85 leading-relaxed font-sans max-w-2xl">
            A verified, chronological record of Kartik Mathur&apos;s academic trajectory, SEBI-mandated NISM qualifications, cohort research, and institutional simulation milestones.
          </p>
        </motion.div>

        {/* Viewport-Following Sticky HUD (clears fixed Navbar via sticky top-20) */}
        <div className="sticky top-20 z-30 mb-8 sm:mb-10">
          <div className="rounded-2xl bg-finance-petrol/90 backdrop-blur-xl border border-finance-jade/40 shadow-institutional px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
              {/* Active Milestone Spotlight */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="px-2.5 py-1 rounded-xl bg-finance-base/85 border border-finance-jade/40 text-xs font-mono font-bold text-finance-jade tabular-nums shrink-0">
                  Milestone {activeStepStr} / {totalCountStr}
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm sm:text-base text-white truncate">
                    {activeMilestone?.title}
                  </div>
                  <div className="text-[11px] font-mono text-finance-lavender truncate">
                    {activeMilestone?.organization} · {activeMilestone?.periodOrDate}
                  </div>
                </div>
              </div>

              {/* Quick Step Navigator & Scroll % */}
              <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
                <div className="hidden lg:flex items-center gap-1">
                  {milestones.map((m, i) => {
                    const isCurrent = i === activeIndex;
                    return (
                      <button
                        key={m.step}
                        type="button"
                        onClick={() => scrollToMilestone(i)}
                        aria-label={`Jump to milestone ${m.step}: ${m.title}`}
                        className={`w-6 h-6 rounded-lg text-[10px] font-mono tabular-nums transition-all border ${
                          isCurrent
                            ? "bg-finance-jade text-finance-base font-bold border-finance-jade shadow-glow-jade"
                            : "bg-finance-base/60 text-finance-mist/75 border-finance-teal/30 hover:text-white hover:border-finance-jade/50"
                        }`}
                      >
                        {String(m.step).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>

                <div className="text-xs font-mono font-semibold text-finance-brass tabular-nums px-2.5 py-1 rounded-lg bg-finance-base/70 border border-finance-brass/30">
                  {prefersReducedMotion ? "100" : progressPct}% Path
                </div>
              </div>
            </div>

            {/* Live Progress Bar synced with scrollYProgress */}
            <div className="mt-2.5 h-1 w-full rounded-full bg-finance-base/80 overflow-hidden border border-finance-teal/20">
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-finance-teal via-finance-jade to-finance-brass"
                style={{
                  scaleX: prefersReducedMotion ? 1 : scrollYProgress,
                }}
              />
            </div>
          </div>
        </div>

        {/* Timeline Milestones Rail */}
        <div className="relative max-w-4xl">
          {/* Vertical Spine Line */}
          <div className="absolute left-4 sm:left-7 top-4 bottom-8 w-px bg-gradient-to-b from-finance-jade via-finance-teal/40 to-transparent hidden sm:block pointer-events-none" />

          {/* Concurrency Note */}
          <div className="mb-10 sm:ml-16 p-4 sm:p-5 rounded-2xl bg-finance-petrol/45 border border-finance-teal/30 text-xs text-finance-lavender/90 flex items-start gap-3.5 backdrop-blur-sm">
            <AlertCircle className="w-4 h-4 text-finance-teal shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white font-mono uppercase tracking-wider mr-2">
                Timeline Alignment Note:
              </span>
              <span>
                Kartik is currently pursuing his B.Com (Honours) degree at VIPS-TC, Delhi. Regulatory certifications (NISM Series VIII &amp; XV), Equity Research Cohort, VRL Logistics initiating coverage, AmplifyME simulator, McKinsey.org Forward, and Fidelity International simulation milestones were completed alongside academic terms.
              </span>
            </div>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {milestones.map((item, idx) => {
              const isActive = idx === activeIndex;
              const stepLabel = String(item.step).padStart(2, "0");

              return (
                <motion.div
                  key={item.step}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2) }}
                  className="relative sm:pl-16"
                >
                  {/* Node Marker on Spine */}
                  <div
                    className={`absolute left-7 top-7 -translate-x-1/2 w-4 h-4 rounded-full border-2 hidden sm:flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-finance-jade border-white scale-110 shadow-glow-jade"
                        : "bg-finance-petrol border-finance-jade"
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? "bg-finance-base" : "bg-finance-jade"
                      }`}
                    />
                  </div>

                  <SpotlightCard
                    enableTilt={!prefersReducedMotion}
                    maxTilt={3}
                    glassLevel="2"
                    spotlightColor="rgba(101, 184, 155, 0.16)"
                    className={`rounded-3xl transition-all duration-300 ${
                      isActive
                        ? "ring-1 ring-finance-jade/60 shadow-glow-jade"
                        : "border-finance-teal/25"
                    }`}
                  >
                    <div className="p-5 sm:p-7 group">
                      {/* Top Row */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3.5">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-mono text-finance-lavender mb-1.5">
                            {getMilestoneIcon(item.type)}
                            <span className="text-finance-brass font-semibold uppercase tracking-[0.14em]">
                              <span className="tabular-nums">{stepLabel}</span> // {item.organization}
                            </span>
                          </div>

                          <h3 className="font-display font-bold text-lg sm:text-2xl text-white group-hover:text-finance-jade transition-colors leading-snug">
                            {item.title}
                          </h3>
                        </div>

                        {/* Status & Score Pills */}
                        <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 shrink-0">
                          {item.scoreOrDetail && (
                            <span className="text-xs font-mono font-bold text-finance-jade bg-finance-petrol/85 border border-finance-jade/35 px-3 py-1 rounded-full shadow-sm tabular-nums">
                              {item.scoreOrDetail}
                            </span>
                          )}
                          <span className="text-xs font-mono text-finance-mist/80 tabular-nums">
                            {item.periodOrDate}
                          </span>
                        </div>
                      </div>

                      {/* Body Description */}
                      <p className="text-sm sm:text-[15px] text-finance-mist/90 leading-relaxed font-sans mb-3">
                        {item.description}
                      </p>

                      {/* Footer Row: Note & Optional Certificate Inspect CTA */}
                      {(item.note || item.certificateId) && (
                        <div className="pt-3 border-t border-finance-teal/15 mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="text-[11px] font-mono text-finance-lavender/75">
                            {item.note ? `* ${item.note}` : `Status: ${item.statusBadge}`}
                          </div>

                          {item.certificateId && onInspectCertificate && (
                            <button
                              type="button"
                              onClick={() => onInspectCertificate(item.certificateId!)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-finance-petrol/75 hover:bg-finance-jade text-finance-jade hover:text-finance-base border border-finance-jade/40 text-xs font-mono font-semibold transition-all self-start sm:self-auto shrink-0"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Inspect Certificate</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Skiper19 Summary Dossier Banner */}
        <div className="mt-14 sm:mt-20 rounded-3xl bg-gradient-to-br from-finance-petrol via-finance-navy/90 to-finance-base border border-finance-teal/40 p-6 sm:p-10 text-finance-mist shadow-institutional">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-finance-teal/25">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-finance-jade font-semibold mb-2">
                Research &amp; Credential Dossier Summary
              </div>
              <h3 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none">
                Kartik Mathur
              </h3>
              <p className="mt-2 font-mono text-sm sm:text-base text-finance-brass uppercase tracking-wider">
                Equity Research &amp; AI Finance
              </p>
            </div>

            <div className="text-xs font-mono text-finance-lavender/85 uppercase tracking-wider">
              {totalCountStr} Verified Milestones Logged
            </div>
          </div>

          <div className="pt-6 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 uppercase font-mono text-xs sm:text-sm">
            <div>
              <div className="text-[10px] tracking-[0.18em] text-finance-lavender/75 mb-1">
                Location &amp; Degree
              </div>
              <div className="font-semibold text-white">Delhi, India</div>
              <div className="text-xs text-finance-jade">VIPS-TC · B.Com (H)</div>
            </div>

            <div>
              <div className="text-[10px] tracking-[0.18em] text-finance-lavender/75 mb-1">
                Global Candidacy
              </div>
              <div className="font-semibold text-white">CFA Level I</div>
              <div className="text-xs text-finance-brass">Active Candidate</div>
            </div>

            <div>
              <div className="text-[10px] tracking-[0.18em] text-finance-lavender/75 mb-1">
                Regulatory Licenses
              </div>
              <div className="font-semibold text-white">NISM Series VIII &amp; XV</div>
              <div className="text-xs text-finance-jade">SEBI Mandated</div>
            </div>

            <div>
              <div className="text-[10px] tracking-[0.18em] text-finance-lavender/75 mb-1">
                Flagship Coverage
              </div>
              <div className="font-semibold text-white">VRL Logistics Ltd.</div>
              <div className="text-xs text-finance-brass">34-Page Report</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Skiper19: React.FC = () => <Skiper19Timeline />;
