/* eslint-disable */
// Coverflow Drag — Originkit (Personalised for Institutional AI & Finance Projects)
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import type { MotionValue, PanInfo } from "framer-motion";
import { ArrowUpRight, Github, ChevronLeft, ChevronRight, Cpu, TrendingUp, Newspaper, FileText } from "lucide-react";

export interface CoverflowItem {
  image?: string;
  alt?: string;
  offsetY?: number;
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
    accentColor: "#E4E4E7",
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
    image: "/assets/images/projects/drhp-analyzer-placeholder.svg",
    screenshotUrl: "/assets/images/projects/drhp-analyzer-placeholder.svg",
    alt: "DRHP Analyzer AI Public Filing Engine",
    tags: ["Python", "Document AI", "LangChain", "FastAPI", "React"],
    liveUrl: "https://the-concall.onrender.com/",
    githubUrl: "https://github.com/mathurkartik5555-design",
    accentColor: "#E4E4E7",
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
    accentColor: "#E4E4E7",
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
    accentColor: "#E4E4E7",
    pipeline: {
      input: "BSE, NSE, Reuters & Mint Feeds",
      output: "Sector-Clustered Pre-Market Intel",
    },
  },
];

const BASE_HEIGHT = 65;
const X_STEP = 0.52;
const Y_STEP = 0.045;
const DRAG_PER_CARD = 1.45;
const SCALE_STEP = 0.12;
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
    ringColor = "#E4E4E7",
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

  const s = Math.max(0.1, scale / 100);
  const base = frameH * (BASE_HEIGHT / 100) * s;
  const h = Math.round(frameH * (cardHeight / 100) * s);
  const w = Math.round(base * aspectRatio * (cardWidth / 100));
  const xStep = Math.max(1, w * X_STEP * spread + gap * s);
  const yStep = base * Y_STEP;

  const sens = Math.pow(2, (Math.max(0, Math.min(10, sensitivity)) - 5) / 2.5);
  const step = (xStep * DRAG_PER_CARD) / sens;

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
      className={`relative w-full overflow-hidden select-none outline-none focus:ring-1 focus:ring-white/40 rounded-2xl ${className}`}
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
          <button
            type="button"
            onClick={prevCard}
            aria-label="Previous project card"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#181B20] hover:bg-[#272A32] border border-white/15 text-[#F4F4F5] hover:text-white flex items-center justify-center transition-all active:scale-90 backdrop-blur-md"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={nextCard}
            aria-label="Next project card"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#181B20] hover:bg-[#272A32] border border-white/15 text-[#F4F4F5] hover:text-white flex items-center justify-center transition-all active:scale-90 backdrop-blur-md"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <div className="absolute bottom-4 inset-x-0 z-40 flex flex-col items-center gap-4 pointer-events-none">
            <div className="flex items-center gap-4 px-3.5 py-1.5 rounded-full bg-[#0B0C0E]/90 border border-white/15 backdrop-blur-md pointer-events-auto">
              {originalItems.map((item, i) => (
                <button
                  key={item.id ?? i}
                  type="button"
                  onClick={() => focusOriginal(i)}
                  aria-label={`Jump to ${item.title ?? `Project ${i + 1}`}`}
                  className={`transition-all rounded-full ${
                    i === activeIndex
                      ? "w-6 h-2 bg-[#E4E4E7]"
                      : "w-2 h-2 bg-[#71717A] hover:bg-[#A1A1AA]"
                  }`}
                />
              ))}
            </div>

            <div className="type-label text-[#71717A] flex items-center gap-2">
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
  "the-concall": <Cpu className="w-4 h-4 text-[#F4F4F5]" />,
  "drhp-analyzer": <FileText className="w-4 h-4 text-[#F4F4F5]" />,
  "optionforge": <TrendingUp className="w-4 h-4 text-[#F4F4F5]" />,
  "news-aggregator": <Newspaper className="w-4 h-4 text-[#F4F4F5]" />,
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
        boxShadow: "0 24px 50px -12px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255, 255, 255, 0.15)",
      }}
      className="bg-[#121418] border border-white/15 group flex flex-col justify-between"
    >
      {isRichAIProject ? (
        <div className="flex flex-col h-full justify-between gap-4 p-4 sm:p-5 text-left relative z-10 overflow-hidden">
          <div className="relative w-full h-[125px] sm:h-[145px] rounded-xl overflow-hidden bg-[#0B0C0E] border border-white/15 shrink-0">
            {imgSrc ? (
              <img
                src={imgSrc}
                alt={item.alt ?? item.title ?? "Project screenshot"}
                draggable={false}
                className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 transition-opacity"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#181B20]">
                {PROJECT_ICONS[item.id ?? ""] ?? <Cpu className="w-8 h-8 text-[#F4F4F5]" />}
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#121418] via-transparent to-black/40 pointer-events-none" />

            <div className="absolute top-2 inset-x-2 flex items-center justify-between gap-4 z-10">
              <span className="type-label uppercase tracking-wider px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[#A1A1AA] border border-white/15 truncate max-w-[170px]">
                {item.category ?? "AI Engine"}
              </span>

              <span className="type-label inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-[#181B20] border border-white/15 text-[#F4F4F5] backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F5] animate-pulse" />
                <span>Live</span>
              </span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between gap-4 min-h-0">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-md bg-[#181B20] border border-white/15 shrink-0">
                  {PROJECT_ICONS[item.id ?? ""] ?? <Cpu className="w-3.5 h-3.5 text-[#F4F4F5]" />}
                </div>
                <h3 className="type-title text-white line-clamp-1">
                  {item.title}
                </h3>
              </div>

              <p className="type-body text-[#A1A1AA] line-clamp-2">
                {item.description}
              </p>
            </div>

            {item.pipeline && (
              <div className="p-2 rounded-lg bg-[#0B0C0E] border border-white/15 space-y-4">
                <span className="type-label uppercase tracking-widest text-[#71717A] block">
                  Workflow Pipeline:
                </span>
                <div className="flex items-center justify-between gap-4 type-label text-[#F4F4F5]">
                  <span className="truncate bg-[#181B20] px-1.5 py-0.5 rounded border border-white/15 text-[#A1A1AA]">
                    {item.pipeline.input}
                  </span>
                  <span className="text-[#F4F4F5] shrink-0">→</span>
                  <span className="truncate bg-[#181B20] px-1.5 py-0.5 rounded border border-white/15 text-[#F4F4F5]">
                    {item.pipeline.output}
                  </span>
                </div>
              </div>
            )}

            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {item.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="type-label px-1.5 py-0.5 rounded bg-[#181B20] text-[#A1A1AA] border border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div
            className={`pt-3 border-t border-white/15 flex items-center justify-between gap-4 shrink-0 ${
              !isCenter ? "pointer-events-none opacity-80" : ""
            }`}
          >
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="type-body flex-1 inline-flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg text-[#0B0C0E] bg-[#E4E4E7] hover:bg-white transition-all active:scale-95"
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
                className="p-1.5 rounded-lg bg-[#181B20] hover:bg-[#272A32] border border-white/15 text-[#F4F4F5] hover:text-white transition-all shrink-0 active:scale-95"
                title="Inspect Source Code on GitHub"
                aria-label="Inspect Source Code on GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      ) : (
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

      <motion.div
        style={{
          opacity: shade,
          position: "absolute",
          inset: 0,
          background: "rgba(11, 12, 14, 0.65)",
          pointerEvents: "none",
          borderRadius: "inherit",
        }}
      />

      <motion.div
        style={{
          opacity: ring,
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          boxShadow: `inset 0 0 0 2px ${ringColor}`,
          pointerEvents: "none",
        }}
      />
    </motion.div>
  );
}

const __originkitPresetProps: CoverflowDragProps = {
  cardHeight: 85,
  cardWidth: 112,
  spread: 1,
  gap: 0,
  radius: 20,
  dim: 0.85,
  ringColor: "#E4E4E7",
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

