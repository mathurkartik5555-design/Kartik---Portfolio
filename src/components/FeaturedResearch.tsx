import React from 'react';
import { Download } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { CountUp } from './site/motion';
import { ReportBook } from './site/ReportBook';

const NUMBERS = [
  ['FY26 Net Revenue', 'FY26 revenue'],
  ['EBITDA Margin', 'EBITDA margin'],
  ['Return on Equity (ROE)', 'Return on equity'],
  ['Debt-Free Fleet', 'Fleet free of debt'],
];

export const FeaturedResearch: React.FC = () => {
  const { featuredResearch: report } = PORTFOLIO_DATA;

  return (
    <section id="vrl-logistics" className="k-site k-paper k-vrl">
      <div className="k-wrap">
        <div className="k-vrl-col">
          <header className="k-vrl-head">
            <h2 className="k-h2 k-h2-xl">VRL Logistics: the play of operating leverage</h2>
            <div className="k-actions">
              <a href={report.pdfUrl} download="VRL_Logistics_Initiating_Coverage_Report_Kartik_Mathur.pdf" className="k-btn k-btn-green">
                <span>Report (PDF, 1.2 MB)</span>
                <Download aria-hidden="true" />
              </a>
              <a href={report.excelUrl} download="VRL_Logistics_Financial_Model_Kartik_Mathur.xlsx" className="k-btn k-btn-line">
                <span>Model (Excel, 8 MB)</span>
                <Download aria-hidden="true" />
              </a>
            </div>
          </header>

          <ReportBook />

          <dl className="k-vrl-numbers">
            {NUMBERS.map(([key, label]) => {
              const metric = report.keyMetrics.find((m) => m.label === key);
              return metric ? (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd><CountUp value={metric.value} /></dd>
                </div>
              ) : null;
            })}
          </dl>
          <p className="k-note">{report.disclaimer}</p>
        </div>
      </div>
    </section>
  );
};
