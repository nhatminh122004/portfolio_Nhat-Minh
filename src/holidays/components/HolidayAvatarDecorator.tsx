import React from 'react';
import { useHoliday } from '../hooks/useHoliday.ts';

/**
 * Wraps the large circular Hero Avatar Portrait with holiday-specific crowns,
 * hats, blossoms, Đông Sơn halos, or glowing festival rings.
 */
export const HolidayAvatarDecorator: React.FC = () => {
  const { activeHoliday } = useHoliday();
  if (!activeHoliday) return null;

  const { config, themeColors } = activeHoliday;
  const id = config.id;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 select-none">
      {/* Dynamic holiday outer ring accent around the circular portrait */}
      <div
        className="absolute -inset-3 sm:-inset-5 rounded-full border-2 opacity-65 transition-all duration-500"
        style={{
          borderColor: themeColors.primary,
          boxShadow: `0 0 38px ${themeColors.glow}`,
        }}
      />

      {/* Christmas: Big Fluffy Santa Hat perched on the top-right curve of the portrait + snow holly */}
      {id === 'christmas' && (
        <svg
          data-avatar-accessory="santa-hat"
          className="absolute -top-9 -right-3 sm:-top-12 sm:-right-4 w-24 h-20 sm:w-32 sm:h-28 drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)] holiday-sway"
          viewBox="0 0 120 100"
          fill="none"
        >
          <path
            d="M16 68 C26 28 58 10 92 24 C104 30 108 48 104 62 C88 42 56 36 16 68 Z"
            fill="url(#heroSantaRed)"
          />
          {/* Fur trim */}
          <path
            d="M12 66 C36 48 72 52 96 74"
            stroke="#F8FAFC"
            strokeWidth="15"
            strokeLinecap="round"
          />
          {/* Hanging pom-pom */}
          <circle cx="105" cy="60" r="10" fill="#FFFFFF" />
          {/* Holly leaves & berries */}
          <circle cx="26" cy="58" r="4" fill="#EF4444" />
          <circle cx="32" cy="61" r="3.5" fill="#DC2626" />
          <path d="M22 55 C14 48 18 42 26 51 Z" fill="#16A34A" />
          <defs>
            <linearGradient id="heroSantaRed" x1="16" y1="16" x2="104" y2="70" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FB7185" />
              <stop offset="0.4" stopColor="#EF4444" />
              <stop offset="1" stopColor="#991B1B" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* Tết Nguyên Đán: Blooming Golden Mai & Pink Đào Branch + Hanging Red-Gold Seal */}
      {id === 'lunar-new-year' && (
        <>
          <svg
            data-avatar-accessory="tet-blossoms"
            className="absolute -top-7 -right-4 sm:-top-9 sm:-right-6 w-28 h-24 sm:w-36 sm:h-32 drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]"
            viewBox="0 0 140 120"
            fill="none"
          >
            {/* Curved blossom branch */}
            <path d="M12 18 Q68 24 118 82" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            {/* Golden Mai flowers */}
            {[
              { x: 46, y: 24, s: 1 },
              { x: 82, y: 44, s: 1.15 },
              { x: 108, y: 72, s: 0.9 },
            ].map((f, idx) => (
              <g key={idx} transform={`translate(${f.x}, ${f.y}) scale(${f.s})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-7"
                    rx="4.2"
                    ry="6.5"
                    fill={idx === 1 ? '#FACC15' : '#FB7185'}
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="3" fill="#DC2626" />
              </g>
            ))}
          </svg>
          <div className="absolute -top-3 -left-2 sm:-left-4 px-2.5 py-1 rounded-full bg-red-900/95 border border-amber-300 text-[10px] sm:text-xs font-mono font-bold text-amber-200 shadow-lg">
            Xuân {activeHoliday.zodiac.canChi}
          </div>
        </>
      )}

      {/* Hùng Kings: Rotating Đông Sơn Bronze Drum Halo around the Portrait */}
      {id === 'hung-kings' && (
        <svg
          className="holiday-spin-drum absolute -inset-6 sm:-inset-9 w-[calc(100%+3rem)] h-[calc(100%+3rem)] sm:w-[calc(100%+4.5rem)] sm:h-[calc(100%+4.5rem)] opacity-45"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="100" cy="100" r="96" stroke="#F59E0B" strokeWidth="1.4" strokeDasharray="6 4" />
          <circle cx="100" cy="100" r="88" stroke="#D97706" strokeWidth="1" />
        </svg>
      )}

      {/* Patriotic 30/4 & 2/9: Fluttering Flag Badge on Portrait Top-Right */}
      {(id === 'reunification-day' || id === 'national-day') && (
        <div className="absolute -top-2 -right-1 sm:top-1 sm:right-1 px-2.5 py-1.5 rounded-xl bg-red-950/90 border border-amber-300/70 shadow-[0_0_20px_rgba(218,37,29,0.5)] flex items-center gap-1.5 holiday-float-slow">
          <svg className="w-6 h-4 rounded-sm" viewBox="0 0 90 60" fill="none">
            <rect width="90" height="60" fill="#DA251D" />
            <polygon
              points="45,12 49.04,24.43 62.12,24.43 51.54,32.12 55.58,44.57 45,36.88 34.42,44.57 38.46,32.12 27.88,24.43 40.96,24.43"
              fill="#FFFF00"
            />
          </svg>
          {activeHoliday.anniversaryYears !== null && (
            <span className="font-mono font-bold text-[10px] sm:text-xs text-amber-300">
              {activeHoliday.anniversaryYears}Y
            </span>
          )}
        </div>
      )}

      {/* Mid-Autumn: Hanging Star Lantern beside Portrait */}
      {id === 'mid-autumn' && (
        <svg
          className="holiday-sway absolute -top-5 -right-2 sm:-top-6 sm:-right-3 w-16 h-20 sm:w-20 sm:h-24 drop-shadow-[0_0_16px_rgba(251,191,36,0.65)]"
          viewBox="0 0 80 96"
          fill="none"
        >
          <circle cx="40" cy="40" r="26" stroke="#FACC15" strokeWidth="2" fill="#78350F" fillOpacity="0.25" />
          <polygon
            points="40,12 46.5,31 66.5,31 50.3,42.8 56.5,62 40,50.2 23.5,62 29.7,42.8 13.5,31 33.5,31"
            fill="#EF4444"
            stroke="#FEF08A"
            strokeWidth="1.4"
          />
          <circle cx="40" cy="40" r="5" fill="#FEF08A" />
        </svg>
      )}

      {/* Teachers' Day (20/11): Graduation Cap perched on Portrait */}
      {id === 'teachers-day' && (
        <svg
          className="absolute -top-8 right-2 sm:-top-10 sm:right-4 w-24 h-16 sm:w-28 sm:h-20 drop-shadow-lg"
          viewBox="0 0 110 70"
          fill="none"
        >
          <polygon points="55,6 10,24 55,42 100,24" fill="#0F172A" stroke="#FACC15" strokeWidth="2.2" />
          <path d="M30 33 V48 C42 54 68 54 80 48 V33" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.6" />
          <line x1="90" y1="28" x2="90" y2="52" stroke="#FACC15" strokeWidth="2.2" />
        </svg>
      )}

      {/* Culture Day (24/11): Nón lá perched gracefully on Portrait */}
      {id === 'culture-day' && (
        <svg
          className="absolute -top-8 right-0 sm:-top-10 sm:right-2 w-24 h-16 sm:w-32 sm:h-20 drop-shadow-lg"
          viewBox="0 0 120 64"
          fill="none"
        >
          <polygon points="60,6 8,52 112,52" fill="#FEF08A" fillOpacity="0.9" stroke="#D97706" strokeWidth="2.2" />
          <line x1="60" y1="6" x2="36" y2="52" stroke="#B45309" strokeWidth="1.2" />
          <line x1="60" y1="6" x2="60" y2="52" stroke="#B45309" strokeWidth="1.2" />
          <line x1="60" y1="6" x2="84" y2="52" stroke="#B45309" strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
};
