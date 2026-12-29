import React from 'react';
import { motion } from 'framer-motion';

const W = 372;
const H = 232;
const GREEN = '#0b4a3a';
const GREY = '#a9b4b9';
const INK = '#15191b';
const SOFT = '#465055';
const EASE = [0.16, 1, 0.3, 1] as const;

const grow = (play: boolean, axis: 'scaleX' | 'scaleY', i: number) => ({
  initial: false as const,
  animate: { [axis]: play ? 1 : 0 },
  transition: play ? { duration: 0.6, delay: i * 0.06, ease: EASE } : { duration: 0 },
});

const Label: React.FC<React.SVGProps<SVGTextElement>> = (props) => (
  <text fontSize={15} fontWeight={600} fill={INK} {...props} />
);

/** Vertical bars from zero, with the deciding bars in green. */
const Columns: React.FC<{ play: boolean; labels: string[]; values: number[]; format: (n: number) => string; strong: number[] }> = ({
  play,
  labels,
  values,
  format,
  strong,
}) => {
  const slot = W / values.length;
  const base = H - 26;
  const max = Math.max(...values);
  return (
    <>
      {values.map((v, i) => {
        const h = (v / max) * (base - 24);
        return (
          <g key={labels[i]}>
            <motion.rect
              x={slot * i + slot * 0.14}
              y={base - h}
              width={slot * 0.72}
              height={h}
              fill={strong.includes(i) ? GREEN : GREY}
              style={{ originY: 1 }}
              {...grow(play, 'scaleY', i)}
            />
            <Label x={slot * (i + 0.5)} y={base - h - 7} textAnchor="middle">{format(v)}</Label>
            <Label x={slot * (i + 0.5)} y={H - 6} textAnchor="middle" fontWeight={500} fill={SOFT}>{labels[i]}</Label>
          </g>
        );
      })}
      <line x1={0} x2={W} y1={base} y2={base} stroke={INK} />
    </>
  );
};

const RevenueMix: React.FC<{ play: boolean }> = ({ play }) => (
  <>
    {[
      ['Less than truckload', 89.5],
      ['Full truckload', 8.7],
      ['Others', 1.8],
    ].map(([name, value], i) => {
      const w = (Number(value) / 100) * W;
      return (
        <g key={name} transform={`translate(0 ${i * 78})`}>
          <Label x={0} y={16}>{name}</Label>
          <Label x={W} y={16} textAnchor="end">{Number(value).toFixed(1)}%</Label>
          <rect x={0} y={26} width={W} height={34} fill="#e3e7e9" />
          <motion.rect x={0} y={26} width={w} height={34} fill={i ? GREY : GREEN} style={{ originX: 0 }} {...grow(play, 'scaleX', i)} />
        </g>
      );
    })}
  </>
);

/** Width is the share of capital, height is its cost, so area is each part's contribution. */
const CapitalCost: React.FC<{ play: boolean }> = ({ play }) => {
  const base = H - 46;
  const px = (base - 22) / 14.95;
  const split = W * 0.5556;
  const wacc = base - 11.3 * px;
  return (
    <>
      <motion.rect x={0} y={base - 14.95 * px} width={split - 1.5} height={14.95 * px} fill={GREEN} style={{ originY: 1 }} {...grow(play, 'scaleY', 0)} />
      <motion.rect x={split + 1.5} y={base - 6.73 * px} width={W - split - 1.5} height={6.73 * px} fill={GREY} style={{ originY: 1 }} {...grow(play, 'scaleY', 2)} />
      <line x1={0} x2={W} y1={wacc} y2={wacc} stroke="#ffc43d" strokeWidth={4} />
      <Label x={W} y={wacc - 10} textAnchor="end">WACC 11.30%</Label>
      <Label x={12} y={base - 14} fill="#fff">14.95% after CAPM</Label>
      <Label x={split + 14} y={base - 14}>6.73% after tax</Label>
      <Label x={0} y={base + 20} fontWeight={500} fill={SOFT}>Equity, 55.56%</Label>
      <Label x={split + 2} y={base + 20} fontWeight={500} fill={SOFT}>Debt, 44.44%</Label>
      <Label x={0} y={H - 4} fontWeight={500} fill={SOFT}>of capital</Label>
    </>
  );
};

