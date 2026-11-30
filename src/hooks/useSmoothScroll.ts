import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { shouldReduceMotion } from '../lib/motion';

/**
 * Smooth, eased scrolling for the mouse wheel and for every in-page link (#about, #projects…).
 * Touch scrolling stays native. Paused while a pop-up (<dialog>) is open so the page behind stays put.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (shouldReduceMotion()) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      allowNestedScroll: true,
      // Lenis already keeps headings clear of the sticky menu via `scroll-padding-top` in index.css.
      anchors: { duration: 1.2, easing: (t: number) => 1 - Math.pow(1 - t, 4) },
      prevent: (node: HTMLElement) => node.closest('dialog') !== null,
      // The ALWAYS_ANIMATE switch in lib/motion.ts decides this, not Lenis's own default.
      respectReducedMotion: false,
    });

    const syncWithDialogs = () => {
      if (document.querySelector('dialog[open]')) lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(syncWithDialogs);
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);
}
