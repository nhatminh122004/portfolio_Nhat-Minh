import {
  VIETNAM_UTC_OFFSET_HOURS,
  jdFromDate,
  jdToDate,
  formatIsoDate,
} from './vietnamTime.ts';
import type { SimpleDate } from './vietnamTime.ts';

export interface LunarDate {
  day: number;
  month: number;
  year: number;
  isLeapMonth: boolean;
  monthLength: 29 | 30;
  jd: number;
}

/**
 * Astronomical New Moon calculation (Jean Meeus, Astronomical Algorithms 1998,
 * adapted per Ho Ngoc Duc's Vietnamese Lunar Calendar algorithm for UTC+7).
 * Returns the Julian Day Number of the k-th New Moon in the given local timezone.
 */
export function getNewMoonDay(k: number, timeZone: number = VIETNAM_UTC_OFFSET_HOURS): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = Math.PI / 180;

  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);

  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;

  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));

  let deltat: number;
  if (T < -11) {
    deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }

  const JdNew = Jd1 + C1 - deltat;
  return Math.floor(JdNew + 0.5 + timeZone / 24);
}

/**
 * Computes the major solar term sector (0..11) at local midnight of the given JDN.
 * Sector 9 corresponds to Winter Solstice (270°).
 */
export function getSunLongitude(jdn: number, timeZone: number = VIETNAM_UTC_OFFSET_HOURS): number {
  const T = (jdn - 0.5 - timeZone / 24 - 2451545.0) / 36525;
  const T2 = T * T;
  const dr = Math.PI / 180;

  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;

  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);

  let L = L0 + DL;
  L *= dr;
  L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2));
  return Math.floor((L / Math.PI) * 6);
}

/** Finds the JDN of the start of Lunar Month 11 (containing Winter Solstice) in Gregorian year yy. */
export function getLunarMonth11(yy: number, timeZone: number = VIETNAM_UTC_OFFSET_HOURS): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = Math.floor(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitude(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

/** Determines the leap month index (1..12 after M11) in a 13-month lunar cycle starting at a11. */
export function getLeapMonthOffset(a11: number, timeZone: number = VIETNAM_UTC_OFFSET_HOURS): number {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

/**
 * Converts a Gregorian date (in Vietnam timezone) to an exact Vietnamese Lunar Date,
 * including leap-month detection and exact lunar month length (29 or 30 days).
 */
export function solarToLunar(
  dd: number,
  mm: number,
  yy: number,
  timeZone: number = VIETNAM_UTC_OFFSET_HOURS
): LunarDate {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZone);
  let nextMonthStart: number;

  if (monthStart > dayNumber) {
    nextMonthStart = monthStart;
    monthStart = getNewMoonDay(k, timeZone);
  } else {
    nextMonthStart = getNewMoonDay(k + 2, timeZone);
  }

  const rawLen = nextMonthStart - monthStart;
  const monthLength: 29 | 30 = rawLen >= 30 ? 30 : 29;

  let a11 = getLunarMonth11(yy, timeZone);
  let b11 = a11;
  let lunarYear: number;

  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, timeZone);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, timeZone);
  }

  const lunarDay = dayNumber - monthStart + 1;
  const diff = Math.floor((monthStart - a11) / 29);
  let lunarLeap = false;
  let lunarMonth = diff + 11;

  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        lunarLeap = true;
      }
    }
  }

  if (lunarMonth > 12) {
    lunarMonth -= 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }

  return {
    day: lunarDay,
    month: lunarMonth,
    year: lunarYear,
    isLeapMonth: lunarLeap,
    monthLength,
    jd: dayNumber,
  };
}

/**
 * Converts a Vietnamese Lunar Date to its Gregorian date in Vietnam timezone.
 * Returns null if the requested date does not exist (e.g., day 30 of a 29-day short lunar month,
 * or requesting isLeapMonth=true in a year where that month is not a leap month).
 */
export function lunarToSolar(
  lunarDay: number,
  lunarMonth: number,
  lunarYear: number,
  lunarLeap: boolean = false,
  timeZone: number = VIETNAM_UTC_OFFSET_HOURS
): (SimpleDate & { isoDate: string; jd: number }) | null {
  if (lunarMonth < 1 || lunarMonth > 12 || lunarDay < 1 || lunarDay > 30) {
    return null;
  }

  let a11: number;
  let b11: number;
  if (lunarMonth < 11) {
    a11 = getLunarMonth11(lunarYear - 1, timeZone);
    b11 = getLunarMonth11(lunarYear, timeZone);
  } else {
    a11 = getLunarMonth11(lunarYear, timeZone);
    b11 = getLunarMonth11(lunarYear + 1, timeZone);
  }

  const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = lunarMonth - 11;
  if (off < 0) {
    off += 12;
  }

  if (b11 - a11 > 365) {
    const leapOff = getLeapMonthOffset(a11, timeZone);
    let leapMonth = leapOff - 2;
    if (leapMonth < 0) {
      leapMonth += 12;
    }
    if (lunarLeap && lunarMonth !== leapMonth) {
      return null;
    }
    if (lunarLeap || off >= leapOff) {
      off += 1;
    }
  } else if (lunarLeap) {
    return null;
  }

  const monthStart = getNewMoonDay(k + off, timeZone);
  const nextMonthStart = getNewMoonDay(k + off + 1, timeZone);
  const monthLength = nextMonthStart - monthStart;

  if (lunarDay > monthLength) {
    return null;
  }

  const jd = monthStart + lunarDay - 1;
  const solar = jdToDate(jd);
  return {
    ...solar,
    isoDate: formatIsoDate(solar.year, solar.month, solar.day),
    jd,
  };
}

export function formatLunarDateVi(lunar: LunarDate): string {
  const leapSuffix = lunar.isLeapMonth ? ' (nhuận)' : '';
  return `Ngày ${lunar.day} tháng ${lunar.month}${leapSuffix} năm Âm lịch (${lunar.year})`;
}

export function formatLunarDateShort(lunar: LunarDate, lang: 'vi' | 'en'): string {
  if (lang === 'vi') {
    return `${lunar.day}/${lunar.month}${lunar.isLeapMonth ? ' nhuận' : ''} ÂL`;
  }
  return `Lunar ${lunar.month}${lunar.isLeapMonth ? ' (Leap)' : ''}/${lunar.day}`;
}
