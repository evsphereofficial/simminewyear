"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { HerAlbumPhoto } from "@/content/types";

interface PolaroidProps {
  photo: HerAlbumPhoto;
  onSelect: (photo: HerAlbumPhoto) => void;
  index?: number;
}

/**
 * 3D Flip-Over Postcard Polaroid:
 * - Click/tap the card to flip it over in 3D and read its poetic postcard back right on the wall!
 * - Tap "Expand ↗" to open the full-screen Lightbox.
 */
export function Polaroid({ photo, onSelect, index = 0 }: PolaroidProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, rotate: photo.rotation * 1.4 }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{
        duration: 0.65,
        delay: (index % 4) * 0.07,
        ease: [0.22, 0.68, 0.24, 1],
      }}
      className="relative w-full"
      style={{ perspective: "1200px" }}
    >
      {/* Washi tape */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-1/2 z-30 h-6 w-24 -translate-x-1/2 -rotate-2 opacity-85 shadow-sm"
        style={{
          backgroundColor: photo.tapeColor,
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0 6px, transparent 6px 12px)",
        }}
      />

      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 0.68, 0.24, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full"
      >
        {/* FRONT FACE */}
        <div
          onClick={() => setFlipped(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped(true);
            }
          }}
          style={{ backfaceVisibility: "hidden" }}
          className="group relative flex w-full cursor-pointer flex-col bg-[#fffdf9] p-3 pb-5 text-left text-[#251e2c] shadow-[var(--shadow-paper)]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1b1218]">
            <img
              src={photo.src}
              alt={photo.title}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute right-2 bottom-2 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-amber-100 uppercase backdrop-blur-sm">
              Tap to flip ↻
            </span>
          </div>

          <img
            src={photo.accentSticker}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -bottom-3 h-12 w-12 object-contain drop-shadow-md"
          />

          <div className="mt-3 px-1">
            <p className="type-serif text-base font-semibold text-[#2a1c24]">
              {photo.title}
            </p>
            <p className="type-hand mt-1 line-clamp-2 text-lg leading-snug text-[#5a434e]">
              {photo.whisperNote}
            </p>
          </div>
        </div>

        {/* BACK FACE (Ruled Postcard with full poetic compliment) */}
        <div
          onClick={() => setFlipped(false)}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="material-lined absolute inset-0 flex cursor-pointer flex-col justify-between bg-[#fffaf2] p-5 text-[#2a1c24] shadow-[var(--shadow-lifted)]"
        >
          <div>
            <div className="flex items-center justify-between border-b border-black/15 pb-2">
              <span className="type-label text-[9px] text-[#3d6b47]">
                POSTCARD · {photo.album.toUpperCase()}
              </span>
              <span className="text-xs opacity-60">↻ Flip</span>
            </div>
            <h4 className="type-serif mt-3 text-lg font-semibold">
              {photo.title}
            </h4>
            <p className="type-serif mt-2 text-sm leading-relaxed italic text-[#3b2c34]">
              “{photo.poeticCompliment}”
            </p>
          </div>

          <div className="flex items-center justify-between pt-3">
            <span className="type-hand text-lg text-[#3d6b47]">
              {photo.whisperNote}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(photo);
              }}
              className="cursor-pointer rounded-full bg-[#3d6b47] px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase"
            >
              Expand ↗
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
