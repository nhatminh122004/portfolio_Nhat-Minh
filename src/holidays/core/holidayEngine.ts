import {
  HOLIDAY_REGISTRY,
  HOLIDAY_ID_SET,
  getHolidayConfigById,
} from '../config/holidayRegistry.ts';
import type { HolidayConfig, HolidayId, HolidayThemeColors } from '../config/holidayRegistry.ts';
import { computeHolidayResolutionScore } from '../config/holidayPriorities.ts';
import {
  getVietnamNow,
  parseIsoDateParts,
  isValidGregorianDate,
  jdFromDate,
  jdToDate,
  formatIsoDate,
  vietnamMidnightUtcMs,
} from './vietnamTime.ts';
import type { SimpleDate, VietnamDateParts } from './vietnamTime.ts';
import { solarToLunar, lunarToSolar } from './lunarCalendar.ts';
import type { LunarDate } from './lunarCalendar.ts';
import { getVietnameseZodiac } from './zodiac.ts';
import type { VietnameseZodiacInfo } from './zodiac.ts';
import { calculateAnniversaryYears, formatEnglishOrdinal } from './anniversary.ts';

export type HolidayUserMode = 'auto' | 'off';

export interface HolidayPreviewParams {
  /** Forced holiday ID, or 'default' to force default portfolio theme, or null if not forced */
  forcedHoliday: HolidayId | 'default' | null;
  /** Simulated Vietnam date (YYYY-MM-DD), or null if using real clock */
  previewIsoDate: string | null;
  /** True when dev panel was explicitly requested via URL (?holidayPanel=1 or valid preview param) */
  openDevPanel: boolean;
  /** True if URL contained an invalid holiday or previewDate value that was safely ignored */
  invalidParamIgnored: boolean;
}

export interface ResolvedHoliday {
  config: HolidayConfig;
  themeColors: HolidayThemeColors;
  celebrationYear: number;
  anchorDate: SimpleDate;
  anchorIsoDate: string;
  startDate: SimpleDate;
  startIsoDate: string;
  endDate: SimpleDate;
  endIsoDate: string;
  /** Inclusive start at 00:00 Vietnam time (UTC ms) */
  activationStartUtcMs: number;
  /** Exclusive end at 00:00 Vietnam time on the day after endDate (UTC ms) */
  activationEndExclusiveUtcMs: number;
  /** Exact 00:00 Vietnam time on anchorDate (used for New Year / Giao thừa midnight countdown) */
  anchorMidnightUtcMs: number;
  dayOffsetFromAnchor: number;
  isExactAnchorDate: boolean;
  isExplicitPreview: boolean;
  resolutionScore: number;
  zodiac: VietnameseZodiacInfo;
  anniversaryYears: number | null;
  greetingVi: string;
  greetingEn: string;
  subtitleVi: string;
  subtitleEn: string;
}

export interface UpcomingHolidayInfo {
  config: HolidayConfig;
  celebrationYear: number;
  startIsoDate: string;
  endIsoDate: string;
  anchorIsoDate: string;
  startsAtUtcMs: number;
  anchorMidnightUtcMs: number;
  daysUntilStart: number;
  greetingVi: string;
  greetingEn: string;
}

export interface HolidayEvaluationResult {
  vietnamNow: VietnamDateParts;
  lunarNow: LunarDate;
  zodiacNow: VietnameseZodiacInfo;
  mode: HolidayUserMode;
  isPreviewActive: boolean;
  activeHoliday: ResolvedHoliday | null;
  /** What auto-detection found before applying user 'off' mode */
  detectedHoliday: ResolvedHoliday | null;
  nextHoliday: UpcomingHolidayInfo | null;
}

/**
 * Validates URL search string against strict allowlists.
 */
