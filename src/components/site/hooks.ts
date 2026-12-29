import { useEffect, useState } from 'react';

export const useMedia = (query: string) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
};

/** Scrolls through Lenis when it is running so the two never fight. */
export const scrollToY = (y: number) => {
  const lenis = (window as unknown as { __portfolioLenis?: { scrollTo: (y: number) => void } }).__portfolioLenis;
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y });
};
