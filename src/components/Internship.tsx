import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useMedia } from './site/hooks';
import { EASE_OUT, RiseLines } from './site/motion';

const DAY = [
  {
    when: 'Before the market opens',
    title: 'Pre-market report',
    text: 'What matters for the session ahead: global markets, fund flows, derivatives and news.',
  },
  {
    when: 'Between the reports',
    title: 'Fundamental research',
    text: 'Studying companies, the sectors they work in and the themes behind them.',
  },
  {
    when: 'After the market closes',
    title: 'Post-market report',
    text: 'What happened in the session: sectors, big movers, company news and market breadth.',
  },
];

const draw = (play: boolean, still: boolean, i = 0) => ({
  initial: still ? (false as const) : { pathLength: 0 },
  animate: { pathLength: play || still ? 1 : 0 },
  transition: { duration: 1.1, delay: 0.1 + i * 0.09, ease: EASE_OUT },
});

interface Sketch {
  play: boolean;
  still: boolean;
}

/* The three drawings are plain sketches of what each tool looks at. They carry no data. */
const Deals: React.FC<Sketch> = ({ play, still }) => (
  <svg viewBox="0 0 400 200" aria-hidden="true">
    <path d="M200 28V172" stroke="#5a656a" strokeWidth="2" />
    {[[86, 128], [132, 54], [48, 92], [108, 146]].map(([sold, bought], i) => (
      <g key={i} fill="none" strokeWidth="16">
        <motion.path d={`M196 ${46 + i * 36}H${196 - sold}`} stroke="#7f8a8f" {...draw(play, still, i)} />
        <motion.path d={`M204 ${46 + i * 36}H${204 + bought}`} stroke="#ffc43d" {...draw(play, still, i)} />
      </g>
    ))}
  </svg>
);

const Transcript: React.FC<Sketch> = ({ play, still }) => (
  <svg viewBox="0 0 400 200" aria-hidden="true">
    {[[40, 360], [40, 318], [40, 344], [40, 236], [40, 352]].map(([from, to], i) => (
      <path key={i} d={`M${from} ${44 + i * 28}H${to}`} stroke="#5a656a" strokeWidth="6" strokeLinecap="round" />
    ))}
    {[[96, 212, 0], [40, 168, 2], [252, 352, 4]].map(([from, to, row], i) => (
      <motion.path
        key={row}
        d={`M${from} ${44 + row * 28}H${to}`}
        stroke="#ffc43d"
        strokeWidth="14"
        fill="none"
        {...draw(play, still, i * 3)}
      />
    ))}
  </svg>
);

const Results: React.FC<Sketch> = ({ play, still }) => (
  <svg viewBox="0 0 400 200" aria-hidden="true">
    <path d="M40 164H360M40 116H360M40 68H360" stroke="#394145" strokeWidth="2" />
    <motion.path
      d="M40 120L90 84L140 96L190 62L240 92L300 78L360 88"
      fill="none"
      stroke="#7f8a8f"
      strokeWidth="5"
      strokeLinejoin="round"
      {...draw(play, still, 0)}
    />
    <motion.path
      d="M40 120L90 136L140 104L190 116L240 74L300 98L360 72"
      fill="none"
      stroke="#ffc43d"
      strokeWidth="6"
      strokeLinejoin="round"
      {...draw(play, still, 3)}
    />
  </svg>
);

/* A rule sheet with every rule blacked out. There is nothing behind the bars. */
const RULES: [string, number[]][] = [
  ['Buy when', [38, 24, 30]],
  ['Sell when', [22, 44]],
  ['Risk', [30, 18, 26]],
];

const PrivateRules: React.FC<Sketch> = ({ play, still }) => (
  <div className="k-rules" aria-hidden="true">
    {RULES.map(([label, bars], row) => (
      <p key={label}>
        <span>{label}</span>
        <span className="k-rules-bars">
          {bars.map((width, i) => (
            <motion.i
              key={i}
              style={{ flexBasis: `${width}%` }}
              initial={still ? false : { scaleX: 0 }}
              animate={{ scaleX: play || still ? 1 : 0 }}
              transition={{ duration: 0.5, delay: 0.15 + (row * 3 + i) * 0.09, ease: EASE_OUT }}
            />
          ))}
        </span>
      </p>
    ))}
  </div>
);

const TOOLS = [
  {
    title: 'Insider deal tracker',
    text: 'Who is buying and selling Indian shares, from insider filings, bulk deals and block deals.',
    Sketch: Deals,
  },
  {
    title: 'Concall app',
    text: 'Reads an earnings call and pulls out what changed. An internal app, separate from The Concall below.',
    Sketch: Transcript,
  },
  {
    title: 'Strategy dashboard',
    text: 'Backtest results for each trading strategy, side by side on one screen.',
    Sketch: Results,
  },
];

export const Internship: React.FC = () => {
  const still = Boolean(useReducedMotion());
  const stacked = useMedia('(max-width: 860px)');
  const headRef = useRef<HTMLHeadingElement>(null);
  const dayRef = useRef<HTMLDivElement>(null);
  const rulesRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLUListElement>(null);
  const headSeen = useInView(headRef, { once: true, margin: '0px 0px -15% 0px' });
  const toolsSeen = useInView(toolsRef, { once: true, margin: '0px 0px -25% 0px' });
  const rulesSeen = useInView(rulesRef, { once: true, margin: '0px 0px -25% 0px' });
  const { scrollYProgress } = useScroll({ target: dayRef, offset: ['start 85%', 'end 60%'] });
  const drawn = useTransform(scrollYProgress, [0, 1], [still ? 1 : 0, 1]);

  return (
    <section id="internship" className="k-site k-asphalt k-intern">
      <div className="k-wrap">
        <header className="k-intern-head">
          <h2 ref={headRef} className="k-h2 k-h2-xl">
            <RiseLines lines={['My work at 7even Ventures']} play={headSeen} />
          </h2>
          <p className="k-lede">Investment research intern since 30 November 2026.</p>
        </header>

        <div ref={dayRef} className="k-day">
          <div className="k-day-road" aria-hidden="true">
            <motion.span style={stacked ? { scaleY: drawn } : { scaleX: drawn }} />
          </div>
          <ul className="k-day-grid">
            {DAY.map((item) => (
              <li key={item.title}>
                <p className="k-day-when">{item.when}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div ref={rulesRef} className="k-strategy">
          <div>
            <h3>My own trading strategies</h3>
            <p>I write the rules myself and backtest them on past prices. The rules stay private.</p>
          </div>
          <PrivateRules play={rulesSeen} still={still} />
        </div>

        <h3 className="k-intern-tools">Tools I built with AI</h3>
        <ul ref={toolsRef} className="k-tools">
          {TOOLS.map(({ title, text, Sketch }) => (
            <li key={title}>
              <Sketch play={toolsSeen} still={still} />
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
