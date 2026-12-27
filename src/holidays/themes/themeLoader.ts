import React from 'react';
import type { HolidayId } from '../config/holidayRegistry.ts';
import type { HolidayThemeComponentProps } from './types.ts';

type LazyThemeComponent = React.LazyExoticComponent<React.ComponentType<HolidayThemeComponentProps>>;

const LazyNewYearTheme = React.lazy(() => import('./newYear/NewYearTheme.tsx'));
const LazyLunarNewYearTheme = React.lazy(() => import('./lunarNewYear/LunarNewYearTheme.tsx'));
const LazyHungKingsTheme = React.lazy(() => import('./hungKings/HungKingsTheme.tsx'));
const LazyPatrioticTheme = React.lazy(() => import('./patriotic/PatrioticTheme.tsx'));
const LazySolemnTheme = React.lazy(() => import('./remembrance/SolemnTheme.tsx'));
const LazyMidAutumnTheme = React.lazy(() => import('./midAutumn/MidAutumnTheme.tsx'));
const LazySeasonalTheme = React.lazy(() => import('./seasonal/SeasonalCelebrationTheme.tsx'));

/**
 * Maps each of the 26 holiday IDs to its dedicated code-split lazy theme chunk.
 * Only the single active holiday's chunk is downloaded at runtime.
 */
export function getLazyHolidayThemeComponent(id: HolidayId): LazyThemeComponent {
  switch (id) {
    case 'new-year':
      return LazyNewYearTheme;

    case 'kitchen-gods':
    case 'lunar-new-year':
    case 'lantern-festival':
      return LazyLunarNewYearTheme;

    case 'hung-kings':
    case 'culture-day':
    case 'cold-food-festival':
    case 'doan-ngo':
      return LazyHungKingsTheme;

    case 'reunification-day':
    case 'national-day':
    case 'dien-bien-phu':
    case 'ho-chi-minh-birthday':
      return LazyPatrioticTheme;

    case 'remembrance-day':
    case 'vesak':
    case 'vu-lan':
      return LazySolemnTheme;

    case 'mid-autumn':
      return LazyMidAutumnTheme;

    default:
      return LazySeasonalTheme;
  }
}
