import React, { useState } from 'react';
import { Award, ShieldCheck, CheckCircle2, Eye, Sparkles, FileCheck2 } from 'lucide-react';
import { PORTFOLIO_DATA, CertificateItem } from '../data/portfolioData';
import { CertificateModal } from './CertificateModal';
import { SpotlightCard } from './SpotlightCard';
import { ParallaxDataLayer } from './ParallaxDataLayer';

export const Credentials: React.FC = () => {
  const { credentials } = PORTFOLIO_DATA;
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="credentials" className="py-24 sm:py-32 bg-[#0B0C0E] relative border-t border-white/15 overflow-hidden">
      <ParallaxDataLayer speed={0.1} />

      <div className="portfolio-container relative z-10 space-y-4">
        {/* Section Header */}
        <div className="grid-12 mb-12">
          <div className="col-span-12 lg:col-span-8 space-y-4">
            <div className="type-label inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181B20] border border-white/15 uppercase tracking-[0.2em] text-[#F4F4F5]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F4F4F5]" />
              <span>Official Accreditations &amp; Regulatory Licenses</span>
            </div>

            <h2 className="type-heading text-white tracking-tight">
              Verified Credentials &amp; Regulatory Qualifications
            </h2>

            <p className="type-body text-[#A1A1AA]">
              Formal SEBI-mandated certifications, institutional equity research cohort accreditations, and specialized wealth-management training.
            </p>
          </div>
        </div>

        {/* Archival Document Cards Grid */}
        <div className="grid-12">
          {credentials.map((cert) => (
            <div key={cert.id} className="col-span-12 md:col-span-6 h-full">
              <SpotlightCard
                enableTilt
                maxTilt={4}
                glassLevel="2"
                spotlightColor="rgba(255, 255, 255, 0.08)"
                className="rounded-2xl h-full bg-[#121418] border border-white/15 hover:border-white/30"
              >
                <div
                  onClick={() => setSelectedCert(cert)}
                  className="h-full p-6 sm:p-8 cursor-pointer flex flex-col justify-between gap-4 group relative overflow-hidden"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  aria-label={`Inspect official credential: ${cert.title}`}
                >
                  {/* Archival Watermark Corner */}
                  <div className="absolute top-5 right-5 opacity-40 group-hover:opacity-90 transition-opacity">
                    <Award className="w-5 h-5 text-[#A1A1AA]" />
                  </div>

                  <div className="space-y-3">
                    {/* Certificate Title (Bigger & Higher) */}
                    <h3 className="font-display text-xl md:text-2xl font-bold text-white leading-snug pr-8 group-hover:text-[#F4F4F5] transition-colors">
                      {cert.title}
                    </h3>

                    {/* Issuer & Authority Tag */}
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="type-label tracking-[0.12em] uppercase text-[#A1A1AA] px-2.5 py-1 rounded bg-[#181B20] border border-white/15">
                        {cert.issuer}
                      </span>
                      {cert.id.startsWith('nism') && (
                        <span className="type-label uppercase tracking-wider text-[#F4F4F5] px-2.5 py-1 rounded bg-[#1E2128] border border-white/15">
                          SEBI Mandated
                        </span>
                      )}
                    </div>

                    {/* Mentor if available */}
                    {cert.mentor && (
                      <div className="type-label text-[#A1A1AA] flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#F4F4F5]" />
                        <span>Cohort Mentor: {cert.mentor}</span>
                      </div>
                    )}

                    {/* Status, Score & Validity Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="type-label inline-flex items-center gap-2 text-[#F4F4F5] bg-[#181B20] px-3 py-1 rounded-full border border-white/15">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F4F4F5]" />
                        <span>{cert.status}</span>
                      </span>

                      {cert.score && (
                        <span className="type-label inline-flex items-center gap-2 text-[#F4F4F5] bg-[#1E2128] px-3 py-1 rounded-full border border-white/15 tabular-nums">
                          <span>Score: {cert.score}</span>
                        </span>
                      )}

                      <span className="type-label text-[#A1A1AA] px-3 py-1 rounded bg-[#0B0C0E] border border-white/15 tabular-nums">
                        {cert.validUntil ? `Valid: ${cert.validUntil}` : `Issued: ${cert.issueDate}`}
                      </span>
                    </div>

                    {/* High-fidelity Document Vignette Preview */}
                    {cert.imagePreview && (
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0B0C0E] border border-white/15 group-hover:border-white/30 transition-all duration-300">
                        <img
                          src={cert.imagePreview}
                          alt={`${cert.title} preview`}
                          className="w-full h-full object-cover object-top filter brightness-95 contrast-105 group-hover:brightness-105 transition-all duration-500"
                          loading="lazy"
                        />

                        {/* Archival inspection overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/40 to-transparent opacity-85 group-hover:opacity-75 transition-opacity flex items-end p-4">
                          <div className="flex items-center justify-between gap-4 w-full">
                            <span className="type-label text-[#F4F4F5] flex items-center gap-2 group-hover:text-white">
                              <Eye className="w-4 h-4 text-[#F4F4F5]" />
                              <span>Inspect Archival Credential</span>
                            </span>
                            <span className="type-label text-[#A1A1AA] uppercase tracking-wider">
                              Click to expand
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Credential Scope Description */}
                    <p className="type-body text-[#A1A1AA]">
                      {cert.credentialDescription}
                    </p>

                    {/* Core Topics Pills */}
                    <div className="flex flex-wrap gap-4">
                      {cert.topics.slice(0, 3).map((topic, i) => (
                        <span
                          key={i}
                          className="type-label px-3 py-1 rounded-md bg-[#181B20] text-[#F4F4F5] border border-white/15"
                        >
                          {topic}
                        </span>
                      ))}
                      {cert.topics.length > 3 && (
                        <span className="type-label px-2 py-1 rounded-md text-[#71717A]">
                          +{cert.topics.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4 type-body text-[#F4F4F5] group-hover:text-white transition-colors">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-[#A1A1AA]" />
                      <span>View Verified Document &amp; Syllabus</span>
                    </div>
                    <Eye className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-[#F4F4F5]" />
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Full-Screen Certificate Lightbox Modal */}
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
