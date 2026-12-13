"use client";

import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  FileText,
  Github,
  Newspaper,
  TrendingUp,
} from "lucide-react";

import { cn } from "@/lib/utils";

export interface StickyProjectCardData {
  id: number | string;
  title: string;
  category?: string;
  headline?: string;
  description?: string;
  features?: string[];
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
  statusBadge?: string;
  disclaimer?: string;
  accentColor?: string;
  image: string;
  alt?: string;
  pipeline?: { input: string; output: string };
}

interface StickyCard002Props {
  cards: StickyProjectCardData[];
  className?: string;
  containerClassName?: string;
  cardClassName?: string;
}

const PROJECT_ICONS: Record<string, React.ReactNode> = {
  "the-concall": <Cpu className="w-4 h-4 text-finance-jade" />,
  "drhp-analyzer": <FileText className="w-4 h-4 text-finance-brass" />,
  optionforge: <TrendingUp className="w-4 h-4 text-finance-jade" />,
  "news-aggregator": <Newspaper className="w-4 h-4 text-finance-teal" />,
};

const SHORT_LABELS: Record<string, string> = {
  "the-concall": "The Concall",
  "drhp-analyzer": "DRHP Analyzer",
  optionforge: "OptionForge",
  "news-aggregator": "News Intel",
};

type LenisLike = {
  scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void;
};

function scrollToTargetY(y: number, instant = false) {
  const win = window as unknown as { __portfolioLenis?: LenisLike };
  if (!instant && win.__portfolioLenis) {
    win.__portfolioLenis.scrollTo(y, { duration: 1.0 });
    return;
  }
  window.scrollTo({
    top: y,
    behavior: instant ? "auto" : "smooth",
  });
}

function getInitialReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const StickyCard002: React.FC<StickyCard002Props> = ({
  cards,
  className,
  containerClassName,
  cardClassName,
}) => {
  const container = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(getInitialReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useGSAP(
    () => {
      const isReduced =
        prefersReducedMotion ||
        (typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches);

      if (isReduced || !stageRef.current || cards.length <= 1) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const cardElements = cardRefs.current.slice(0, cards.length);
      const totalCards = cardElements.length;

      if (!cardElements[0]) return;

      gsap.set(cardElements[0], {
        y: "0%",
        scale: 1,
        rotation: 0,
        opacity: 1,
        zIndex: 1,
      });

      for (let i = 1; i < totalCards; i++) {
        const el = cardElements[i];
        if (!el) continue;
        gsap.set(el, {
          y: "100%",
          scale: 1,
          rotation: 0,
          opacity: 1,
          zIndex: i + 1,
        });
      }

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (totalCards - 1)}`,
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              totalCards - 1,
              Math.max(0, Math.round(self.progress * (totalCards - 1))),
            );
            setActiveIndex(idx);
          },
        },
      });

      scrollTriggerRef.current = scrollTimeline.scrollTrigger ?? null;

      for (let i = 0; i < totalCards - 1; i++) {
        const currentCard = cardElements[i];
        const nextCard = cardElements[i + 1];
        if (!currentCard || !nextCard) continue;

        scrollTimeline.to(
          currentCard,
          {
            scale: 0.92,
            rotation: i % 2 === 0 ? -1.5 : 1.5,
            opacity: 0.45,
            duration: 1,
            ease: "none",
          },
          i,
        );

        scrollTimeline.to(
          nextCard,
          {
            y: "0%",
            duration: 1,
            ease: "none",
          },
          i,
        );
      }

      let refreshTimer: number | undefined;
      const resizeObserver = new ResizeObserver(() => {
        window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 120);
      });

      if (container.current) {
        resizeObserver.observe(container.current);
      }

      return () => {
        window.clearTimeout(refreshTimer);
        resizeObserver.disconnect();
        scrollTimeline.scrollTrigger?.kill();
        scrollTimeline.kill();
        scrollTriggerRef.current = null;
      };
    },
    { scope: container, dependencies: [cards.length, prefersReducedMotion] },
  );

  const handleStepClick = (index: number) => {
    setActiveIndex(index);

    if (prefersReducedMotion) {
      cardRefs.current[index]?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }

    const st = scrollTriggerRef.current;
    if (st && cards.length > 1) {
      const progress = index / (cards.length - 1);
      const targetY = st.start + (st.end - st.start) * progress;
      scrollToTargetY(targetY, false);
    }
  };

  const renderCardContent = (card: StickyProjectCardData, idx: number) => {
    const idStr = String(card.id);
    const totalStr = String(cards.length).padStart(2, "0");
    const indexStr = String(idx + 1).padStart(2, "0");
    const isPipelineOnly = !card.liveUrl;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-1.5 sm:gap-3 lg:gap-6 h-full min-h-0">
        {/* Left Column: Complete Project Intelligence */}
        <div className="lg:col-span-7 flex flex-col justify-between min-h-0 gap-1.5 sm:gap-2.5">
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 pb-1.5 sm:pb-2 border-b border-finance-teal/20 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-finance-petrol/85 border border-finance-teal/40 flex items-center justify-center shrink-0">
                {PROJECT_ICONS[idStr] ?? <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-finance-jade" />}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-[10px] sm:text-[11px] font-mono font-bold text-finance-jade tabular-nums tracking-wider shrink-0">
                    {indexStr} / {totalStr}
                  </span>
                  {card.category && (
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-finance-lavender truncate">
                      · {card.category}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {card.statusBadge && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full text-[9.5px] sm:text-[10px] font-mono font-semibold shrink-0 border",
                  isPipelineOnly
                    ? "bg-finance-brass/10 border-finance-brass/35 text-finance-brass"
                    : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
                )}
              >
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    isPipelineOnly ? "bg-finance-brass" : "bg-emerald-400 animate-pulse",
                  )}
                />
                <span>{card.statusBadge}</span>
              </span>
            )}
          </div>

          {/* Title & Headline */}
          <div className="shrink-0">
            <h3 className="font-display font-bold text-[15px] sm:text-xl lg:text-2xl text-white leading-tight tracking-tight">
              {card.title}
            </h3>
            {card.headline && (
              <p className="text-[10.5px] sm:text-xs font-mono text-finance-jade/95 mt-0.5 leading-snug">
                {card.headline}
              </p>
            )}
          </div>

          {/* Mobile Inline Preview (< lg) */}
          <div className="lg:hidden relative h-20 sm:h-36 w-full rounded-xl overflow-hidden border border-finance-teal/30 bg-finance-base shrink-0">
            <img
              src={card.image}
              alt={card.alt || card.title}
              className="w-full h-full object-contain object-center bg-finance-base"
              loading="eager"
            />
          </div>

          {/* Description */}
          {card.description && (
            <p className="text-[10.5px] sm:text-xs lg:text-[13px] text-finance-mist/90 leading-[1.32] sm:leading-relaxed font-sans shrink-0">
              {card.description}
            </p>
          )}

          {/* Workflow Pipeline */}
          {card.pipeline && (
            <div className="px-2 py-1 sm:px-3 sm:py-2 rounded-xl bg-finance-base/80 border border-finance-teal/25 flex items-center justify-between gap-1.5 text-[9.5px] sm:text-[11px] font-mono shrink-0">
              <span className="hidden sm:inline uppercase tracking-widest text-finance-lavender/80 font-semibold shrink-0">
                Pipeline:
              </span>
              <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 flex-1 sm:justify-end">
                <span className="truncate bg-finance-petrol/70 px-1.5 sm:px-2 py-0.5 rounded border border-finance-teal/25 text-finance-mist">
                  {card.pipeline.input}
                </span>
                <span className="text-finance-jade font-bold shrink-0">→</span>
                <span className="truncate bg-finance-petrol/70 px-1.5 sm:px-2 py-0.5 rounded border border-finance-jade/30 text-finance-jade font-semibold">
                  {card.pipeline.output}
                </span>
              </div>
            </div>
          )}

          {/* All 4 Core Capabilities */}
          {card.features && card.features.length > 0 && (
            <div className="shrink-0">
              <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-finance-lavender/80 font-semibold mb-1 sm:mb-1.5">
                Core Capabilities
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-1.5 lg:gap-2">
                {card.features.map((feat, fIdx) => (
                  <div
                    key={fIdx}
                    className="px-2 py-1 sm:p-2 rounded-lg sm:rounded-xl bg-finance-petrol/45 border border-finance-teal/20 flex items-start gap-1.5 text-[10px] sm:text-[11px] lg:text-[11.5px] text-finance-mist/90 leading-[1.25] sm:leading-snug"
                  >
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-finance-jade shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack + Disclaimer + CTAs */}
          <div className="space-y-1 sm:space-y-2 pt-1.5 border-t border-finance-teal/20 shrink-0">
            {card.tags && card.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] sm:text-[10px] font-mono px-1.5 sm:px-2 py-0.5 rounded-md bg-finance-petrol/65 text-finance-lavender border border-finance-teal/25"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {card.disclaimer && (
              <p className="text-[9px] sm:text-[10px] font-mono text-finance-lavender/75 leading-tight">
                * {card.disclaimer}
              </p>
            )}

            <div className="flex items-center gap-2 pt-0.5">
              {card.liveUrl ? (
                <a
                  href={card.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-1.5 sm:py-2 px-3.5 sm:px-4 rounded-xl text-[11px] sm:text-xs font-semibold text-finance-base bg-finance-jade hover:bg-finance-jade/90 transition-all shadow-md active:scale-95"
                >
                  <span>Launch Platform</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                card.githubUrl && (
                  <a
                    href={card.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-1.5 sm:py-2 px-3.5 sm:px-4 rounded-xl text-[11px] sm:text-xs font-semibold text-finance-base bg-finance-brass hover:bg-finance-brass/90 transition-all shadow-md active:scale-95"
                  >
                    <span>Explore Pipeline Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )
              )}

              {card.githubUrl && (
                <a
                  href={card.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 sm:py-2 px-3 rounded-xl bg-finance-petrol/75 hover:bg-finance-teal/35 border border-finance-teal/35 text-[11px] sm:text-xs font-mono text-finance-mist hover:text-white transition-all shrink-0 active:scale-95"
                  title="Inspect Source Code on GitHub"
                  aria-label={`Inspect ${card.title} on GitHub`}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Desktop Framed Screenshot (zero horizontal edge cropping) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between min-h-0 h-full gap-3">
          <div className="rounded-2xl overflow-hidden border border-finance-teal/35 bg-finance-base flex flex-col shadow-inner">
            <div className="px-3 py-2 bg-finance-petrol/65 border-b border-finance-teal/25 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-finance-copper/80" />
                <span className="w-2 h-2 rounded-full bg-finance-brass/80" />
                <span className="w-2 h-2 rounded-full bg-finance-jade/80" />
              </div>
              <span className="text-[10px] font-mono text-finance-lavender/85 uppercase tracking-wider truncate max-w-[200px]">
                {card.statusBadge ?? "Platform Preview"}
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full bg-finance-base flex items-center justify-center p-1.5">
              <img
                src={card.image}
                alt={card.alt || card.title}
                className="w-full h-full object-contain object-top rounded-lg"
                loading="eager"
              />
            </div>
          </div>

          {/* Institutional Telemetry Summary Card below preview */}
          <div className="flex-1 min-h-0 rounded-2xl bg-finance-petrol/35 border border-finance-teal/25 p-3.5 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-finance-lavender/80">
                Research Architecture
              </span>
              <span className="text-[10px] font-mono font-bold text-finance-jade tabular-nums">
                Module {indexStr} / {totalStr}
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] font-mono text-finance-mist/90 leading-snug">
                <span className="text-finance-lavender/70">Output: </span>
                <span className="text-finance-jade font-semibold">
                  {card.pipeline?.output ?? card.headline ?? card.title}
                </span>
              </div>
              {card.pipeline?.input && (
                <div className="text-[10.5px] font-mono text-finance-lavender/80 leading-snug">
                  <span>Source: </span>
                  <span className="text-finance-mist/90">{card.pipeline.input}</span>
                </div>
              )}
            </div>

            <div className="text-[10px] font-mono text-finance-brass/90 uppercase tracking-wider pt-1.5 border-t border-finance-teal/20">
              {card.category ?? "Quantitative Research Tooling"}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Reduced-motion static fit-to-screen fallback
  if (prefersReducedMotion) {
    return (
      <div
        key="skiper17-reduced"
        className={cn("relative w-full py-6 px-3 sm:px-6 lg:px-8", className)}
        ref={container}
      >
        <div className="max-w-6xl mx-auto space-y-6">
          {cards.map((card, i) => (
            <div
              key={card.id}
              data-project-card={card.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={cn(
                "rounded-3xl border border-finance-teal/35 bg-gradient-to-br from-finance-surface/95 via-finance-base/98 to-finance-petrol/75 shadow-institutional p-4 sm:p-5 lg:p-6",
                cardClassName,
              )}
            >
              {renderCardContent(card, i)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div key="skiper17-animated" className={cn("relative w-full", className)} ref={container}>
      <div
        ref={stageRef}
        className="sticky-cards relative flex h-screen w-full flex-col justify-between overflow-hidden pt-[64px] sm:pt-[78px] pb-2 sm:pb-4 px-2.5 sm:px-6 lg:px-8 bg-finance-base"
      >
        {/* Pinned Fit-to-Screen Card Stack Stage (overflow-hidden clips offscreen incoming cards cleanly) */}
        <div
          className={cn(
            "relative flex-1 min-h-0 w-full max-w-6xl mx-auto my-1 sm:my-2 flex items-center justify-center",
            containerClassName,
          )}
        >
          <div className="relative w-full h-full max-h-[680px] overflow-hidden rounded-3xl">
            {cards.map((card, i) => (
              <div
                key={card.id}
                data-project-card={card.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={cn(
                  "absolute inset-0 rounded-3xl border border-finance-teal/35 bg-gradient-to-br from-finance-surface/95 via-finance-base/98 to-finance-petrol/80 shadow-institutional backdrop-blur-xl overflow-hidden p-3 sm:p-5 lg:p-6 will-change-transform",
                  cardClassName,
                )}
              >
                {renderCardContent(card, i)}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Step / Project Indicators & Scroll-to-Advance Bar */}
        <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 pt-1 sm:pt-1.5 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {cards.map((card, i) => {
              const isActive = activeIndex === i;
              const label = SHORT_LABELS[String(card.id)] ?? card.title;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleStepClick(i)}
                  aria-label={`Jump to project ${i + 1}: ${card.title}`}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[11px] font-mono transition-all border",
                    isActive
                      ? "bg-finance-jade text-finance-base font-bold border-finance-jade shadow-glow-jade"
                      : "bg-finance-petrol/60 text-finance-mist/80 border-finance-teal/30 hover:text-white hover:border-finance-jade/50",
                  )}
                >
                  <span className="tabular-nums">0{i + 1}</span>
                  <span className="hidden sm:inline truncate max-w-[130px]">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-finance-lavender/80">
            <span className="tabular-nums text-finance-jade font-semibold">
              0{activeIndex + 1} / 0{cards.length}
            </span>
            <span>·</span>
            <span>Scroll to advance</span>
            <ChevronDown className="w-3.5 h-3.5 text-finance-jade animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Compatibility export without duplicate ReactLenis root
const Skiper17: React.FC<{ cards?: StickyProjectCardData[] }> = ({ cards = [] }) => {
  return (
    <div className="w-full">
      <StickyCard002 cards={cards} />
    </div>
  );
};

export { Skiper17, StickyCard002 };