export function parseHolidayPreviewFromSearch(search: string): HolidayPreviewParams {
  if (!search) {
    return {
      forcedHoliday: null,
      previewIsoDate: null,
      openDevPanel: false,
      invalidParamIgnored: false,
    };
  }

  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  let forcedHoliday: HolidayId | 'default' | null = null;
  let previewIsoDate: string | null = null;
  let invalidParamIgnored = false;

  const rawHoliday = params.get('holiday');
  if (rawHoliday !== null) {
    const trimmed = rawHoliday.trim();
    if (trimmed === 'default') {
      forcedHoliday = 'default';
    } else if (HOLIDAY_ID_SET.has(trimmed)) {
      forcedHoliday = trimmed as HolidayId;
    } else {
      invalidParamIgnored = true;
    }
  }

  const rawDate = params.get('previewDate');
  if (rawDate !== null) {
    const parsed = parseIsoDateParts(rawDate);
    if (parsed) {
      previewIsoDate = formatIsoDate(parsed.year, parsed.month, parsed.day);
    } else {
      invalidParamIgnored = true;
    }
  }

  const rawPanel = params.get('holidayPanel');
  const panelFlag = rawPanel === '1' || rawPanel === 'true';

  return {
    forcedHoliday,
    previewIsoDate,
    openDevPanel: panelFlag || forcedHoliday !== null || previewIsoDate !== null,
    invalidParamIgnored,
  };
}

export function renderHolidayTemplate(
  template: string,
  context: {
    year: number;
    zodiac: VietnameseZodiacInfo;
    anniversaryYears: number | null;
  }
): string {
  const annStr = context.anniversaryYears !== null ? String(context.anniversaryYears) : '';
  const ordStr =
    context.anniversaryYears !== null ? formatEnglishOrdinal(context.anniversaryYears) : '';

  return template
    .replace(/\{\{year\}\}/g, String(context.year))
    .replace(/\{\{canChi\}\}/g, context.zodiac.canChi)
    .replace(/\{\{animalVi\}\}/g, context.zodiac.animalVi)
    .replace(/\{\{animalEn\}\}/g, context.zodiac.animalEn)
    .replace(/\{\{anniversary\}\}/g, annStr)
    .replace(/\{\{ordinalAnniversary\}\}/g, ordStr);
}

interface RawHolidayOccurrence {
  config: HolidayConfig;
  registryIndex: number;
  celebrationYear: number;
  anchorJd: number;
  startJd: number;
  endJd: number;
  greetingViOverride?: string;
  greetingEnOverride?: string;
}

function buildOccurrenceForYear(
  config: HolidayConfig,
  registryIndex: number,
  candidateYear: number
): RawHolidayOccurrence | null {
  if (!config.enabled) return null;
  const override = config.optionalYearOverrides?.[candidateYear];
  if (override?.enabled === false) return null;

  let anchorJd: number | null = null;

  if (override?.anchorIsoDate) {
    const p = parseIsoDateParts(override.anchorIsoDate);
    if (p) anchorJd = jdFromDate(p.day, p.month, p.year);
  } else if (config.calendarType === 'gregorian') {
    if (isValidGregorianDate(candidateYear, config.month, config.day)) {
      anchorJd = jdFromDate(config.day, config.month, candidateYear);
    }
  } else {
    // Lunar holiday: lunarLeap is ALWAYS false so leap months never re-trigger traditional festivals
    const solar = lunarToSolar(config.day, config.month, candidateYear, false);
    if (solar) {
      anchorJd = solar.jd;
    }
  }

  if (anchorJd === null) return null;

  let startJd = anchorJd + config.startOffset;
  let endJd = anchorJd + config.endOffset;

  if (override?.startIsoDate) {
    const p = parseIsoDateParts(override.startIsoDate);
    if (p) startJd = jdFromDate(p.day, p.month, p.year);
  }
  if (override?.endIsoDate) {
    const p = parseIsoDateParts(override.endIsoDate);
    if (p) endJd = jdFromDate(p.day, p.month, p.year);
  }

  if (endJd < startJd) {
    endJd = startJd;
  }

  // For Kitchen Gods (12/23 Lunar), candidateYear is the ending lunar year (e.g. 2026 Bính Ngọ on 2027-01-30),
  // while the Gregorian year is anchorDate.year. For all others (including 1/1 Lunar & 1/1 Gregorian),
  // candidateYear is already the celebration year!
  const anchorSolar = jdToDate(anchorJd);
  const celebrationYear =
    config.calendarType === 'lunar' && config.month === 1
      ? candidateYear
      : config.id === 'new-year'
      ? candidateYear
      : anchorSolar.year;

  return {
    config,
    registryIndex,
    celebrationYear,
    anchorJd,
    startJd,
    endJd,
    greetingViOverride: override?.greetingVi,
    greetingEnOverride: override?.greetingEn,
  };
}

