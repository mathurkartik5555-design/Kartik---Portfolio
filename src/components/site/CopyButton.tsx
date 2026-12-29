import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { EASE_OUT } from './motion';

/** Older way to copy, for browsers that block the clipboard API. */
const copyFromField = (text: string) => {
  const opener = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.append(field);
  field.select();
  const done = document.execCommand('copy');
  field.remove();
  opener?.focus({ preventScroll: true });
  return done;
};

export const CopyButton: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const reduce = useReducedMotion();

  useEffect(() => {
    if (state === 'idle') return;
    const id = window.setTimeout(() => setState('idle'), 2200);
    return () => window.clearTimeout(id);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState(copyFromField(text) ? 'copied' : 'failed');
    }
  };

  const words = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' }[state];
  return (
    <>
      <button type="button" className="k-copy" onClick={copy} aria-label={`Copy ${label}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={state}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -8 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
        >
          {state === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {words}
        </motion.span>
      </AnimatePresence>
    </button>
    <span className="k-sr" role="status">
      {state === 'idle' ? '' : words}
    </span>
    </>
  );
};
