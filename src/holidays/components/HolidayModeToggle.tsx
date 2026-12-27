import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Bell, BellOff, SlidersHorizontal } from 'lucide-react';
import { useHoliday } from '../hooks/useHoliday.ts';
import { formatLunarDateShort } from '../core/lunarCalendar.ts';
import { playClick, playHover } from '../../utils/soundEffects.ts';
import type { Language } from '../../types.ts';

interface HolidayModeToggleProps {
  lang: Language;
}

export const HolidayModeToggle: React.FC<HolidayModeToggleProps> = ({ lang }) => {
  const {
    isAdminRoute,
    mode,
    setMode,
    activeHoliday,
    nextHoliday,
    lunarNow,
    holidayAudioEnabled,
    toggleHolidayAudio,
    isPreviewActive,
    isDevPanelOpen,
    setDevPanelOpen,
  } = useHoliday();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  // Public visitors on / have zero holiday controls; controls exist exclusively on /nhatminh
  if (!isAdminRoute) return null;

  const isActive = Boolean(activeHoliday);
  const isSolemn = Boolean(activeHoliday?.config.isSolemn);
  const isLocalDevHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        data-holiday-mode-toggle="true"
        onClick={() => {
          playClick();
          setOpen((v) => !v);
        }}
        onMouseEnter={playHover}
        title={
          lang === 'vi'
            ? `Chế độ Lễ hội Việt Nam (${mode === 'auto' ? 'Tự động' : 'Tắt'})`
            : `Vietnamese Holiday Mode (${mode === 'auto' ? 'Auto' : 'Off'})`
        }
        aria-label={
          lang === 'vi' ? 'Chế độ giao diện ngày lễ Việt Nam' : 'Vietnamese Holiday Theme Mode'
        }
        aria-expanded={open}
        className={`p-2 rounded-lg border transition-all duration-200 text-xs flex items-center gap-1.5 ${
          isActive
            ? 'border-amber-400/60 bg-amber-400/15 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.25)]'
            : mode === 'auto'
            ? 'border-cyan/35 bg-space-900/80 text-cyan/90 hover:border-cyan'
            : 'border-space-700 bg-space-900/80 text-slate-500 hover:text-slate-300'
        }`}
      >
        <Sparkles className="w-4 h-4" />
        <span className="hidden xl:inline font-mono text-[10px] uppercase font-bold">
          {isPreviewActive ? 'Preview' : mode === 'auto' ? 'Auto' : 'Off'}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={lang === 'vi' ? 'Cài đặt giao diện ngày lễ' : 'Holiday Theme Settings'}
          className="absolute right-0 mt-2 w-72 rounded-2xl bg-space-950/95 backdrop-blur-2xl border border-cyan/30 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.75)] z-50 space-y-3 text-left animate-fadeIn"
        >
          <div className="flex items-center justify-between border-b border-space-800 pb-2.5">
            <div>
              <span className="text-xs font-display font-bold text-white block">
                {lang === 'vi' ? 'Lễ Hội Việt Nam' : 'VN Holiday Engine'}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {formatLunarDateShort(lunarNow, lang)} • Asia/Ho_Chi_Minh
              </span>
            </div>
            <div className="inline-flex rounded-lg bg-space-900 p-0.5 border border-space-700">
              <button
                type="button"
                onClick={() => setMode('auto')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                  mode === 'auto'
                    ? 'bg-cyan text-space-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Auto
              </button>
              <button
                type="button"
                onClick={() => setMode('off')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                  mode === 'off'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Off
              </button>
            </div>
          </div>

          {/* Current or Upcoming Holiday Summary */}
          <div className="rounded-xl bg-space-900/90 border border-space-800 p-2.5 space-y-1">
            {activeHoliday ? (
              <>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 block">
                  {lang === 'vi' ? 'Đang kích hoạt' : 'Active Theme'}
                </span>
                <span className="text-xs font-semibold text-white block">
                  {lang === 'vi'
                    ? activeHoliday.config.nameVi
                    : activeHoliday.config.nameEn}
                </span>
                <span className="text-[10px] font-mono text-slate-400 block">
                  {activeHoliday.startIsoDate} → {activeHoliday.endIsoDate}
                </span>
              </>
            ) : (
              <>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                  {lang === 'vi' ? 'Giao diện mặc định' : 'Default Portfolio Theme'}
                </span>
                {nextHoliday && (
                  <span className="text-[11px] text-slate-300 block">
                    {lang === 'vi' ? 'Sắp tới: ' : 'Next: '}
                    <strong className="text-cyan">
                      {lang === 'vi' ? nextHoliday.config.nameVi : nextHoliday.config.nameEn}
                    </strong>{' '}
                    ({nextHoliday.startIsoDate})
                  </span>
                )}
              </>
            )}
          </div>

          {/* Optional Holiday Chime Audio Toggle (disabled by default, hidden on solemn days) */}
          {!isSolemn && (
            <button
              type="button"
              onClick={toggleHolidayAudio}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-space-900/70 hover:bg-space-850 border border-space-800 text-xs text-slate-300 transition-colors"
            >
              <span className="flex items-center gap-2">
                {holidayAudioEnabled ? (
                  <Bell className="w-3.5 h-3.5 text-amber-300" />
                ) : (
                  <BellOff className="w-3.5 h-3.5 text-slate-500" />
                )}
                <span>
                  {lang === 'vi' ? 'Âm báo chuông lễ hội' : 'Festive Chime Sound'}
                </span>
              </span>
              <span
                className={`text-[10px] font-mono font-bold ${
                  holidayAudioEnabled ? 'text-amber-300' : 'text-slate-500'
                }`}
              >
                {holidayAudioEnabled ? 'ON' : 'OFF'}
              </span>
            </button>
          )}

          {/* Developer Preview Panel button shown only in localhost dev or when preview mode is active */}
          {(isLocalDevHost || isPreviewActive || isDevPanelOpen) && (
            <button
              type="button"
              onClick={() => {
                setDevPanelOpen(!isDevPanelOpen);
                setOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-cyan/10 hover:bg-cyan/20 border border-cyan/30 text-xs font-mono text-cyan transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {isDevPanelOpen
                  ? lang === 'vi'
                    ? 'Ẩn Holiday Dev Panel'
                    : 'Hide Holiday Dev Panel'
                  : lang === 'vi'
                  ? 'Mở Holiday Preview Panel'
                  : 'Open Holiday Preview Panel'}
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
