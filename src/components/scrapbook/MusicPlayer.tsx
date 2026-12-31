"use client";

import { useEffect, useRef, useState } from "react";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/music/spring-day.mp3");
    audio.loop = true;
    audio.volume = 0.42;
    audioRef.current = audio;

    const tryPlay = () => {
      if (!audioRef.current) return;
      audioRef.current
        .play()
        .then(() => {
          setPlaying(true);
          window.removeEventListener("pointerdown", tryPlay);
          window.removeEventListener("keydown", tryPlay);
          window.removeEventListener("touchstart", tryPlay);
        })
        .catch(() => {});
    };

    // Attempt immediate autoplay on website start, with gesture fallback
    tryPlay();
    window.addEventListener("pointerdown", tryPlay, { passive: true });
    window.addEventListener("touchstart", tryPlay, { passive: true });
    window.addEventListener("keydown", tryPlay, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("keydown", tryPlay);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause Spring Day music" : "Play Spring Day music"}
      className="fixed top-4 right-4 z-50 flex cursor-pointer items-center gap-2.5 rounded-full border border-amber-200/35 bg-[#1b0d14]/85 px-4 py-2 text-xs font-medium tracking-wider text-amber-100 shadow-xl backdrop-blur-md transition hover:scale-105"
    >
      <span
        aria-hidden="true"
        className={`inline-block h-2.5 w-2.5 rounded-full ${
          playing ? "animate-pulse bg-amber-300" : "bg-white/40"
        }`}
      />
      <span>{playing ? "Spring Day · Playing" : "Play Music"}</span>
    </button>
  );
}
