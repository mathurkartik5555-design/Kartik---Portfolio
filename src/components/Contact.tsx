import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { CopyButton } from './site/CopyButton';
import { RiseLines } from './site/motion';

export const Contact: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const subject = encodeURIComponent('Equity Research Opportunity - Kartik Mathur');
  const body = encodeURIComponent(
    'Hi Kartik,\r\n\r\nI reviewed your equity research portfolio and VRL Logistics initiating coverage report. I would like to connect with you regarding...'
  );

  return (
    <section id="contact" className="k-site k-green k-section k-contact">
      <div className="k-wrap">
        <h2 ref={ref} className="k-contact-title">
          <RiseLines lines={['Let’s talk', 'research.']} play={inView} />
        </h2>
        <div className="k-contact-grid">
          <p className="k-lede">
            Open to equity research and private equity internships, financial modelling collaborations, and
            investment research discussions.
          </p>
          <ul className="k-channels">
            <li>
              <a href={`mailto:${personal.email}?subject=${subject}&body=${body}`}>{personal.email}</a>
              <CopyButton text={personal.email} label="email address" />
            </li>
            <li>
              <a href={`tel:${personal.phone.replace(/\s+/g, '')}`}>{personal.phoneDisplay}</a>
              <CopyButton text={personal.phone} label="phone number" />
            </li>
            <li>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={personal.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="k-lane-line" aria-hidden="true" />
    </section>
  );
};
