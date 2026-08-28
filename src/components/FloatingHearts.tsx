import { useEffect, useMemo, useState } from 'react';

interface Particle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  emoji: string;
  drift: number;
}

const EMOJIS = ['❤️', '💕', '💖', '💗', '💓', '💞', '🌸', '✨'];

export default function FloatingHearts() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const particles = useMemo<Particle[]>(() => {
    const count = reducedMotion ? 8 : 22;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 14 + Math.random() * 22,
      duration: 12 + Math.random() * 14,
      delay: Math.random() * 12,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      drift: (Math.random() - 0.5) * 60,
    }));
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Slow-moving pink gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50" />
      <div className="absolute inset-0 opacity-60 animate-gradient-shift bg-[linear-gradient(120deg,rgba(255,182,193,0.15),rgba(255,192,203,0.1),rgba(244,114,182,0.12))] bg-[length:300%_300%]" />

      {/* Floating particles */}
      {!reducedMotion &&
        particles.map((p) => (
          <span
            key={p.id}
            className="absolute bottom-[-10%] will-change-transform animate-float-up"
            style={{
              left: `${p.left}%`,
              fontSize: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              ['--drift' as string]: `${p.drift}px`,
            }}
          >
            {p.emoji}
          </span>
        ))}

      {/* Static subtle particles when reduced motion */}
      {reducedMotion &&
        particles.map((p) => (
          <span
            key={p.id}
            className="absolute opacity-30"
            style={{ left: `${p.left}%`, top: `${(p.id * 37) % 90}%`, fontSize: `${p.size}px` }}
          >
            {p.emoji}
          </span>
        ))}
    </div>
  );
}
