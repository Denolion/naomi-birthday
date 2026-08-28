import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cake, Calendar, Clock } from 'lucide-react';
import { useBirthday } from '@/hooks/useBirthday';

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 text-2xl font-bold text-white shadow-lg shadow-rose-300/40 sm:h-20 sm:w-20 sm:text-3xl">
        {String(value).padStart(2, '0')}
      </div>
      <span className="mt-2 text-xs font-medium uppercase tracking-wide text-rose-400 sm:text-sm">
        {label}
      </span>
    </div>
  );
}

export default function BirthdayCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const info = useBirthday(now);

  return (
    <section id="counter" ref={ref} className="relative px-4 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl rounded-3xl border border-white/60 bg-white/70 p-6 text-center shadow-xl shadow-rose-200/40 backdrop-blur sm:p-10"
      >
        <div className="mb-6 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-500">
            <Cake className="h-7 w-7" />
          </div>
        </div>

        {info.isBirthdayToday ? (
          <motion.h2
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="font-serif text-2xl font-bold text-rose-600 sm:text-4xl"
          >
            🎉 TODAY IS NAOMI'S BIRTHDAY! 🎉
          </motion.h2>
        ) : (
          <h2 className="font-serif text-2xl font-bold text-rose-600 sm:text-3xl">
            Countdown to Naomi's Birthday
          </h2>
        )}

        <p className="mt-3 flex items-center justify-center gap-2 text-rose-400">
          <Calendar className="h-4 w-4" /> Born 29 August 1997
        </p>

        <p className="mt-2 text-lg font-medium text-rose-500">
          Today, Naomi is <span className="font-bold text-rose-600">{info.age}</span> years old.
        </p>

        {!info.isBirthdayToday && (
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-center gap-2 text-sm text-rose-400">
              <Clock className="h-4 w-4" /> Next birthday in
            </div>
            <div className="flex justify-center gap-3 sm:gap-5">
              <Unit value={info.daysUntilNext} label="Days" />
              <Unit value={info.hoursUntilNext} label="Hours" />
              <Unit value={info.minutesUntilNext} label="Minutes" />
              <Unit value={info.secondsUntilNext} label="Seconds" />
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
