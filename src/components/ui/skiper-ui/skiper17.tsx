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
  "the-concall": <Cpu className="w-4 h-4 text-[#F4F4F5]" />,
  "drhp-analyzer": <FileText className="w-4 h-4 text-[#F4F4F5]" />,
  optionforge: <TrendingUp className="w-4 h-4 text-[#F4F4F5]" />,
  "news-aggregator": <Newspaper className="w-4 h-4 text-[#F4F4F5]" />,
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

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (!stageRef.current) return;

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
      });

      return () => {
        mm.revert();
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

    return (
      <div className="grid-12 items-start lg:h-full lg:min-h-0">
        {/* Left Column: Complete Project Intelligence */}
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-between gap-4 lg:min-h-0 lg:h-full">
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-white/15 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#181B20] border border-white/15 flex items-center justify-center shrink-0">
                {PROJECT_ICONS[idStr] ?? <Cpu className="w-4 h-4 text-[#F4F4F5]" />}
              </div>
              <div className="min-w-0">
                <div className="type-label flex items-center gap-2">
                  <span className="text-[#F4F4F5] tabular-nums tracking-wider shrink-0">
                    {indexStr} / {totalStr}
                  </span>
                  {card.category && (
                    <span className="uppercase tracking-wider text-[#A1A1AA] truncate">
                      · {card.category}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {card.statusBadge && (
              <span className="type-label inline-flex items-center gap-2 px-3 py-1 rounded-full shrink-0 bg-[#181B20] border border-white/15 text-[#F4F4F5]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F5]" />
                <span>{card.statusBadge}</span>
              </span>
            )}
          </div>

          {/* Title & Headline */}
          <div className="space-y-4 shrink-0">
            <h3 className="type-title text-white">
              {card.title}
            </h3>
            {card.headline && (
              <p className="type-label text-[#A1A1AA]">
                {card.headline}
              </p>
            )}
          </div>

          {/* Mobile Inline Preview (< lg) */}
          <div className="lg:hidden relative h-44 w-full rounded-xl overflow-hidden border border-white/15 bg-[#0B0C0E] shrink-0">
            <img
              src={card.image}
              alt={card.alt || card.title}
              className="w-full h-full object-contain object-center bg-[#0B0C0E]"
              loading="eager"
            />
          </div>

          {/* Description */}
          {card.description && (
            <p className="type-body text-[#A1A1AA] shrink-0">
              {card.description}
            </p>
          )}

          {/* Workflow Pipeline */}
          {card.pipeline && (
            <div className="p-3 rounded-xl bg-[#0B0C0E] border border-white/15 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <span className="type-label uppercase tracking-widest text-[#71717A] shrink-0">
                Pipeline:
              </span>
              <div className="flex flex-wrap items-center gap-4 min-w-0 flex-1 sm:justify-end">
                <span className="type-label truncate bg-[#181B20] px-2.5 py-1 rounded border border-white/15 text-[#A1A1AA]">
                  {card.pipeline.input}
                </span>
                <span className="type-label text-[#F4F4F5] shrink-0">→</span>
                <span className="type-label truncate bg-[#181B20] px-2.5 py-1 rounded border border-white/25 text-[#F4F4F5]">
                  {card.pipeline.output}
                </span>
              </div>
            </div>
          )}

          {/* Core Capabilities */}
          {card.features && card.features.length > 0 && (
            <div className="space-y-4 shrink-0">
              <div className="type-label uppercase tracking-widest text-[#71717A]">
                Core Capabilities
              </div>
              <div className="grid-12">
                {card.features.map((feat, fIdx) => (
                  <div
                    key={fIdx}
                    className="col-span-12 sm:col-span-6 p-3 rounded-xl bg-[#181B20] border border-white/15 flex items-start gap-2 type-label text-[#F4F4F5]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F4F4F5] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack + Disclaimer + CTAs */}
          <div className="space-y-4 pt-3 border-t border-white/15 shrink-0">
            {card.tags && card.tags.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="type-label px-2.5 py-1 rounded-md bg-[#181B20] text-[#A1A1AA] border border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {card.disclaimer && (
              <p className="type-label text-[#71717A]">
                * {card.disclaimer}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4">
              {card.liveUrl ? (
                <a
                  href={card.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl text-[#0B0C0E] bg-[#E4E4E7] hover:bg-white transition-all active:scale-95"
                >
                  <span>Launch Platform</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                card.githubUrl && (
                  <a
                    href={card.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-body inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl text-[#0B0C0E] bg-[#E4E4E7] hover:bg-white transition-all active:scale-95"
                  >
                    <span>Explore Pipeline Repo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )
              )}

              {card.githubUrl && (
                <a
                  href={card.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-[#181B20] hover:bg-[#272A32] border border-white/15 text-[#F4F4F5] hover:text-white transition-all shrink-0 active:scale-95"
                  title="Inspect Source Code on GitHub"
                  aria-label={`Inspect ${card.title} on GitHub`}
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Desktop Framed Screenshot */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between min-h-0 h-full gap-4">
          <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0B0C0E] flex flex-col">
            <div className="px-3 py-2 bg-[#181B20] border-b border-white/15 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#71717A]" />
                <span className="w-2 h-2 rounded-full bg-[#A1A1AA]" />
                <span className="w-2 h-2 rounded-full bg-[#E4E4E7]" />
              </div>
              <span className="type-label text-[#A1A1AA] uppercase tracking-wider truncate">
                {card.statusBadge ?? "Platform Preview"}
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#0B0C0E] flex items-center justify-center p-2">
              <img
                src={card.image}
                alt={card.alt || card.title}
                className="w-full h-full object-contain object-top rounded-lg"
                loading="eager"
              />
            </div>
          </div>

          {/* Institutional Telemetry Summary Card below preview */}
          <div className="flex-1 min-h-0 rounded-2xl bg-[#181B20] border border-white/15 p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-4">
              <span className="type-label uppercase tracking-[0.16em] text-[#71717A]">
                Research Architecture
              </span>
              <span className="type-label text-[#F4F4F5] tabular-nums">
                Module {indexStr} / {totalStr}
              </span>
            </div>

            <div className="space-y-4">
              <div className="type-label text-[#F4F4F5]">
                <span className="text-[#71717A]">Output: </span>
                <span className="text-white">
                  {card.pipeline?.output ?? card.headline ?? card.title}
                </span>
              </div>
              {card.pipeline?.input && (
                <div className="type-label text-[#A1A1AA]">
                  <span className="text-[#71717A]">Source: </span>
                  <span>{card.pipeline.input}</span>
                </div>
              )}
            </div>

            <div className="type-label text-[#A1A1AA] uppercase tracking-wider pt-3 border-t border-white/15">
              {card.category ?? "Quantitative Research Tooling"}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Reduced-motion static fallback
  if (prefersReducedMotion) {
    return (
      <div
        key="skiper17-reduced"
        className={cn("relative w-full py-6", className)}
        ref={container}
      >
        <div className="portfolio-container space-y-4">
          {cards.map((card, i) => (
            <div
              key={card.id}
              data-project-card={card.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={cn(
                "rounded-2xl border border-white/15 bg-[#121418] p-5 sm:p-6 h-auto overflow-visible",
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
        className="sticky-cards relative w-full h-auto overflow-visible py-4 lg:h-screen lg:flex lg:flex-col lg:justify-between lg:overflow-hidden lg:pt-[78px] lg:pb-4 bg-[#0B0C0E]"
      >
        {/* Pinned Fit-to-Screen Card Stack Stage on Desktop, Stacked Flow on < lg */}
        <div
          className={cn(
            "portfolio-container relative lg:flex-1 lg:min-h-0 flex items-center justify-center",
            containerClassName,
          )}
        >
          <div className="relative w-full h-auto overflow-visible space-y-4 lg:space-y-0 lg:h-[calc(100vh-128px)] lg:max-h-[780px] lg:overflow-hidden rounded-2xl">
            {cards.map((card, i) => (
              <div
                key={card.id}
                data-project-card={card.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={cn(
                  "relative h-auto overflow-visible lg:absolute lg:inset-0 lg:h-full lg:overflow-y-auto rounded-2xl border border-white/15 bg-[#121418] p-5 sm:p-6 will-change-transform",
                  cardClassName,
                )}
              >
                {renderCardContent(card, i)}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Step / Project Indicators & Scroll-to-Advance Bar (Desktop lg+) */}
        <div className="hidden lg:flex portfolio-container relative z-20 flex-wrap items-center justify-between gap-4 pt-2 shrink-0">
          <div className="flex items-center gap-4 flex-wrap">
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
                    "type-label inline-flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all border",
                    isActive
                      ? "bg-[#E4E4E7] text-[#0B0C0E] border-[#E4E4E7]"
                      : "bg-[#181B20] text-[#A1A1AA] border-white/15 hover:text-white hover:border-white/30",
                  )}
                >
                  <span className="tabular-nums">0{i + 1}</span>
                  <span className="truncate max-w-[130px]">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <span className="type-label tabular-nums text-[#F4F4F5]">
              0{activeIndex + 1} / 0{cards.length}
            </span>
            <span className="type-label text-[#71717A]">·</span>
            <span className="type-label text-[#A1A1AA]">Scroll to advance</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#F4F4F5] animate-bounce" />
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
