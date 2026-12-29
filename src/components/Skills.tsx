import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useMedia } from './site/hooks';
import { EASE_OUT } from './site/motion';

interface Proof {
  text: string;
  image?: string;
  alt?: string;
}

const page = (n: number, text: string): Proof => ({
  text: `${text} Page ${n} of the VRL report.`,
  image: `/assets/images/vrl/p${String(n).padStart(2, '0')}-s.webp`,
  alt: `Page ${n} of the VRL Logistics report`,
});
const image = (src: string, alt: string, text: string): Proof => ({ image: src, alt, text });
const only = (text: string): Proof => ({ text });

const concall = image('/assets/images/projects/the-concall.png', 'The Concall interface', 'The Concall reads earnings call transcripts for guidance and tone.');
const forge = (text: string) => image('/assets/images/projects/optionforge.png', 'OptionForge interface', text);
const nism15 = (text: string) =>
  image('/assets/certificates/NISM_Series_XV_Research_Analyst.jpg', 'NISM Series XV certificate', `${text} NISM Series XV, Research Analyst.`);
const nism8 = (text: string) =>
  image('/assets/certificates/NISM_Series_VIII_Equity_Derivatives.png', 'NISM Series VIII certificate', `${text} NISM Series VIII, Equity Derivatives.`);
const model = (sheet: string) => only(`In the ${sheet} of the Excel model.`);

/** Which piece of work shows which skill. A skill with no entry makes no claim. */
const WORK: { name: string; summary: string; first: string; proofs: Record<string, Proof> }[] = [
  {
    name: 'VRL report',
    summary: '34 pages of initiating coverage on VRL Logistics.',
    first: 'Equity Research',
    proofs: {
      'Equity Research': page(1, 'The summary page of the coverage report.'),
      'Fundamental Analysis': page(19, 'Gross, EBITDA and PAT margins against peers.'),
      'Industry Analysis': page(8, 'How part-load trucking works in India.'),
      'Sector Research': page(5, 'The Indian logistics sector.'),
      'Company Analysis': page(1, 'Business, highlights and financial summary.'),
      'Macroeconomic Analysis': page(2, 'Global growth, inflation and trade.'),
      'Market Research': page(7, 'Global and Indian part-load market size.'),
      'Competitive Analysis': page(28, 'Return on equity against Delhivery and TCI Express.'),
      "Porter's Five Forces": page(10, 'Five forces in Indian road freight.'),
      'SWOT Analysis': page(34, 'Strengths, weaknesses, opportunities and threats.'),
      'Financial Forecasting': page(25, 'Free cash flow forecast to FY31.'),
      'Equity Valuation': page(25, 'The working behind the DCF.'),
      'Discounted Cash Flow (DCF)': page(25, 'Five years of cash flow, discounted at 11.30%.'),
      'WACC & Cost of Equity': only('A cost of equity of 14.95% and a WACC of 11.30%. Page 24 of the VRL report.'),
      'CAPM Framework': only('6.723% + 0.599 × 13.73% = 14.95%. Page 24 of the VRL report.'),
      'Comparable Company Analysis': page(28, 'DuPont factors side by side with peers.'),
      'Relative Valuation': only('EV/EBIT and EV/Revenue across five peers. Page 26 of the VRL report.'),
      'Ratio Analysis': page(29, 'Efficiency ratios over ten years.'),
      'DuPont Analysis': page(27, 'ROE, ROA and ROCE broken into their drivers.'),
      'Financial Statement Analysis': page(22, 'Debt, interest cover and operating cash flow.'),
      'Initiating Coverage Reports': page(1, 'The opening page of 34 pages of initiating coverage.'),
      'Research Report Writing': page(1, 'Written and laid out for the cohort.'),
      'Quarterly Earnings / Concall Analysis': page(11, 'Q3 FY26 results, operations and guidance.'),
      'Management Quality Evaluation': page(13, 'Background of the leadership team.'),
      'Corporate Governance Analysis': page(16, 'Managerial pay and board attendance.'),
      'Shareholding Pattern Analysis': page(15, 'Promoter, FII and DII holding since 2017.'),
      'Screener.in': page(18, 'Named as a data source for the revenue mix.'),
      'Data Analysis': page(21, 'Receivables growth set against revenue growth.'),
    },
  },
  {
    name: 'Excel model',
    summary: '15 sheets and about 3,400 formulas behind the report.',
    first: 'Financial Modelling',
    proofs: {
      'Financial Modelling': only('15 sheets and about 3,400 formulas behind the report.'),
      'Financial Forecasting': model('Forecasting sheet'),
      'Equity Valuation': model('Valuation sheet'),
      'Discounted Cash Flow (DCF)': model('Valuation sheet'),
      'WACC & Cost of Equity': model('WACC sheet'),
      'CAPM Framework': model('WACC sheet'),
      'Comparable Company Analysis': model('WACC sheet'),
      'Relative Valuation': model('WACC sheet'),
      'MS Excel (Financial Modelling)': only('15 sheets and about 3,400 formulas behind the report.'),
    },
  },
  {
    name: 'AI tools',
    summary: 'Research tools built and deployed.',
    first: 'Quarterly Earnings / Concall Analysis',
    proofs: {
      'Quarterly Earnings / Concall Analysis': concall,
      'Equity Derivatives': forge('OptionForge builds multi-leg strategies and shows their risk and payoff.'),
      'Futures & Options': forge('OptionForge works on calls, puts and futures.'),
      'Options Greeks': forge('OptionForge calculates Delta, Gamma, Theta and Vega.'),
      'Payoff Analysis': forge('OptionForge draws profit and loss at expiry.'),
    },
  },
  {
    name: 'Certificates',
    summary: 'Examined by NISM, and tested in a CFA Institute simulator.',
    first: 'Equity Research',
    proofs: {
      'Equity Research': nism15('The certification for research analysts in India.'),
      'Macroeconomic Analysis': nism15('Covers macroeconomic forecasting.'),
      'Industry Analysis': nism15('Covers industry forecasting.'),
      'Equity Valuation': nism15('Covers quantitative valuation.'),
      'Capital Markets': image('/assets/certificates/CFA_AmplifyME_Investing_Simulator_2026.jpg', 'CFA Institute Investing Simulator certificate', 'Buy side and sell side roles in the CFA Institute Investing Simulator.'),
      'Equity Derivatives': nism8('The certification for derivatives markets.'),
      'Futures & Options': nism8('Covers futures and options pricing.'),
      'Options Greeks': nism8('Covers Delta, Gamma, Theta and Vega.'),
      'Payoff Analysis': nism8('Covers payoff structures.'),
    },
  },
];