function hydrateResolvedHoliday(
  occ: RawHolidayOccurrence,
  targetJd: number,
  isExplicitPreview: boolean
): ResolvedHoliday {
  const anchorDate = jdToDate(occ.anchorJd);
  const startDate = jdToDate(occ.startJd);
  const endDate = jdToDate(occ.endJd);
  const dayAfterEnd = jdToDate(occ.endJd + 1);

  const dayOffsetFromAnchor = targetJd - occ.anchorJd;
  const isExactAnchorDate = dayOffsetFromAnchor === 0;
  const coreOffsets = occ.config.officialHolidayInfo.corePublicDayOffsets ?? [];
  const isCoreOfficialPublicDay = coreOffsets.includes(dayOffsetFromAnchor);

  const resolutionScore = computeHolidayResolutionScore({
    isExplicitPreview,
    isSolemn: Boolean(occ.config.isSolemn),
    category: occ.config.category,
    isExactAnchorDate,
    isCoreOfficialPublicDay,
    basePriority: occ.config.priority,
    distanceFromAnchorDays: dayOffsetFromAnchor,
    registryIndex: occ.registryIndex,
  });

  const zodiac = getVietnameseZodiac(occ.celebrationYear);
  const anniversaryYears =
    occ.config.anniversaryBaseYear !== undefined
      ? calculateAnniversaryYears(occ.celebrationYear, occ.config.anniversaryBaseYear)
      : null;

  const tplCtx = { year: occ.celebrationYear, zodiac, anniversaryYears };

  return {
    config: occ.config,
    themeColors: occ.config.themeColors,
    celebrationYear: occ.celebrationYear,
    anchorDate,
    anchorIsoDate: formatIsoDate(anchorDate.year, anchorDate.month, anchorDate.day),
    startDate,
    startIsoDate: formatIsoDate(startDate.year, startDate.month, startDate.day),
    endDate,
    endIsoDate: formatIsoDate(endDate.year, endDate.month, endDate.day),
    activationStartUtcMs: vietnamMidnightUtcMs(startDate.year, startDate.month, startDate.day),
    activationEndExclusiveUtcMs: vietnamMidnightUtcMs(
      dayAfterEnd.year,
      dayAfterEnd.month,
      dayAfterEnd.day
    ),
    anchorMidnightUtcMs: vietnamMidnightUtcMs(anchorDate.year, anchorDate.month, anchorDate.day),
    dayOffsetFromAnchor,
    isExactAnchorDate,
    isExplicitPreview,
    resolutionScore,
    zodiac,
    anniversaryYears,
    greetingVi: renderHolidayTemplate(occ.greetingViOverride ?? occ.config.greetingVi, tplCtx),
    greetingEn: renderHolidayTemplate(occ.greetingEnOverride ?? occ.config.greetingEn, tplCtx),
    subtitleVi: renderHolidayTemplate(occ.config.subtitleVi, tplCtx),
    subtitleEn: renderHolidayTemplate(occ.config.subtitleEn, tplCtx),
  };
}

/**
 * Finds the next upcoming holiday whose activation period starts after targetJd
 * (or whose anchor date is still ahead if none found, sorted chronologically).
 */
