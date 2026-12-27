import React, { useEffect, useRef } from 'react';

export type ParticlePreset =
  | 'fireworks'
  | 'blossoms'
  | 'gold-dust'
  | 'hearts'
  | 'petals'
  | 'snow'
  | 'lantern-sparks'
  | 'solemn-candles'
  | 'tech-sparks';

interface HolidayParticleCanvasProps {
  preset: ParticlePreset;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  animationsEnabled: boolean;
  isSolemn?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  color: string;
  kind: number;
}

interface FireworkSpark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

export const HolidayParticleCanvas: React.FC<HolidayParticleCanvasProps> = ({
  preset,
  primaryColor,
  secondaryColor,
  accentColor,
  animationsEnabled,
  isSolemn = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!animationsEnabled) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const effectivePreset: ParticlePreset = isSolemn ? 'solemn-candles' : preset;
    const palette =
      effectivePreset === 'snow'
        ? ['#FFFFFF', '#E0F2FE', '#7DD3FC', '#BBF7D0']
        : [primaryColor, secondaryColor, accentColor];

    const baseCount = isSolemn
      ? isMobile
        ? 12
        : 20
      : effectivePreset === 'snow'
      ? isMobile
        ? 28
        : 62
      : effectivePreset === 'blossoms'
      ? isMobile
        ? 22
        : 46
      : isMobile
      ? 18
      : 38;

    const makeParticle = (initialRandomY: boolean): Particle => {
      const rising =
        effectivePreset === 'gold-dust' ||
        effectivePreset === 'hearts' ||
        effectivePreset === 'lantern-sparks' ||
        effectivePreset === 'solemn-candles';

      return {
        x: Math.random() * width,
        y: initialRandomY ? Math.random() * height : rising ? height + 20 : -20,
        vx: (Math.random() - 0.5) * (isSolemn ? 0.22 : 0.75),
        vy: rising
          ? -(0.32 + Math.random() * (isSolemn ? 0.28 : 0.72))
          : 0.6 + Math.random() * 1.15,
        size:
          effectivePreset === 'blossoms' || effectivePreset === 'petals'
            ? 6.5 + Math.random() * 5.5
            : effectivePreset === 'hearts'
            ? 6 + Math.random() * 5
            : effectivePreset === 'snow'
            ? 3 + Math.random() * 5.5
            : effectivePreset === 'lantern-sparks'
            ? 5 + Math.random() * 5
            : 2.2 + Math.random() * 3.2,
        alpha: isSolemn ? 0.25 + Math.random() * 0.35 : 0.48 + Math.random() * 0.45,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        color: palette[Math.floor(Math.random() * palette.length)],
        kind: Math.floor(Math.random() * 3),
      };
    };

    const particles: Particle[] = Array.from({ length: baseCount }, () => makeParticle(true));
    const sparks: FireworkSpark[] = [];
    let lastBurstMs = 0;

    const spawnFireworkBurst = (nowMs: number) => {
      if (isSolemn || effectivePreset !== 'fireworks') return;
      const interval = isMobile ? 2800 : 1850;
      if (nowMs - lastBurstMs < interval) return;
      lastBurstMs = nowMs;

      const cx = width * (0.12 + Math.random() * 0.76);
      const cy = height * (0.1 + Math.random() * 0.38);
      const sparkCount = isMobile ? 20 : 34;
      const burstColor = palette[Math.floor(Math.random() * palette.length)];

      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.14;
        const speed = 1.4 + Math.random() * 2.6;
        sparks.push({
          x: cx,
          y: cy,
          prevX: cx,
          prevY: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          color: i % 4 === 0 ? '#FFFFFF' : burstColor,
          size: 1.8 + Math.random() * 1.6,
        });
      }
    };

    const drawHeart = (x: number, y: number, s: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s * 0.55, y, x - s * 0.55, y + s * 0.32);
      ctx.bezierCurveTo(x - s * 0.55, y + s * 0.65, x, y + s * 0.9, x, y + s * 1.1);
      ctx.bezierCurveTo(x, y + s * 0.9, x + s * 0.55, y + s * 0.65, x + s * 0.55, y + s * 0.32);
      ctx.bezierCurveTo(x + s * 0.55, y, x, y, x, y + s * 0.3);
      ctx.closePath();
      ctx.fill();
    };

    const drawBlossom = (s: number, kind: number) => {
      if (kind === 0) {
        // Full 5-petal Mai / Đào flower with pistil center
        for (let i = 0; i < 5; i++) {
          const a = (i * Math.PI * 2) / 5;
          ctx.beginPath();
          ctx.ellipse(
            Math.cos(a) * s * 0.48,
            Math.sin(a) * s * 0.48,
            s * 0.42,
            s * 0.27,
            a,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.18, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Single drifting blossom petal
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 0.68, s * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSnowflakeCrystal = (s: number, kind: number) => {
      if (kind === 0 && s > 4.5) {
        // Crisp 6-branch vector ice snowflake
        ctx.lineWidth = 1.25;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const ex = Math.cos(a) * s;
          const ey = Math.sin(a) * s;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(ex, ey);
          // tiny side barbs
          const bx = Math.cos(a) * s * 0.6;
          const by = Math.sin(a) * s * 0.6;
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(a + 0.6) * s * 0.32, by + Math.sin(a + 0.6) * s * 0.32);
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(a - 0.6) * s * 0.32, by + Math.sin(a - 0.6) * s * 0.32);
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.52, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFloatingMiniLantern = (s: number) => {
      // Glowing miniature sky lantern
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.roundRect(-s * 0.55, -s * 0.7, s * 1.1, s * 1.4, s * 0.3);
      ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(0, s * 0.25, s * 0.28, 0, Math.PI * 2);
      ctx.fill();
    };

    let rafId: number | null = null;

    const render = (nowMs: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(nowMs * 0.0012 + i) * 0.24;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 28 || p.y < -28 || p.x < -28 || p.x > width + 28) {
          particles[i] = makeParticle(false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        if (effectivePreset === 'hearts') {
          drawHeart(p.x, p.y, p.size);
        } else if (effectivePreset === 'blossoms' || effectivePreset === 'petals') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          drawBlossom(p.size, p.kind);
        } else if (effectivePreset === 'snow') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          drawSnowflakeCrystal(p.size, p.kind);
        } else if (effectivePreset === 'lantern-sparks' && p.kind === 0) {
          ctx.translate(p.x, p.y);
          drawFloatingMiniLantern(p.size);
        } else if (effectivePreset === 'tech-sparks') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.lineWidth = 1.2;
          ctx.strokeRect(-p.size, -p.size, p.size * 2, p.size * 2);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (effectivePreset === 'fireworks' && !isSolemn) {
        spawnFireworkBurst(nowMs);
        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.prevX = sp.x;
          sp.prevY = sp.y;
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.032;
          sp.vx *= 0.985;
          sp.alpha -= 0.013;

          if (sp.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.strokeStyle = sp.color;
          ctx.fillStyle = sp.color;
          ctx.lineWidth = sp.size;
          ctx.beginPath();
          ctx.moveTo(sp.prevX, sp.prevY);
          ctx.lineTo(sp.x, sp.y);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    startLoop();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [preset, primaryColor, secondaryColor, accentColor, animationsEnabled, isSolemn]);

  if (!animationsEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
