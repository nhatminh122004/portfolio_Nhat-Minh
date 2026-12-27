import React from 'react';
import { useHoliday } from '../hooks/useHoliday.ts';

/**
 * Full-width decorative garland / valance hanging gracefully beneath the sticky Header
 * so the holiday atmosphere spans across the entire top of the website.
 */
export const HolidayHeaderGarland: React.FC = () => {
  const { activeHoliday } = useHoliday();
  if (!activeHoliday) return null;

  const { config, themeColors } = activeHoliday;
  const id = config.id;

  // Solemn day: dignified ivory-gold hairline only
  if (config.isSolemn) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#C8A96E]/60 to-transparent"
      />
    );
  }

  // Christmas: Full-width glowing multi-color Cyber LED String Lights on curved wire
  if (id === 'christmas') {
    const bulbColors = ['#EF4444', '#22C55E', '#FACC15', '#38BDF8'];
    return (
      <div
        aria-hidden="true"
        data-header-garland="christmas-lights"
        className="pointer-events-none absolute left-0 right-0 -bottom-3.5 h-4 overflow-hidden select-none"
      >
        <svg className="w-full h-4" viewBox="0 0 1200 20" preserveAspectRatio="none" fill="none">
          <path
            d="M0 2 Q50 14 100 2 T200 2 T300 2 T400 2 T500 2 T600 2 T700 2 T800 2 T900 2 T1000 2 T1100 2 T1200 2"
            stroke="#15803D"
            strokeWidth="1.5"
          />
          {Array.from({ length: 24 }, (_, idx) => {
            const cx = 25 + idx * 50;
            const c = bulbColors[idx % bulbColors.length];
            return (
              <g key={idx}>
                <circle cx={cx} cy="10" r="3.6" fill={c} />
                <circle cx={cx} cy="10" r="6.5" fill={c} fillOpacity="0.28" />
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // Tết Nguyên Đán / Ông Táo / Nguyên Tiêu / Trung Thu: Festive Red-Gold Cloud & Lantern Valance
  if (
    id === 'lunar-new-year' ||
    id === 'kitchen-gods' ||
    id === 'lantern-festival' ||
    id === 'mid-autumn'
  ) {
    return (
      <div
        aria-hidden="true"
        data-header-garland="lunar-festoon"
        className="pointer-events-none absolute left-0 right-0 -bottom-3 h-3.5 overflow-hidden select-none"
      >
        <svg className="w-full h-3.5" viewBox="0 0 1200 16" preserveAspectRatio="none" fill="none">
          <path
            d="M0 1 Q30 14 60 1 T120 1 T180 1 T240 1 T300 1 T360 1 T420 1 T480 1 T540 1 T600 1 T660 1 T720 1 T780 1 T840 1 T900 1 T960 1 T1020 1 T1080 1 T1140 1 T1200 1"
            stroke="#FACC15"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          {Array.from({ length: 20 }, (_, idx) => (
            <circle
              key={idx}
              cx={30 + idx * 60}
              cy="9"
              r="3"
              fill={idx % 2 === 0 ? '#EF4444' : '#FACC15'}
            />
          ))}
        </svg>
      </div>
    );
  }

  // Patriotic 30/4, 2/9, 7/5 & Giỗ Tổ Hùng Vương: Golden Star / Đông Sơn Geometric Ribbon
  if (
    id === 'reunification-day' ||
    id === 'national-day' ||
    id === 'dien-bien-phu' ||
    id === 'hung-kings'
  ) {
    return (
      <div
        aria-hidden="true"
        data-header-garland="heritage-ribbon"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[3px]"
        style={{
          background: `repeating-linear-gradient(90deg, ${themeColors.primary} 0px, ${themeColors.primary} 28px, ${themeColors.secondary} 28px, ${themeColors.secondary} 40px)`,
          boxShadow: `0 0 14px ${themeColors.glow}`,
        }}
      />
    );
  }

  // Default active holiday glowing gradient trim
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px]"
      style={{
        background: `linear-gradient(90deg, transparent, ${themeColors.primary}, ${themeColors.secondary}, ${themeColors.primary}, transparent)`,
        boxShadow: `0 0 14px ${themeColors.glow}`,
      }}
    />
  );
};
