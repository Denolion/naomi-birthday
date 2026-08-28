import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { siteConfig } from '@/config/siteConfig';

export default function BirthdayMessage() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setTyped(siteConfig.celebrant.message);
      setDone(true);
      return;
    }
    let i = 0;
    const text = siteConfig.celebrant.message;
    const interval = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 28);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section id="message" ref={ref} className="relative px-4 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl rounded-3xl border border-white/60 bg-white/70 p-6 shadow-xl shadow-rose-200/40 backdrop-blur sm:p-10"
      >
        <span className="mb-4 inline-block rounded-full bg-rose-100 px-4 py-1.5 text-sm font-semibold text-rose-500">
          A Message For You
        </span>
        <p className="whitespace-pre-line font-serif text-lg leading-relaxed text-rose-700/90 sm:text-xl">
          {typed}
          {!done && <span className="ml-0.5 inline-block h-5 w-0.5 animate-blink bg-rose-400 align-middle" />}
        </p>
        {done && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-right text-rose-400"
          >
            — With love 💕
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
