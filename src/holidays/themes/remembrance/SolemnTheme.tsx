import React from 'react';
import type { HolidayThemeComponentProps } from '../types.ts';
import { HolidayParticleCanvas } from '../shared/HolidayParticleCanvas.tsx';

const MemorialLotusAndCandleSvg: React.FC<{
  lotusFill: string;
  lotusStroke: string;
  showCandle?: boolean;
  showRose?: boolean;
}> = ({ lotusFill, lotusStroke, showCandle = true, showRose = false }) => (
  <svg className="w-28 h-20" viewBox="0 0 140 90" fill="none">
    {/* Lotus blossom */}
    <g transform="translate(10, 14)">
      <path d="M40 10 C33 24 33 40 40 52 C47 40 47 24 40 10 Z" fill={lotusFill} stroke={lotusStroke} strokeWidth="1.2" />
      <path d="M40 52 C26 43 21 29 26 17 C33 25 37 38 40 52 Z" fill={lotusFill} fillOpacity="0.88" stroke={lotusStroke} strokeWidth="1" />
      <path d="M40 52 C54 43 59 29 54 17 C47 25 43 38 40 52 Z" fill={lotusFill} fillOpacity="0.88" stroke={lotusStroke} strokeWidth="1" />
      <path d="M40 52 C19 50 11 38 13 28 C23 33 32 42 40 52 Z" fill={lotusFill} fillOpacity="0.72" />
      <path d="M40 52 C61 50 69 38 67 28 C57 33 48 42 40 52 Z" fill={lotusFill} fillOpacity="0.72" />
    </g>

    {showCandle && (
      <g transform="translate(92, 22)">
        <rect x="10" y="24" width="14" height="30" rx="2.5" fill="#F5F0E6" fillOpacity="0.85" stroke="#C8A96E" strokeWidth="1.1" />
        <path
          className="holiday-candle-flame"
          d="M17 6 C13 13 13 19 17 22 C21 19 21 13 17 6 Z"
          fill="#FBBF24"
        />
        <circle cx="17" cy="15" r="10" fill="#FDE68A" fillOpacity="0.22" />
      </g>
    )}

    {showRose && (
      <g transform="translate(88, 28)">
        <circle cx="18" cy="18" r="11" fill="#FB7185" fillOpacity="0.85" stroke="#FFE4E6" strokeWidth="1.1" />
        <path d="M18 11 C14 15 14 21 18 24 C22 21 22 15 18 11 Z" fill="#E11D48" />
        <path d="M18 29 L18 44" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    )}
  </svg>
);

export const SolemnTheme: React.FC<HolidayThemeComponentProps> = ({
  holiday,
  animationsEnabled,
}) => {
  const { config, themeColors } = holiday;
  const isRemembrance = config.id === 'remembrance-day';
  const isVesak = config.id === 'vesak';
  const isVuLan = config.id === 'vu-lan';

  return (
    <>
      <HolidayParticleCanvas
        preset={isRemembrance ? 'solemn-candles' : isVesak ? 'gold-dust' : 'petals'}
        primaryColor={themeColors.primary}
        secondaryColor={themeColors.secondary}
        accentColor={themeColors.accent}
        animationsEnabled={animationsEnabled}
        isSolemn={isRemembrance}
      />

      <div className="hidden md:block fixed bottom-6 right-6 z-20 pointer-events-none opacity-80">
        {isRemembrance && (
          <MemorialLotusAndCandleSvg lotusFill="#F5F0E6" lotusStroke="#C8A96E" showCandle />
        )}
        {isVesak && (
          <MemorialLotusAndCandleSvg lotusFill="#FBBF24" lotusStroke="#FEF3C7" showCandle={false} />
        )}
        {isVuLan && (
          <MemorialLotusAndCandleSvg lotusFill="#FDA4AF" lotusStroke="#FDE68A" showCandle showRose />
        )}
      </div>
    </>
  );
};

export default SolemnTheme;
