import { useState, useEffect } from 'react';

/**
 * Shared animation frame tick hook (in elapsed seconds) for Unit IV interactive simulations.
 */
export const useAnimationTick = (playing: boolean): number => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTick((t) => t + dt);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  return tick;
};
