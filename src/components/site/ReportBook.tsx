import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useMedia } from './hooks';
import { FINDINGS, FindingChart } from './ReportCharts';

const stages = PORTFOLIO_DATA.featuredResearch.modules;
const src = (page: number, size: 's' | 'm' | 'l') =>
  `/assets/images/vrl/p${String(page).padStart(2, '0')}-${size}.webp`;

const Sheet: React.FC<{ index: number }> = ({ index }) => {
  const { page } = FINDINGS[index];
  return (
    <img
      className="k-sheet"
      src={src(page, 'm')}
      srcSet={`${src(page, 's')} 720w, ${src(page, 'm')} 1080w, ${src(page, 'l')} 1600w`}
      sizes="(min-width: 1280px) 520px, 92vw"
      width={1080}
      height={1560}
      alt={`Page ${page} of the VRL Logistics report`}
      draggable={false}
    />
  );
};

const Note: React.FC<{ index: number; play: boolean }> = ({ index, play }) => {
  const finding = FINDINGS[index];
  return (
    <div className="k-note-page">
      <h3>{stages[index].name}</h3>
      <p>{stages[index].desc}</p>
      <h4>{finding.title}</h4>
      <FindingChart finding={finding} play={play} />
      <p className="k-note-source">{finding.source}</p>
    </div>
  );
};

const PageDialog: React.FC<{ index: number; onClose: () => void }> = ({ index, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const { page } = FINDINGS[index];

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = ref.current;
    dialog?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      dialog?.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="k-page-dialog"
      aria-label={`Page ${page} of the VRL Logistics report`}
      data-lenis-prevent
      onKeyDown={(e) => e.stopPropagation()}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div>
        <button type="button" className="k-btn k-btn-green" onClick={onClose}>
          <span>Close page {page}</span>
          <X aria-hidden="true" />
        </button>
        <img src={src(page, 'l')} width={1600} height={2311} alt={`Page ${page} of the report, full size`} />
      </div>
    </dialog>
  );
};

interface Turn {
  from: number;
  to: number;
  id: number;
}

