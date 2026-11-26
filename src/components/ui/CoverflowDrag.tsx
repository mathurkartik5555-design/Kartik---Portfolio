/* eslint-disable */
// Coverflow Drag — Originkit (Personalised for Institutional AI & Finance Projects)
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import type { MotionValue, PanInfo } from "framer-motion";
import { ArrowUpRight, Github, ChevronLeft, ChevronRight, Cpu, TrendingUp, Newspaper, FileText } from "lucide-react";

export interface CoverflowItem {
  // Portrait / image props (Originkit compatibility)
  image?: string;
  alt?: string;
  offsetY?: number;

  // AI Project / Institutional Finance customization
  id?: string;
  title?: string;
  category?: string;
  headline?: string;
  description?: string;
  features?: string[];
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
  disclaimer?: string;
  accentColor?: string;
  screenshotUrl?: string;
  pipeline?: { input: string; output: string };
  metrics?: string[];
  status?: string;
  badge?: string;
}

export interface CoverflowDragProps {
  items?: CoverflowItem[];
  cardHeight?: number;
  cardWidth?: number;
  spread?: number;
  gap?: number;
  radius?: number;
  dim?: number;
  ringColor?: string;
  background?: string;
  scale?: number;
  sensitivity?: number;
  aspectRatio?: number;
  showControls?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onCardClick?: (index: number, item: CoverflowItem) => void;
  onActiveChange?: (index: number, item: CoverflowItem) => void;
}

const DEFAULT_SAMPLE: CoverflowItem[] = [
  {
    id: "the-concall",
    title: "The Concall — AI Earnings Call Analyzer",
    category: "AI Financial Research Platform",
    headline: "Executive Commentary & Transcript Insights Platform",
    description: "Processes quarterly earnings call audio and transcripts to extract management commentary, capex signals, and guidance tone shifts.",
    image: "/assets/images/projects/the-concall.png",
    screenshotUrl: "/assets/images/projects/the-concall.png",
    alt: "The Concall AI Earnings Call Analyzer",
    tags: ["Python", "Financial NLP", "FastAPI", "React", "Render"],
    liveUrl: "https://the-concall.onrender.com/",
    githubUrl: "https://github.com/mathurkartik5555-design",
    accentColor: "#397C78",
    pipeline: {
      input: "Earnings Audio / Transcripts",
      output: "2-Min Capex & Guidance Brief",
    },
  },
  {
    id: "drhp-analyzer",
    title: "DRHP Analyzer — AI Public Filing Engine",
    category: "Capital Markets & IPO Due Diligence",
    headline: "Automated Draft Red Herring Prospectus Due Diligence",
    description: "Ingests 400+ page regulatory DRHP filings, classifying promoter cross-holdings, litigation liabilities, and IPO fresh-issue deployment.",
    image: "/assets/images/projects/drhp-analyzer.png",
    screenshotUrl: "/assets/images/projects/drhp-analyzer.png",
    alt: "DRHP Analyzer AI Public Filing Engine",
    tags: ["Python", "Document AI", "LangChain", "FastAPI", "React"],
    liveUrl: "https://the-concall.onrender.com/",
    githubUrl: "https://github.com/mathurkartik5555-design",
    accentColor: "#C5A46D",
    pipeline: {
      input: "400+ Page SEBI DRHP Filing",
      output: "Red-Flag Audit & Valuation Summary",
    },
  },
  {
    id: "optionforge",
    title: "OptionForge — Derivatives Analytics Platform",
    category: "Derivatives Risk & Strategy Engine",
    headline: "Black-Scholes Options Greeks & Multi-Leg Payoff Modeling",
    description: "Derivatives risk calculator featuring real-time Greeks (Delta, Gamma, Theta, Vega), implied volatility smile modeling, and probability of profit.",
    image: "/assets/images/projects/optionforge.png",
    screenshotUrl: "/assets/images/projects/optionforge.png",
    alt: "OptionForge Derivatives Analytics",
    tags: ["Python", "Black-Scholes", "Options Greeks", "TypeScript"],
    liveUrl: "https://preview-chat-adb68929-53bb-43eb-81d5-fd15060237fa.space-z.ai/",
    githubUrl: "https://github.com/mathurkartik5555-design",
    accentColor: "#65B89B",
    pipeline: {
      input: "NSE F&O Option Chains",
      output: "Real-Time Greeks & Payoff Curves",
    },
  },
  {
    id: "news-aggregator",
    title: "Financial News Intelligence Aggregator",
    category: "Market News & Sentiment Clustering",
    headline: "Real-Time Financial News & Pre-Market Intelligence",
    description: "Multi-source RSS ingestion engine categorizing BSE/NSE corporate announcements and headline sentiment across key industry sectors.",
    image: "/assets/images/projects/news-aggregator.png",
    screenshotUrl: "/assets/images/projects/news-aggregator.png",
    alt: "Financial News Intelligence Aggregator",
    tags: ["Python", "RSS Integration", "AI Summarization", "Render"],
    liveUrl: "https://news-aggregator-kartik.onrender.com/",
    githubUrl: "https://github.com/mathurkartik5555-design",
    accentColor: "#397C78",
    pipeline: {
      input: "BSE, NSE, Reuters & Mint Feeds",
      output: "Sector-Clustered Pre-Market Intel",
    },
  },
];