/** The FY27E column of the Valuation sheet. */
const CASH_FLOW = [
  ['NOPAT', '318'],
  ['Add depreciation', '283'],
  ['Less capex', '(325)'],
  ['Less working capital', '(19)'],
  ['Free cash flow', '257'],
];

const ProofView: React.FC<{ work: number; skill: string }> = ({ work, skill }) => {
  const reduce = useReducedMotion();
  const proof = WORK[work].proofs[skill];
  const key = proof.image ?? `table-${work}-${work === 1 ? '' : skill}`;
  return (
    <div className="k-proof">
      <div className="k-proof-frame" data-landscape={!!proof.image && !proof.image.includes('/vrl/')}>
        <AnimatePresence initial={false}>
          <motion.div
            key={key}
            initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: reduce ? 0 : 0.42, ease: EASE_OUT }}
          >
            {proof.image ? (
              <img src={proof.image} alt={proof.alt} />
            ) : work === 1 ? (
              <table>
                <caption>Free cash flow, FY27E, ₹ crore</caption>
                <tbody>
                  {CASH_FLOW.map(([label, value]) => (
                    <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="k-proof-words">{proof.text}</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <p>
        <strong>{skill}.</strong> {proof.image || work === 1 ? proof.text : WORK[work].summary}
      </p>
    </div>
  );
};

export const Skills: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;
  const reduce = useReducedMotion();
  const [work, setWork] = useState(0);
  const [skill, setSkill] = useState(WORK[0].first);
  const wide = useMedia('(min-width: 1024px)');
  const listRef = useRef<HTMLDivElement>(null);
  const seen = useInView(listRef, { once: true, margin: '0px 0px -25% 0px' });
  const hover = useRef(0);
  const { proofs } = WORK[work];
  const anchor = useRef<{ node: HTMLElement; top: number } | null>(null);

  // On small screens the proof moves between categories. Keep the chosen skill under the finger.
  const choose = (name: string, node: HTMLElement) => {
    if (name === skill) return;
    if (!wide) anchor.current = { node, top: node.getBoundingClientRect().top };
    setSkill(name);
  };
  useLayoutEffect(() => {
    const held = anchor.current;
    anchor.current = null;
    if (held) window.scrollBy({ top: held.node.getBoundingClientRect().top - held.top, behavior: 'instant' });
  }, [skill]);

  useEffect(() => () => window.clearTimeout(hover.current), []);

  const pick = (i: number) => {
    window.clearTimeout(hover.current);
    setWork(i);
    setSkill(WORK[i].first);
  };
  // Groups this work touches come first, so its skills are in view as soon as it is chosen.
  const touches = (group: (typeof skills)[number]) => group.skills.some((s) => proofs[s]);
  const groups = [...skills.filter(touches), ...skills.filter((group) => !touches(group))];
  const order = groups.flatMap((group) => group.skills).filter((s) => proofs[s]);

  return (
    <section id="skills" className="k-site k-asphalt k-section k-skills">
      <div className="k-wrap">
        <h2 className="k-h2 k-h2-xl">Skills, and where I used them</h2>
        <p className="k-sr" role="status">{skill}. {proofs[skill].text}</p>
        <p className="k-work-hint" id="work-hint">Choose a piece of work to see the skills behind it</p>
        <div role="group" aria-labelledby="work-hint" className="k-work">
          {WORK.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={work === i} onClick={() => pick(i)}>
              {work === i && (
                <motion.span
                  layoutId="k-work-fill"
                  className="k-work-fill"
                  transition={{ duration: reduce ? 0 : 0.42, ease: EASE_OUT }}
                />
              )}
              <span>{item.name}</span>
              <span>{Object.keys(item.proofs).length} skills</span>
            </button>
          ))}
        </div>
        <div className="k-skills-layout">
          {wide && (
            <div className="k-skills-side">
              <ProofView work={work} skill={skill} />
            </div>
          )}

          <div ref={listRef} className="k-skill-list" data-seen={seen}>
            {groups.map((group) => (
              <div key={group.category}>
                <h3>{group.category}</h3>
                <ul>
                  {group.skills.map((name) => (
                    <li key={name}>
                      {proofs[name] ? (
                        <button
                          type="button"
                          aria-pressed={skill === name}
                          style={{ '--i': order.indexOf(name) } as React.CSSProperties}
                          onClick={(e) => choose(name, e.currentTarget)}
                          onFocus={(e) => choose(name, e.currentTarget)}
                          onPointerEnter={(e) => {
                            if (!wide || e.pointerType !== 'mouse') return;
                            hover.current = window.setTimeout(() => setSkill(name), 120);
                          }}
                          onPointerLeave={() => window.clearTimeout(hover.current)}
                        >
                          {name}
                        </button>
                      ) : (
                        <span>{name}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {!wide && group.skills.includes(skill) && <ProofView work={work} skill={skill} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
