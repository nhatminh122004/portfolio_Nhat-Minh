import { useEffect, useState } from 'react';

export interface CountdownBreakdown {
  totalMs: number;
  isReached: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function computeCountdownBreakdown(
  targetUtcMs: number | null,
  nowUtcMs: number = Date.now()
): CountdownBreakdown | null {
  if (targetUtcMs === null || !Number.isFinite(targetUtcMs)) return null;
  const diff = targetUtcMs - nowUtcMs;
  if (diff <= 0) {
    return {
      totalMs: 0,
      isReached: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    isReached: false,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function useHolidayCountdown(
  targetUtcMs: number | null,
  simulatedNowBaseMs?: number
): CountdownBreakdown | null {
  const [offsetStart] = useState<number>(() => Date.now());
  const [tick, setTick] = useState<number>(0);

  useEffect(() => {
    if (targetUtcMs === null) return;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const startTimer = () => {
      if (intervalId !== null) return;
      intervalId = setInterval(() => {
        if (typeof document !== 'undefined' && document.hidden) return;
        setTick((t) => t + 1);
      }, 1000);
    };

    const stopTimer = () => {
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopTimer();
      } else {
        setTick((t) => t + 1);
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stopTimer();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [targetUtcMs]);

  void tick;
  const effectiveNow =
    simulatedNowBaseMs !== undefined
      ? simulatedNowBaseMs + (Date.now() - offsetStart)
      : Date.now();

  return computeCountdownBreakdown(targetUtcMs, effectiveNow);
}
