import React from 'react';
import type { HolidayThemeComponentProps } from '../types.ts';
import { HolidayParticleCanvas } from '../shared/HolidayParticleCanvas.tsx';

const StarLanternSvg: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg className={`holiday-sway ${className}`} viewBox="0 0 96 112" fill="none">
    <line x1="48" y1="0" x2="48" y2="14" stroke="#FACC15" strokeWidth="1.8" />
    <circle cx="48" cy="50" r="31" stroke="#FBBF24" strokeWidth="2.2" fill="#78350F" fillOpacity="0.22" />
    <polygon
      points="48,17 55.6,39.5 79.4,39.5 60.1,53.5 67.4,76.2 48,62.2 28.6,76.2 35.9,53.5 16.6,39.5 40.4,39.5"
      fill="url(#starLanternGrad)"
      stroke="#FEF08A"
      strokeWidth="1.4"
    />
    <circle cx="48" cy="50" r="7" fill="#FEF08A" fillOpacity="0.7" />
    <line x1="44" y1="81" x2="42" y2="106" stroke="#EF4444" strokeWidth="1.8" />
    <line x1="48" y1="81" x2="48" y2="110" stroke="#FACC15" strokeWidth="2" />
    <line x1="52" y1="81" x2="54" y2="106" stroke="#EF4444" strokeWidth="1.8" />
    <defs>
      <linearGradient id="starLanternGrad" x1="17" y1="17" x2="79" y2="76" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EF4444" />
        <stop offset="0.5" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#DC2626" />
      </linearGradient>
    </defs>
  </svg>
);

const HarvestMoonAndRabbitSvg: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={`holiday-float-slow ${className}`} viewBox="0 0 120 120" fill="none">
    <circle cx="60" cy="60" r="46" fill="url(#harvestMoon)" />
    {/* Subtle banyan tree & Jade Rabbit / Chú Cuội silhouette */}
    <path
      d="M36 86 C40 70 46 62 46 52 C38 50 34 42 40 36 C46 30 58 32 62 40 C68 38 74 44 70 50 C64 54 56 54 53 62 C52 72 56 80 62 88 Z"
      fill="#92400E"
      fillOpacity="0.24"
    />
    {/* Jade Rabbit silhouette */}
    <ellipse cx="74" cy="74" rx="8" ry="6" fill="#FFFBEB" fillOpacity="0.82" />
    <circle cx="80" cy="69" r="4" fill="#FFFBEB" fillOpacity="0.88" />
    <ellipse cx="78" cy="62" rx="1.6" ry="4.5" transform="rotate(-15 78 62)" fill="#FFFBEB" fillOpacity="0.88" />
    <ellipse cx="82" cy="62" rx="1.6" ry="4.5" transform="rotate(10 82 62)" fill="#FFFBEB" fillOpacity="0.88" />
    {/* Passing evening cloud */}
    <path
      d="M16 78 C26 72 40 73 50 78 C60 82 78 82 96 76"
      stroke="#FEF3C7"
      strokeOpacity="0.55"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <defs>
      <radialGradient id="harvestMoon" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(52 48) scale(52)">
        <stop stopColor="#FFFBEB" />
        <stop offset="0.55" stopColor="#FDE047" />
        <stop offset="1" stopColor="#F59E0B" />
      </radialGradient>
    </defs>
  </svg>
);

const MooncakeSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="24" fill="#B45309" stroke="#FBBF24" strokeWidth="2" />
    <circle cx="32" cy="32" r="18" stroke="#FDE68A" strokeWidth="1.2" strokeDasharray="3 2" />
    <rect x="24" y="24" width="16" height="16" rx="3" stroke="#FEF08A" strokeWidth="1.4" />
    <circle cx="32" cy="32" r="3" fill="#FDE047" />
  </svg>
);

export const MidAutumnTheme: React.FC<HolidayThemeComponentProps> = ({
  holiday,
  animationsEnabled,
}) => {
  const { themeColors } = holiday;

  return (
    <>
      <HolidayParticleCanvas
        preset="lantern-sparks"
        primaryColor={themeColors.primary}
        secondaryColor={themeColors.secondary}
        accentColor={themeColors.accent}
        animationsEnabled={animationsEnabled}
      />

      {/* Top-right Glowing Full Moon & Star Lantern */}
      <div className="hidden md:flex fixed top-16 right-6 z-20 pointer-events-none items-start gap-2 opacity-85">
        <StarLanternSvg className="w-14 h-18" />
        <HarvestMoonAndRabbitSvg className="w-24 h-24 mt-2 drop-shadow-[0_0_32px_rgba(251,191,36,0.45)]" />
      </div>

      {/* Bottom-left Mooncake & Đoàn Viên badge */}
      <div className="hidden lg:flex fixed bottom-5 left-5 z-20 pointer-events-none items-center gap-2.5 opacity-70">
        <MooncakeSvg className="w-11 h-11" />
        <span className="px-2.5 py-1 rounded-lg bg-indigo-950/80 border border-amber-400/40 text-[11px] font-mono text-amber-200">
          Trăng Rằm Đoàn Viên
        </span>
      </div>
    </>
  );
};

export default MidAutumnTheme;
