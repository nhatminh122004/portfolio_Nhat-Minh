import React from 'react';
import type { HolidayThemeComponentProps } from '../types.ts';
import { HolidayParticleCanvas } from '../shared/HolidayParticleCanvas.tsx';

const VietnameseLanternSvg: React.FC<{ className?: string; delayMs?: number }> = ({
  className = 'w-12 h-20',
  delayMs = 0,
}) => (
  <svg
    className={`holiday-sway ${className}`}
    style={{ animationDelay: `${delayMs}ms` }}
    viewBox="0 0 80 140"
    fill="none"
  >
    <line x1="40" y1="0" x2="40" y2="20" stroke="#FACC15" strokeWidth="2" />
    <rect x="26" y="18" width="28" height="6" rx="2" fill="#F59E0B" />
    <ellipse cx="40" cy="54" rx="28" ry="30" fill="url(#lanternRed)" stroke="#FACC15" strokeWidth="1.6" />
    <ellipse cx="40" cy="54" rx="18" ry="29" stroke="#FDE047" strokeOpacity="0.45" strokeWidth="1.1" />
    <ellipse cx="40" cy="54" rx="8" ry="29" stroke="#FDE047" strokeOpacity="0.45" strokeWidth="1.1" />
    <circle cx="40" cy="54" r="7" fill="#FACC15" fillOpacity="0.28" />
    <rect x="26" y="82" width="28" height="6" rx="2" fill="#F59E0B" />
    <line x1="34" y1="88" x2="32" y2="128" stroke="#EF4444" strokeWidth="2" />
    <line x1="40" y1="88" x2="40" y2="134" stroke="#FACC15" strokeWidth="2.2" />
    <line x1="46" y1="88" x2="48" y2="128" stroke="#EF4444" strokeWidth="2" />
    <defs>
      <radialGradient id="lanternRed" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(40 50) scale(30)">
        <stop stopColor="#FB7185" />
        <stop offset="0.45" stopColor="#DC2626" />
        <stop offset="1" stopColor="#7F1D1D" />
      </radialGradient>
    </defs>
  </svg>
);

const BanhChungSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg className={className} viewBox="0 0 72 72" fill="none">
    <rect x="10" y="12" width="52" height="48" rx="7" fill="#15803D" stroke="#86EFAC" strokeWidth="1.6" />
    <rect x="15" y="17" width="42" height="38" rx="4" fill="#166534" />
    {/* Traditional bamboo lạt ties */}
    <line x1="27" y1="12" x2="27" y2="60" stroke="#FDE68A" strokeWidth="2" />
    <line x1="45" y1="12" x2="45" y2="60" stroke="#FDE68A" strokeWidth="2" />
    <line x1="10" y1="28" x2="62" y2="28" stroke="#FDE68A" strokeWidth="2" />
    <line x1="10" y1="44" x2="62" y2="44" stroke="#FDE68A" strokeWidth="2" />
    {/* Red auspicious stamp */}
    <rect x="30" y="30" width="12" height="12" rx="2" fill="#DC2626" stroke="#FACC15" strokeWidth="1.2" />
  </svg>
);

const GoldenCarpSvg: React.FC<{ className?: string }> = ({ className = 'w-20 h-16' }) => (
  <svg className={`holiday-float-slow ${className}`} viewBox="0 0 120 80" fill="none">
    <path
      d="M24 44C36 24 66 20 86 34C96 26 108 20 114 22C108 32 106 42 114 54C106 56 96 50 86 44C66 58 38 56 24 44Z"
      fill="url(#carpGold)"
      stroke="#FEF08A"
      strokeWidth="1.4"
    />
    <circle cx="38" cy="39" r="2.5" fill="#78350F" />
    <path d="M52 32C58 37 58 43 52 48" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M66 33C71 38 71 42 66 47" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
    {/* Auspicious cloud */}
    <path
      d="M10 64C16 58 26 58 32 63C38 57 50 58 55 65H10Z"
      fill="#FDE68A"
      fillOpacity="0.35"
    />
    <defs>
      <linearGradient id="carpGold" x1="24" y1="24" x2="114" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.55" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#DC2626" />
      </linearGradient>
    </defs>
  </svg>
);

export const LunarNewYearTheme: React.FC<HolidayThemeComponentProps> = ({
  holiday,
  animationsEnabled,
}) => {
  const { config, themeColors, dayOffsetFromAnchor } = holiday;
  const isTet = config.id === 'lunar-new-year';
  const isKitchenGods = config.id === 'kitchen-gods';
  const isLanternFestival = config.id === 'lantern-festival';
  const isTetDayOneOrEve = isTet && (dayOffsetFromAnchor === 0 || dayOffsetFromAnchor === -1);

  return (
    <>
      <HolidayParticleCanvas
        preset={isKitchenGods ? 'gold-dust' : isLanternFestival ? 'lantern-sparks' : 'blossoms'}
        primaryColor={isTet ? '#FACC15' : themeColors.primary}
        secondaryColor={isTet ? '#FB7185' : themeColors.secondary}
        accentColor={themeColors.accent}
        animationsEnabled={animationsEnabled}
      />

      {/* Celebratory fireworks overlay on Lunar New Year's Eve & Mùng 1 Tết */}
      {isTetDayOneOrEve && (
        <HolidayParticleCanvas
          preset="fireworks"
          primaryColor="#EF4444"
          secondaryColor="#FACC15"
          accentColor="#FDE047"
          animationsEnabled={animationsEnabled}
        />
      )}

      {/* Left & Right Hanging Vietnamese Lanterns (Tết & Tết Nguyên Tiêu) */}
      {(isTet || isLanternFestival) && (
        <>
          <div className="hidden md:flex fixed top-16 left-5 z-20 pointer-events-none items-start gap-2 opacity-80">
            <VietnameseLanternSvg className="w-12 h-24" delayMs={0} />
            <VietnameseLanternSvg className="w-9 h-18 mt-2" delayMs={900} />
          </div>
          <div className="hidden md:flex fixed top-16 right-5 z-20 pointer-events-none items-start gap-2 opacity-80">
            {isLanternFestival && (
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-100 via-amber-300 to-amber-500 shadow-[0_0_38px_rgba(251,191,36,0.55)] mr-2 mt-3 opacity-85" />
            )}
            <VietnameseLanternSvg className="w-9 h-18 mt-2" delayMs={500} />
            <VietnameseLanternSvg className="w-12 h-24" delayMs={1400} />
          </div>
        </>
      )}

      {/* Bottom-left Bánh Chưng & Blossom Sprig for Tết */}
      {isTet && (
        <div className="hidden lg:flex fixed bottom-5 left-5 z-20 pointer-events-none items-center gap-2.5 opacity-65">
          <BanhChungSvg className="w-12 h-12" />
          <div className="px-2.5 py-1 rounded-lg bg-red-950/75 border border-amber-400/40 text-[11px] font-mono text-amber-200">
            Xuân {holiday.zodiac.canChi} • {holiday.zodiac.animalVi}
          </div>
        </div>
      )}

      {/* Golden Carp for Ông Công Ông Táo (23/12 ÂL) */}
      {isKitchenGods && (
        <div className="hidden md:block fixed bottom-8 right-8 z-20 pointer-events-none opacity-75">
          <GoldenCarpSvg className="w-24 h-16" />
        </div>
      )}
    </>
  );
};

export default LunarNewYearTheme;
