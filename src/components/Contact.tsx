import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { RadialGlowButton } from './RadialGlowButton';
import { ScrollDissolveReveal } from './ScrollDissolveReveal';
import { SocialFlipButton } from './SocialFlipButton';
import { ParallaxDataLayer } from './ParallaxDataLayer';

export const Contact: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#0B0C0E] relative border-t border-white/15 overflow-hidden">
      <ParallaxDataLayer speed={0.1} />

      <div className="portfolio-container relative z-10 space-y-4">
        {/* Header */}
        <div className="grid-12 mb-12">
          <ScrollDissolveReveal className="col-span-12 text-center space-y-4">
            <div className="type-label inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181B20] border border-white/15 uppercase tracking-[0.2em] text-[#F4F4F5]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4F4F5] animate-pulse" />
              <span>Direct Professional Outreach</span>
            </div>

            <h2 className="type-heading text-white tracking-tight">
              Let’s discuss research, markets, and opportunities.
            </h2>

            <p className="type-body text-[#A1A1AA] max-w-2xl mx-auto">
              Open to equity research and private equity internship opportunities, financial modeling collaborations, and high-conviction investment research discussions.
            </p>
          </ScrollDissolveReveal>
        </div>

        {/* Contact Methods Cards Grid */}
        <div className="grid-12 mb-12">
          {/* Email Card */}
          <div className="col-span-12 sm:col-span-6">
            <SpotlightCard
              enableTilt
              maxTilt={4}
              glassLevel="2"
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="rounded-2xl cursor-pointer bg-[#121418] border border-white/15 hover:border-white/30 h-full"
              onClick={() => {
                window.location.href = `mailto:${personal.email}`;
              }}
            >
              <div className="p-6 sm:p-8 flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#181B20] border border-white/15 flex items-center justify-center text-[#F4F4F5] shrink-0 group-hover:border-white/30 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 space-y-4">
                    <div className="type-label uppercase tracking-[0.16em] text-[#A1A1AA]">Official Email</div>
                    <a
                      href={`mailto:${personal.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="type-body text-white hover:text-[#F4F4F5] transition-colors break-all block"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(personal.email, 'email');
                  }}
                  className="p-3 rounded-xl bg-[#181B20] hover:bg-[#272A32] border border-white/15 text-[#F4F4F5] hover:text-white transition-all min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white/40 shrink-0 z-20 relative"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#F4F4F5]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </SpotlightCard>
          </div>

          {/* Phone Card */}
          <div className="col-span-12 sm:col-span-6">
            <SpotlightCard
              enableTilt
              maxTilt={4}
              glassLevel="2"
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="rounded-2xl cursor-pointer bg-[#121418] border border-white/15 hover:border-white/30 h-full"
              onClick={() => {
                window.location.href = `tel:${personal.phone.replace(/\s+/g, '')}`;
              }}
            >
              <div className="p-6 sm:p-8 flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#181B20] border border-white/15 flex items-center justify-center text-[#F4F4F5] shrink-0 group-hover:border-white/30 transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 space-y-4">
                    <div className="type-label uppercase tracking-[0.16em] text-[#A1A1AA]">Direct Telephone</div>
                    <a
                      href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                      onClick={(e) => e.stopPropagation()}
                      className="type-body text-white hover:text-[#F4F4F5] transition-colors tabular-nums block"
                    >
                      {personal.phoneDisplay}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(personal.phone, 'phone');
                  }}
                  className="p-3 rounded-xl bg-[#181B20] hover:bg-[#272A32] border border-white/15 text-[#F4F4F5] hover:text-white transition-all min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white/40 shrink-0 z-20 relative"
                  title="Copy telephone number"
                  aria-label="Copy telephone number"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#F4F4F5]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </SpotlightCard>
          </div>

          {/* LinkedIn Card */}
          <div className="col-span-12 sm:col-span-6">
            <SpotlightCard
              enableTilt
              maxTilt={4}
              glassLevel="2"
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="rounded-2xl cursor-pointer bg-[#121418] border border-white/15 hover:border-white/30 h-full"
              onClick={() => {
                window.open(personal.linkedin, '_blank', 'noopener,noreferrer');
              }}
            >
              <div className="p-6 sm:p-8 flex items-center justify-between gap-4 group min-h-[44px]">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#181B20] border border-white/15 flex items-center justify-center text-[#F4F4F5] shrink-0 group-hover:border-white/30 transition-all">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 space-y-4">
                    <div className="type-label uppercase tracking-[0.16em] text-[#A1A1AA]">Professional Network</div>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="type-body text-white group-hover:text-[#F4F4F5] transition-colors block truncate"
                    >
                      in/kartik-mathur-finance
                    </a>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
              </div>
            </SpotlightCard>
          </div>

          {/* GitHub Card */}
          <div className="col-span-12 sm:col-span-6">
            <SpotlightCard
              enableTilt
              maxTilt={4}
              glassLevel="2"
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="rounded-2xl cursor-pointer bg-[#121418] border border-white/15 hover:border-white/30 h-full"
              onClick={() => {
                window.open(personal.github, '_blank', 'noopener,noreferrer');
              }}
            >
              <div className="p-6 sm:p-8 flex items-center justify-between gap-4 group min-h-[44px]">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[#181B20] border border-white/15 flex items-center justify-center text-[#F4F4F5] shrink-0 group-hover:border-white/30 transition-all">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 space-y-4">
                    <div className="type-label uppercase tracking-[0.16em] text-[#A1A1AA]">Code &amp; Repositories</div>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="type-body text-white group-hover:text-[#F4F4F5] transition-colors block truncate"
                    >
                      github.com/mathurkartik5555-design
                    </a>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover:text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Quick Direct Email Launcher Banner */}
        <div className="grid-12">
          <div className="col-span-12">
            <SpotlightCard
              glassLevel="3"
              spotlightColor="rgba(255, 255, 255, 0.08)"
              className="rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden bg-[#121418] border border-white/15"
            >
              <div className="max-w-xl mx-auto relative z-10 space-y-4">
                <h3 className="type-title text-white">
                  Have an equity research opening or project discussion?
                </h3>
                <p className="type-body text-[#A1A1AA]">
                  Connect directly with Kartik Mathur with pre-configured research context and role discussion notes.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-2">
                  <RadialGlowButton
                    href={`mailto:${personal.email}?subject=Equity%20Research%20Opportunity%20-%20Kartik%20Mathur&body=Hi%20Kartik,%0D%0A%0D%0AI%20reviewed%20your%20equity%20research%20portfolio%20and%20VRL%20Logistics%20initiating%20coverage%20report.%20I%20would%20like%20to%20connect%20with%20you%20regarding...`}
                    className="type-body w-full sm:w-auto py-4 px-8 flex items-center justify-center gap-2 bg-[#1E2128] hover:bg-[#272A32] text-[#F4F4F5] border border-white/15 rounded-xl"
                  >
                    <Send className="w-4 h-4 text-[#F4F4F5]" />
                    <span>Send Direct Email to Kartik Mathur</span>
                  </RadialGlowButton>
                </div>

                {/* Quick 3D Social Flip Channels */}
                <div className="flex flex-col items-center justify-center gap-4 pt-6 border-t border-white/15">
                  <span className="type-label uppercase tracking-widest text-[#71717A]">
                    Instant Professional Channels
                  </span>
                  <SocialFlipButton
                    items={[
                      {
                        letter: 'In',
                        icon: <Linkedin className="w-4 h-4 text-[#F4F4F5]" />,
                        label: 'LinkedIn',
                        href: personal.linkedin,
                      },
                      {
                        letter: 'Gh',
                        icon: <Github className="w-4 h-4 text-[#F4F4F5]" />,
                        label: 'GitHub',
                        href: personal.github,
                      },
                      {
                        letter: 'Em',
                        icon: <Mail className="w-4 h-4 text-[#F4F4F5]" />,
                        label: 'Email',
                        href: `mailto:${personal.email}`,
                      },
                      {
                        letter: 'Ph',
                        icon: <Phone className="w-4 h-4 text-[#F4F4F5]" />,
                        label: 'Phone',
                        href: `tel:${personal.phone}`,
                      },
                    ]}
                  />
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
