"use client";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";

import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

type Scene = {
  read?: () => void;
  write: (now: number, dt: number) => boolean;
  onActive?: (active: boolean) => void;
};

type Entry = { scene: Scene; active: boolean };
const entries = new Set<Entry>();
let raf = 0;
let last = 0;
let listening = false;

function tick(now: number) {
  raf = 0;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
  last = now;
  let again = false;
  for (const e of entries) if (e.active) e.scene.read?.();
  for (const e of entries) if (e.active && e.scene.write(now, dt)) again = true;
  if (again) raf = requestAnimationFrame(tick);
  else last = 0;
}

function wake() {
  if (raf) return;
  for (const e of entries) {
    if (e.active) {
      raf = requestAnimationFrame(tick);
      return;
    }
  }
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", wake, { passive: true, capture: true });
  window.addEventListener("resize", wake);
}

function addScene(el: Element, scene: Scene, margin = "50% 0px"): () => void {
  listen();
  const entry: Entry = { scene, active: false };
  entries.add(entry);
  const io = new IntersectionObserver(
    ([e]) => {
      entry.active = !!e?.isIntersecting;
      scene.onActive?.(entry.active);
      if (entry.active) wake();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    entries.delete(entry);
  };
}

const cache = new WeakMap<HTMLElement | SVGElement, Record<string, string>>();
function put(el: HTMLElement | SVGElement, prop: string, value: string) {
  let c = cache.get(el);
  if (!c) cache.set(el, (c = {}));
  if (c[prop] === value) return;
  c[prop] = value;
  el.style.setProperty(prop, value);
}

function follow(current: number, target: number, dt: number, tau: number) {
  const next = current + (target - current) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 2e-5 ? target : next;
}

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (u: number) => u * u * (3 - 2 * u);

type Track = { enter: number; pin: number; all: number; w: number; h: number };

const STEPS: [string, string][] = [
  ["Class 12th", "M.M. Public School, Delhi · 88% · 3rd in the whole school."],
  ["BCom", "Pursuing BCom at VIPS-TC, Delhi."],
  ["CFA Level 1", "CFA Institute · Candidate."],
];

const TAXI = {
  ground: 620,
  jetY: 40,
  stations: [118, 214, 310],
  runway: 372,
  lift: [452, 520] as const,
};

function taxiX(y: number, narrow: boolean) {
  const sm = (a: number, b: number) => smooth(clamp((y - a) / (b - a)));
  const base = narrow ? 50 : 63;
  const bend = narrow ? 9 : 8;
  return base - bend * sm(140, 190) + bend * 1.25 * sm(236, 290);
}

function taxiY(p: number) {
  return 28 + 500 * (0.76 * p + 0.24 * p * p * p * p);
}

function Steps({ still }: { still: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const ground = useRef<HTMLDivElement>(null);
  const jet = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const masks = useAll(ref, "[data-m]");
  const fades = useAll(ref, "[data-f]");
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px), (max-aspect-ratio: 4/5)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const draw = (p: number, w: number, h: number) => {
    const y = taxiY(p);
    const x = taxiX(y, narrow);
    const dx = ((taxiX(y + 2, narrow) - taxiX(y - 2, narrow)) / 100) * w;
    const dy = (4 / 100) * h;
    const angle = 180 - (Math.atan2(dx, dy) * 180) / Math.PI;
    const up = smooth(clamp((y - TAXI.lift[0]) / (TAXI.lift[1] - TAXI.lift[0])));
    if (ground.current) {
      put(
        ground.current,
        "transform",
        `translate3d(0, ${((-(y - TAXI.jetY) / TAXI.ground) * 100).toFixed(3)}%, 0)`,
      );
    }
    const place = `translate3d(${x.toFixed(3)}vw, 0, 0)`;
    if (jet.current) {
      put(
        jet.current,
        "transform",
        `${place} translate(-50%, -50%) rotate(${angle.toFixed(2)}deg) scale(${(1 + up * 0.32).toFixed(4)})`,
      );
    }
    const off = h * (0.05 + up * 0.16);
    if (shadow.current) {
      put(
        shadow.current,
        "transform",
        `${place} translate(-50%, -50%) translate(${(-off * 0.9).toFixed(1)}px, ${(off * 0.8).toFixed(1)}px) rotate(${angle.toFixed(2)}deg) scale(${(1 - up * 0.08).toFixed(4)})`,
      );
      put(shadow.current, "opacity", (0.62 * (1 - up * 0.85)).toFixed(3));
      put(shadow.current, "filter", `blur(${(2 + up * 12).toFixed(1)}px)`);
    }
    const active = Math.max(0, TAXI.stations.reduce((n, s) => (y >= s - 6 ? n + 1 : n), 0) - 1);
    items.current.forEach(
      (li, i) => li && li.classList.toggle("is-on", i === active || (narrow ? false : i < active)),
    );
    items.current.forEach((li, i) => li && li.classList.toggle("is-now", i === active));
  };

  useTrack(ref, still, (t) => {
    maskIn(masks(), t.enter, 0.3, 0.62, 0.05);
    fadeIn(fades(), t.enter, 0.45, 0.8, 0.05);
    draw(t.pin, t.w, t.h);
  });

  useEffect(() => {
    if (!still || !ref.current) return;
    draw(0.42, ref.current.clientWidth, window.innerHeight);
    items.current.forEach((li) => li?.classList.add("is-on"));
  }, [still, narrow]);

  const at = (y: number) => `${((y / TAXI.ground) * 100).toFixed(4)}%`;
  const line: string[] = [];
  for (let y = 0; y <= TAXI.runway + 4; y += 2) line.push(`${taxiX(y, narrow).toFixed(3)},${y}`);
  const lights: [number, number][] = [];
  for (let y = 8; y < TAXI.runway - 6; y += 22) lights.push([y, taxiX(y, narrow)]);
  const rx = taxiX(TAXI.runway, narrow);

  return (
    <section className="v s-taxi" ref={ref} aria-labelledby="how-title">
      <div className="v-stage s-taxi-stage">
        <div className="s-taxi-ground" ref={ground} aria-hidden="true">
          <div
            className="s-taxi-runway"
            style={{
              top: at(TAXI.runway),
              left: `${rx - (narrow ? 34 : 17)}%`,
              right: `${100 - rx - (narrow ? 34 : 17)}%`,
            }}
          >
            <div className="s-taxi-threshold">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
            <span className="s-taxi-designator">27</span>
            <span className="s-taxi-centre" />
          </div>
          <svg className="s-taxi-paint" viewBox={`0 0 100 ${TAXI.ground}`} preserveAspectRatio="none">
            <polyline className="s-taxi-tyres" points={line.join(" ")} />
            <polyline className="s-taxi-line" points={line.join(" ")} />
          </svg>
          {lights.map(([y, x], i) => (
            <Fragment key={i}>
              <span className="s-taxi-light" style={{ top: at(y), left: `calc(${x}% - ${narrow ? 30 : 13}vmin)` }} />
              <span className="s-taxi-light" style={{ top: at(y), left: `calc(${x}% + ${narrow ? 30 : 13}vmin)` }} />
            </Fragment>
          ))}
          {TAXI.stations.map((y, i) => (
            <span
              key={y}
              className="s-taxi-mark"
              style={{ top: at(y), left: `calc(${taxiX(y, narrow)}% + ${narrow ? 6 : 4}vmin)` }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </div>
        <div className="s-taxi-shade" aria-hidden="true" />
        <div className="s-taxi-jet s-taxi-jet--shadow" ref={shadow} aria-hidden="true">
          <JetTop shadow />
        </div>
        <div className="s-taxi-jet" ref={jet} aria-hidden="true">
          <JetTop />
        </div>
        <div className="s-taxi-copy">
          <p className="s-label" data-f>
            Academic &amp; CFA Timeline
          </p>
          <h2 className="s-h3" id="how-title">
            <Mask>From foundation</Mask>
            <Mask>
              to <em className="accent">runway.</em>
            </Mask>
          </h2>
          <ol className="s-taxi-steps">
            {STEPS.map(([title, text], i) => (
              <li
                key={title}
                ref={(el) => {
                  items.current[i] = el;
                }}
              >
                <h3>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {title}
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function JetTop({ shadow = false }: { shadow?: boolean }) {
  return (
    <>
      <img
        className="s-jet"
        src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=600&q=80"
        alt=""
        decoding="async"
        style={{
          filter: shadow ? "brightness(0)" : "grayscale(1) brightness(0.32) contrast(1.25)",
          clipPath: "polygon(50% 4%, 58% 28%, 96% 62%, 96% 68%, 58% 58%, 55% 84%, 72% 94%, 72% 98%, 50% 92%, 28% 98%, 28% 94%, 45% 84%, 42% 58%, 4% 68%, 4% 62%, 42% 28%)",
        }}
      />
      {shadow ? null : (
        <>
          <span className="s-jet-light s-jet-light--port" />
          <span className="s-jet-light s-jet-light--star" />
          <span className="s-jet-light s-jet-strobe s-jet-strobe--port" />
          <span className="s-jet-light s-jet-strobe s-jet-strobe--star" />
          <span className="s-jet-light s-jet-beacon" />
        </>
      )}
    </>
  );
}

function Mask({ children }: { children: ReactNode }) {
  return (
    <span className="m-line">
      <span className="m-in" data-m>
        {children}
      </span>
    </span>
  );
}

function useTrack(
  ref: RefObject<HTMLElement | null>,
  still: boolean,
  draw: (t: Track) => void,
  layer?: RefObject<HTMLElement | null>,
) {
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    if (still) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const stage = el.querySelector<HTMLElement>(":scope > .v-stage");
    let rect = el.getBoundingClientRect();
    let vh = window.innerHeight;
    let sh = 0;
    let w = 0;
    const cur = { enter: -1, pin: -1, all: -1 };
    return addScene(el, {
      read() {
        rect = el.getBoundingClientRect();
        vh = window.innerHeight;
        sh = stage ? stage.offsetHeight : 0;
        w = el.clientWidth;
      },
      write(_now, dt) {
        const target = {
          enter: clamp((vh - rect.top) / vh),
          pin: stage ? clamp(-rect.top / Math.max(1, rect.height - sh)) : 0,
          all: clamp((vh - rect.top) / Math.max(1, vh + rect.height - sh)),
        };
        let moving = false;
        for (const k of ["enter", "pin", "all"] as const) {
          cur[k] = cur[k] < 0 ? target[k] : follow(cur[k], target[k], dt, 0.09);
          if (cur[k] !== target[k]) moving = true;
        }
        drawRef.current({ ...cur, w, h: sh || vh });
        return moving;
      },
      onActive: (on) => {
        if (layer?.current) put(layer.current, "will-change", on ? "transform" : "auto");
      },
    });
  }, [ref, still, layer]);
}

function useAll(ref: RefObject<HTMLElement | null>, selector: string) {
  const cache = useRef<HTMLElement[] | null>(null);
  return () => (cache.current ??= [...(ref.current?.querySelectorAll<HTMLElement>(selector) ?? [])]);
}

function maskIn(els: HTMLElement[], p: number, a: number, b: number, stagger: number) {
  els.forEach((el, i) => {
    const e = easeOutQuart(clamp((p - a - i * stagger) / (b - a)));
    put(el, "transform", e > 0.999 ? "none" : `translate3d(0, ${((1 - e) * 112).toFixed(2)}%, 0)`);
    put(el, "opacity", Math.pow(e, 0.6).toFixed(3));
    const blur = (1 - e) * 6;
    put(el, "filter", blur < 0.05 ? "none" : `blur(${blur.toFixed(2)}px)`);
  });
}

function fadeIn(els: HTMLElement[], p: number, a: number, b: number, stagger: number) {
  els.forEach((el, i) => {
    const e = easeOutQuart(clamp((p - a - i * stagger) / (b - a)));
    put(el, "opacity", e.toFixed(3));
    put(el, "transform", e > 0.999 ? "none" : `translate3d(0, ${((1 - e) * 18).toFixed(2)}px, 0)`);
    const blur = (1 - e) * 4;
    put(el, "filter", blur < 0.05 ? "none" : `blur(${blur.toFixed(2)}px)`);
  });
}

const easeOutQuart = (u: number) => 1 - Math.pow(1 - u, 4);

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return still;
}

export function TaxiingJetSteps() {
  const still = useStill();
  return (
    <div className={`tjs${still ? " tjs--still" : ""}`}>
      <style>{CSS}</style>
      <Steps still={still} />
    </div>
  );
}

const CSS = `
.tjs { width: 100%; min-width: 0; --g: clamp(24px, 3.3vw, 56px); font-family: "Hanken Grotesk", system-ui, sans-serif; line-height: normal; color: #eef0f2; background: #24282a; -webkit-font-smoothing: antialiased; }
.tjs .accent { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; font-size: 1.1em; line-height: 0.9; color: #d9e2e6; }
.tjs .s-label { margin: 0 0 clamp(16px, 2.2svh, 26px); font-size: 11px; font-weight: 560; line-height: 1.2; letter-spacing: 0.17em; text-transform: uppercase; color: rgb(255 255 255 / 0.7); }
.tjs .s-h3 { margin: 0; font-size: clamp(32px, 3.4vw, 62px); font-weight: 450; line-height: 1.02; letter-spacing: -0.045em; color: #fff; }
.tjs .m-line { display: block; overflow: hidden; padding-bottom: 0.16em; margin-bottom: -0.16em; }
.tjs .m-in { display: block; }
.tjs .s-taxi { height: 420svh; }
.tjs .s-taxi-stage { background: #24282a; color: #fff; }
.tjs .s-taxi-ground { position: absolute; top: 0; left: 0; width: 100%; height: 620%; background: #24282a; will-change: transform; }
.tjs .s-taxi-paint { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.tjs .s-taxi-paint polyline { fill: none; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.tjs .s-taxi-tyres { stroke: rgb(8 9 11 / 0.32); stroke-width: 46px; }
.tjs .s-taxi-line { stroke: #f2f3f4; stroke-width: 4px; opacity: 0.8; }
.tjs .s-taxi-light { position: absolute; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: #8fb4ff; box-shadow: 0 0 6px 2px rgb(70 130 255 / 0.75), 0 0 22px 6px rgb(60 110 255 / 0.25); }
.tjs .s-taxi-mark { position: absolute; font-size: clamp(64px, 11vmin, 140px); font-weight: 650; line-height: 1; letter-spacing: -0.04em; color: #f2f3f4; opacity: 0.7; transform: translateY(-50%); }
.tjs .s-taxi-runway { position: absolute; bottom: 0; background: rgb(0 0 0 / 0.16); box-shadow: inset 4px 0 0 rgb(236 238 240 / 0.8), inset -4px 0 0 rgb(236 238 240 / 0.8); }
.tjs .s-taxi-threshold { display: flex; justify-content: center; gap: 2.2%; height: 2.6%; margin-top: 1.4%; padding: 0 6%; }
.tjs .s-taxi-threshold span { flex: 1; background: rgb(236 238 240 / 0.86); }
.tjs .s-taxi-designator { display: block; margin-top: 1.6%; font-size: clamp(90px, 16vmin, 200px); font-weight: 600; line-height: 1; text-align: center; color: rgb(236 238 240 / 0.86); transform: rotate(180deg); }
.tjs .s-taxi-centre { position: absolute; top: 14%; bottom: 0; left: 50%; width: 6px; margin-left: -3px; background: repeating-linear-gradient(180deg, rgb(236 238 240 / 0.86) 0 60px, transparent 60px 110px); }
.tjs .s-taxi-shade { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(120% 90% at 62% 40%, rgb(0 0 0 / 0) 50%, rgb(0 0 0 / 0.45) 100%); }
.tjs .s-taxi-jet { position: absolute; top: 40%; left: 0; height: min(36vmin, 400px); aspect-ratio: 820 / 915; will-change: transform; }
.tjs .s-jet { display: block; width: 100%; height: 100%; object-fit: cover; }
.tjs .s-taxi-jet--shadow .s-jet { filter: brightness(0); }
.tjs .s-jet-light { position: absolute; width: 4px; height: 4px; margin: -2px 0 0 -2px; border-radius: 50%; }
.tjs .s-jet-light--port { top: 63.5%; left: 3.6%; background: #ff5a4a; box-shadow: 0 0 6px 2px rgb(255 70 50 / 0.7); }
.tjs .s-jet-light--star { top: 62.5%; left: 96.3%; background: #4ee08a; box-shadow: 0 0 6px 2px rgb(60 220 120 / 0.7); }
.tjs .s-jet-beacon { top: 50%; left: 50%; background: #ff3b30; box-shadow: 0 0 8px 3px rgb(255 59 48 / 0.7); }
.tjs .s-taxi-copy { position: absolute; top: 50%; left: var(--g); width: min(30vw, 420px); transform: translateY(-50%); }
.tjs .s-taxi-steps { display: grid; gap: clamp(16px, 2.6svh, 26px); margin: clamp(28px, 5svh, 52px) 0 0; padding: 0; list-style: none; }
.tjs .s-taxi-steps li { opacity: 0.3; transition: opacity 500ms; }
.tjs .s-taxi-steps li.is-on { opacity: 0.55; }
.tjs .s-taxi-steps li.is-now { opacity: 1; }
.tjs .s-taxi-steps h3 { display: flex; gap: 14px; margin: 0; font-size: 12px; font-weight: 560; letter-spacing: 0.18em; text-transform: uppercase; }
.tjs .s-taxi-steps h3 span { color: rgb(255 255 255 / 0.5); }
.tjs .s-taxi-steps p { margin: 6px 0 0; font-size: clamp(17px, 1.3vw, 21px); font-weight: 400; letter-spacing: -0.015em; color: rgb(255 255 255 / 0.86); }
.tjs .v { position: relative; }
.tjs .v-stage { position: sticky; top: 0; height: 100vh; height: 100lvh; overflow: hidden; contain: layout paint; }
`;

export default TaxiingJetSteps;
