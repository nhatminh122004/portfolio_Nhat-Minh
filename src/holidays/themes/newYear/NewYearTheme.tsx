import React from 'react';
import type { HolidayThemeComponentProps } from '../types.ts';
import { HolidayParticleCanvas } from '../shared/HolidayParticleCanvas.tsx';

export const NewYearTheme: React.FC<HolidayThemeComponentProps> = ({
  holiday,
  animationsEnabled,
}) => {
  const { themeColors, celebrationYear } = holiday;

  return (
    <>
      <HolidayParticleCanvas
        preset="fireworks"
        primaryColor={themeColors.primary}
        secondaryColor={themeColors.secondary}
        accentColor={themeColors.accent}
        animationsEnabled={animationsEnabled}
      />

      {/* Top-right Cyber Year Watermark & Digital Starburst */}
      <div className="hidden sm:flex fixed top-20 right-6 z-20 pointer-events-none flex-col items-end opacity-35 select-none">
        <div className="holiday-float-slow flex items-center gap-2">
          <svg className="w-10 h-10 text-amber-300" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 4L36.5 27.5L60 32L36.5 36.5L32 60L27.5 36.5L4 32L27.5 27.5L32 4Z"
              fill="url(#nyStar)"
              stroke="#38BDF8"
              strokeWidth="1.2"
            />
            <circle cx="32" cy="32" r="18" stroke="#FACC15" strokeWidth="0.8" strokeDasharray="3 3" />
            <defs>
              <linearGradient id="nyStar" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FACC15" />
                <stop offset="1" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
          </svg>
          <span className="font-display font-black text-4xl md:text-5xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-amber-200 to-cyan drop-shadow-[0_0_18px_rgba(56,189,248,0.45)]">
            {celebrationYear}
          </span>
        </div>
      </div>
    </>
  );
};

export default NewYearTheme;
