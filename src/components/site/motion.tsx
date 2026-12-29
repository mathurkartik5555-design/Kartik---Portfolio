import React, { useEffect, useRef } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Lines of display type that rise out of a mask. Runs once `play` is true. */
export const RiseLines: React.FC<{ lines: string[]; play?: boolean; delay?: number }> = ({
  lines,
  play = true,
  delay = 0,
}) => {
  const reduce = useReducedMotion();
  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={line}>
          {i > 0 && ' '}
          <span className="k-mask">
            <motion.span
              className="k-mask-inner"
              initial={reduce ? false : { y: '112%' }}
              animate={play || reduce ? { y: '0%' } : { y: '112%' }}
              transition={{ duration: 1.05, delay: delay + i * 0.1, ease: EASE_OUT }}
            >
              {line}
            </motion.span>
          </span>
        </React.Fragment>
      ))}
    </>
  );
};

/** Counts up to the first number found in `value`. The final text is what ships in the markup. */
export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const match = value.match(/[\d,]+(\.\d+)?/);
    // Ranges such as "$178B → $429B" are shown as they are.
    if (!node || !match || !inView || reduce || value.includes('→')) return;
    const target = parseFloat(match[0].replace(/,/g, ''));
    const decimals = match[1] ? match[1].length - 1 : 0;
    const controls = animate(target * 0.4, target, {
      duration: 1.1,
      ease: EASE_OUT,
      onUpdate: (n) => {
        const text = n.toLocaleString('en-IN', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });
        node.textContent = value.replace(match[0], text);
      },
      onComplete: () => {
        node.textContent = value;
      },
    });
    return () => {
      controls.stop();
      node.textContent = value;
    };
  }, [inView, reduce, value]);

  return <span ref={ref}>{value}</span>;
};
