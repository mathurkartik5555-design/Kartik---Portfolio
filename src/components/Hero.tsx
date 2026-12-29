import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { NightRoad } from './site/NightRoad';
import { EASE_OUT, RiseLines } from './site/motion';

export const Hero: React.FC<{ ready?: boolean }> = ({ ready = true }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);

  const settle = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 16 },
    animate: ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 0.8, delay, ease: EASE_OUT },
  });

  return (
    <section ref={ref} id="hero" className="k-site k-hero">
      <NightRoad />
      <motion.div className="k-hero-portrait" style={{ y: portraitY }}>
        <motion.img
          src="/assets/images/kartik_portrait_wide.webp"
          width={1500}
          height={1249}
          alt="Portrait of Kartik Mathur"
          initial={reduce ? false : { opacity: 0, x: 60 }}
          animate={ready || reduce ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
          transition={{ duration: 1.2, delay: 0.1, ease: EASE_OUT }}
        />
      </motion.div>

      <motion.div className="k-wrap k-hero-copy" style={{ y: nameY }}>
        <h1 className="k-name">
          <RiseLines lines={['Kartik', 'Mathur']} play={ready} delay={0.1} />
        </h1>
        <motion.p className="k-hero-role" {...settle(0.45)}>
          Investment research intern at 7even Ventures and CFA Level I candidate in Delhi. I write
          market reports, research companies, test my own trading strategies and build tools with AI.
        </motion.p>
        <motion.div className="k-actions" {...settle(0.55)}>
          <a href="#vrl-logistics" className="k-btn k-btn-amber">
            <span>See the VRL report</span>
            <ArrowDown aria-hidden="true" />
          </a>
          <a href="#internship" className="k-btn k-btn-line">My internship work</a>
        </motion.div>
      </motion.div>
    </section>
  );
};