/** The next arrow points right a few times once it is on screen, until the first page turn. */
const NextButton: React.FC<{ className: string; turned: boolean; last: boolean; onNext: () => void; children: React.ReactNode }> = ({
  className, turned, last, onNext, children,
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const visible = useInView(ref, { once: true, amount: 1 });
  return (
    <button ref={ref} type="button" className={className} data-nudge={visible && !turned} aria-disabled={last} onClick={onNext}>
      {children}
    </button>
  );
};

/** The report lying open: a real page on the left, its key finding redrawn on the right. */
export const ReportBook: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [reading, setReading] = useState(false);
  const wide = useMedia('(min-width: 1280px)');
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: '600px 0px' });
  const seen = useInView(ref, { once: true, margin: '0px 0px -30% 0px' });
  const request = useRef(0);
  const [turned, setTurned] = useState(false);

  const selected = turn ? turn.to : current;

  // The stage last asked for, which is ahead of `selected` while the next page is loading.
  const target = useRef(0);
  const wideRef = useRef(wide);
  wideRef.current = wide;

  const go = useCallback(
    async (to: number) => {
      if (to < 0 || to >= stages.length || to === target.current) return;
      target.current = to;
      setTurned(true);
      const id = ++request.current;
      const settle = () => {
        setTurn(null);
        setCurrent(to);
      };
      if (!wide || reduce) return settle();
      if (to === selected) return;
      // Have the next page ready so the leaf never turns to a blank sheet.
      const image = new Image();
      image.src = src(FINDINGS[to].page, 'm');
      await Promise.race([image.decode().catch(() => undefined), new Promise((r) => setTimeout(r, 700))]);
      if (id !== request.current) return;
      if (!wideRef.current) return settle();
      setCurrent(selected);
      setTurn({ from: selected, to, id });
    },
    [reduce, selected, wide]
  );

  // The leaf only exists in the wide layout, so finish the turn if the window shrinks.
  useEffect(() => {
    if (wide || !turn) return;
    setCurrent(turn.to);
    setTurn(null);
  }, [turn, wide]);

  useEffect(() => {
    if (!near) return;
    [selected - 1, selected + 1].forEach((i) => {
      if (FINDINGS[i]) new Image().src = src(FINDINGS[i].page, 'm');
    });
  }, [near, selected]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowRight') go(target.current + 1);
    else if (e.key === 'ArrowLeft') go(target.current - 1);
    else return;
    e.preventDefault();
  };

  const fade = { initial: reduce ? false : { opacity: 0.2 }, animate: { opacity: 1 }, transition: { duration: 0.2 } } as const;
  const forward = turn ? turn.to > turn.from : true;
  const leftBase = turn ? (forward ? turn.from : turn.to) : current;
  const rightBase = turn ? (forward ? turn.to : turn.from) : current;

  const first = selected === 0;
  const last = selected === stages.length - 1;

  const bar = (
    <div className="k-book-bar">
      {wide ? (
        <p className="k-book-count">{selected + 1} of {stages.length}</p>
      ) : (
        <div className="k-book-controls k-book-turn">
          <button type="button" aria-label="Previous page" aria-disabled={first} onClick={() => go(target.current - 1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <NextButton className="k-next" turned={turned} last={last} onNext={() => go(target.current + 1)}>
            Next page <ArrowRight aria-hidden="true" />
          </NextButton>
        </div>
      )}
      <ul className="k-book-ticks">
        {stages.map((stage, i) => (
          <li key={stage.step}>
            <button
              type="button"
              aria-label={stage.name}
              aria-current={selected === i}
              title={stage.name}
              onClick={() => go(i)}
            />
          </li>
        ))}
      </ul>
      <div className="k-book-controls">
        <button type="button" className="k-read" onClick={() => setReading(true)}>
          <BookOpen aria-hidden="true" /> Read page {FINDINGS[selected].page}
        </button>
      </div>
      <p className="k-sr" role="status">{stages[selected].name}: {FINDINGS[selected].title}</p>
    </div>
  );

  return (
    <div ref={ref} className="k-book-layout" onKeyDown={onKey}>
      {!wide && bar}
      {wide ? (
        <div className="k-book">
          <div className="k-leaf-slot k-left"><Sheet index={leftBase} /></div>
          <div className="k-leaf-slot k-right">
            <Note key={rightBase} index={rightBase} play={!turn && (seen || !!reduce)} />
          </div>
          {turn && (
            <motion.div
              key={turn.id}
              className="k-leaf"
              aria-hidden="true"
              initial={{ rotateY: forward ? 0 : -180 }}
              animate={{ rotateY: forward ? -180 : 0 }}
              transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
              onAnimationComplete={() => {
                setCurrent(turn.to);
                setTurn(null);
              }}
            >
              <div className="k-leaf-face">
                <Note index={forward ? turn.from : turn.to} play={forward} />
              </div>
              <div className="k-leaf-face k-leaf-back"><Sheet index={forward ? turn.to : turn.from} /></div>
              <motion.div
                className="k-leaf-shade"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.2, 0] }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>
          )}
          <button type="button" className="k-edge k-edge-left" tabIndex={-1} aria-hidden="true" aria-disabled={selected === 0} onClick={() => go(target.current - 1)} />
          <button type="button" className="k-edge k-edge-right" tabIndex={-1} aria-hidden="true" aria-disabled={selected === stages.length - 1} onClick={() => go(target.current + 1)} />
          <button type="button" className="k-turn k-turn-prev" aria-disabled={first} onClick={() => go(target.current - 1)}>
            <span><ArrowLeft aria-hidden="true" /></span> Previous
          </button>
          <NextButton className="k-turn k-turn-next" turned={turned} last={last} onNext={() => go(target.current + 1)}>
            <span><ArrowRight aria-hidden="true" /></span> Next page
          </NextButton>
        </div>
      ) : (
        <div className="k-book-flat">
          <motion.div key={`note-${current}`} {...fade}><Note index={current} play={seen || !!reduce} /></motion.div>
          <button type="button" onClick={() => setReading(true)} aria-label={`Read page ${FINDINGS[current].page} full size`}>
            <motion.div key={current} {...fade}><Sheet index={current} /></motion.div>
          </button>
        </div>
      )}
      {wide && bar}
      {reading && <PageDialog index={selected} onClose={() => setReading(false)} />}
    </div>
  );
};
