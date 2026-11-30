import { useEffect, useRef } from 'react';
import { useReducedMotion as useOsReducedMotion } from 'motion/react';
import { ALWAYS_ANIMATE } from '../../lib/motion';

const useReducedMotion = () => {
  const osPrefers = useOsReducedMotion();
  return ALWAYS_ANIMATE ? false : osPrefers;
};

/**
 * Soft accent-coloured light that follows the mouse behind the page content.
 * Only on devices with a mouse; with reduced motion it jumps instead of easing.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = glowRef.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let x = window.innerWidth * 0.18;
    let y = window.innerHeight * 0.62;
    let targetX = x;
    let targetY = y;
    let frame = 0;

    const place = () => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const tick = () => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      place();
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (prefersReducedMotion) {
        x = targetX;
        y = targetY;
        place();
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };

    place();
    el.classList.add('on');
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [prefersReducedMotion]);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
