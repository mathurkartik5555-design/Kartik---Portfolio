import React, { useState } from 'react';
import { PORTFOLIO_DATA, CertificateItem } from '../data/portfolioData';
import { ParallaxDataLayer } from './ParallaxDataLayer';
import { Skiper19Timeline } from './ui/skiper-ui/skiper19';
import { CertificateModal } from './CertificateModal';

export const Education: React.FC = () => {
  const { careerTimeline, credentials } = PORTFOLIO_DATA;
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const handleInspectCertificate = (certificateId: string) => {
    const match = credentials.find((c) => c.id === certificateId);
    if (match) {
      setSelectedCert(match);
    }
  };

  return (
    <section
      id="education"
      className="py-24 sm:py-32 bg-finance-base relative border-t border-finance-teal/20 overflow-x-clip"
    >
      {/* Background ambient depth & parallax data */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 rounded-full bg-finance-petrol/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 rounded-full bg-finance-teal/10 blur-3xl pointer-events-none" />
      <ParallaxDataLayer speed={0.14} />

      <Skiper19Timeline
        milestones={careerTimeline}
        onInspectCertificate={handleInspectCertificate}
      />

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
