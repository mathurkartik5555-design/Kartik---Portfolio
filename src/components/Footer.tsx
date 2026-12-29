import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { CopyButton } from './site/CopyButton';
import { scrollToY } from './site/hooks';
import { PenSignature } from './site/PenSignature';

const LINKS = [
  ['#internship', 'Internship'],
  ['#vrl-logistics', 'VRL report'],
  ['#projects', 'Tools'],
  ['#skills', 'Skills'],
  ['#credentials', 'Certificates'],
  ['#education', 'Timeline'],
  ['#contact', 'Contact'],
];

export const Footer: React.FC = () => {
  const { footer, personal } = PORTFOLIO_DATA;
  const still = Boolean(useReducedMotion());
  const ref = useRef<HTMLElement>(null);
  const signRef = useRef<HTMLDivElement>(null);
  const [curtain, setCurtain] = useState(false);
  const [play, setPlay] = useState(false);

  // The footer can only wait behind the page when all of it fits on the screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setCurtain(!still && el.offsetHeight <= window.innerHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [still]);

  // Start writing once the page has lifted clear of the name
  useEffect(() => {
    if (play) return;
    const check = () => {
      const page = ref.current?.previousElementSibling;
      const sign = signRef.current?.getBoundingClientRect();
      if (!page || !sign) return;
      const edge = page.getBoundingClientRect().bottom;
      if (edge <= sign.top + sign.height * 0.25 && sign.top + sign.height * 0.6 <= window.innerHeight) setPlay(true);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [play]);

  // A link reached with the keyboard must not stay hidden behind the page
  const uncover = (e: React.FocusEvent) => {
    const page = ref.current?.previousElementSibling;
    if (page && page.getBoundingClientRect().bottom > e.target.getBoundingClientRect().top) {
      scrollToY(document.documentElement.scrollHeight);
    }
  };

  return (
    <footer ref={ref} className="k-site k-paper k-footer" data-curtain={curtain} onFocus={uncover}>
      <div className="k-wrap">
        <div className="k-footer-grid">
          <div className="k-footer-wide">
            <h2>Write or call</h2>
            <ul className="k-ink">
              <li>
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
                <CopyButton text={personal.email} label="email address" />
              </li>
              <li>
                <a href={`tel:${personal.phone.replace(/\s+/g, '')}`}>{personal.phoneDisplay}</a>
                <CopyButton text={personal.phone} label="phone number" />
              </li>
              <li>
                <span>{personal.location}</span>
              </li>
            </ul>
          </div>
          <div>
            <h2>Profiles</h2>
            <ul className="k-ink">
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
          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages">On this page</h2>
            <ul>
              {LINKS.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div ref={signRef}>
          <PenSignature play={play} still={still} />
        </div>

        <div className="k-footer-grid k-footer-notes">
          <p className="k-footer-wide">{footer.disclaimer}</p>
          <p>
            Kartik Mathur is a CFA Level I candidate registered with the CFA Institute. He is not a CFA
            charterholder.
          </p>
          <div className="k-footer-end">
            <a href="#hero" className="k-btn k-btn-line">
              <span>Back to top</span>
              <ArrowUp aria-hidden="true" />
            </a>
            <p>{footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
