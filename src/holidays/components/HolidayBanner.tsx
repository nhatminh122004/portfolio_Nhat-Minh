import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, RefreshCw, X } from 'lucide-react';
import { useHoliday } from '../hooks/useHoliday.ts';
import { HolidayCountdown } from './HolidayCountdown.tsx';
import { VIETNAMESE_TET_GREETINGS } from '../config/holidayRegistry.ts';
import { holidayAudio } from '../core/holidayAudio.ts';
import type { Language } from '../../types.ts';

interface HolidayBannerProps {
  lang: Language;
}

export const HolidayBanner: React.FC<HolidayBannerProps> = ({ lang }) => {
  const { activeHoliday, vietnamNow, animationsEnabled, isAdminRoute } = useHoliday();
  const [dismissedForId, setDismissedForId] = useState<string | null>(null);
  const [luckyModalOpen, setLuckyModalOpen] = useState(false);
  const [wishIndex, setWishIndex] = useState<number>(0);

  useEffect(() => {
    setLuckyModalOpen(false);
  }, [activeHoliday?.config.id]);

  if (!activeHoliday) return null;

  const { config } = activeHoliday;
  const instanceKey = `${config.id}-${activeHoliday.celebrationYear}`;
  if (dismissedForId === instanceKey) return null;

  const isSolemn = Boolean(config.isSolemn);
  const isNationalFlagHoliday =
    config.id === 'reunification-day' || config.id === 'national-day';

  const showMidnightCountdown =
    Boolean(config.hasCountdown) &&
    vietnamNow.timestampMs < activeHoliday.anchorMidnightUtcMs;

  const triggerCelebrationConfetti = () => {
    if (isSolemn || !animationsEnabled) return;
    holidayAudio.playGentleMotif(config);
    try {
      void confetti({
        particleCount: 48,
        spread: 68,
        origin: { y: 0.78 },
        colors: [
          config.themeColors.primary,
          config.themeColors.secondary,
          config.themeColors.accent,
        ],
      });
    } catch {
      // Ignore optional confetti failure
    }
  };

  const handleOpenLuckyEnvelope = () => {
    const randomIdx = Math.floor(Math.random() * VIETNAMESE_TET_GREETINGS.length);
    setWishIndex(randomIdx);
    setLuckyModalOpen(true);
    triggerCelebrationConfetti();
  };

  const handleNextWish = () => {
    setWishIndex((prev) => (prev + 1) % VIETNAMESE_TET_GREETINGS.length);
    holidayAudio.playGentleMotif(config);
  };

  const primaryGreeting = lang === 'vi' ? activeHoliday.greetingVi : activeHoliday.greetingEn;
  const secondarySubtitle = lang === 'vi' ? activeHoliday.subtitleVi : activeHoliday.subtitleEn;

  return (
    <>
      <aside
        aria-label={lang === 'vi' ? 'Thông điệp ngày lễ Việt Nam' : 'Vietnamese Holiday Greeting'}
        data-holiday-banner={config.id}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl border backdrop-blur-xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_18px_48px_rgba(0,0,0,0.65)] transition-all duration-300"
        style={{
          background: config.themeColors.bannerGradient,
          borderColor: config.themeColors.badgeBorder,
        }}
      >
        <div className="flex items-start sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            {/* Cultural / National Emblem */}
            {isNationalFlagHoliday ? (
              <svg
                className="w-9 h-6 rounded shadow flex-shrink-0 mt-0.5 sm:mt-0"
                viewBox="0 0 90 60"
                fill="none"
                aria-hidden="true"
              >
                <rect width="90" height="60" rx="4" fill="#DA251D" />
                <polygon
                  points="45,12 49.04,24.43 62.12,24.43 51.54,32.12 55.58,44.57 45,36.88 34.42,44.57 38.46,32.12 27.88,24.43 40.96,24.43"
                  fill="#FFFF00"
                />
              </svg>
            ) : isSolemn ? (
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 border"
                style={{
                  backgroundColor: config.themeColors.badgeBg,
                  borderColor: config.themeColors.badgeBorder,
                }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 4C10 8 10 13 12 17C14 13 14 8 12 4Z"
                    fill="#F5F0E6"
                  />
                  <path
                    d="M12 17C8 14 6.5 10 8 6.5C10 9 11 13 12 17Z"
                    fill="#D6C7B2"
                  />
                  <path
                    d="M12 17C16 14 17.5 10 16 6.5C14 9 13 13 12 17Z"
                    fill="#D6C7B2"
                  />
                </svg>
              </div>
            ) : (
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 border"
                style={{
                  backgroundColor: config.themeColors.badgeBg,
                  borderColor: config.themeColors.badgeBorder,
                  color: config.themeColors.secondary,
                }}
              >
                <Sparkles className="w-4 h-4" />
              </div>
            )}

            <div className="min-w-0">
              <p className="font-display font-bold text-xs sm:text-sm text-white leading-snug">
                {primaryGreeting}
              </p>
              <p className="text-[11px] sm:text-xs text-slate-200/85 leading-relaxed mt-0.5 line-clamp-2">
                {secondarySubtitle}
              </p>

              {showMidnightCountdown && (
                <div className="mt-2">
                  <HolidayCountdown
                    targetUtcMs={activeHoliday.anchorMidnightUtcMs}
                    simulatedNowBaseMs={vietnamNow.timestampMs}
                    labelVi={
                      config.id === 'lunar-new-year' ? 'Đếm ngược Giao thừa' : 'Đếm ngược Năm mới'
                    }
                    labelEn={
                      config.id === 'lunar-new-year'
                        ? 'Lunar New Year Countdown'
                        : 'New Year Countdown'
                    }
                    lang={lang}
                    accentColor={config.themeColors.secondary}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Interactive Lucky Money Envelope on Tết Nguyên Đán */}
            {config.hasInteractiveLuckyMoney && !isSolemn && (
              <button
                type="button"
                onClick={handleOpenLuckyEnvelope}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 text-red-950 font-mono text-[11px] font-bold shadow hover:brightness-105 transition-all"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Hái Lộc' : 'Lucky Gift'}</span>
              </button>
            )}

            {/* Festive Sparkle burst on New Year & National Day (never on solemn days) */}
            {(config.id === 'new-year' || config.id === 'national-day') && !isSolemn && (
              <button
                type="button"
                onClick={() => void triggerCelebrationConfetti()}
                title={lang === 'vi' ? 'Bắn pháo hoa chúc mừng' : 'Celebrate'}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            )}

            {isAdminRoute && (
              <button
                type="button"
                onClick={() => setDismissedForId(instanceKey)}
                aria-label={lang === 'vi' ? 'Ẩn thông điệp lễ' : 'Dismiss holiday greeting'}
                className="p-1.5 rounded-lg text-slate-300/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Interactive Vietnamese Lucky Money (Lì xì) Modal */}
      {luckyModalOpen && config.hasInteractiveLuckyMoney && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'vi' ? 'Phong bao lì xì đầu xuân' : 'Lunar New Year Lucky Envelope'}
        >
          <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-b from-red-800 via-red-900 to-red-950 border-2 border-amber-400/80 p-6 text-center shadow-[0_0_60px_rgba(239,68,68,0.45)]">
            <button
              type="button"
              onClick={() => setLuckyModalOpen(false)}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-red-950/70 text-amber-200 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-300 flex items-center justify-center mb-3 shadow-[0_0_24px_rgba(250,204,21,0.35)]">
              <span className="font-display font-black text-xl text-amber-300">LỘC</span>
            </div>

            <span className="inline-block px-3 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/50 text-[11px] font-mono text-amber-200 mb-2">
              Xuân {activeHoliday.zodiac.canChi} •{' '}
              {lang === 'vi'
                ? `Năm Con ${activeHoliday.zodiac.animalVi}`
                : `Year of the ${activeHoliday.zodiac.animalEn}`}
            </span>

            <h3 className="font-display font-extrabold text-xl text-amber-300 mb-3">
              {lang === 'vi' ? 'Lộc Xuân May Mắn Đầu Năm' : 'Lunar New Year Blessing'}
            </h3>

            <p className="text-sm sm:text-base text-amber-50 font-medium leading-relaxed bg-red-950/60 border border-amber-400/30 rounded-2xl p-4 mb-4">
              “{VIETNAMESE_TET_GREETINGS[wishIndex][lang]}”
            </p>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleNextWish}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-red-950 font-mono text-xs font-bold hover:bg-amber-300 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Rút lời chúc khác' : 'Another Blessing'}</span>
              </button>
              <button
                type="button"
                onClick={() => setLuckyModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-red-950/80 border border-amber-400/40 text-amber-100 font-mono text-xs hover:bg-red-900/80 transition-colors"
              >
                {lang === 'vi' ? 'Đóng' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
