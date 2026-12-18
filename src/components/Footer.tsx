import React from 'react';
import { Shield, FileText, ArrowUp, Home, Table, Linkedin, Github, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GlassDock } from './GlassDock';

export const Footer: React.FC = () => {
  const { footer, personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0C0E] border-t border-white/[0.12] pt-16 pb-12 text-[#A1A1AA]">
      <div className="portfolio-container">
        <div className="grid-12">
          {/* Compliance & Factual Transparency Box */}
          <div className="col-span-12 p-6 rounded-2xl bg-[#121418] border border-white/[0.12]">
            <div className="flex items-start gap-4">
              <Shield className="w-5 h-5 text-[#F4F4F5] shrink-0 mt-0.5" />
              <div className="space-y-4">
                <div className="type-label text-[#F4F4F5] uppercase tracking-wider">
                  Institutional Research &amp; Academic Portfolio Disclosure
                </div>
                <p className="type-body text-[#A1A1AA]">
                  {footer.disclaimer}
                </p>
                <div className="type-label text-[#71717A]">
                  Designation Note: Kartik Mathur is a registered candidate with the CFA Institute (CFA Level I Candidate). He is not a CFA charterholder. All equity models, valuation multiples, and target scenarios are authored for academic portfolio evaluation.
                </div>
              </div>
            </div>
          </div>

          {/* Research Quick-Action Glass Dock */}
          <div className="col-span-12 flex flex-col items-center justify-center gap-4 py-8">
            <div className="type-label uppercase tracking-[0.2em] text-[#A1A1AA]">
              Interactive Institutional Dock
            </div>
            <GlassDock
              items={[
                { title: "Home Overview", icon: <Home className="w-5 h-5 text-[#F4F4F5]" />, href: "#hero" },
                { title: "VRL Coverage (PDF)", icon: <FileText className="w-5 h-5 text-[#F4F4F5]" />, href: PORTFOLIO_DATA.featuredResearch.pdfUrl },
                { title: "Financial Model (.xlsx)", icon: <Table className="w-5 h-5 text-[#F4F4F5]" />, href: PORTFOLIO_DATA.featuredResearch.excelUrl },
                { title: "LinkedIn Profile", icon: <Linkedin className="w-5 h-5 text-[#F4F4F5]" />, href: personal.linkedin },
                { title: "GitHub Repositories", icon: <Github className="w-5 h-5 text-[#F4F4F5]" />, href: personal.github },
                { title: "Direct Email", icon: <Mail className="w-5 h-5 text-[#F4F4F5]" />, href: `mailto:${personal.email}` },
              ]}
            />
          </div>

          {/* Footer Navigation & Brand Row */}
          <div className="col-span-12 grid-12 items-center pb-8 border-b border-white/[0.12]">
            <div className="col-span-12 md:col-span-4">
              <div className="type-title text-white">Kartik Mathur</div>
              <div className="type-label text-[#A1A1AA]">Equity Research Analyst · Delhi, India</div>
            </div>

            {/* Quick links */}
            <div className="col-span-12 md:col-span-6 flex flex-wrap items-center justify-start md:justify-center gap-4 type-label text-[#A1A1AA]">
              <a href="#hero" className="hover:text-white transition-colors">Overview</a>
              <a href="#research" className="hover:text-white transition-colors">Identity</a>
              <a href="#vrl-logistics" className="hover:text-white transition-colors">VRL Coverage</a>
              <a href="#projects" className="hover:text-white transition-colors">Finance AI</a>
              <a href="#credentials" className="hover:text-white transition-colors">Credentials</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>

            {/* Scroll to Top button */}
            <div className="col-span-12 md:col-span-2 flex justify-start md:justify-end">
              <button
                onClick={scrollToTop}
                className="p-3 rounded-lg bg-[#181B20] hover:bg-[#272A32] border border-white/15 hover:border-white/30 text-[#F4F4F5] hover:text-white transition-all focus:outline-none"
                aria-label="Scroll to top of page"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Copyright & Meta */}
          <div className="col-span-12 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 type-label text-[#71717A]">
            <div>
              {footer.copyright}
            </div>
            <div className="flex items-center gap-4">
              <span>Monochrome Institutional Architecture</span>
              <span>·</span>
              <span>Static Site Ready</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
