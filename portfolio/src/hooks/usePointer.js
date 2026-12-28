import { useEffect, useRef } from 'react';

const motionOn = () => document.documentElement.dataset.motion !== 'off';
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Tracks the pointer over an element and writes its position as CSS custom
 * properties, once per frame. Only mouse-like pointers, and only while
 * motion is on; on leave the values ease back to the centre.
 *
 *   --px, --py   -1 … 1 from the element's centre (for parallax layers)
 *   --rx, --ry   tilt angles in degrees, up to `maxTilt`
 *   --gx, --gy   0% … 100% (for a glare highlight)
 */
function usePointerVars(maxTilt) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;

    const set = (x, y) => {
      el.style.setProperty('--px', (x * 2 - 1).toFixed(3));
      el.style.setProperty('--py', (y * 2 - 1).toFixed(3));
      el.style.setProperty('--rx', `${((0.5 - y) * maxTilt).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((x - 0.5) * maxTilt).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    };

    const onMove = (event) => {
      if (event.pointerType !== 'mouse' || !finePointer() || !motionOn()) return;
      const box = el.getBoundingClientRect();
      const x = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
      const y = Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.dataset.pointer = 'active';
        set(x, y);
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      delete el.dataset.pointer;
      set(0.5, 0.5);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [maxTilt]);

  return ref;
}

/** 3D tilt toward the pointer. Pair with the `.tilt` styles in global.css. */
export const useTilt = (maxTilt = 10) => usePointerVars(maxTilt);

/** Pointer position only, for scenes whose layers shift by depth. */
export const usePointerParallax = () => usePointerVars(0);
