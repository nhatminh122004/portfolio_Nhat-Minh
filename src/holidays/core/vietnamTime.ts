export const VIETNAM_TIMEZONE = 'Asia/Ho_Chi_Minh' as const;
export const VIETNAM_UTC_OFFSET_HOURS = 7 as const;
const VIETNAM_UTC_OFFSET_MS = VIETNAM_UTC_OFFSET_HOURS * 3600 * 1000;

export interface SimpleDate {
  year: number;
  month: number;
  day: number;
}

export interface VietnamDateParts extends SimpleDate {
  hour: number;
  minute: number;
  second: number;
  isoDate: string;
  timestampMs: number;
}

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

export function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInGregorianMonth(year: number, month: number): number {
  switch (month) {
    case 2:
      return isGregorianLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

export function isValidGregorianDate(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (year < 1900 || year > 9999) return false;
  if (month < 1 || month > 12) return false;
  const maxDay = daysInGregorianMonth(year, month);
  return day >= 1 && day <= maxDay;
}

export function parseIsoDateParts(isoDate: string): SimpleDate | null {
  if (typeof isoDate !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!isValidGregorianDate(year, month, day)) return null;
  return { year, month, day };
}

/**
 * Extracts exact local date & time components in Asia/Ho_Chi_Minh (UTC+7),
 * completely independent of the visitor's system/browser timezone.
 */
export function getVietnamNow(now: Date | number = Date.now()): VietnamDateParts {
  const ts = typeof now === 'number' ? now : now.getTime();
  // Shift epoch by fixed +07:00 (Vietnam has no DST; shifting + UTC getters is 100% deterministic across all JS runtimes)
  const vnShifted = new Date(ts + VIETNAM_UTC_OFFSET_MS);
  const year = vnShifted.getUTCFullYear();
  const month = vnShifted.getUTCMonth() + 1;
  const day = vnShifted.getUTCDate();
  const hour = vnShifted.getUTCHours();
  const minute = vnShifted.getUTCMinutes();
  const second = vnShifted.getUTCSeconds();

  return {
    year,
    month,
    day,
    hour,
    minute,
    second,
    isoDate: formatIsoDate(year, month, day),
    timestampMs: ts,
  };
}

/**
 * Returns the exact UTC timestamp (in ms) corresponding to 00:00:00 Vietnam time on YYYY-MM-DD.
 */
export function vietnamMidnightUtcMs(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day, 0, 0, 0, 0) - VIETNAM_UTC_OFFSET_MS;
}

/**
 * Returns milliseconds remaining until the next 00:00:00 in Asia/Ho_Chi_Minh (plus a small safety buffer).
 */
export function msUntilNextVietnamMidnight(now: Date | number = Date.now()): number {
  const ts = typeof now === 'number' ? now : now.getTime();
  const vn = getVietnamNow(ts);
  const nextMidnightMs = Date.UTC(vn.year, vn.month - 1, vn.day + 1, 0, 0, 0, 0) - VIETNAM_UTC_OFFSET_MS;
  return Math.max(100, nextMidnightMs - ts + 60);
}

/** Julian Day Number from Gregorian date. */
export function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = Math.floor((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;
  if (jd < 2299161) {
    jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
  }
  return jd;
}

/** Gregorian date from Julian Day Number. */
export function jdToDate(jd: number): SimpleDate {
  let a: number;
  let b: number;
  let c: number;
  if (jd > 2299160) {
    a = jd + 32044;
    b = Math.floor((4 * a + 3) / 146097);
    c = a - Math.floor((b * 146097) / 4);
  } else {
    b = 0;
    c = jd + 32082;
  }
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = b * 100 + d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

export function addCalendarDays(date: SimpleDate, offsetDays: number): SimpleDate {
  if (offsetDays === 0) return { ...date };
  const jd = jdFromDate(date.day, date.month, date.year);
  return jdToDate(jd + offsetDays);
}
