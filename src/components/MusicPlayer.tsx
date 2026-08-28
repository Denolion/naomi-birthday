import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX, Volume1 } from 'lucide-react';
import type { MusicController } from '@/hooks/useMusic';

interface MusicPlayerProps {
  controller: MusicController;
}

export default function MusicPlayer({ controller }: MusicPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const { isPlaying, isMuted, volume, toggle, toggleMute, setVolume } = controller;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {/* Equalizer / status pill */}
      {isPlaying && (
        <div className="flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1.5 shadow-md backdrop-blur">
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="block w-1 rounded-full bg-rose-400"
              animate={{ height: [4, 12, 6, 10, 4] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
              style={{ height: 6 }}
            />
          ))}
        </div>
      )}

      {/* Expanded volume panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="mb-1 flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-lg backdrop-blur"
          >
            <button
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="rounded-full p-2 text-rose-500 transition hover:bg-rose-100"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : volume < 0.5 ? (
                <Volume1 className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume"
              className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-rose-200 accent-rose-500"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main control button */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setExpanded((v) => !v)}
          aria-label="Volume controls"
          aria-expanded={expanded}
          className="rounded-full bg-white/80 p-3 text-rose-500 shadow-lg backdrop-blur transition hover:bg-white"
        >
          <Music className="h-5 w-5" />
        </button>
        <button
          onClick={toggle}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="rounded-full bg-gradient-to-br from-rose-500 to-pink-500 p-3.5 text-white shadow-lg shadow-rose-400/40 transition hover:shadow-xl"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
