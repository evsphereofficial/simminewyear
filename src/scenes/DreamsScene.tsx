"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sticker } from "@/components/scrapbook/Sticker";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";

const DREAMS = [
  {
    title: "Dr. Shereen Afreen (MBBS)",
    tag: "NEET & Organic Chemistry",
    body: "The late nights, the discipline, the maturity you carry, I have zero doubt you will wear that white coat and save lives.",
    sticker: POLISHED_STICKERS.golden[5],
    rotate: -2.2,
  },
  {
    title: "The Sage-Tiled Bakery",
    tag: "You want to save lives & sell bread",
    body: "Warm bread, sage-green tiles, pomegranates, pickles, and cold winter chai, a cozy corner of the world built by your hands.",
    sticker: POLISHED_STICKERS.green[0],
    rotate: 2.1,
  },
  {
    title: "Book of Fates",
    tag: "Elise & Chandra Malika",
    body: "Your novels sound alive because your imagination is vast, here is to every chapter you write in 2027.",
    sticker: POLISHED_STICKERS.purple[4],
    rotate: -1.6,
  },
  {
    title: "White House & Europe Trip",
    tag: "After MBBS",
    body: "A white wooden house surrounded by trees, and passports stamped across Europe once the hard exams are behind you.",
    sticker: POLISHED_STICKERS.green[6],
    rotate: 1.8,
  },
] as const;

export default function DreamsScene() {
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  return (
    <div
      ref={scopeRef}
      className="relative w-full overflow-x-clip px-5 py-28 sm:px-8 sm:py-36"
    >
      {/* Full-bleed fairycore nature backdrop */}
      <img
        src="/assets/backgrounds/green/0.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.28] mix-blend-multiply"
      />
      <img
        src={craftPaper(PAPER_SCAN.printmakingGrid)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.12] mix-blend-multiply"
      />

      {/* Enlarged overlapping botanicals & stickers */}
      <img
        src={craftElement(CRAFT.books)}
        alt=""
        aria-hidden="true"
        data-parallax="0.22"
        className="pointer-events-none absolute top-14 left-2 w-28 -rotate-12 opacity-90 sm:w-44"
      />
      <img
        src={craftElement(CRAFT.driedRoses)}
        alt=""
        aria-hidden="true"
        data-parallax="-0.2"
        className="pointer-events-none absolute top-16 right-2 w-28 rotate-12 opacity-90 sm:w-44"
      />
      <div
        data-parallax="0.18"
        className="pointer-events-auto absolute bottom-8 left-4 z-20"
      >
        <Sticker
          src={POLISHED_STICKERS.green[5]}
          alt="Emerald lantern"
          whisper="White wooden house in the trees."
          rotate={-10}
          size={136}
        />
      </div>
      <div
        data-parallax="-0.16"
        className="pointer-events-auto absolute right-4 bottom-8 z-20"
      >
        <Sticker
          src={POLISHED_STICKERS.pink[4]}
          alt="Blossom gazebo"
          whisper="Your sage-tiled bakery dream."
          rotate={8}
          size={144}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center" data-reveal="up">
          <p className="type-label text-xs text-[#3d6b47]">
            YOUR STRENGTH &amp; FUTURE
          </p>
          <h2
            id="dreams-title"
            className="type-masthead mt-2 text-5xl text-[#1c281e] sm:text-7xl"
          >
            EVERYTHING YOU ARE BECOMING
          </h2>
          <p className="type-hand mt-2 text-2xl text-[#3f5c43]">
            I am so proud of how hard you work. Every one of these dreams is yours.
          </p>
        </div>

        {/* Overlapping, rotated dream scraps */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
          {DREAMS.map((d, i) => {
            const active = pinnedIdx === i;
            return (
              <motion.div
                key={d.title}
                onClick={() => setPinnedIdx(active ? null : i)}
                whileHover={{ scale: 1.03, rotate: 0 }}
                animate={{
                  rotate: active ? 0 : d.rotate,
                  scale: active ? 1.04 : 1,
                }}
                className="edge-deckled material-paper relative cursor-pointer bg-[#fffdf9] p-7 shadow-[var(--shadow-lifted)] sm:p-9"
              >
                <WashiTape
                  color={i % 2 === 0 ? "#9caf88" : "#e4c98f"}
                  rotate={i % 2 === 0 ? -4 : 4}
                  className="-top-3 left-8"
                />

                {/* Large overlapping sticker on corner */}
                <div className="pointer-events-none absolute -top-6 -right-4 z-20">
                  <img
                    src={d.sticker}
                    alt=""
                    className="h-24 w-24 object-contain drop-shadow-md sm:h-28 sm:w-28"
                  />
                </div>

                <span className="type-label text-[10px] text-[#3d6b47]">
                  {d.tag}
                </span>
                <h3 className="type-serif mt-2 pr-16 text-2xl font-semibold text-[#1c281e] sm:text-3xl">
                  {d.title}
                </h3>
                <p className="type-serif mt-3 text-base leading-relaxed text-[#2d3b2f]">
                  {d.body}
                </p>

                <div className="pointer-events-none absolute -right-3 -bottom-4">
                  <BloomingFlower
                    variant={i % 2 === 0 ? "peony" : "blossom"}
                    size={72}
                    petalColor="#d4e6d2"
                    innerColor="#3d6b47"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