export function findNextUpcomingHoliday(
  vnDate: SimpleDate,
  excludeActiveId?: HolidayId
): UpcomingHolidayInfo | null {
  const targetJd = jdFromDate(vnDate.day, vnDate.month, vnDate.year);
  const yearsToScan = [vnDate.year - 1, vnDate.year, vnDate.year + 1];
  let best: { occ: RawHolidayOccurrence; daysUntilStart: number } | null = null;

  HOLIDAY_REGISTRY.forEach((config, idx) => {
    for (const y of yearsToScan) {
      const occ = buildOccurrenceForYear(config, idx, y);
      if (!occ) continue;
      if (occ.startJd <= targetJd) continue;
      if (excludeActiveId && occ.config.id === excludeActiveId && occ.startJd === targetJd) {
        continue;
      }
      const daysUntilStart = occ.startJd - targetJd;
      if (
        !best ||
        daysUntilStart < best.daysUntilStart ||
        (daysUntilStart === best.daysUntilStart && occ.config.priority > best.occ.config.priority)
      ) {
        best = { occ, daysUntilStart };
      }
    }
  });

  if (!best) return null;
  const chosen: { occ: RawHolidayOccurrence; daysUntilStart: number } = best;
  const hydrated = hydrateResolvedHoliday(chosen.occ, chosen.occ.anchorJd, false);

  return {
    config: hydrated.config,
    celebrationYear: hydrated.celebrationYear,
    startIsoDate: hydrated.startIsoDate,
    endIsoDate: hydrated.endIsoDate,
    anchorIsoDate: hydrated.anchorIsoDate,
    startsAtUtcMs: hydrated.activationStartUtcMs,
    anchorMidnightUtcMs: hydrated.anchorMidnightUtcMs,
    daysUntilStart: chosen.daysUntilStart,
    greetingVi: hydrated.greetingVi,
    greetingEn: hydrated.greetingEn,
  };
}

export interface AnnualHolidayScheduleEntry {
  config: HolidayConfig;
  celebrationYear: number;
  anchorIsoDate: string;
  startIsoDate: string;
  endIsoDate: string;
  greetingVi: string;
  greetingEn: string;
  anniversaryYears: number | null;
}

/**
 * Generates the complete, chronologically sorted 26-holiday schedule for any Gregorian year
 * (2026, 2027, 2028, 2030, 2050...), dynamically computing all Lunar & Gregorian dates, Can Chi, and anniversaries.
 */
export function getAnnualHolidaySchedule(gregorianYear: number): AnnualHolidayScheduleEntry[] {
  const entries: Array<AnnualHolidayScheduleEntry & { anchorJd: number }> = [];
  const candidateYears = [gregorianYear - 1, gregorianYear, gregorianYear + 1];

  HOLIDAY_REGISTRY.forEach((config, idx) => {
    for (const cy of candidateYears) {
      const occ = buildOccurrenceForYear(config, idx, cy);
      if (!occ) continue;
      const anchorDate = jdToDate(occ.anchorJd);
      if (anchorDate.year !== gregorianYear) continue;

      const hydrated = hydrateResolvedHoliday(occ, occ.anchorJd, false);
      entries.push({
        config,
        celebrationYear: hydrated.celebrationYear,
        anchorIsoDate: hydrated.anchorIsoDate,
        startIsoDate: hydrated.startIsoDate,
        endIsoDate: hydrated.endIsoDate,
        greetingVi: hydrated.greetingVi,
        greetingEn: hydrated.greetingEn,
        anniversaryYears: hydrated.anniversaryYears,
        anchorJd: occ.anchorJd,
      });
      break;
    }
  });

  entries.sort((a, b) => a.anchorJd - b.anchorJd || b.config.priority - a.config.priority);
  return entries.map(({ anchorJd: _ignored, ...rest }) => rest);
}

export interface EvaluateHolidayOptions {
  now?: Date | number;
  mode?: HolidayUserMode;
  forcedHoliday?: HolidayId | 'default' | null;
  previewIsoDate?: string | null;
}

/**
 * Primary Holiday Calendar Engine entry point.
 * Evaluates current/simulated Vietnam date, resolves overlapping holidays deterministically,
 * respects Auto/Off user preference and explicit developer previews.
 */
