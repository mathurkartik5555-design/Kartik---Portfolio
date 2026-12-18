import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export const Skiper19: React.FC<{ milestones?: typeof PORTFOLIO_DATA.careerTimeline; onInspectCertificate?: (id: string) => void }> = ({ milestones: propMilestones }) => {
  const milestones = propMilestones ?? PORTFOLIO_DATA.careerTimeline;
  const container = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const els = stepRefs.current.filter(Boolean) as HTMLDivElement[];
      if (els.length === 0) return;

      gsap.set(els[0], { y: '0%', opacity: 1 });
      for (let i = 1; i < els.length; i++) {
        gsap.set(els[i], { y: '100%', opacity: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.timeline-pin',
          start: 'top top',
          end: `+=${window.innerHeight * (els.length - 1)}`,
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
        },
      });

      for (let i = 0; i < els.length - 1; i++) {
        tl.to(els[i], { scale: 0.94, opacity: 0.15, duration: 1, ease: 'none' }, i);
        tl.to(els[i + 1], { y: '0%', opacity: 1, duration: 1, ease: 'none' }, i);
      }

      return () => {
        tl.kill();
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    },
    { scope: container },
  );

  return (
    <section id="education" ref={container} className="relative h-screen w-full bg-[#0B0C0E] text-[#F5F2EB]">
      <div className="timeline-pin relative flex h-screen w-full items-center justify-center overflow-hidden px-6">
        <div className="portfolio-container w-full max-w-4xl relative h-[70vh]">
          {milestones.map((m, i) => (
            <div
              key={m.step}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              className="absolute inset-0 rounded-2xl bg-[#121418] border border-white/10 p-8 md:p-12 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#C8C3B8]/70">
                <span>{m.periodOrDate}</span>
                <span>0{i + 1} / 0{milestones.length}</span>
              </div>

              <div className="space-y-4">
                <span className="inline-block text-xs font-mono px-3 py-1 rounded bg-white/5 text-[#D4A853] border border-white/10">
                  {m.statusBadge}
                </span>
                <h2 className="type-heading text-3xl md:text-5xl text-[#F5F2EB]">
                  {m.title}
                </h2>
                <p className="type-title text-[#C8C3B8]">{m.organization}</p>
                <p className="type-body text-[#C8C3B8]/80 max-w-2xl">{m.description}</p>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs font-mono text-[#C8C3B8]/70">
                {m.scoreOrDetail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Skiper19Timeline = Skiper19;
