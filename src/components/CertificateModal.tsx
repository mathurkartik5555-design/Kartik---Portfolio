import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { Download, X } from 'lucide-react';
import type { CertificateItem } from '../data/portfolioData';

/** Results from the AmplifyME simulation behind the CFA Institute ICAN Challenge certificate. */
const SIMULATION = [
  {
    role: 'Sell side, investment banking',
    pdf: '/assets/certificates/AmplifyME_Investment_Bank_Results.pdf',
    download: 'Kartik_Mathur_AmplifyME_Investment_Bank.pdf',
    rows: [
      ['Role score', '56%'],
      ['Flow execution (FFC)', '100%'],
      ['Fat finger errors', '0%'],
      ['Commission generated', '$51,350'],
      ['Trades executed', '76 orders'],
    ],
  },
  {
    role: 'Buy side, asset management',
    pdf: '/assets/certificates/AmplifyME_Asset_Management_Results.pdf',
    download: 'Kartik_Mathur_AmplifyME_Asset_Management.pdf',
    rows: [
      ['Role score', '44%'],
      ['Portfolio book value', '$19.80M'],
      ['Risk management (BSRM)', '68%'],
      ['Allocation', '50.7% cash, 49.3% equity'],
      ['Traded equities', 'MSFT, BP, HSBC, BABA, VW'],
    ],
  },
];

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const reduce = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const opener = document.activeElement as HTMLElement | null;

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      clearTimeout(timer);
      opener?.focus({ preventScroll: true });
    };
  }, [certificate, onClose]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 100) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="k-modal"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={modalRef}
            className="k-modal-sheet"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={handleDragEnd}
            initial={reduce ? false : { y: 48, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <header>
              <div>
                <h3 id="cert-modal-title">{certificate.title}</h3>
                <p>{certificate.issuer}</p>
              </div>
              <button ref={closeBtnRef} type="button" onClick={onClose} aria-label="Close certificate">
                <X aria-hidden="true" />
              </button>
            </header>
            {certificate.imagePreview && (
              <img
                src={certificate.imagePreview}
                alt={`Certificate: ${certificate.title}, ${certificate.issuer}`}
                draggable={false}
              />
            )}
            <div className="k-modal-notes">
              <div>
                <p>{certificate.credentialDescription}</p>
                <p className="k-note">
                  Issued {certificate.issueDate}
                  {certificate.validUntil && `. Valid until ${certificate.validUntil}`}
                  {certificate.score && `. Score: ${certificate.score}`}
                </p>
                {certificate.topics.length > 0 && (
                  <p className="k-note">Covers {certificate.topics.join(', ')}.</p>
                )}
              </div>
              {certificate.pdfDownload && (
                <a href={certificate.pdfDownload} download className="k-btn k-btn-green">
                  <span>Download PDF</span>
                  <Download aria-hidden="true" />
                </a>
              )}
            </div>
            {certificate.id === 'cfa-investing-simulator' && (
              <div className="k-sim">
                <h4 className="k-h3">Simulation results, 91 participants</h4>
                {SIMULATION.map((side) => (
                  <div key={side.role}>
                    <h5>{side.role}</h5>
                    <dl>
                      {side.rows.map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <a href={side.pdf} download={side.download} className="k-btn k-btn-line">
                      <span>Download results</span>
                      <Download aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            )}
            {certificate.id.startsWith('nism') && (
              <p className="k-note">The PAN on this certificate is masked.</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