export function evaluateHolidayState(options: EvaluateHolidayOptions = {}): HolidayEvaluationResult {
  const mode: HolidayUserMode = options.mode ?? 'auto';
  const realVnNow = getVietnamNow(options.now ?? Date.now());

  let effectiveVnNow: VietnamDateParts = realVnNow;
  let isPreviewActive = false;

  if (options.previewIsoDate) {
    const parsed = parseIsoDateParts(options.previewIsoDate);
    if (parsed) {
      isPreviewActive = true;
      // Preserve real time-of-day in Vietnam so countdown clocks tick naturally during date simulation
      const simulatedUtcMs =
        vietnamMidnightUtcMs(parsed.year, parsed.month, parsed.day) +
        (realVnNow.hour * 3600 + realVnNow.minute * 60 + realVnNow.second) * 1000;
      effectiveVnNow = {
        ...parsed,
        hour: realVnNow.hour,
        minute: realVnNow.minute,
        second: realVnNow.second,
        isoDate: formatIsoDate(parsed.year, parsed.month, parsed.day),
        timestampMs: simulatedUtcMs,
      };
    }
  }

  const lunarNow = solarToLunar(effectiveVnNow.day, effectiveVnNow.month, effectiveVnNow.year);
  const zodiacNow = getVietnameseZodiac(lunarNow.year);
  const targetJd = lunarNow.jd;

  // 1. Standard automatic detection across [year - 1, year, year + 1]
  const yearsToCheck = [effectiveVnNow.year - 1, effectiveVnNow.year, effectiveVnNow.year + 1];
  const activeCandidates: ResolvedHoliday[] = [];

  HOLIDAY_REGISTRY.forEach((config, idx) => {
    for (const candidateYear of yearsToCheck) {
      const occ = buildOccurrenceForYear(config, idx, candidateYear);
      if (!occ) continue;
      if (targetJd >= occ.startJd && targetJd <= occ.endJd) {
        activeCandidates.push(hydrateResolvedHoliday(occ, targetJd, false));
      }
    }
  });

  activeCandidates.sort((a, b) => b.resolutionScore - a.resolutionScore);
  const detectedHoliday = activeCandidates.length > 0 ? activeCandidates[0] : null;

  // 2. Apply explicit preview override (Tier 1) or user mode ('auto' | 'off')
  let activeHoliday: ResolvedHoliday | null = null;

  if (options.forcedHoliday === 'default') {
    isPreviewActive = true;
    activeHoliday = null;
  } else if (options.forcedHoliday) {
    const forcedConfig = getHolidayConfigById(options.forcedHoliday);
    if (forcedConfig) {
      isPreviewActive = true;
      const regIdx = HOLIDAY_REGISTRY.findIndex((h) => h.id === forcedConfig.id);
      const candidateOccurrences = yearsToCheck
        .map((y) => buildOccurrenceForYear(forcedConfig, regIdx, y))
        .filter((o): o is RawHolidayOccurrence => o !== null);

      // Prefer active occurrence containing targetJd; if previewIsoDate was explicitly supplied,
      // prefer matching celebration year; otherwise prefer the nearest upcoming occurrence
      const activeOcc = candidateOccurrences.find(
        (o) => targetJd >= o.startJd && targetJd <= o.endJd
      );
      const yearMatchOcc = candidateOccurrences.find(
        (o) => o.celebrationYear === effectiveVnNow.year
      );
      const upcomingOcc = candidateOccurrences.find((o) => o.endJd >= targetJd);

      const chosenOcc =
        activeOcc ??
        (options.previewIsoDate ? yearMatchOcc ?? upcomingOcc : upcomingOcc ?? yearMatchOcc) ??
        candidateOccurrences[0];

      if (chosenOcc) {
        const previewTargetJd =
          targetJd >= chosenOcc.startJd && targetJd <= chosenOcc.endJd
            ? targetJd
            : chosenOcc.anchorJd;
        activeHoliday = hydrateResolvedHoliday(chosenOcc, previewTargetJd, true);
      }
    }
  } else if (mode === 'off' && !isPreviewActive) {
    activeHoliday = null;
  } else {
    activeHoliday = detectedHoliday;
  }

  const nextHoliday = findNextUpcomingHoliday(effectiveVnNow, activeHoliday?.config.id);

  return {
    vietnamNow: effectiveVnNow,
    lunarNow,
    zodiacNow,
    mode,
    isPreviewActive,
    activeHoliday,
    detectedHoliday,
    nextHoliday,
  };
}
