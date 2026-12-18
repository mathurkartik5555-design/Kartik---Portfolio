import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { X, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CertificateItem } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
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

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      clearTimeout(timer);
    };
  }, [certificate, onClose]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 100) {
      onClose();
    }
  };

  return (
    <AnimatePresence mode="wait">
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#0B0C0E]/90 backdrop-blur-2xl"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={modalRef}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={handleDragEnd}
            initial={{ scale: 0.94, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 20, opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 26,
              mass: 0.5,
            }}
            className="relative w-full max-w-4xl max-h-[90vh] sm:max-h-[92vh] bg-[#121418] border-t sm:border border-white/15 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Mobile Drag Handle Indicator */}
            <div className="w-12 h-1.5 bg-white/30 rounded-full mx-auto my-2.5 sm:hidden" />

            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/15 bg-[#0B0C0E]">
              <div className="pr-4 min-w-0 space-y-4">
                <div className="type-label text-[#A1A1AA] uppercase tracking-[0.16em] flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F4F4F5] shrink-0" />
                  <span className="truncate">Archival Credential Record · {certificate.issuer}</span>
                </div>
                <h3 id="cert-modal-title" className="type-title text-white truncate">
                  {certificate.title}
                </h3>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                {certificate.pdfDownload && (
                  <a
                    href={certificate.pdfDownload}
                    download
                    className="type-label inline-flex items-center gap-2 px-3.5 py-2 text-[#F4F4F5] hover:text-white bg-[#181B20] hover:bg-[#272A32] border border-white/15 rounded-xl transition-all"
                    title="Download Official Certificate Document (PDF)"
                  >
                    <Download className="w-3.5 h-3.5 text-[#F4F4F5]" />
                    <span className="hidden sm:inline">PDF</span>
                  </a>
                )}

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  className="p-2.5 text-[#F4F4F5] hover:text-white bg-[#181B20] hover:bg-[#272A32] border border-white/15 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-white/40 min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close modal (Escape or Swipe Down)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
              {/* Metadata Highlights Bar with Tabular Figures */}
              <div className="grid-12 bg-[#0B0C0E] p-4 rounded-2xl border border-white/15 tabular-nums">
                <div className="col-span-6 sm:col-span-3 space-y-4">
                  <span className="type-label uppercase tracking-wider text-[#71717A] block">Issuing Authority</span>
                  <div className="type-body text-white truncate">{certificate.issuer}</div>
                </div>
                <div className="col-span-6 sm:col-span-3 space-y-4">
                  <span className="type-label uppercase tracking-wider text-[#71717A] block">Status</span>
                  <div className="type-body text-[#F4F4F5] flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{certificate.status}</span>
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3 space-y-4">
                  <span className="type-label uppercase tracking-wider text-[#71717A] block">Official Score</span>
                  <div className="type-label text-[#F4F4F5]">
                    {certificate.score ? certificate.score : 'Certified'}
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3 space-y-4">
                  <span className="type-label uppercase tracking-wider text-[#71717A] block">Issue / Validity</span>
                  <div className="type-label text-white truncate">
                    {certificate.validUntil ? `Valid to ${certificate.validUntil}` : certificate.issueDate}
                  </div>
                </div>
              </div>

              {/* High-Resolution Certificate Archival View */}
              {certificate.imagePreview && (
                <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0B0C0E] flex items-center justify-center p-4">
                  <img
                    src={certificate.imagePreview}
                    alt={`${certificate.title} issued to Kartik Mathur`}
                    className="max-h-[45vh] sm:max-h-[52vh] w-auto object-contain rounded-xl border border-white/15"
                    loading="lazy"
                  />
                </div>
              )}

              {/* Special AmplifyME Simulation Results Dashboard */}
              {certificate.id === 'cfa-investing-simulator' && (
                <div className="p-5 sm:p-6 rounded-2xl bg-[#0B0C0E] border border-white/15 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/15">
                    <div className="space-y-4">
                      <div className="type-label text-[#A1A1AA] uppercase tracking-wider">
                        Simulation Performance Results · 91 Participants
                      </div>
                      <div className="type-title text-white">
                        CFA Institute ICAN Challenge — AmplifyME Benchmark Results
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href="/assets/certificates/AmplifyME_Asset_Management_Results.pdf"
                        download="Kartik_Mathur_AmplifyME_Asset_Management.pdf"
                        className="type-label inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#181B20] text-[#F4F4F5] hover:text-white border border-white/15 hover:border-white/30 transition-all"
                      >
                        <Download className="w-3.5 h-3.5 text-[#F4F4F5]" />
                        <span>Asset Mgmt PDF</span>
                      </a>
                      <a
                        href="/assets/certificates/AmplifyME_Investment_Bank_Results.pdf"
                        download="Kartik_Mathur_AmplifyME_Investment_Bank.pdf"
                        className="type-label inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#181B20] text-[#F4F4F5] hover:text-white border border-white/15 hover:border-white/30 transition-all"
                      >
                        <Download className="w-3.5 h-3.5 text-[#F4F4F5]" />
                        <span>Investment Bank PDF</span>
                      </a>
                    </div>
                  </div>

                  <div className="grid-12">
                    {/* Sell-Side Card */}
                    <div className="col-span-12 md:col-span-6 p-4 rounded-xl bg-[#181B20] border border-white/15 space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <span className="type-label uppercase tracking-wider text-[#A1A1AA]">
                          Sell-Side · Investment Banking
                        </span>
                        <span className="type-label text-[#F4F4F5] bg-[#0B0C0E] px-2.5 py-0.5 rounded border border-white/15">
                          Role Score: 56%
                        </span>
                      </div>
                      <div className="grid-12">
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Flow Execution (FFC)</span>
                          <span className="type-body text-white">100%</span>
                        </div>
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Fat Finger Errors</span>
                          <span className="type-body text-white">0% (Zero)</span>
                        </div>
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Commission Generated</span>
                          <span className="type-body text-white">$51,350</span>
                        </div>
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Trades Executed</span>
                          <span className="type-body text-white">76 Orders</span>
                        </div>
                      </div>
                    </div>

                    {/* Buy-Side Card */}
                    <div className="col-span-12 md:col-span-6 p-4 rounded-xl bg-[#181B20] border border-white/15 space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <span className="type-label uppercase tracking-wider text-[#A1A1AA]">
                          Buy-Side · Asset Management
                        </span>
                        <span className="type-label text-[#F4F4F5] bg-[#0B0C0E] px-2.5 py-0.5 rounded border border-white/15">
                          Role Score: 44%
                        </span>
                      </div>
                      <div className="grid-12">
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Portfolio Book Value</span>
                          <span className="type-body text-white">$19.80M</span>
                        </div>
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Risk Mgmt (BSRM)</span>
                          <span className="type-body text-white">68%</span>
                        </div>
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Allocation Strategy</span>
                          <span className="type-label text-white block">50.7% Cash / 49.3% Eq</span>
                        </div>
                        <div className="col-span-6 bg-[#0B0C0E] p-3 rounded-lg border border-white/15 space-y-4">
                          <span className="type-label text-[#71717A] block">Traded Equities</span>
                          <span className="type-label text-white block truncate">MSFT, BP, HSBC, BABA, VW</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Description & Competencies Covered */}
              <div className="space-y-4">
                <div className="space-y-4">
                  <h4 className="type-label uppercase tracking-[0.16em] text-[#A1A1AA]">
                    Curriculum &amp; Credential Scope
                  </h4>
                  <p className="type-body text-[#F4F4F5]">
                    {certificate.credentialDescription}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="type-label uppercase tracking-[0.16em] text-[#A1A1AA]">
                    Core Evaluated Competencies &amp; Modules:
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {certificate.topics.map((topic) => (
                      <span
                        key={topic}
                        className="type-label px-3 py-1 rounded-lg bg-[#181B20] text-[#F4F4F5] border border-white/15"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Regulatory Privacy Note */}
              <div className="type-label text-[#71717A] border-t border-white/15 pt-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#A1A1AA] shrink-0" />
                <span>
                  Regulatory Privacy Notice: In accordance with Indian securities compliance guidelines, personal identifiers (PAN and full registration serial numbers) are masked from public display.
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
