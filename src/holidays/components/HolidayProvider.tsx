import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  evaluateHolidayState,
  parseHolidayPreviewFromSearch,
} from '../core/holidayEngine.ts';
import type {
  HolidayEvaluationResult,
  HolidayUserMode,
} from '../core/holidayEngine.ts';
import type { HolidayId } from '../config/holidayRegistry.ts';
import {
  msUntilNextVietnamMidnight,
  parseIsoDateParts,
  vietnamMidnightUtcMs,
} from '../core/vietnamTime.ts';
import { holidayAudio } from '../core/holidayAudio.ts';

export interface HolidayContextValue extends HolidayEvaluationResult {
  /** True ONLY when the owner opens the dedicated /nhatminh control studio route */
  isAdminRoute: boolean;
  animationsEnabled: boolean;
  holidayAudioEnabled: boolean;
  isDevPanelOpen: boolean;
  isMidnightSimRunning: boolean;
  forcedHoliday: HolidayId | 'default' | null;
  previewIsoDate: string | null;
  setMode: (mode: HolidayUserMode) => void;
  setForcedHoliday: (id: HolidayId | 'default' | null) => void;
  setPreviewIsoDate: (isoDate: string | null) => void;
  simulateMidnightTransition: (targetMidnightIsoDate: string) => void;
  setAnimationsEnabled: (enabled: boolean) => void;
  toggleHolidayAudio: () => void;
  setDevPanelOpen: (open: boolean) => void;
  resetPreview: () => void;
}

export const HolidayContext = createContext<HolidayContextValue | null>(null);

function detectIsAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const clean = window.location.pathname.replace(/\/+$/, '');
  return clean === '/nhatminh';
}

function detectInitialAnimationsEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export const HolidayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminRoute] = useState<boolean>(detectIsAdminRoute);

  // URL preview params are honored ONLY on /nhatminh; public visitors on / cannot override themes
  const initialUrlPreview = useMemo(() => {
    if (!isAdminRoute || typeof window === 'undefined') {
      return {
        forcedHoliday: null,
        previewIsoDate: null,
        openDevPanel: false,
        invalidParamIgnored: false,
      };
    }
    return parseHolidayPreviewFromSearch(window.location.search);
  }, [isAdminRoute]);

  const [mode, setModeState] = useState<HolidayUserMode>('auto');
  const [forcedHoliday, setForcedHolidayState] = useState<HolidayId | 'default' | null>(
    initialUrlPreview.forcedHoliday
  );
  const [previewIsoDate, setPreviewIsoDateState] = useState<string | null>(
    initialUrlPreview.previewIsoDate
  );
  // Live ticking timestamp base for simulating 23:59:55 -> 00:00:00 midnight transition on /nhatminh
  const [simClockAnchor, setSimClockAnchor] = useState<{
    simStartUtcMs: number;
    realStartMs: number;
  } | null>(null);

  const [isDevPanelOpen, setDevPanelOpen] = useState<boolean>(isAdminRoute);
  const [animationsEnabled, setAnimationsEnabled] = useState<boolean>(
    detectInitialAnimationsEnabled
  );
  const [holidayAudioEnabled, setHolidayAudioEnabled] = useState<boolean>(false);
  const [clockTick, setClockTick] = useState<number>(0);

  // Add noindex on /nhatminh so search engines only index the public / portfolio
  useEffect(() => {
    if (!isAdminRoute || typeof document === 'undefined') return;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, [isAdminRoute]);

  const setMode = useCallback(
    (nextMode: HolidayUserMode) => {
      if (!isAdminRoute) return;
      setModeState(nextMode);
    },
    [isAdminRoute]
  );

  const setForcedHoliday = useCallback(
    (id: HolidayId | 'default' | null) => {
      if (!isAdminRoute) return;
      setSimClockAnchor(null);
      setForcedHolidayState(id);
    },
    [isAdminRoute]
  );

  const setPreviewIsoDate = useCallback(
    (isoDate: string | null) => {
      if (!isAdminRoute) return;
      setSimClockAnchor(null);
      setPreviewIsoDateState(isoDate);
    },
    [isAdminRoute]
  );

  const simulateMidnightTransition = useCallback(
    (targetMidnightIsoDate: string) => {
      if (!isAdminRoute) return;
      const parsed = parseIsoDateParts(targetMidnightIsoDate);
      if (!parsed) return;
      const targetMidnightMs = vietnamMidnightUtcMs(parsed.year, parsed.month, parsed.day);
      setForcedHolidayState(null);
      setPreviewIsoDateState(null);
      setModeState('auto');
      // Start 5 seconds before 00:00:00 Vietnam time (23:59:55 of the previous day)
      setSimClockAnchor({
        simStartUtcMs: targetMidnightMs - 5_000,
        realStartMs: Date.now(),
      });
    },
    [isAdminRoute]
  );

  const resetPreview = useCallback(() => {
    if (!isAdminRoute) return;
    setForcedHolidayState(null);
    setPreviewIsoDateState(null);
    setSimClockAnchor(null);
    setModeState('auto');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.search) {
        url.search = '';
        window.history.replaceState({}, '', url.toString());
      }
    }
  }, [isAdminRoute]);

  // Automatic real-time scheduler:
  // - On public /: checks every 60s, schedules exact 00:00 Vietnam midnight timer, and checks on tab visibility/focus.
  // - On /nhatminh: ticks every 1s so the owner sees live HH:MM:SS and 23:59:55 -> 00:00:00 transitions in real time!
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const triggerRecheck = () => setClockTick((t) => t + 1);

    const pollIntervalMs = isAdminRoute ? 1_000 : 60_000;
    const intervalId = window.setInterval(triggerRecheck, pollIntervalMs);

    let midnightTimeoutId: number | null = null;
    const scheduleMidnightCheck = () => {
      const delayMs = msUntilNextVietnamMidnight(Date.now());
      midnightTimeoutId = window.setTimeout(() => {
        triggerRecheck();
        scheduleMidnightCheck();
      }, delayMs);
    };
    scheduleMidnightCheck();

    const handleVisibility = () => {
      if (!document.hidden) {
        triggerRecheck();
      }
    };
    const handleFocus = () => triggerRecheck();

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);

    const mql = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (ev: MediaQueryListEvent) => {
      setAnimationsEnabled(!ev.matches);
    };
    mql?.addEventListener?.('change', handleMotionChange);

    return () => {
      window.clearInterval(intervalId);
      if (midnightTimeoutId !== null) window.clearTimeout(midnightTimeoutId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
      mql?.removeEventListener?.('change', handleMotionChange);
    };
  }, [isAdminRoute]);

  const evaluation = useMemo(() => {
    void clockTick;
    const effectiveNowMs =
      isAdminRoute && simClockAnchor
        ? simClockAnchor.simStartUtcMs + (Date.now() - simClockAnchor.realStartMs)
        : Date.now();

    return evaluateHolidayState({
      now: effectiveNowMs,
      mode: isAdminRoute ? mode : 'auto',
      forcedHoliday: isAdminRoute ? forcedHoliday : null,
      previewIsoDate: isAdminRoute && !simClockAnchor ? previewIsoDate : null,
    });
  }, [clockTick, isAdminRoute, simClockAnchor, mode, forcedHoliday, previewIsoDate]);

  // Apply or cleanly restore root CSS variables & data attributes without page reload
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const active = evaluation.activeHoliday;

    if (!active) {
      root.removeAttribute('data-holiday');
      root.style.removeProperty('--holiday-primary');
      root.style.removeProperty('--holiday-secondary');
      root.style.removeProperty('--holiday-accent');
      root.style.removeProperty('--holiday-glow');
    } else {
      const { themeColors } = active.config;
      root.setAttribute('data-holiday', active.config.id);
      root.style.setProperty('--holiday-primary', themeColors.primary);
      root.style.setProperty('--holiday-secondary', themeColors.secondary);
      root.style.setProperty('--holiday-accent', themeColors.accent);
      root.style.setProperty('--holiday-glow', themeColors.glow);
    }

    if (animationsEnabled) {
      root.removeAttribute('data-holiday-motion');
    } else {
      root.setAttribute('data-holiday-motion', 'off');
    }
  }, [evaluation.activeHoliday, animationsEnabled]);

  const toggleHolidayAudio = useCallback(() => {
    if (!isAdminRoute) return;
    setHolidayAudioEnabled((prev) => {
      const next = !prev;
      holidayAudio.setEnabled(next, evaluation.activeHoliday?.config ?? null);
      return next;
    });
  }, [isAdminRoute, evaluation.activeHoliday]);

  const contextValue = useMemo<HolidayContextValue>(
    () => ({
      ...evaluation,
      isAdminRoute,
      animationsEnabled,
      holidayAudioEnabled,
      isDevPanelOpen: isAdminRoute && isDevPanelOpen,
      isMidnightSimRunning: Boolean(simClockAnchor),
      forcedHoliday,
      previewIsoDate,
      setMode,
      setForcedHoliday,
      setPreviewIsoDate,
      simulateMidnightTransition,
      setAnimationsEnabled,
      toggleHolidayAudio,
      setDevPanelOpen,
      resetPreview,
    }),
    [
      evaluation,
      isAdminRoute,
      animationsEnabled,
      holidayAudioEnabled,
      isDevPanelOpen,
      simClockAnchor,
      forcedHoliday,
      previewIsoDate,
      setMode,
      setForcedHoliday,
      setPreviewIsoDate,
      simulateMidnightTransition,
      toggleHolidayAudio,
      resetPreview,
    ]
  );

  return <HolidayContext.Provider value={contextValue}>{children}</HolidayContext.Provider>;
};
