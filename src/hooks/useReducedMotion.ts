import { useEffect, useState } from 'react';

export function useReducedMotion(): {
  prefersReducedMotion: boolean;
  isLowPowerOrMobile: boolean;
} {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isLowPowerOrMobile, setIsLowPowerOrMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia('(max-width: 767px)');

    const update = () => {
      setPrefersReducedMotion(mq.matches);
      const nav = navigator as Navigator & { deviceMemory?: number };
      const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
      const lowCores =
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4;
      setIsLowPowerOrMobile(mobileMq.matches || lowMem || lowCores);
    };

    update();
    mq.addEventListener('change', update);
    mobileMq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      mobileMq.removeEventListener('change', update);
    };
  }, []);

  return { prefersReducedMotion, isLowPowerOrMobile };
}
