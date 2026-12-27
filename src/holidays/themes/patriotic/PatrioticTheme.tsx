import React from 'react';
import type { HolidayThemeComponentProps } from '../types.ts';
import { HolidayParticleCanvas } from '../shared/HolidayParticleCanvas.tsx';

/**
 * Geometrically exact Vietnamese National Flag (3:2 proportion, #DA251D crimson background,
 * centered 5-pointed #FFFF00 golden star with straight vertices at 18° intervals).
 */
export const VietnamNationalFlagSvg: React.FC<{ className?: string }> = ({
  className = 'w-14 h-10',
}) => (
  <svg className={className} viewBox="0 0 90 60" fill="none" role="img" aria-label="Quốc kỳ Việt Nam">
    <rect width="90" height="60" rx="4" fill="#DA251D" stroke="#FACC15" strokeOpacity="0.45" strokeWidth="1" />
    <polygon
      points="45,12 49.04,24.43 62.12,24.43 51.54,32.12 55.58,44.57 45,36.88 34.42,44.57 38.46,32.12 27.88,24.43 40.96,24.43"
      fill="#FFFF00"
    />
  </svg>
);

const IndependencePalaceSvg: React.FC<{ className?: string }> = ({ className = 'w-36 h-20' }) => (
  <svg className={className} viewBox="0 0 180 92" fill="none">
    {/* Flagpole & National Flag atop Independence Palace */}
    <line x1="90" y1="6" x2="90" y2="28" stroke="#FDE047" strokeWidth="1.6" />
    <rect x="91" y="7" width="16" height="10" rx="1" fill="#DA251D" />
    <circle cx="99" cy="12" r="2.2" fill="#FFFF00" />
    {/* Upper tier */}
    <rect x="56" y="28" width="68" height="12" rx="1.5" fill="#7F1D1D" fillOpacity="0.55" stroke="#FACC15" strokeWidth="1.2" />
    {/* Iconic vertical brise-soleil colonnade */}
    <rect x="26" y="40" width="128" height="32" rx="2" fill="#450A0A" fillOpacity="0.65" stroke="#F59E0B" strokeWidth="1.3" />
    {[38, 50, 62, 74, 86, 98, 110, 122, 134, 142].map((x) => (
      <line key={x} x1={x} y1="41" x2={x} y2="71" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="1.2" />
    ))}
    {/* Base & fountain lawn */}
    <line x1="12" y1="74" x2="168" y2="74" stroke="#FACC15" strokeOpacity="0.65" strokeWidth="1.6" />
  </svg>
);

const BaDinhSquareSvg: React.FC<{ className?: string }> = ({ className = 'w-36 h-20' }) => (
  <svg className={className} viewBox="0 0 180 90" fill="none">
    <line x1="90" y1="6" x2="90" y2="28" stroke="#FDE047" strokeWidth="1.6" />
    <rect x="91" y="7" width="16" height="10" rx="1" fill="#DA251D" />
    <circle cx="99" cy="12" r="2.2" fill="#FFFF00" />
    {/* Stepped solemn mausoleum silhouette */}
    <rect x="52" y="30" width="76" height="10" fill="#7F1D1D" fillOpacity="0.6" stroke="#FACC15" strokeWidth="1.2" />
    <rect x="42" y="40" width="96" height="26" fill="#450A0A" fillOpacity="0.7" stroke="#F59E0B" strokeWidth="1.3" />
    {[52, 64, 76, 88, 100, 112, 124].map((x) => (
      <rect key={x} x={x} y="43" width="4" height="21" fill="#FDE68A" fillOpacity="0.6" />
    ))}
    <rect x="28" y="66" width="124" height="8" fill="#7F1D1D" fillOpacity="0.65" stroke="#FACC15" strokeWidth="1.2" />
  </svg>
);

const NorthwestMountainsSvg: React.FC<{ className?: string }> = ({ className = 'w-36 h-20' }) => (
  <svg className={className} viewBox="0 0 180 84" fill="none">
    <polygon points="10,74 52,26 92,74" fill="#78350F" fillOpacity="0.45" stroke="#F59E0B" strokeWidth="1.3" />
    <polygon points="60,74 106,18 154,74" fill="#92400E" fillOpacity="0.5" stroke="#FBBF24" strokeWidth="1.4" />
    <polygon points="116,74 148,38 174,74" fill="#78350F" fillOpacity="0.45" stroke="#F59E0B" strokeWidth="1.2" />
    <polygon
      points="106,6 108,12 114,12 109,15.5 111,21.5 106,18 101,21.5 103,15.5 98,12 104,12"
      fill="#FFFF00"
    />
  </svg>
);

