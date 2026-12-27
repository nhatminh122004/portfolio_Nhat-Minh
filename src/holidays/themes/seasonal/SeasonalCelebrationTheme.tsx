import React from 'react';
import type { HolidayThemeComponentProps } from '../types.ts';
import { HolidayParticleCanvas } from '../shared/HolidayParticleCanvas.tsx';
import type { ParticlePreset } from '../shared/HolidayParticleCanvas.tsx';

export const SeasonalCelebrationTheme: React.FC<HolidayThemeComponentProps> = ({
  holiday,
  animationsEnabled,
}) => {
  const { config, themeColors } = holiday;

  const presetMap: Partial<Record<string, ParticlePreset>> = {
    christmas: 'snow',
    valentine: 'hearts',
    'family-day': 'hearts',
    'womens-day': 'petals',
    'vietnamese-womens-day': 'petals',
    'teachers-day': 'gold-dust',
    'doctors-day': 'tech-sparks',
    'youth-day': 'tech-sparks',
    'labor-day': 'tech-sparks',
    'childrens-day': 'tech-sparks',
  };

  const preset: ParticlePreset = presetMap[config.id] ?? 'gold-dust';

  return (
    <>
      <HolidayParticleCanvas
        preset={preset}
        primaryColor={themeColors.primary}
        secondaryColor={themeColors.secondary}
        accentColor={themeColors.accent}
        animationsEnabled={animationsEnabled}
      />

      {/* Cyber Christmas LED garland & Neon Pine Tree */}
      {config.id === 'christmas' && (
        <>
          <div className="hidden sm:flex fixed top-[60px] left-0 right-0 z-20 pointer-events-none justify-around px-8 opacity-75">
            {Array.from({ length: 14 }, (_, idx) => {
              const colors = ['#22C55E', '#EF4444', '#38BDF8', '#FACC15'];
              const c = colors[idx % colors.length];
              return (
                <span
                  key={idx}
                  className="w-2 h-2.5 rounded-full"
                  style={{
                    backgroundColor: c,
                    boxShadow: `0 0 10px ${c}`,
                  }}
                />
              );
            })}
          </div>
          <div className="hidden md:block fixed bottom-5 right-6 z-20 pointer-events-none opacity-75">
            <svg className="holiday-float-slow w-20 h-24" viewBox="0 0 88 108" fill="none">
              <polygon points="44,6 47,14 55,14 49,19 51,27 44,22 37,27 39,19 33,14 41,14" fill="#FACC15" />
              <polygon points="44,22 18,54 70,54" fill="#15803D" fillOpacity="0.65" stroke="#38BDF8" strokeWidth="1.4" />
              <polygon points="44,40 12,78 76,78" fill="#166534" fillOpacity="0.7" stroke="#22C55E" strokeWidth="1.4" />
              <rect x="38" y="78" width="12" height="14" rx="2" fill="#78350F" />
              {/* Cyber Gift Box */}
              <rect x="58" y="80" width="16" height="14" rx="2" fill="#DC2626" stroke="#FACC15" strokeWidth="1.2" />
              <line x1="66" y1="80" x2="66" y2="94" stroke="#FACC15" strokeWidth="1.5" />
            </svg>
          </div>
        </>
      )}

      {/* Vietnamese Doctors' Day (27/2): Medical Cross & ECG Heartbeat */}
      {config.id === 'doctors-day' && (
        <div className="hidden md:flex fixed bottom-6 right-6 z-20 pointer-events-none items-center gap-3 opacity-80">
          <svg className="w-36 h-12" viewBox="0 0 160 48" fill="none">
            <path
              className="holiday-ecg-line"
              d="M4 26 H42 L50 12 L58 38 L66 6 L74 34 L82 26 H156"
              stroke="#14B8A6"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="w-10 h-10 rounded-xl bg-teal-950/85 border border-teal-400/50 flex items-center justify-center shadow-[0_0_16px_rgba(20,184,166,0.35)]">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path d="M9 3H15V9H21V15H15V21H9V15H3V9H9V3Z" fill="#2DD4BF" />
            </svg>
          </div>
        </div>
      )}

      {/* International Labor Day (1/5): Animated Precision Gears */}
      {config.id === 'labor-day' && (
        <div className="hidden md:flex fixed bottom-6 right-6 z-20 pointer-events-none items-center opacity-55">
          <svg className="holiday-spin-gear w-16 h-16 text-blue-400" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="16" stroke="currentColor" strokeWidth="4" />
            <circle cx="32" cy="32" r="7" stroke="#F59E0B" strokeWidth="2.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="29"
                y="6"
                width="6"
                height="8"
                rx="1.5"
                fill="currentColor"
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
          </svg>
          <svg className="holiday-spin-gear-rev w-11 h-11 -ml-2 mt-6 text-amber-400" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="15" stroke="currentColor" strokeWidth="4" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <rect
                key={deg}
                x="29"
                y="6"
                width="6"
                height="8"
                rx="1.5"
                fill="currentColor"
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
          </svg>
        </div>
      )}

      {/* Vietnamese Teachers' Day (20/11): Open Book, Graduation Cap & Flower */}
      {config.id === 'teachers-day' && (
        <div className="hidden md:block fixed bottom-6 right-6 z-20 pointer-events-none opacity-75">
          <svg className="holiday-float-slow w-24 h-18" viewBox="0 0 110 80" fill="none">
            {/* Graduation cap */}
            <polygon points="55,8 25,22 55,36 85,22" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.6" />
            <line x1="82" y1="23" x2="82" y2="40" stroke="#FACC15" strokeWidth="1.6" />
            {/* Open book */}
            <path d="M22 46 C36 42 48 45 55 50 C62 45 74 42 88 46 V68 C74 64 62 67 55 72 C48 67 36 64 22 68 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
            <line x1="55" y1="50" x2="55" y2="72" stroke="#F59E0B" strokeWidth="1.4" />
          </svg>
        </div>
      )}

      {/* Children's Day (1/6): Floating Balloons & Stars */}
      {config.id === 'childrens-day' && (
        <div className="hidden md:block fixed bottom-6 right-7 z-20 pointer-events-none opacity-75">
          <svg className="holiday-float-slow w-20 h-24" viewBox="0 0 88 104" fill="none">
            <ellipse cx="28" cy="34" rx="15" ry="19" fill="#38BDF8" fillOpacity="0.75" />
            <ellipse cx="56" cy="28" rx="15" ry="19" fill="#F472B6" fillOpacity="0.75" />
            <ellipse cx="44" cy="44" rx="14" ry="18" fill="#FBBF24" fillOpacity="0.8" />
            <path d="M28 53 Q36 74 42 96" stroke="#E2E8F0" strokeOpacity="0.6" strokeWidth="1.2" />
            <path d="M56 47 Q48 72 44 96" stroke="#E2E8F0" strokeOpacity="0.6" strokeWidth="1.2" />
            <path d="M44 62 L43 96" stroke="#E2E8F0" strokeOpacity="0.6" strokeWidth="1.2" />
          </svg>
        </div>
      )}

      {/* Youth Day (26/3), Women's Days (8/3, 20/10), Valentine (14/2), Family Day (28/6) corner emblem */}
      {(config.id === 'womens-day' || config.id === 'vietnamese-womens-day') && (
        <div className="hidden md:block fixed bottom-6 right-7 z-20 pointer-events-none opacity-75">
          <svg className="holiday-float-slow w-20 h-16" viewBox="0 0 96 76" fill="none">
            <path d="M48 14 C41 28 41 44 48 56 C55 44 55 28 48 14 Z" fill="#F472B6" stroke="#FDE68A" strokeWidth="1.1" />
            <path d="M48 56 C33 46 28 32 33 19 C40 28 45 40 48 56 Z" fill="#EC4899" fillOpacity="0.85" />
            <path d="M48 56 C63 46 68 32 63 19 C56 28 51 40 48 56 Z" fill="#EC4899" fillOpacity="0.85" />
            <path d="M24 62 Q48 52 72 62" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      )}

      {(config.id === 'valentine' || config.id === 'family-day') && (
        <div className="hidden md:block fixed bottom-6 right-7 z-20 pointer-events-none opacity-75">
          <svg className="holiday-float-slow w-16 h-16" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 54 C32 54 10 39 10 23 C10 15.5 16 10 23 10 C27.4 10 30.6 12.4 32 15.5 C33.4 12.4 36.6 10 41 10 C48 10 54 15.5 54 23 C54 39 32 54 32 54 Z"
              fill={themeColors.primary}
              fillOpacity="0.65"
              stroke={themeColors.accent}
              strokeWidth="1.6"
            />
          </svg>
        </div>
      )}

      {config.id === 'youth-day' && (
        <div className="hidden md:block fixed bottom-6 right-7 z-20 pointer-events-none opacity-75">
          <svg className="holiday-float-slow w-16 h-16" viewBox="0 0 64 64" fill="none">
            <polygon points="32,6 58,24 48,54 16,54 6,24" stroke="#0EA5E9" strokeWidth="1.6" fill="#0EA5E9" fillOpacity="0.14" />
            <polygon points="32,14 35,25 47,25 37,32 41,44 32,37 23,44 27,32 17,25 29,25" fill="#10B981" />
          </svg>
        </div>
      )}
    </>
  );
};

export default SeasonalCelebrationTheme;
