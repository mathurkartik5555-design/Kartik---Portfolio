import React, { useEffect, useId, useRef } from 'react';
import { useMedia } from './hooks';
import { KARTIK, MATHUR } from './penLetters';

/* The name is written once, when `play` turns true. Each letter is an outline shown through a
   mask, and the mask is a thick stroke that grows along the path of the pen. */

const WRITING_ANGLE = 38;
const WRITE_MS = 4200;
const REST_MS = 900;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

interface Step {
  path: SVGPathElement;
  length: number;
  dx: number;
  dy: number;
  /** Travel from the previous stroke, in the same units as length */
  travel: number;
  from: DOMPoint;
}

export const PenSignature: React.FC<{ play: boolean; still: boolean }> = ({ play, still }) => {
  const id = useId().replace(/:/g, '');
  const stacked = useMedia('(max-width: 640px)');
  const svgRef = useRef<SVGSVGElement>(null);
  const penRef = useRef<SVGGElement>(null);
  const doneRef = useRef(false);

  // On narrow screens the surname moves to a second line
  const words = [
    { letters: KARTIK, dx: 0, dy: 0 },
    { letters: MATHUR, dx: stacked ? -1524 : 0, dy: stacked ? 430 : 0 },
  ];
  const view = stacked ? { x: 48, y: 62, w: 1601, h: 910 } : { x: 48, y: 62, w: 3125, h: 480 };
  const penScale = stacked ? 0.72 : 1;
  const rest = { x: view.x + view.w - 500 * penScale, y: view.y + view.h - 18 * penScale };

  useEffect(() => {
    const svg = svgRef.current;
    const pen = penRef.current;
    if (!svg || !pen) return;

    const place = (x: number, y: number, angle: number) =>
      pen.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${penScale})`);

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path[data-stroke]'));
    const finish = () => {
      doneRef.current = true;
      paths.forEach((path) => {
        path.style.visibility = 'visible';
        path.style.strokeDasharray = 'none';
      });
      pen.style.opacity = '1';
      place(rest.x, rest.y, 90);
    };

    if (still || doneRef.current) {
      finish();
      return;
    }

    let previous: DOMPoint | null = null;
    let total = 0;
    const steps: Step[] = paths.map((path) => {
      const dx = Number(path.dataset.dx);
      const dy = Number(path.dataset.dy);
      const length = path.getTotalLength();
      const start = path.getPointAtLength(0);
      const end = path.getPointAtLength(length);
      const from: DOMPoint = previous ?? new DOMPoint(start.x + dx + 60, start.y + dy - 90);
      const gap = Math.hypot(start.x + dx - from.x, start.y + dy - from.y);
      const travel = gap < 2 ? 0 : 50 + gap * 0.35;
      previous = new DOMPoint(end.x + dx, end.y + dy);
      total += travel + length;
      path.style.visibility = 'hidden';
      path.style.strokeDasharray = `${length} ${length + 200}`;
      path.style.strokeDashoffset = String(length);
      return { path, length, dx, dy, travel, from };
    });
    const last = previous as DOMPoint | null;
    if (!play || !last) {
      pen.style.opacity = '0';
      return;
    }

    const draw = (distance: number) => {
      let left = distance;
      for (const step of steps) {
        const { path, length, dx, dy, travel, from } = step;
        if (left <= 0) {
          path.style.visibility = 'hidden';
          continue;
        }
        if (left < travel) {
          // Between strokes the pen lifts off the paper
          const k = left / travel;
          const to = path.getPointAtLength(0);
          place(
            from.x + (to.x + dx - from.x) * k,
            from.y + (to.y + dy - from.y) * k - Math.sin(k * Math.PI) * 26,
            WRITING_ANGLE
          );
          left = 0;
          continue;
        }
        left -= travel;
        const drawn = Math.min(left, length);
        path.style.visibility = drawn > 0 ? 'visible' : 'hidden';
        path.style.strokeDashoffset = String(length - drawn);
        if (left <= length) {
          const tip = path.getPointAtLength(drawn);
          place(tip.x + dx, tip.y + dy, WRITING_ANGLE);
          left = 0;
        } else {
          left -= length;
        }
      }
    };

    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      pen.style.opacity = String(Math.min(1, elapsed / 160));
      if (elapsed < WRITE_MS) {
        // Mostly even speed, with a soft start and finish
        const t = elapsed / WRITE_MS;
        draw(total * (0.7 * t + 0.3 * (t * t * (3 - 2 * t))));
      } else if (elapsed < WRITE_MS + REST_MS) {
        draw(total);
        const k = easeInOut((elapsed - WRITE_MS) / REST_MS);
        place(
          last.x + (rest.x - last.x) * k,
          last.y + (rest.y - last.y) * k - Math.sin(k * Math.PI) * 40,
          WRITING_ANGLE + (90 - WRITING_ANGLE) * k
        );
      } else {
        finish();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [play, still, stacked, penScale, rest.x, rest.y]);

  return (
    <div className="k-signature">
      <svg
        ref={svgRef}
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        role="img"
        aria-label="Kartik Mathur, signed by hand"
      >
        {words.map(({ letters, dx, dy }, w) => (
          <g key={w} transform={`translate(${dx} ${dy})`}>
            {letters.map((letter, i) => (
              <g key={i}>
                <mask id={`${id}-${w}-${i}`} x="-20%" y="-20%" width="140%" height="140%">
                  {letter.strokes.map((d) => (
                    <path
                      key={d}
                      data-stroke
                      data-dx={dx}
                      data-dy={dy}
                      d={d}
                      fill="none"
                      stroke="#fff"
                      strokeWidth={letter.w}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </mask>
                <path d={letter.d} fill="currentColor" mask={`url(#${id}-${w}-${i})`} />
              </g>
            ))}
          </g>
        ))}
        {/* Fountain pen: the nib tip is at 0,0 and the barrel points up */}
        <g ref={penRef} style={{ opacity: 0 }}>
          <path d="M0 0C-4-20-15-44-14-70H14C15-44 4-20 0 0Z" fill="#c8921a" />
          <path d="M0-4V-42" stroke="#15191b" strokeWidth="2.5" />
          <circle cx="0" cy="-45" r="4" fill="#15191b" />
          <path d="M-14-70L-17-138H17L14-70Z" fill="#2b3135" />
          <rect x="-18" y="-150" width="36" height="12" fill="#ffc43d" />
          <path d="M-18-150V-470Q-18-500 0-500Q18-500 18-470V-150Z" fill="#15191b" />
          <path d="M-9-164V-462" stroke="#5a656a" strokeWidth="4" strokeLinecap="round" />
          <rect x="-18" y="-330" width="36" height="6" fill="#ffc43d" />
        </g>
      </svg>
    </div>
  );
};
