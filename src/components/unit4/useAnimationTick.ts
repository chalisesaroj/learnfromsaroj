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
      const rawDt = (now - last) / 1000;
      const dt = Number.isFinite(rawDt) ? Math.max(0, Math.min(0.05, rawDt)) : 0;
      last = now;
      setTick((t) => t + dt);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  return tick;
};
