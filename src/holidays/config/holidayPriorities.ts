export type HolidayCategory =
  | 'public-holiday'
  | 'traditional-festival'
  | 'historical-commemoration'
  | 'cultural-event'
  | 'international-celebration';

/**
 * Deterministic conflict resolution tiers (higher always wins):
 * 1. Explicit developer/URL preview
 * 2. National remembrance & solemn commemorative events on their exact dates
 * 3. Official public holidays on their exact official dates
 * 4. Other festivals / cultural / historical / international events on their exact dates
 * 5. Extended holiday decoration periods (pre/post anchor days)
 * 6. Default portfolio theme (0)
 */
export const RESOLUTION_TIER_SCORES = {
  EXPLICIT_PREVIEW: 50_000,
  SOLEMN_EXACT_DATE: 40_000,
  PUBLIC_HOLIDAY_EXACT_DATE: 30_000,
  FESTIVAL_EXACT_DATE: 20_000,
  EXTENDED_DECORATION_PERIOD: 10_000,
  DEFAULT_THEME: 0,
} as const;

/**
 * Base numeric priority within the same resolution tier (0..999).
 */
export const BASE_CATEGORY_PRIORITIES = {
  SOLEMN_REMEMBRANCE: 950,
  MAJOR_NATIONAL_PUBLIC: 900,
  TRADITIONAL_HERITAGE_PUBLIC: 860,
  HISTORICAL_COMMEMORATION: 800,
  MAJOR_TRADITIONAL_FESTIVAL: 750,
  CULTURAL_TRIBUTE: 700,
  INTERNATIONAL_CELEBRATION: 650,
} as const;

export interface CandidateScoreInput {
  isExplicitPreview: boolean;
  isSolemn: boolean;
  category: HolidayCategory;
  isExactAnchorDate: boolean;
  isCoreOfficialPublicDay: boolean;
  basePriority: number;
  distanceFromAnchorDays: number;
  registryIndex: number;
}

/**
 * Computes a deterministic comparable score for a candidate holiday match.
 */
export function computeHolidayResolutionScore(input: CandidateScoreInput): number {
  if (input.isExplicitPreview) {
    return RESOLUTION_TIER_SCORES.EXPLICIT_PREVIEW + input.basePriority;
  }

  let tierScore: number;
  if (input.isSolemn && input.isExactAnchorDate) {
    tierScore = RESOLUTION_TIER_SCORES.SOLEMN_EXACT_DATE;
  } else if (
    input.category === 'public-holiday' &&
    (input.isExactAnchorDate || input.isCoreOfficialPublicDay)
  ) {
    tierScore = RESOLUTION_TIER_SCORES.PUBLIC_HOLIDAY_EXACT_DATE;
  } else if (input.isExactAnchorDate) {
    tierScore = RESOLUTION_TIER_SCORES.FESTIVAL_EXACT_DATE;
  } else {
    tierScore = RESOLUTION_TIER_SCORES.EXTENDED_DECORATION_PERIOD;
  }

  // Distance penalty (0..30) and stable registry tie-breaker (0..0.99)
  const proximityBonus = Math.max(0, 30 - Math.abs(input.distanceFromAnchorDays));
  const tieBreaker = Math.max(0, 1 - input.registryIndex * 0.01);

  return tierScore + input.basePriority + proximityBonus * 0.1 + tieBreaker * 0.01;
}
