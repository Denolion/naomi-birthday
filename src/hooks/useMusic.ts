import { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/config/siteConfig';

export interface MusicController {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasStarted: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  startBirthdayMusic: () => void;
}

export function useMusic(): MusicController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState<number>(siteConfig.music.volume);
  const [hasStarted, setHasStarted] = useState(false);

  // Create the audio element once.
  useEffect(() => {
    const audio = new Audio(siteConfig.music.src);
    audio.loop = siteConfig.music.loop;
    audio.volume = siteConfig.music.volume;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().catch(() => {
      // Autoplay may be blocked; ignore silently.
    });
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.min(1, Math.max(0, v));
    audio.volume = clamped;
    setVolumeState(clamped);
    if (clamped > 0 && audio.muted) {
      audio.muted = false;
      setIsMuted(false);
    }
  }, []);

  const startBirthdayMusic = useCallback(() => {
    setHasStarted(true);
    play();
  }, [play]);

  return {
    isPlaying,
    isMuted,
    volume,
    hasStarted,
    play,
    pause,
    toggle,
    toggleMute,
    setVolume,
    startBirthdayMusic,
  };
}
