import { useEffect, useRef, useCallback } from 'react';
import { MotionValue } from 'motion/react';

/**
 * Smooth scroll hook that uses requestAnimationFrame + lerp
 * to produce a buttery-smooth interpolated value.
 * Returns a ref (not state) to avoid React re-renders on every frame.
 * The caller should use it inside its own rAF loop.
 */
export function useSmoothScroll(value: MotionValue<number>, lerpFactor: number = 0.1) {
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const unsubscribe = value.on('change', (latest) => {
      targetRef.current = latest;
    });
    return unsubscribe;
  }, [value]);

  useEffect(() => {
    const update = () => {
      currentRef.current += (targetRef.current - currentRef.current) * lerpFactor;
      rafRef.current = requestAnimationFrame(update);
    };
    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, [lerpFactor]);

  const get = useCallback(() => currentRef.current, []);

  return { get, currentRef };
}
