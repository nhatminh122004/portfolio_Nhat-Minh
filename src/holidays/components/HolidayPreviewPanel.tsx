import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  ExternalLink,
  Minimize2,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { HOLIDAY_REGISTRY } from '../config/holidayRegistry.ts';
import type { HolidayId } from '../config/holidayRegistry.ts';
import { getAnnualHolidaySchedule } from '../core/holidayEngine.ts';
import { getVietnameseZodiac } from '../core/zodiac.ts';
import { useHoliday } from '../hooks/useHoliday.ts';
import { useHolidayCountdown } from '../hooks/useHolidayCountdown.ts';
import { pad2 } from '../core/vietnamTime.ts';
import type { Language } from '../../types.ts';

interface HolidayPreviewPanelProps {
  lang: Language;
}

const MIDNIGHT_SIM_PRESETS: ReadonlyArray<{ label: string; targetIso: string; desc: string }> = [
  {
    label: '0h Giao thừa Tết Đinh Mùi (06/02/2027)',
    targetIso: '2027-02-06',
    desc: '29 Tết 23:59:55 → 00:00:00 Mùng 1 Tết (Pháo hoa)',
  },
  {
    label: '0h Ông Táo → Trang trí Tết (31/01/2027)',
    targetIso: '2027-01-31',
    desc: 'Ông Táo 23:59:55 → 00:00:00 Tết Nguyên Đán',
  },
  {
    label: '0h Mở màn Năm Mới 2028 (31/12/2027)',
    targetIso: '2027-12-31',
    desc: 'Mặc định 23:59:55 → 00:00:00 Happy New Year 2028',
  },
  {
    label: '0h Chuyển lễ 30/4 → 1/5 (01/05/2027)',
    targetIso: '2027-05-01',
    desc: '30/4 23:59:55 → 00:00:00 Quốc tế Lao động 1/5',
  },
];

const QUICK_YEARS = [2026, 2027, 2028, 2029, 2030, 2033] as const;

