import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { shouldReduceMotion } from './motion';

export type Accent = 'silver' | 'violet';

export const ACCENTS: Record<Accent, { label: string; hex: number; swatch: string }> = {
  silver: { label: 'Silver', hex: 0xe4e4e7, swatch: '#e4e4e7' },
  violet: { label: 'Violet', hex: 0xa855f7, swatch: '#a855f7' },
};

const STORAGE_KEY = 'accent';

function readSaved(): Accent {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'violet' ? 'violet' : 'silver';
  } catch {
    return 'silver';
  }
}

function applyToDocument(accent: Accent) {
  const root = document.documentElement;
  if (accent === 'silver') delete root.dataset.accent;
  else root.dataset.accent = accent;
}

/** Where the colour change starts spreading from (usually the toggle button). */
export interface RevealOrigin {
  x: number;
  y: number;
}

const AccentContext = createContext<{
  accent: Accent;
  setAccent: (accent: Accent, origin?: RevealOrigin) => void;
}>({ accent: 'silver', setAccent: () => {} });

/**
 * Silver is the default; the visitor's choice is remembered in this browser.
 * Switching spreads the new colour over the page in a growing circle from the
 * toggle (View Transitions). Browsers without it switch instantly (see lib/motion.ts for reduce-motion).
 */
export function AccentProvider({ children }: { children: ReactNode }) {
  const [accent, setAccentState] = useState<Accent>(readSaved);

  useEffect(() => {
    applyToDocument(accent);
    try {
      localStorage.setItem(STORAGE_KEY, accent);
    } catch {
      /* storage blocked: the choice just isn't remembered */
    }
  }, [accent]);

  const setAccent = useCallback(
    (next: Accent, origin?: RevealOrigin) => {
      if (next === accent) return;
      const commit = () => {
        applyToDocument(next);
        flushSync(() => setAccentState(next));
      };

      const reduceMotion = shouldReduceMotion();
      if (!document.startViewTransition || reduceMotion) {
        commit();
        return;
      }

      const x = origin?.x ?? window.innerWidth;
      const y = origin?.y ?? 0;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      const transition = document.startViewTransition(commit);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
          );
        })
        .catch(() => {
          /* transition skipped: the colour has still changed */
        });
    },
    [accent],
  );

  return <AccentContext.Provider value={{ accent, setAccent }}>{children}</AccentContext.Provider>;
}

export function useAccent() {
  return useContext(AccentContext);
}
