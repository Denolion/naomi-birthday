import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Burst {
  id: number;
  x: number;
  y: number;
}

let burstId = 0;

export function useHeartBurst() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  const trigger = (x: number, y: number) => {
    const id = ++burstId;
    setBursts((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 1200);
  };

  return { bursts, trigger };
}

export function HeartBursts({ bursts }: { bursts: Burst[] }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[65] overflow-hidden">
      <AnimatePresence>
        {bursts.map((b) => (
          <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const dist = 50 + Math.random() * 30;
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                  animate={{
                    opacity: 0,
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    scale: 1.2,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="absolute text-lg"
                >
                  {i % 2 === 0 ? '❤️' : '💕'}
                </motion.span>
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function useClickBurst() {
  const { bursts, trigger } = useHeartBurst();
  const onClick = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    trigger(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };
  return { bursts, onClick };
}
