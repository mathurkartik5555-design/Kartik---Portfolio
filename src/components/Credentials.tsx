import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { CertificateItem } from '../data/portfolioData';
import { CertificateModal } from './CertificateModal';
import { EASE_OUT } from './site/motion';

export const Credentials: React.FC = () => {
  const { credentials } = PORTFOLIO_DATA;
  const current = credentials.find((c) => !c.imagePreview);
  const certificates = credentials.filter((c) => c.imagePreview);
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<CertificateItem | null>(null);
  const reduce = useReducedMotion();
  const shown = certificates[active];

  // Load the other certificates once the page is idle so the first swap is instant.
  useEffect(() => {
    const id = window.setTimeout(() => {
      certificates.forEach((c) => {
        new Image().src = c.imagePreview;
      });
    }, 4000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="credentials" className="k-site k-paper k-section">
      <div className="k-wrap">
        <h2 className="k-h2 k-h2-xl">Experience and certificates</h2>

        {current && (
          <div className="k-now">
            <div>
              <h3>{current.title}</h3>
              <p>
                {current.issuer}
                <br />
                {current.issueDate}
              </p>
            </div>
            <p>{current.credentialDescription}</p>
          </div>
        )}

        <div className="k-certs">
          <ul className="k-cert-list">
            {certificates.map((cert, i) => (
              <li key={cert.id}>
                <button
                  type="button"
                  data-active={active === i}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setOpened(cert)}
                  aria-label={`View certificate: ${cert.title}, ${cert.issuer}`}
                >
                  <span className="k-cert-thumb" aria-hidden="true">
                    <img src={cert.imagePreview} alt="" loading="lazy" />
                  </span>
                  <span className="k-cert-title">{cert.title}</span>
                  <span className="k-cert-issuer">{cert.issuer}</span>
                  <span className="k-cert-date">
                    {cert.validUntil ? `Valid until ${cert.validUntil}` : cert.issueDate}
                    {cert.score && `. ${cert.score}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="k-cert-stage">
            <button
              type="button"
              className="k-cert-frame"
              onClick={() => setOpened(shown)}
              tabIndex={-1}
              aria-hidden="true"
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={shown.id}
                  src={shown.imagePreview}
                  alt=""
                  initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)', scale: 1.06 }}
                  animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                  exit={{ opacity: 0.999 }}
                  transition={{ duration: reduce ? 0 : 0.6, ease: EASE_OUT }}
                />
              </AnimatePresence>
            </button>
            <p>{shown.credentialDescription}</p>
          </div>
        </div>
      </div>
      <CertificateModal certificate={opened} onClose={() => setOpened(null)} />
    </section>
  );
};