// Motion configuration
const BASE_HEIGHT = 65;
const X_STEP = 0.52; // Spacing between neighbouring cards
const Y_STEP = 0.045; // Vertical drop per step
const DRAG_PER_CARD = 1.45; // Pointer travel to advance one card
const SCALE_STEP = 0.12; // Scale reduction per step away from center
const SPRING = { type: "spring" as const, bounce: 0.25, duration: 0.55 };
const FOLLOW = 0.04;

interface VirtualCardItem extends CoverflowItem {
  __virtualIndex: number;
  __originalIndex: number;
}

export function CoverflowDrag(props: CoverflowDragProps) {
  const {
    items = DEFAULT_SAMPLE,
    cardHeight = 85,
    cardWidth = 112,
    spread = 1,
    gap = 0,
    radius = 20,
    dim = 0.85,
    ringColor = "#65B89B",
    background = "transparent",
    scale = 100,
    sensitivity = 5.2,
    aspectRatio = 290 / 390,
    showControls = true,
    className = "",
    style,
    onCardClick,
    onActiveChange,
  } = props;

  const originalItems = items && items.length > 0 ? items : DEFAULT_SAMPLE;
  const originalCount = originalItems.length;

  // Virtualize the list when item count is small (< 8).
  // Originkit's wrap-around logic requires n >= 7 so that cards fade to opacity 0
  // before distance wraps at n/2. When n = 4, wrapping occurs at d = 2 where opacity is 1.0,
  // causing visible teleportation. Repeating items ensures n >= 8 with seamless loop wrapping.
  const virtualList: VirtualCardItem[] = useMemo(() => {
    const repeatCount = Math.max(1, Math.ceil(8 / Math.max(1, originalCount)));
    const list: VirtualCardItem[] = [];
    for (let r = 0; r < repeatCount; r++) {
      originalItems.forEach((item, originalIdx) => {
        list.push({
          ...item,
          __virtualIndex: list.length,
          __originalIndex: originalIdx,
        });
      });
    }
    return list;
  }, [originalItems, originalCount]);

  const n = virtualList.length;
  const reduce = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const [frameH, setFrameH] = useState(480);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (el.clientHeight) {
        setFrameH(Math.max(420, el.clientHeight));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Proportional sizing
  const s = Math.max(0.1, scale / 100);
  const base = frameH * (BASE_HEIGHT / 100) * s;
  const h = Math.round(frameH * (cardHeight / 100) * s);
  const w = Math.round(base * aspectRatio * (cardWidth / 100));
  const xStep = Math.max(1, w * X_STEP * spread + gap * s);
  const yStep = base * Y_STEP;

  // Sensitivity scaling
  const sens = Math.pow(2, (Math.max(0, Math.min(10, sensitivity)) - 5) / 2.5);
  const step = (xStep * DRAG_PER_CARD) / sens;

  // Center motion value in card index units
  const cx = useMotionValue(0);
  const dragged = useRef(false);
  const pan = useRef({ target: 0, k: 1, raf: 0, last: 0 });

  const stopFollow = () => {
    if (pan.current.raf) {
      cancelAnimationFrame(pan.current.raf);
      pan.current.raf = 0;
    }
  };

  useEffect(() => stopFollow, []);

  // Track active center card index without per-frame re-render thrashing
  const lastActiveRef = useRef(-1);
  useEffect(() => {
    const unsubscribe = cx.on("change", (v) => {
      const rawIdx = Math.round(-v);
      const virtualCenter = ((rawIdx % n) + n) % n;
      const normalizedIdx = virtualCenter % originalCount;

      if (lastActiveRef.current !== normalizedIdx) {
        lastActiveRef.current = normalizedIdx;
        setActiveIndex(normalizedIdx);
        if (onActiveChange && originalItems[normalizedIdx]) {
          onActiveChange(normalizedIdx, originalItems[normalizedIdx]);
        }
      }
    });
    return () => unsubscribe();
  }, [cx, n, originalCount, originalItems, onActiveChange]);

  const settle = (to: number) => {
    stopFollow();
    animate(cx, to, reduce ? { duration: 0 } : SPRING);
  };

  const follow = (now: number) => {
    const P = pan.current;
    if (!P.raf) return;
    const dt = P.last ? Math.min((now - P.last) / 1000, 0.05) : 1 / 60;
    P.last = now;
    const v = cx.get();
    const g = P.target - v;
    if (Math.abs(g) < 1e-4) {
      cx.set(P.target);
      P.raf = 0;
      return;
    }
    cx.set(v + g * (1 - Math.exp(-dt / FOLLOW)));
    P.raf = requestAnimationFrame(follow);
  };

  const onPanStart = () => {
    dragged.current = true;
    stopFollow();
    cx.stop();
    const el = rootRef.current;
    pan.current.k = el && el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth || 1 : 1;
    pan.current.target = cx.get();
  };

  const onPan = (_: unknown, info: PanInfo) => {
    const P = pan.current;
    P.target += info.delta.x / P.k / step;
    if (reduce) {
      cx.set(P.target);
    } else if (!P.raf) {
      P.last = 0;
      P.raf = requestAnimationFrame(follow);
    }
  };

  const onPanEnd = (_: unknown, info: PanInfo) => {
    const P = pan.current;
    settle(Math.round(P.target + (info.velocity.x / P.k / step) * 0.2));
  };

  const distance = (i: number, x: number) => {
    let d = i + x;
    d = ((d % n) + n) % n;
    return d > n / 2 ? d - n : d;
  };

  const focusVirtual = (virtualIdx: number) => {
    if (dragged.current) return;
    const current = cx.get();
    settle(current - distance(virtualIdx, current));
    const originalIdx = virtualList[virtualIdx]?.__originalIndex ?? 0;
    if (onCardClick && originalItems[originalIdx]) {
      onCardClick(originalIdx, originalItems[originalIdx]);
    }
  };

  const focusOriginal = (targetOriginalIdx: number) => {
    if (dragged.current) return;
    const current = cx.get();
    let bestDelta = Infinity;

    for (let i = 0; i < n; i++) {
      if (virtualList[i].__originalIndex === targetOriginalIdx) {
        const d = distance(i, current);
        if (Math.abs(d) < Math.abs(bestDelta)) {
          bestDelta = d;
        }
      }
    }

    if (bestDelta !== Infinity) {
      settle(current - bestDelta);
      if (onCardClick && originalItems[targetOriginalIdx]) {
        onCardClick(targetOriginalIdx, originalItems[targetOriginalIdx]);
      }
    }
  };

  const nextCard = () => {
    settle(Math.round(cx.get()) - 1);
  };

  const prevCard = () => {
    settle(Math.round(cx.get()) + 1);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : 0;
    if (!dir) return;
    e.preventDefault();
    settle(Math.round(cx.get()) + dir);
  };

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Institutional AI Projects Showcase"
      onKeyDown={onKeyDown}
      className={`relative w-full overflow-hidden select-none outline-none focus:ring-1 focus:ring-finance-jade/40 rounded-3xl ${className}`}
      style={{
        minHeight: "480px",
        height: "100%",
        background,
        ...style,
      }}
    >
      {/* Draggable Track */}
      <motion.div
        onPanStart={onPanStart}
        onPan={onPan}
        onPanEnd={onPanEnd}
        onPointerDown={() => (dragged.current = false)}
        className="absolute inset-0 cursor-grab active:cursor-grabbing touch-pan-y"
      >
        {virtualList.map((item) => {
          const virtualIdx = item.__virtualIndex;
          const origIdx = item.__originalIndex;
          const isCenter = origIdx === activeIndex;

          return (
            <CoverflowCard
              key={`${item.id ?? "item"}-v${virtualIdx}`}
              i={virtualIdx}
              item={item}
              cx={cx}
              distance={distance}
              w={w}
              h={h}
              xStep={xStep}
              yStep={yStep}
              radius={radius * s}
              dim={dim}
              ringColor={item.accentColor ?? ringColor}
              onSelect={() => focusVirtual(virtualIdx)}
              isCenter={isCenter}
            />
          );
        })}
      </motion.div>

      {/* Interactive Controls & Navigation */}
      {showControls && (
        <>
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={prevCard}
            aria-label="Previous project card"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-finance-petrol/80 hover:bg-finance-teal/80 border border-finance-teal/40 text-finance-mist hover:text-white flex items-center justify-center transition-all shadow-lg active:scale-90 backdrop-blur-md"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={nextCard}
            aria-label="Next project card"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-finance-petrol/80 hover:bg-finance-teal/80 border border-finance-teal/40 text-finance-mist hover:text-white flex items-center justify-center transition-all shadow-lg active:scale-90 backdrop-blur-md"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Bottom Indicators & Interaction Hint */}
          <div className="absolute bottom-4 inset-x-0 z-40 flex flex-col items-center gap-2 pointer-events-none">
            {/* Dots corresponding to unique projects */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-finance-base/80 border border-finance-teal/30 backdrop-blur-md pointer-events-auto">
              {originalItems.map((item, i) => (
                <button
                  key={item.id ?? i}
                  type="button"
                  onClick={() => focusOriginal(i)}
                  aria-label={`Jump to ${item.title ?? `Project ${i + 1}`}`}
                  className={`transition-all rounded-full ${
                    i === activeIndex
                      ? "w-6 h-2 bg-finance-jade shadow-glow-jade"
                      : "w-2 h-2 bg-finance-teal/50 hover:bg-finance-teal"
                  }`}
                />
              ))}
            </div>

            {/* Hint message */}
            <div className="text-[11px] font-mono text-finance-lavender/70 flex items-center gap-1.5">
              <span>Drag / Swipe horizontally or use arrow keys</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

interface CoverflowCardProps {
  i: number;
  item: CoverflowItem;
  cx: MotionValue<number>;
  distance: (i: number, x: number) => number;
  w: number;
  h: number;
  xStep: number;
  yStep: number;
  radius: number;
  dim: number;
  ringColor: string;
  onSelect: () => void;
  isCenter: boolean;
}

const PROJECT_ICONS: Record<string, React.ReactNode> = {
  "the-concall": <Cpu className="w-4 h-4 text-finance-jade" />,
  "drhp-analyzer": <FileText className="w-4 h-4 text-finance-brass" />,
  "optionforge": <TrendingUp className="w-4 h-4 text-finance-jade" />,
  "news-aggregator": <Newspaper className="w-4 h-4 text-finance-teal" />,
};

function CoverflowCard({
  i,
  item,
  cx,
  distance,
  w,
  h,
  xStep,
  yStep,
  radius,
  dim,
  ringColor,
  onSelect,
  isCenter,
}: CoverflowCardProps) {
  const d = useTransform(cx, (x) => distance(i, x));
  const x = useTransform(d, (dist) => dist * xStep);
  const y = useTransform(d, (dist) => Math.abs(dist) * yStep);
  const scale = useTransform(d, (dist) => Math.max(0, 1 - Math.abs(dist) * SCALE_STEP));
  const zIndex = useTransform(d, (dist) => 100 - Math.round(Math.abs(dist) * 10));
  const opacity = useTransform(d, (dist) => Math.max(0, Math.min(1, 3 - Math.abs(dist))));
  const shade = useTransform(d, (dist) => Math.min(1, Math.abs(dist) * 0.28) * dim);
  const ring = useTransform(d, (dist) => Math.max(0, 1 - Math.abs(dist) * 2));

  const isRichAIProject = Boolean(item.title);
  const imgSrc = item.screenshotUrl ?? item.image;

  return (
    <motion.div
      onClick={onSelect}
      style={{
        x,
        y,
        scale,
        zIndex,
        opacity,
        position: "absolute",
        top: "50%",
        left: "50%",
        width: w,
        height: h,
        marginTop: -h / 2,
        marginLeft: -w / 2,
        borderRadius: radius,
        overflow: "hidden",
        boxShadow: "0 24px 50px -12px rgba(8, 12, 30, 0.75), 0 0 0 1px rgba(57, 124, 120, 0.25)",
      }}
      className="bg-gradient-to-b from-[#182C40] via-[#141C38] to-[#0E1328] border border-finance-teal/30 group flex flex-col justify-between"
    >
      {/* RICH AI PROJECT CARD RENDERING */}
      {isRichAIProject ? (
        <div className="flex flex-col h-full justify-between p-4 sm:p-5 text-left relative z-10 overflow-hidden">
          {/* Top Banner / Screenshot Area */}
          <div className="relative w-full h-[125px] sm:h-[145px] rounded-xl overflow-hidden mb-3 bg-[#0D152A] border border-finance-teal/20 shrink-0">
            {imgSrc ? (
              <img
                src={imgSrc}
                alt={item.alt ?? item.title ?? "Project screenshot"}
                draggable={false}
                className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 transition-opacity"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-finance-petrol/40">
                {PROJECT_ICONS[item.id ?? ""] ?? <Cpu className="w-8 h-8 text-finance-teal" />}
              </div>
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#141C38] via-transparent to-black/40 pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-2 inset-x-2 flex items-center justify-between z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-finance-lavender border border-finance-teal/30 truncate max-w-[170px]">
                {item.category ?? "AI Engine"}
              </span>

              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[9px] font-mono text-emerald-300 font-semibold backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live</span>
              </span>
            </div>
          </div>

          {/* Project Title & Short Purpose */}
          <div className="flex-1 flex flex-col justify-between min-h-0 mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1 rounded-md bg-finance-petrol/60 border border-finance-teal/30 shrink-0">
                  {PROJECT_ICONS[item.id ?? ""] ?? <Cpu className="w-3.5 h-3.5 text-finance-jade" />}
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-tight leading-snug line-clamp-1">
                  {item.title}
                </h3>
              </div>

              <p className="text-[11px] sm:text-xs text-finance-mist/85 line-clamp-2 leading-relaxed mb-2.5 font-sans">
                {item.description}
              </p>
            </div>

            {/* Pipeline Pill */}
            {item.pipeline && (
              <div className="p-2 rounded-lg bg-finance-base/80 border border-finance-teal/20 mb-2.5 space-y-1">
                <span className="text-[9px] font-mono uppercase tracking-widest text-finance-lavender/80 block font-semibold">
                  Workflow Pipeline:
                </span>
                <div className="flex items-center justify-between text-[10px] font-mono text-finance-mist gap-1">
                  <span className="truncate bg-finance-petrol/50 px-1.5 py-0.5 rounded border border-finance-teal/20 text-finance-mist">
                    {item.pipeline.input}
                  </span>
                  <span className="text-finance-teal shrink-0 font-bold">→</span>
                  <span className="truncate bg-finance-petrol/50 px-1.5 py-0.5 rounded border border-finance-teal/20 text-finance-jade font-semibold">
                    {item.pipeline.output}
                  </span>
                </div>
              </div>
            )}

            {/* Tech Stack Chips */}
            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {item.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-finance-petrol/50 text-finance-lavender border border-finance-teal/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Action Links Bar - Disabled for interaction when card is not in center so tapping focuses it */}
          <div
            className={`pt-2.5 border-t border-finance-teal/20 flex items-center justify-between gap-2 shrink-0 ${
              !isCenter ? "pointer-events-none opacity-80" : ""
            }`}
          >
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-3 rounded-lg text-[11px] font-semibold text-finance-base bg-finance-jade hover:bg-finance-jade/90 transition-all shadow-sm active:scale-95"
              >
                <span>Launch App</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}

            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-lg bg-finance-petrol/70 hover:bg-finance-teal/30 border border-finance-teal/30 text-finance-mist hover:text-white transition-all shrink-0 active:scale-95"
                title="Inspect Source Code on GitHub"
                aria-label="Inspect Source Code on GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      ) : (
        /* STANDARD PORTRAIT FALLBACK (Originkit compatibility) */
        item.image && (
          <img
            src={item.image}
            alt={item.alt ?? "Portrait"}
            draggable={false}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: `50% ${50 - (Math.max(-250, Math.min(250, item.offsetY ?? 0)) / 250) * 50}%`,
              display: "block",
              pointerEvents: "none",
            }}
          />
        )
      )}

      {/* Dim / Shadow Overlay for Side Cards */}
      <motion.div
        style={{
          opacity: shade,
          position: "absolute",
          inset: 0,
          background: "rgba(10, 14, 30, 0.65)",
          pointerEvents: "none",
          borderRadius: "inherit",
        }}
      />

      {/* Center Card Highlight Ring */}
      <motion.div
        style={{
          opacity: ring,
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          boxShadow: `inset 0 0 0 2px ${ringColor}, 0 0 25px -4px ${ringColor}66`,
          pointerEvents: "none",
        }}
      />
    </motion.div>
  );
}

// Preset defaults for Framer / builder compatibility
const __originkitPresetProps: CoverflowDragProps = {
  cardHeight: 85,
  cardWidth: 112,
  spread: 1,
  gap: 0,
  radius: 20,
  dim: 0.85,
  ringColor: "#65B89B",
  background: "transparent",
  scale: 100,
  sensitivity: 5.2,
  aspectRatio: 290 / 390,
  showControls: true,
  items: DEFAULT_SAMPLE,
};

export default function CoverflowDragDefault(props: CoverflowDragProps) {
  return <CoverflowDrag {...__originkitPresetProps} {...props} />;
}

