import { useEffect } from 'react';
import { shouldReduceMotion } from '../lib/motion';

const SELECTOR = 'main .card, main .g-item, main .mini';

/**
 * Cards rise and fade in as they scroll into view, one after another within each row.
 * Elements added later (e.g. after a gallery filter change) simply appear as normal.
 */
export function useScrollReveal(): void {
  useEffect(() => {
    if (shouldReduceMotion() || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-shown', '');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    for (const el of elements) {
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
      const index = Math.max(0, siblings.filter((s) => s.matches(SELECTOR)).indexOf(el));
      el.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 70}ms`);
      el.setAttribute('data-reveal', '');
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);
}
