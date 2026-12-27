import React from 'react';
import { useHoliday } from '../hooks/useHoliday.ts';
import type { HolidayId } from '../config/holidayRegistry.ts';

/**
 * Perches a bespoke, culturally accurate holiday hat, crown, or emblem
 * directly on top of the Header Brand Logo box across all 26 holidays.
 */
export const HolidayLogoAccessory: React.FC = () => {
  const { activeHoliday } = useHoliday();
  if (!activeHoliday) return null;

  const id: HolidayId = activeHoliday.config.id;

  // 1. Christmas: Classic Tilted Red & White Fluffy Santa Hat
  if (id === 'christmas') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="santa-hat"
        className="pointer-events-none absolute -top-4 -left-2.5 w-9 h-8 sm:w-10 sm:h-9 z-20 drop-shadow-[0_3px_8px_rgba(239,68,68,0.55)] holiday-sway"
        viewBox="0 0 64 56"
        fill="none"
      >
        {/* Red Santa cap body curving left with pom-pom */}
        <path
          d="M14 40 C16 20 28 8 44 10 C36 16 28 24 12 24 C8 24 6 20 10 16 C16 9 32 5 46 12 C52 16 54 28 54 40 Z"
          fill="#DC2626"
        />
        <path
          d="M15 39 C19 21 31 11 45 13 C50 18 52 28 53 39 Z"
          fill="url(#santaCapGrad)"
        />
        {/* Fluffy white pom-pom on left tip */}
        <circle cx="9" cy="23" r="6.5" fill="#F8FAFC" />
        <circle cx="7.5" cy="21.5" r="2.5" fill="#FFFFFF" />
        {/* Fluffy white fur brim sitting snugly on logo top */}
        <rect x="11" y="36" width="45" height="11" rx="5.5" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        {/* Tiny holly leaves & berry on brim */}
        <circle cx="48" cy="41" r="2.3" fill="#EF4444" />
        <path d="M49 39 C53 36 56 38 53 41 Z" fill="#16A34A" />
        <defs>
          <linearGradient id="santaCapGrad" x1="15" y1="12" x2="53" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FB7185" />
            <stop offset="0.35" stopColor="#EF4444" />
            <stop offset="1" stopColor="#991B1B" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // 2. Tết Nguyên Đán: Traditional Red-Gold Khăn Đóng + Blooming Golden Mai Flower
  if (id === 'lunar-new-year') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="tet-khan-dong"
        className="pointer-events-none absolute -top-3.5 -left-1.5 -right-1.5 h-7 z-20 drop-shadow-[0_3px_8px_rgba(250,204,21,0.5)]"
        viewBox="0 0 68 38"
        fill="none"
      >
        {/* Layered traditional Vietnamese Khăn đóng folds */}
        <path d="M10 30 C12 15 24 9 34 9 C44 9 56 15 58 30 Z" fill="#991B1B" stroke="#FACC15" strokeWidth="1.4" />
        <path d="M14 28 C22 17 46 17 54 28" stroke="#FDE047" strokeWidth="1.4" />
        <path d="M17 31 C26 22 42 22 51 31" stroke="#F59E0B" strokeWidth="1.3" />
        {/* 5-petal Golden Mai Blossom on side */}
        <g transform="translate(50, 12)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-4.5"
              rx="2.6"
              ry="4"
              fill="#FACC15"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="2" fill="#DC2626" />
        </g>
      </svg>
    );
  }

  // 3. Kitchen Gods (23/12 ÂL): Traditional Winged Mũ Ông Công Ông Táo (Mũ cánh chuồn)
  if (id === 'kitchen-gods') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="tao-quan-hat"
        className="pointer-events-none absolute -top-4 -left-3 -right-3 h-8 z-20 drop-shadow-[0_2px_8px_rgba(245,158,11,0.55)]"
        viewBox="0 0 84 40"
        fill="none"
      >
        {/* Left & Right dragonfly wings (cánh chuồn) */}
        <ellipse cx="14" cy="22" rx="12" ry="4.2" fill="#FDE047" fillOpacity="0.85" stroke="#D97706" strokeWidth="1.2" />
        <ellipse cx="70" cy="22" rx="12" ry="4.2" fill="#FDE047" fillOpacity="0.85" stroke="#D97706" strokeWidth="1.2" />
        {/* Central royal cap */}
        <path d="M26 32 C26 14 33 7 42 7 C51 7 58 14 58 32 Z" fill="#DC2626" stroke="#FACC15" strokeWidth="1.6" />
        <circle cx="42" cy="20" r="4" fill="#FACC15" />
      </svg>
    );
  }

  // 4. Vietnamese Culture Day (24/11): Graceful Traditional Nón Lá
  if (id === 'culture-day') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="non-la"
        className="pointer-events-none absolute -top-4 -left-2 -right-2 h-7 z-20 drop-shadow-[0_3px_8px_rgba(234,179,8,0.45)]"
        viewBox="0 0 72 34"
        fill="none"
      >
        <polygon points="36,3 6,28 66,28" fill="#FEF08A" stroke="#D97706" strokeWidth="1.6" />
        <line x1="36" y1="3" x2="22" y2="28" stroke="#B45309" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="36" y1="3" x2="36" y2="28" stroke="#B45309" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="36" y1="3" x2="50" y2="28" stroke="#B45309" strokeOpacity="0.55" strokeWidth="1" />
        <path d="M18 28 Q36 35 54 28" stroke="#EF4444" strokeWidth="1.4" />
      </svg>
    );
  }

  // 5. Vietnamese Teachers' Day (20/11): Academic Graduation Mortarboard Cap
  if (id === 'teachers-day') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="graduation-cap"
        className="pointer-events-none absolute -top-4 -left-2 -right-2 h-8 z-20 drop-shadow-[0_3px_8px_rgba(245,158,11,0.45)]"
        viewBox="0 0 72 38"
        fill="none"
      >
        <polygon points="36,4 6,16 36,27 66,16" fill="#0F172A" stroke="#FACC15" strokeWidth="1.6" />
        <path d="M20 22 V31 C28 34 44 34 52 31 V22" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
        <line x1="60" y1="18" x2="60" y2="33" stroke="#FACC15" strokeWidth="1.8" />
        <circle cx="60" cy="34" r="2.2" fill="#F59E0B" />
      </svg>
    );
  }

  // 6. Patriotic Holidays (30/4, 2/9, 7/5): Fluttering Vietnam Flag & Golden Star Crest
  if (id === 'reunification-day' || id === 'national-day' || id === 'dien-bien-phu') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="vietnam-flag-crest"
        className="pointer-events-none absolute -top-4 -right-2.5 w-8 h-7 z-20 drop-shadow-[0_2px_8px_rgba(218,37,29,0.65)] holiday-sway"
        viewBox="0 0 48 40"
        fill="none"
      >
        <line x1="8" y1="6" x2="8" y2="38" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M9 7 C19 4 29 10 42 7 V25 C29 28 19 22 9 25 Z" fill="#DA251D" stroke="#FACC15" strokeWidth="0.9" />
        <polygon
          points="25.5,10.5 27.1,15.3 32.1,15.3 28.1,18.2 29.6,23 25.5,20.1 21.4,23 22.9,18.2 18.9,15.3 23.9,15.3"
          fill="#FFFF00"
        />
      </svg>
    );
  }

  // 7. Hung Kings (10/3 ÂL): Golden Lạc Việt Feathered Crown
  if (id === 'hung-kings') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="lac-viet-crown"
        className="pointer-events-none absolute -top-4 -left-1.5 -right-1.5 h-7 z-20 drop-shadow-[0_2px_8px_rgba(217,119,6,0.6)]"
        viewBox="0 0 68 36"
        fill="none"
      >
        <path d="M14 30 L18 14 L27 23 L34 6 L41 23 L50 14 L54 30 Z" fill="#D97706" stroke="#FDE68A" strokeWidth="1.4" />
        <circle cx="34" cy="22" r="3.5" fill="#FEF08A" />
      </svg>
    );
  }

  // 8. Mid-Autumn & Lantern Festival: Glowing Mini Star Lantern / Full Moon Crown
  if (id === 'mid-autumn' || id === 'lantern-festival') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="star-lantern-crown"
        className="pointer-events-none absolute -top-4 -right-2 w-8 h-8 z-20 drop-shadow-[0_0_10px_rgba(251,191,36,0.75)] holiday-sway"
        viewBox="0 0 48 48"
        fill="none"
      >
        <circle cx="24" cy="24" r="16" fill="#FDE047" fillOpacity="0.22" stroke="#FACC15" strokeWidth="1.4" />
        <polygon
          points="24,8 27.9,19.2 39.8,19.2 30.2,26.2 33.8,37.5 24,30.6 14.2,37.5 17.8,26.2 8.2,19.2 20.1,19.2"
          fill="#EF4444"
          stroke="#FEF08A"
          strokeWidth="1.2"
        />
        <circle cx="24" cy="24" r="3.5" fill="#FEF08A" />
      </svg>
    );
  }

  // 9. Labor Day (1/5): Golden Engineering Safety Hard-Hat
  if (id === 'labor-day') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="engineer-helmet"
        className="pointer-events-none absolute -top-3.5 -left-1.5 -right-1.5 h-7 z-20 drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]"
        viewBox="0 0 68 34"
        fill="none"
      >
        <path d="M14 26 C14 13 23 6 34 6 C45 6 54 13 54 26 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.3" />
        <rect x="31" y="4" width="6" height="22" rx="2" fill="#FBBF24" />
        <rect x="8" y="25" width="52" height="5" rx="2.5" fill="#D97706" stroke="#FDE68A" strokeWidth="1" />
      </svg>
    );
  }

  // 10. Doctors' Day (27/2): White-Teal Medical Cap with Cross
  if (id === 'doctors-day') {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="medical-cap"
        className="pointer-events-none absolute -top-3.5 -left-1 -right-1 h-6 z-20 drop-shadow-[0_2px_8px_rgba(20,184,166,0.5)]"
        viewBox="0 0 64 28"
        fill="none"
      >
        <path d="M12 25 L16 8 H48 L52 25 Z" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="1.5" />
        <path d="M30 11 H34 V14 H37 V18 H34 V21 H30 V18 H27 V14 H30 Z" fill="#0D9488" />
      </svg>
    );
  }

  // 11. Solemn Remembrance Day (27/7), Vesak, Vu Lan, Uncle Ho's Birthday: Dignified Lotus Crown
  if (
    id === 'remembrance-day' ||
    id === 'vesak' ||
    id === 'vu-lan' ||
    id === 'ho-chi-minh-birthday'
  ) {
    const fill =
      id === 'remembrance-day'
        ? '#F5F0E6'
        : id === 'vesak'
        ? '#FBBF24'
        : '#F472B6';
    const stroke = id === 'remembrance-day' ? '#C8A96E' : '#FEF08A';
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="lotus-crown"
        className="pointer-events-none absolute -top-3.5 -left-1 -right-1 h-6 z-20"
        viewBox="0 0 64 30"
        fill="none"
      >
        <path d="M32 4 C28 12 28 20 32 26 C36 20 36 12 32 4 Z" fill={fill} stroke={stroke} strokeWidth="1.1" />
        <path d="M32 26 C23 21 20 13 23 7 C27 12 30 19 32 26 Z" fill={fill} fillOpacity="0.88" />
        <path d="M32 26 C41 21 44 13 41 7 C37 12 34 19 32 26 Z" fill={fill} fillOpacity="0.88" />
      </svg>
    );
  }

  // 12. Valentine, 8/3, 20/10, Family Day: Rose / Heart Tiara
  if (
    id === 'valentine' ||
    id === 'womens-day' ||
    id === 'vietnamese-womens-day' ||
    id === 'family-day'
  ) {
    return (
      <svg
        aria-hidden="true"
        data-logo-accessory="heart-floral-tiara"
        className="pointer-events-none absolute -top-3.5 -right-2 w-7 h-7 z-20 drop-shadow-[0_2px_8px_rgba(244,63,94,0.55)] holiday-float-slow"
        viewBox="0 0 40 40"
        fill="none"
      >
        <path
          d="M20 33 C20 33 6 24 6 14 C6 9.5 9.8 6 14.2 6 C17 6 19 7.5 20 9.5 C21 7.5 23 6 25.8 6 C30.2 6 34 9.5 34 14 C34 24 20 33 20 33 Z"
          fill={activeHoliday.themeColors.primary}
          stroke="#FFE4E6"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  // 13. New Year, Children's Day, Youth Day, Cold Food, Doan Ngo: Festive Star / Party Crown
  return (
    <svg
      aria-hidden="true"
      data-logo-accessory="festive-crown"
      className="pointer-events-none absolute -top-3.5 -left-1 -right-1 h-6 z-20 drop-shadow-[0_2px_8px_rgba(250,204,21,0.55)]"
      viewBox="0 0 64 30"
      fill="none"
    >
      <path
        d="M12 26 L16 11 L25 20 L32 5 L39 20 L48 11 L52 26 Z"
        fill={activeHoliday.themeColors.secondary}
        stroke={activeHoliday.themeColors.primary}
        strokeWidth="1.4"
      />
      <circle cx="32" cy="5" r="2.5" fill="#FFFFFF" />
    </svg>
  );
};
