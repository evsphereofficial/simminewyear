"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRELOAD_ASSETS } from "@/content/preloadManifest";

export function ScrapbookLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const total = PRELOAD_ASSETS.length;
    let loaded = 0;

    const bump = () => {
      if (cancelled) return;
      loaded++;
      setProgress(Math.min(100, Math.round((loaded / total) * 100)));
      if (loaded >= total) {
        setTimeout(() => {
          if (!cancelled) setDone(true);
        }, 220);
      }
    };

    // Preload audio metadata
    const audio = new Audio("/music/spring-day.mp3");
    audio.preload = "auto";

    // Safety fallback so slow connections never stall indefinitely
    const safety = setTimeout(() => {
      if (!cancelled) setDone(true);
    }, 10000);

    for (const src of PRELOAD_ASSETS) {
      const img = new Image();
      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().catch(() => {}).finally(bump);
        } else {
          bump();
        }
      };
      img.onerror = bump;
      img.src = src;
    }

    return () => {
      cancelled = true;
      clearTimeout(safety);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 0.68, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#160a10] px-6 text-center text-amber-50"
        >
          <img
            src="/assets/stickers/gothic/scrapbook_sticker_00058_.png"
            alt=""
            className="mb-4 h-24 w-24 object-contain opacity-90"
          />
          <p className="type-label text-[11px] text-amber-200/80">
            FOR SHEREEN AFREEN
          </p>
          <h1 className="type-masthead mt-2 text-4xl text-amber-50 sm:text-5xl">
            PREPARING YOUR 2027 SCRAPBOOK
          </h1>
          <p className="type-hand mt-2 text-2xl text-rose-200">
            Gathering every photo, poem, and memory so nothing lags...
          </p>

          <div className="mt-8 h-2 w-64 overflow-hidden rounded-full bg-white/15 sm:w-80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9e1b32] via-[#d87a96] to-[#f0c966] transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="type-label mt-3 text-xs text-amber-200/90">
            {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
