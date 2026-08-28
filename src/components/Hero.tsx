import { motion, useReducedMotion } from 'framer-motion';
import { Camera, Gift, Heart } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '@/config/siteConfig';

interface HeroProps {
  onOpenSurprise: () => void;
  photoExists: boolean;
}

export default function Hero({ onOpenSurprise, photoExists }: HeroProps) {
  const reduce = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const showPlaceholder = !photoExists || imgError;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1.5 text-sm font-medium text-rose-500 shadow-sm backdrop-blur">
          <Heart className="h-4 w-4 fill-rose-400 text-rose-400" /> 29 August 1997
        </span>

        <h1 className="font-serif text-4xl font-bold leading-tight text-rose-600 drop-shadow-sm sm:text-5xl md:text-6xl">
          Happy Birthday,
          <br />
          <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
            Naomi!
          </span>
          <span className="ml-2">🎂</span>
        </h1>

        <p className="mt-3 text-lg font-medium text-rose-400 sm:text-xl">
          {siteConfig.celebrant.name}
        </p>

        {/* Circular photo */}
        <motion.div
          initial={reduce ? {} : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="relative my-8"
        >
          {/* Glow rings */}
          <div className="absolute inset-0 -m-4 animate-pulse-slow rounded-full bg-rose-300/40 blur-2xl" />
          <motion.div
            animate={reduce ? {} : { y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-44 w-44 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 p-1.5 shadow-2xl shadow-rose-300/50 sm:h-56 sm:w-56 md:h-64 md:w-64"
          >
            <div className="h-full w-full overflow-hidden rounded-full bg-white/90">
              {showPlaceholder ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-rose-50 to-pink-100 text-rose-400">
                  <Camera className="h-10 w-10" strokeWidth={1.5} />
                  <span className="text-xs font-medium">Naomi's Photo</span>
                </div>
              ) : (
                <img
                  src={siteConfig.celebrant.photo}
                  alt={siteConfig.celebrant.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              )}
            </div>
          </motion.div>

          {/* Small animated hearts around photo */}
          {!reduce && (
            <>
              <motion.span
                className="absolute -right-2 top-4 text-xl"
                animate={{ y: [0, -8, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                💕
              </motion.span>
              <motion.span
                className="absolute -left-3 top-10 text-lg"
                animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                ❤️
              </motion.span>
              <motion.span
                className="absolute -right-4 bottom-8 text-base"
                animate={{ y: [0, -7, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: 1 }}
              >
                🌸
              </motion.span>
            </>
          )}
        </motion.div>

        <motion.button
          onClick={onOpenSurprise}
          whileHover={reduce ? {} : { scale: 1.04 }}
          whileTap={reduce ? {} : { scale: 0.97 }}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-400/40 transition-all hover:shadow-xl hover:shadow-rose-400/50 sm:text-lg"
          aria-label="Open your birthday surprise"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <Gift className="h-5 w-5" />
          <span>💖 Open Your Birthday Surprise</span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-sm text-rose-400/80"
        >
          Tap the button to begin the celebration
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-rose-300 p-1"
        >
          <div className="h-2 w-1 rounded-full bg-rose-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
