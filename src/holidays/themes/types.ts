import type { ResolvedHoliday } from '../core/holidayEngine.ts';

export interface HolidayThemeComponentProps {
  holiday: ResolvedHoliday;
  animationsEnabled: boolean;
}
