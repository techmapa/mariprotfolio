import { useEffect } from 'react';

/** Lets each `.card` light up where the mouse is (drives --mx / --my in CSS). */
export function useCardSpotlight(): void {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const card = target?.closest?.('.card') as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}
