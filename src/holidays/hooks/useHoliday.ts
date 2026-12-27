import { useContext } from 'react';
import { HolidayContext } from '../components/HolidayProvider.tsx';
import type { HolidayContextValue } from '../components/HolidayProvider.tsx';

export function useHoliday(): HolidayContextValue {
  const ctx = useContext(HolidayContext);
  if (!ctx) {
    throw new Error('useHoliday must be used within a HolidayProvider');
  }
  return ctx;
}
