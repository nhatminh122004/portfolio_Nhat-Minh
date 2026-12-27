import React from 'react';
import type { HolidayThemeComponentProps } from '../types.ts';
import { HolidayParticleCanvas } from '../shared/HolidayParticleCanvas.tsx';

const DongSonDrumSvg: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={`holiday-spin-drum ${className}`} viewBox="0 0 200 200" fill="none">
      <circle cx="100" cy="100" r="94" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="82" stroke="#D97706" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="100" cy="100" r="64" stroke="#FBBF24" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="42" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="18" fill="#D97706" fillOpacity="0.35" stroke="#FDE68A" strokeWidth="1.4" />
      {/* 12 Đông Sơn Sun Rays */}
      {rays.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 100 100)`}>
          <polygon points="100,62 96,82 104,82" fill="#FBBF24" fillOpacity="0.65" />
          {/* Stylized Chim Lạc motif in outer ring */}
          <path
            d="M92 26 L100 22 L108 26 L102 30 Z"
            fill="#FDE68A"
            fillOpacity="0.55"
          />
        </g>
      ))}
    </svg>
  );
};

const NonLaLotusSvg: React.FC<{ className?: string }> = ({ className = 'w-20 h-16' }) => (
  <svg className={`holiday-float-slow ${className}`} viewBox="0 0 100 72" fill="none">
    {/* Nón lá silhouette */}
    <polygon points="50,12 12,52 88,52" fill="#FDE68A" fillOpacity="0.22" stroke="#FACC15" strokeWidth="1.8" />
    <line x1="50" y1="12" x2="32" y2="52" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.1" />
    <line x1="50" y1="12" x2="50" y2="52" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.1" />
    <line x1="50" y1="12" x2="68" y2="52" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.1" />
    <path d="M26 52 C38 64 62 64 74 52" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 2" />
  </svg>
);

const BanhTroiChaySvg: React.FC<{ className?: string }> = ({ className = 'w-16 h-14' }) => (
  <svg className={`holiday-float-slow ${className}`} viewBox="0 0 88 64" fill="none">
    <ellipse cx="44" cy="46" rx="34" ry="11" fill="#0F172A" stroke="#86EFAC" strokeWidth="1.5" />
    <circle cx="33" cy="39" r="8" fill="#F8FAFC" />
    <circle cx="49" cy="41" r="8" fill="#F8FAFC" />
    <circle cx="43" cy="33" r="8" fill="#F8FAFC" />
    <circle cx="33" cy="37" r="1.4" fill="#D97706" />
    <circle cx="49" cy="39" r="1.4" fill="#D97706" />
    <circle cx="43" cy="31" r="1.4" fill="#D97706" />
  </svg>
);

const BambooDoanNgoSvg: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg className={`holiday-sway ${className}`} viewBox="0 0 80 80" fill="none">
    <path d="M18 68 C22 44 36 22 58 10" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M34 34 C46 28 56 30 64 36 C52 40 42 40 34 34 Z" fill="#4ADE80" fillOpacity="0.7" />
    <path d="M26 48 C38 44 48 46 56 52 C44 56 34 54 26 48 Z" fill="#22C55E" fillOpacity="0.7" />
    <polygon points="46,52 64,52 55,68" fill="#15803D" stroke="#FACC15" strokeWidth="1.3" />
  </svg>
);

export const HungKingsTheme: React.FC<HolidayThemeComponentProps> = ({
  holiday,
  animationsEnabled,
}) => {
  const { config, themeColors } = holiday;

  return (
    <>
      <HolidayParticleCanvas
        preset="gold-dust"
        primaryColor={themeColors.primary}
        secondaryColor={themeColors.secondary}
        accentColor={themeColors.accent}
        animationsEnabled={animationsEnabled}
      />

      {config.id === 'hung-kings' && (
        <div className="hidden md:block fixed top-20 right-6 z-20 pointer-events-none opacity-35">
          <DongSonDrumSvg className="w-40 h-40 lg:w-48 lg:h-48" />
        </div>
      )}

      {config.id === 'culture-day' && (
        <div className="hidden md:flex fixed bottom-6 right-7 z-20 pointer-events-none items-center gap-3 opacity-70">
          <NonLaLotusSvg className="w-20 h-16" />
        </div>
      )}

      {config.id === 'cold-food-festival' && (
        <div className="hidden md:block fixed bottom-6 right-7 z-20 pointer-events-none opacity-75">
          <BanhTroiChaySvg className="w-18 h-14" />
        </div>
      )}

      {config.id === 'doan-ngo' && (
        <div className="hidden md:block fixed top-20 right-7 z-20 pointer-events-none opacity-70">
          <BambooDoanNgoSvg className="w-16 h-16" />
        </div>
      )}
    </>
  );
};

export default HungKingsTheme;
