import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Internship } from './components/Internship';
import { FeaturedResearch } from './components/FeaturedResearch';
import { FinanceTools } from './components/FinanceTools';
import { Skills } from './components/Skills';
import { Credentials } from './components/Credentials';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling & sync with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0,
    });

    lenisRef.current = lenis;
    (window as unknown as { __portfolioLenis?: Lenis }).__portfolioLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __portfolioLenis?: Lenis }).__portfolioLenis;
    };
  }, []);

  // Refresh ScrollTrigger after mount, preloader completion, fonts, and images settle
  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.refresh();
    };

    const rafId = requestAnimationFrame(refresh);
    const timer = window.setTimeout(refresh, 350);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    window.addEventListener('load', refresh);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
    };
  }, [isLoading]);

  // Coordinate hash/anchor clicks with Lenis or reduced-motion fallback
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href.length <= 1) return;

      const targetEl = document.getElementById(href.slice(1));
      if (!targetEl) return;

      e.preventDefault();
      if (window.location.hash !== href) {
        window.history.pushState(null, '', href);
      }

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReducedMotion && lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, { duration: 1.0 });
      } else {
        const y = targetEl.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }

      // Move keyboard focus too, so the next Tab continues from the section
      if (!targetEl.hasAttribute('tabindex')) targetEl.setAttribute('tabindex', '-1');
      targetEl.focus({ preventScroll: true });
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Track active section using live viewport bounds (immune to pin-spacer drift)
  useEffect(() => {
    const sections = [
      'hero',
      'internship',
      'vrl-logistics',
      'projects',
      'skills',
      'credentials',
      'education',
      'contact',
    ];

    const handleScroll = () => {
      const probeY = 220;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom > probeY) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="type-body min-h-screen bg-[#0B0C0E] text-[#F4F4F5] selection:bg-zinc-200 selection:text-[#0B0C0E] flex flex-col relative isolate overflow-x-clip">

      {/* Cinematic Institutional Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <Navbar activeSection={activeSection} />

      <main className="flex-1 overflow-x-clip bg-[#0B0C0E]">
        <Hero ready={!isLoading} />
        <Internship />
        <FeaturedResearch />
        <FinanceTools />
        <Skills />
        <Credentials />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
