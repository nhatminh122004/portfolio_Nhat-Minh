import React from 'react';
import { Timer } from 'lucide-react';
import { useHolidayCountdown } from '../hooks/useHolidayCountdown.ts';
import { pad2 } from '../core/vietnamTime.ts';
import type { Language } from '../../types.ts';

interface HolidayCountdownProps {
  targetUtcMs: number;
  simulatedNowBaseMs?: number;
  labelVi: string;
  labelEn: string;
  lang: Language;
  accentColor: string;
}

export const HolidayCountdown: React.FC<HolidayCountdownProps> = ({
  targetUtcMs,
  simulatedNowBaseMs,
  labelVi,
  labelEn,
  lang,
  accentColor,
}) => {
  const countdown = useHolidayCountdown(targetUtcMs, simulatedNowBaseMs);
  if (!countdown || countdown.isReached) return null;

  return (
    <div
      className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-space-950/75 border text-[11px] font-mono text-slate-100"
      style={{ borderColor: accentColor }}
    >
      <Timer className="w-3.5 h-3.5 flex-shrink-0" style={{ color: accentColor }} />
      <span className="text-slate-300">{lang === 'vi' ? labelVi : labelEn}:</span>
      <span className="font-bold tracking-wider" style={{ color: accentColor }}>
        {countdown.days > 0 ? `${countdown.days}d ` : ''}
        {pad2(countdown.hours)}:{pad2(countdown.minutes)}:{pad2(countdown.seconds)}
      </span>
    </div>
  );
};