const PinkLotusSvg: React.FC<{ className?: string }> = ({ className = 'w-20 h-16' }) => (
  <svg className={`holiday-float-slow ${className}`} viewBox="0 0 100 76" fill="none">
    <path d="M50 12 C42 28 42 46 50 58 C58 46 58 28 50 12 Z" fill="#F472B6" stroke="#FDE68A" strokeWidth="1.1" />
    <path d="M50 58 C34 48 28 32 34 18 C42 28 46 42 50 58 Z" fill="#EC4899" fillOpacity="0.85" />
    <path d="M50 58 C66 48 72 32 66 18 C58 28 54 42 50 58 Z" fill="#EC4899" fillOpacity="0.85" />
    <path d="M50 58 C26 56 16 42 18 30 C30 36 40 46 50 58 Z" fill="#F9A8D4" fillOpacity="0.75" />
    <path d="M50 58 C74 56 84 42 82 30 C70 36 60 46 50 58 Z" fill="#F9A8D4" fillOpacity="0.75" />
    <ellipse cx="50" cy="63" rx="28" ry="4.5" fill="#15803D" fillOpacity="0.55" />
  </svg>
);

export const PatrioticTheme: React.FC<HolidayThemeComponentProps> = ({
  holiday,
  animationsEnabled,
}) => {
  const { config, themeColors, anniversaryYears } = holiday;
  const isNationalDay = config.id === 'national-day';
  const isReunification = config.id === 'reunification-day';
  const isDienBienPhu = config.id === 'dien-bien-phu';
  const isUncleHoBirthday = config.id === 'ho-chi-minh-birthday';

  return (
    <>
      <HolidayParticleCanvas
        preset={isNationalDay ? 'fireworks' : isUncleHoBirthday ? 'petals' : 'gold-dust'}
        primaryColor={themeColors.primary}
        secondaryColor={themeColors.secondary}
        accentColor={themeColors.accent}
        animationsEnabled={animationsEnabled}
      />

      {/* Top-right National Flag & Anniversary Crest (30/4 & 2/9) */}
      {(isReunification || isNationalDay) && (
        <div className="hidden md:flex fixed top-20 right-6 z-20 pointer-events-none flex-col items-end gap-2 opacity-85">
          <div className="holiday-float-slow flex items-center gap-2.5 px-3 py-2 rounded-xl bg-red-950/80 border border-amber-400/50 shadow-[0_0_24px_rgba(218,37,29,0.35)]">
            <VietnamNationalFlagSvg className="w-11 h-7 rounded shadow" />
            {anniversaryYears !== null && (
              <div className="text-right">
                <span className="block font-display font-black text-lg leading-none text-amber-300">
                  {anniversaryYears} NĂM
                </span>
                <span className="block font-mono text-[10px] text-amber-100/85">
                  {isReunification ? `1975 – ${holiday.celebrationYear}` : `1945 – ${holiday.celebrationYear}`}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom-right architectural heritage landmark */}
      {isReunification && (
        <div className="hidden lg:block fixed bottom-5 right-6 z-20 pointer-events-none opacity-60">
          <IndependencePalaceSvg className="w-36 h-20" />
        </div>
      )}
      {isNationalDay && (
        <div className="hidden lg:block fixed bottom-5 right-6 z-20 pointer-events-none opacity-60">
          <BaDinhSquareSvg className="w-36 h-20" />
        </div>
      )}
      {isDienBienPhu && (
        <div className="hidden md:block fixed bottom-5 right-6 z-20 pointer-events-none opacity-65">
          <NorthwestMountainsSvg className="w-36 h-20" />
        </div>
      )}
      {isUncleHoBirthday && (
        <div className="hidden md:block fixed bottom-6 right-7 z-20 pointer-events-none opacity-80">
          <PinkLotusSvg className="w-20 h-16" />
        </div>
      )}
    </>
  );
};

export default PatrioticTheme;
