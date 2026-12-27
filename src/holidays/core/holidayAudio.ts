import type { HolidayConfig } from '../config/holidayRegistry.ts';

/**
 * Lightweight, zero-asset Web Audio gentle chime player for optional Holiday Mode audio.
 * Strictly disabled by default, never auto-plays without user click, and completely silenced on solemn days.
 */
class HolidayChimeController {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean, activeConfig?: HolidayConfig | null): boolean {
    this.enabled = next;
    if (next && activeConfig && !activeConfig.isSolemn) {
      this.playGentleMotif(activeConfig);
    }
    return this.enabled;
  }

  public playGentleMotif(config?: HolidayConfig | null): void {
    if (!this.enabled || !config || config.isSolemn) return;
    if (typeof window === 'undefined') return;

    const notes = config.optionalAudio?.notesHz ?? [523.25, 659.25, 783.99];
    if (notes.length === 0) return;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx || this.ctx.state === 'closed') {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime;
      notes.slice(0, 5).forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startAt = now + idx * 0.14;
        const duration = 0.45;

        osc.type = config.optionalAudio?.mood === 'peaceful' ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, startAt);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.035, startAt + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startAt);
        osc.stop(startAt + duration + 0.02);
      });
    } catch {
      // Ignore browser audio restrictions gracefully
    }
  }
}

export const holidayAudio = new HolidayChimeController();
