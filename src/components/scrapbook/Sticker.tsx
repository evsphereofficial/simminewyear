"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SPRING_STICKER } from "@/lib/motion";

interface StickerProps {
  src: string;
  alt: string;
  whisper?: string;
  className?: string;
  rotate?: number;
  size?: number;
}

export function Sticker({
  src,
  alt,
  whisper,
  className = "",
  rotate = 0,
  size = 96,
}: StickerProps) {
  const [popped, setPopped] = useState(false);

  return (
    <div className={`relative inline-block ${className}`}>
      <motion.button
        type="button"
        onClick={() => setPopped((p) => !p)}
        initial={{ rotate }}
        whileHover={{ scale: 1.12, rotate: rotate + 5 }}
        whileTap={{ scale: 0.9, rotate: rotate - 6 }}
        animate={popped ? { y: -6, scale: 1.08 } : { y: 0, scale: 1 }}
        transition={SPRING_STICKER}
        className="relative cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none"
        aria-label={whisper ? `${alt}: ${whisper}` : alt}
      >
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          className="h-auto w-auto max-h-full max-w-full object-contain drop-shadow-[0_10px_18px_rgba(16,8,14,0.42)]"
          style={{ width: size }}
        />
      </motion.button>

      <AnimatePresence>
        {popped && whisper && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94 }}
            className="absolute bottom-full left-1/2 z-30 mb-2 w-48 -translate-x-1/2 rounded-lg border border-amber-200/50 bg-[#23121b]/95 px-3 py-2 text-center font-[family-name:var(--font-hand)] text-base leading-tight text-amber-50 shadow-xl backdrop-blur-md"
          >
            {whisper}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