export const HolidayPreviewPanel: React.FC<HolidayPreviewPanelProps> = ({ lang }) => {
  const {
    isAdminRoute,
    isDevPanelOpen,
    setDevPanelOpen,
    isMidnightSimRunning,
    mode,
    setMode,
    vietnamNow,
    lunarNow,
    zodiacNow,
    activeHoliday,
    nextHoliday,
    forcedHoliday,
    previewIsoDate,
    animationsEnabled,
    holidayAudioEnabled,
    setForcedHoliday,
    setPreviewIsoDate,
    simulateMidnightTransition,
    setAnimationsEnabled,
    toggleHolidayAudio,
    resetPreview,
  } = useHoliday();

  const [activeTab, setActiveTab] = useState<'control' | 'schedule'>('control');
  const [scheduleYear, setScheduleYear] = useState<number>(2027);

  const nextCountdown = useHolidayCountdown(
    nextHoliday?.startsAtUtcMs ?? null,
    vietnamNow.timestampMs
  );

  const yearSchedule = useMemo(() => getAnnualHolidaySchedule(scheduleYear), [scheduleYear]);
  const scheduleYearZodiac = useMemo(() => getVietnameseZodiac(scheduleYear), [scheduleYear]);

  // Completely unmounted on public / route — visitors can never access or see controls
  if (!isAdminRoute) return null;

  // When minimized on /nhatminh, show a sleek floating pill in the top-right to re-open anytime
  if (!isDevPanelOpen) {
    return (
      <button
        type="button"
        onClick={() => setDevPanelOpen(true)}
        data-holiday-studio-reopen="true"
        className="fixed top-20 right-4 z-50 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-space-950/95 border border-cyan/50 text-xs font-mono font-bold text-cyan shadow-[0_10px_30px_rgba(0,0,0,0.75)] hover:bg-space-900 transition-all"
      >
        <SlidersHorizontal className="w-3.5 h-3.5" />
        <span>Studio /nhatminh ({activeHoliday ? activeHoliday.config.id : 'default'})</span>
      </button>
    );
  }

  const handleThemeSelect = (value: string) => {
    if (value === 'auto') {
      setForcedHoliday(null);
      setMode('auto');
    } else if (value === 'default') {
      setForcedHoliday('default');
    } else {
      setMode('auto');
      setForcedHoliday(value as HolidayId);
    }
  };

  return (
    <section
      aria-label="Nhất Minh Holiday Control Studio"
      data-holiday-preview-panel="true"
      className="fixed top-20 right-4 z-50 w-[calc(100%-2rem)] max-w-md max-h-[83vh] flex flex-col rounded-2xl bg-space-950/95 backdrop-blur-2xl border border-cyan/45 shadow-[0_24px_70px_rgba(0,0,0,0.88)] text-xs text-slate-200 overflow-hidden"
    >
      {/* Studio Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-space-800 bg-space-900/80">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan" />
          <div>
            <h3 className="font-display font-bold text-sm text-white leading-tight">
              Nhất Minh • Holiday Studio
            </h3>
            <span className="text-[10px] font-mono text-slate-400">
              Trang quản trị riêng `/nhatminh` (Khách ở `/` chỉ xem tự động)
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <a
            href="/"
            title="Xem trang công khai như khách truy cập"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-space-850 hover:bg-space-800 border border-space-700 text-[10px] font-mono text-slate-300 hover:text-white"
          >
            <span>Web `/`</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={() => setDevPanelOpen(false)}
            title="Thu gọn bảng để xem toàn màn hình"
            aria-label="Minimize Control Studio"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-space-800"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 border-b border-space-800 bg-space-900/50 p-1 gap-1">
        <button
          type="button"
          onClick={() => setActiveTab('control')}
          className={`py-1.5 rounded-xl font-mono text-[11px] font-bold transition-colors ${
            activeTab === 'control'
              ? 'bg-cyan text-space-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Điều Khiển & Test 0h
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('schedule')}
          className={`py-1.5 rounded-xl font-mono text-[11px] font-bold transition-colors ${
            activeTab === 'schedule'
              ? 'bg-cyan text-space-950'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Lịch Tự Động 2026–2100
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="p-4 overflow-y-auto space-y-3.5">
        {activeTab === 'control' ? (
          <>
            {/* Live Diagnostics & Clock */}
            <div className="rounded-xl bg-space-900/90 border border-space-800 p-3 space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-cyan" />
                  <span>Giờ VN {isMidnightSimRunning ? '(Mô phỏng 0h)' : '(Thực)'}:</span>
                </span>
                <span className="text-cyan font-bold">
                  {vietnamNow.isoDate} {pad2(vietnamNow.hour)}:{pad2(vietnamNow.minute)}:
                  {pad2(vietnamNow.second)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Âm lịch Việt Nam:</span>
                <span className="text-amber-300 font-semibold">
                  {pad2(lunarNow.day)}/{pad2(lunarNow.month)}
                  {lunarNow.isLeapMonth ? ' (nhuận)' : ''}/{lunarNow.year} • {zodiacNow.canChi} (
                  {zodiacNow.animalVi})
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Chủ đề đang bật:</span>
                <span className="text-white font-semibold text-right">
                  {activeHoliday
                    ? lang === 'vi'
                      ? activeHoliday.config.nameVi
                      : activeHoliday.config.nameEn
                    : 'Mặc định (Default)'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Theme ID:</span>
                <span className="text-emerald-400 font-semibold">
                  {activeHoliday ? activeHoliday.config.id : 'default'}
                </span>
              </div>
              {activeHoliday && (
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Khung tự kích hoạt:</span>
                  <span className="text-slate-200">
                    00:00 {activeHoliday.startIsoDate} → 24:00 {activeHoliday.endIsoDate}
                  </span>
                </div>
              )}
              {nextHoliday && (
                <>
                  <div className="border-t border-space-800 pt-1.5 flex justify-between gap-2">
                    <span className="text-slate-400">Lễ sắp tới:</span>
                    <span className="text-sky-300 text-right">
                      {nextHoliday.config.nameVi} ({nextHoliday.startIsoDate})
                    </span>
                  </div>
                  {nextCountdown && !nextCountdown.isReached && (
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Đếm ngược tới 0h:</span>
                      <span className="text-amber-200">
                        {nextCountdown.days}d {pad2(nextCountdown.hours)}:
                        {pad2(nextCountdown.minutes)}:{pad2(nextCountdown.seconds)}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Dropdown: Force Any of 26 Themes */}
            <div className="space-y-1">
              <label htmlFor="holiday-preview-select" className="block font-mono text-[11px] text-slate-300">
                Chọn đổi thử ngay cả web (26 ngày lễ):
              </label>
              <select
                id="holiday-preview-select"
                value={mode === 'off' ? 'default' : forcedHoliday ?? 'auto'}
                onChange={(e) => handleThemeSelect(e.target.value)}
                className="w-full rounded-xl bg-space-900 border border-space-700 focus:border-cyan px-3 py-2 text-xs text-white outline-none"
              >
                <option value="auto">Tự động theo Ngày / Giờ Việt Nam (Auto)</option>
                <option value="default">Giao diện gốc mặc định (Default)</option>
                {HOLIDAY_REGISTRY.map((h, i) => (
                  <option key={h.id} value={h.id}>
                    {pad2(i + 1)}. {h.nameVi} ({h.id})
                  </option>
                ))}
              </select>
            </div>

            {/* Date Picker */}
            <div className="space-y-1">
              <label htmlFor="holiday-preview-date" className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                <Calendar className="w-3.5 h-3.5 text-cyan" />
                <span>Giả lập ngày bất kỳ (2025 – 2100+):</span>
              </label>
              <input
                id="holiday-preview-date"
                type="date"
                value={previewIsoDate ?? vietnamNow.isoDate}
                onChange={(e) => {
                  setForcedHoliday(null);
                  setMode('auto');
                  setPreviewIsoDate(e.target.value || null);
                }}
                className="w-full rounded-xl bg-space-900 border border-space-700 focus:border-cyan px-3 py-2 text-xs font-mono text-white outline-none"
              />
            </div>

            {/* 1-Click 23:59:55 -> 00:00:00 Midnight Auto-Transition Simulator */}
            <div className="space-y-1.5 pt-1">
              <span className="block font-mono text-[11px] text-amber-300 font-semibold">
                Test tự động cập nhật đúng 00:00 (đếm 5 giây từ 23:59:55):
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {MIDNIGHT_SIM_PRESETS.map((preset) => (
                  <button
                    key={preset.targetIso}
                    type="button"
                    onClick={() => simulateMidnightTransition(preset.targetIso)}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-space-900 hover:bg-space-850 border border-space-800 hover:border-amber-400/50 text-left transition-all group"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold text-white group-hover:text-amber-200">
                        {preset.label}
                      </span>
                      <span className="block text-[10px] font-mono text-slate-400">
                        {preset.desc}
                      </span>
                    </div>
                    <Play className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* TAB 2: MULTI-YEAR AUTOMATIC SCHEDULE EXPLORER (2026 - 2100+) */
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {QUICK_YEARS.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setScheduleYear(yr)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border transition-colors ${
                      scheduleYear === yr
                        ? 'bg-cyan text-space-950 border-cyan'
                        : 'bg-space-900 border-space-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min={2024}
                max={2100}
                value={scheduleYear}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= 1950 && val <= 3000) setScheduleYear(val);
                }}
                aria-label="Chọn năm bất kỳ"
                className="w-20 rounded-lg bg-space-900 border border-space-700 px-2 py-1 font-mono text-xs text-white text-center"
              />
            </div>

            <div className="rounded-xl bg-space-900/90 border border-amber-400/30 px-3 py-2 flex items-center justify-between">
              <span className="font-mono text-[11px] text-slate-300">
                Năm Âm lịch {scheduleYear}:
              </span>
              <span className="font-mono text-xs font-bold text-amber-300">
                Xuân {scheduleYearZodiac.canChi} • Con {scheduleYearZodiac.animalVi} (
                {scheduleYearZodiac.animalEn})
              </span>
            </div>

            <p className="text-[11px] text-slate-400">
               Lịch 26 ngày lễ tự động tính cho năm <strong className="text-white">{scheduleYear}</strong> (bấm vào bất kỳ dòng nào để xem thử giao diện ngày đó):
            </p>

            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              {yearSchedule.map((entry) => (
                <button
                  key={`${entry.config.id}-${entry.anchorIsoDate}`}
                  type="button"
                  onClick={() => {
                    setForcedHoliday(null);
                    setMode('auto');
                    setPreviewIsoDate(entry.anchorIsoDate);
                    setActiveTab('control');
                  }}
                  className="w-full text-left p-2.5 rounded-xl bg-space-900/80 hover:bg-space-850 border border-space-800 hover:border-cyan/40 transition-all flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: entry.config.themeColors.primary }}
                      />
                      <span className="font-semibold text-white text-xs truncate">
                        {entry.config.nameVi}
                      </span>
                    </div>
                    <span className="block text-[10px] text-slate-400 truncate mt-0.5">
                      {entry.greetingVi}
                    </span>
                  </div>
                  <div className="text-right font-mono text-[10px] flex-shrink-0">
                    <span className="block text-cyan font-bold">{entry.anchorIsoDate}</span>
                    <span className="block text-slate-500">
                      {entry.startIsoDate.slice(5)}→{entry.endIsoDate.slice(5)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="px-4 py-2.5 border-t border-space-800 bg-space-900/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAnimationsEnabled(!animationsEnabled)}
            className={`px-2.5 py-1.5 rounded-lg border font-mono text-[10px] transition-colors ${
              animationsEnabled
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                : 'bg-space-900 border-space-700 text-slate-400'
            }`}
          >
            Anim: {animationsEnabled ? 'ON' : 'OFF'}
          </button>

          {!activeHoliday?.config.isSolemn && (
            <button
              type="button"
              onClick={toggleHolidayAudio}
              title="Bật/tắt chuông lễ hội khi thử"
              className={`p-1.5 rounded-lg border transition-colors ${
                holidayAudioEnabled
                  ? 'bg-amber-400/15 border-amber-400/50 text-amber-300'
                  : 'bg-space-900 border-space-700 text-slate-400'
              }`}
            >
              {holidayAudioEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={resetPreview}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan/15 hover:bg-cyan/25 border border-cyan/40 text-cyan font-mono text-[11px] font-semibold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Về Giờ Thực VN</span>
        </button>
      </div>
    </section>
  );
};