const Line: React.FC<{ play: boolean; points: number[][]; color: string; delay?: number }> = ({ play, points, color, delay = 0 }) => (
  <motion.path
    d={points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')}
    fill="none"
    stroke={color}
    strokeWidth={4}
    strokeLinejoin="round"
    initial={false}
    animate={{ pathLength: play ? 1 : 0, opacity: play ? 1 : 0 }}
    transition={play ? { duration: 0.8, delay, ease: EASE } : { duration: 0 }}
  />
);

const Promoters: React.FC<{ play: boolean }> = ({ play }) => {
  const values = [69.57, 68.05, 68.05, 68.05, 69.59, 69.59, 64.17, 60.24, 60.24, 60.24, 60.24];
  const x = (i: number) => (i / 10) * (W - 8) + 4;
  const y = (v: number) => 40 + ((70 - v) / 10) * 162;
  return (
    <>
      <Line play={play} color={GREEN} points={values.map((v, i) => [x(i), y(v)])} />
      <Label x={0} y={26}>69.57%</Label>
      <Label x={W} y={y(60.24) - 14} textAnchor="end">60.24%</Label>
      <line x1={0} x2={W} y1={H - 30} y2={H - 30} stroke={INK} />
      <Label x={0} y={H - 9} fontWeight={500} fill={SOFT}>Mar 2017</Label>
      <Label x={x(7)} y={H - 9} textAnchor="middle" fontWeight={500} fill={SOFT}>Mar 2024</Label>
      <Label x={W} y={H - 9} textAnchor="end" fontWeight={500} fill={SOFT}>Jun 26</Label>
    </>
  );
};

const Leverage: React.FC<{ play: boolean }> = ({ play }) => {
  const x = [4, W / 2, W - 92];
  const y = (v: number) => H - 40 - ((v - 100) / 75) * (H - 70);
  const sales = [100, 109.4, 111.5];
  const ebitda = [100, 152.1, 171.3];
  return (
    <>
      <Line play={play} color={GREY} points={sales.map((v, i) => [x[i], y(v)])} />
      <Line play={play} color={GREEN} delay={0.15} points={ebitda.map((v, i) => [x[i], y(v)])} />
      <Label x={x[2] + 12} y={y(171.3) + 5} fill={GREEN}>EBITDA 171</Label>
      <Label x={x[2] + 12} y={y(111.5) + 5}>Sales 112</Label>
      <line x1={0} x2={W} y1={H - 28} y2={H - 28} stroke={INK} />
      {['FY24 = 100', 'FY25', 'FY26'].map((l, i) => (
        <Label key={l} x={i ? x[i] : 0} y={H - 8} textAnchor={i ? 'middle' : 'start'} fontWeight={500} fill={SOFT}>{l}</Label>
      ))}
    </>
  );
};

export interface Finding {
  page: number;
  title: string;
  source: string;
  alt: string;
  chart: (play: boolean) => React.ReactNode;
}

/** One finding per research stage. Figures are as printed in the report. */
export const FINDINGS: Finding[] = [
  {
    page: 1,
    title: 'Part-load freight brings in 89.5% of revenue',
    source: 'FY26 revenue mix, page 18',
    alt: 'Less than truckload 89.5%, full truckload 8.7%, others 1.8%.',
    chart: (play) => <RevenueMix play={play} />,
  },
  {
    page: 8,
    title: 'E-way bills more than doubled in four years',
    source: 'All-India e-way bills, crore, page 8',
    alt: '72.5 crore in 2021-22, 94.0, 109.3, 128.5, then 154.7 crore in 2025-26.',
    chart: (play) => (
      <Columns play={play} labels={['21-22', '22-23', '23-24', '24-25', '25-26']} values={[72.5, 94, 109.3, 128.5, 154.7]} format={(n) => n.toFixed(1)} strong={[4]} />
    ),
  },
  {
    page: 27,
    title: 'Return on equity recovered to 21.27%',
    source: 'FY26: 7.35% margin × 1.24 turnover × 2.33 leverage, rounded. Page 27',
    alt: 'Return on equity: FY23 39.72%, FY24 9.25%, FY25 18.02%, FY26 21.27%.',
    chart: (play) => (
      <Columns play={play} labels={['FY23', 'FY24', 'FY25', 'FY26']} values={[39.72, 9.25, 18.02, 21.27]} format={(n) => `${n.toFixed(2)}%`} strong={[3]} />
    ),
  },
  {
    page: 25,
    title: 'Cash flows are discounted at 11.30%',
    source: 'Cost of capital, page 24',
    alt: 'Equity is 55.56% of capital at 14.95%. Debt is 44.44% at 6.73% after tax. The weighted average is 11.30%.',
    chart: (play) => <CapitalCost play={play} />,
  },
  {
    page: 15,
    title: 'Promoters hold 60.24%, unchanged since March 2024',
    source: 'Promoter shareholding, page 15. Scale starts at 60%',
    alt: 'Promoter holding fell from 69.57% in March 2017 to 60.24% in March 2024 and has stayed there.',
    chart: (play) => <Promoters play={play} />,
  },
  {
    page: 18,
    title: 'Sales grew 12% in two years. EBITDA grew 71%',
    source: 'Indexed from page 17. FY24 was the low point for margin',
    alt: 'With FY24 at 100, FY26 sales stand at 112 and EBITDA at 171.',
    chart: (play) => <Leverage play={play} />,
  },
];

export const FindingChart: React.FC<{ finding: Finding; play: boolean }> = ({ finding, play }) => (
  <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={finding.alt}>
    {finding.chart(play)}
  </svg>
);
