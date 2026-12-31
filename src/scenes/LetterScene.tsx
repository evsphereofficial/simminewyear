"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { NEW_YEAR_LETTER } from "@/content/keepsakes";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { Sticker } from "@/components/scrapbook/Sticker";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";

export default function LetterScene() {
  const [unsealed, setUnsealed] = useState(false);
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = scopeRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTimeout(() => setUnsealed(true), 450);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={scopeRef}
      className="relative w-full overflow-x-clip px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* FULL-BLEED background */}
      <img
        src="/assets/backgrounds/pink/0.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.22] mix-blend-multiply"
      />
      <img
        src={craftPaper(PAPER_SCAN.ginghamNoteCard)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.12] mix-blend-multiply"
      />

      <img
        src={craftElement(CRAFT.pinkLetterPaper)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-2 hidden w-44 -rotate-12 opacity-80 md:block"
      />
      <img
        src={craftElement(CRAFT.driedRoses)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-16 hidden w-36 rotate-12 opacity-85 md:block"
      />
      <div className="pointer-events-auto absolute top-32 right-8 hidden lg:block">
        <Sticker
          src={POLISHED_STICKERS.purple[9]}
          alt="Quill and inkwell"
          rotate={8}
          size={92}
        />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <div className="text-center">
          <p className="type-label text-xs text-[#9e1b32]">
            BEFORE MIDNIGHT
          </p>
          <h2
            id="letter-title"
            className="type-masthead mt-3 text-4xl text-[#2b161b] sm:text-6xl"
          >
            A Letter for 2027
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <div className="pointer-events-none absolute -top-8 -left-6 hidden sm:block">
            <BloomingFlower
              variant="rose"
              size={92}
              petalColor="#f3c1cd"
              innerColor="#9e1b32"
            />
          </div>
          <div className="pointer-events-none absolute -right-6 -bottom-6 hidden sm:block">
            <Sticker
              src={POLISHED_STICKERS.red[7]}
              alt="Dark red roses"
              rotate={8}
              size={98}
            />
          </div>

          <motion.article
            initial={{ opacity: 0.35, y: 24, rotateX: 10 }}
            animate={
              unsealed
                ? { opacity: 1, y: 0, rotateX: 0 }
                : { opacity: 0.55, y: 24, rotateX: 10 }
            }
            transition={{ duration: 0.8, ease: [0.22, 0.68, 0.24, 1] }}
            className="edge-deckled material-lined relative bg-[#fffcf9] p-8 shadow-[var(--shadow-lifted)] sm:p-12"
          >
            <WashiTape color="#b84558" rotate={-2} className="-top-3 left-10" />

            <motion.div
              animate={
                unsealed
                  ? { scale: 0.85, rotate: -14, opacity: 0.85 }
                  : { scale: 1.05, rotate: 0, opacity: 1 }
              }
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8e172c]/30 bg-[#8e172c] px-4 py-1.5 text-xs font-semibold tracking-widest text-amber-100 uppercase shadow-md"
            >
              Unsealed for Shereen
            </motion.div>

            <p className="type-hand text-4xl text-[#8e172c] sm:text-5xl">
              {NEW_YEAR_LETTER.greeting}
            </p>

            <div className="type-serif mt-6 space-y-6 text-lg leading-9 text-[#2b161b] sm:text-xl sm:leading-9">
              {NEW_YEAR_LETTER.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#9e1b32]/15 pt-6">
              <p className="type-serif text-2xl font-semibold text-[#8e172c] italic">
                {NEW_YEAR_LETTER.closing}
              </p>
              <p className="type-hand mt-2 text-4xl text-[#2b161b]">
                {NEW_YEAR_LETTER.signature}
              </p>
              <p className="mt-4 text-base text-[#6b3c47] italic">
                {NEW_YEAR_LETTER.ps}
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </div>
  );
}
