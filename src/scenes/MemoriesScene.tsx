"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HER_ALBUMS } from "@/content/albums";
import { Polaroid } from "@/components/scrapbook/Polaroid";
import { useScrapbook } from "@/components/scrapbook/ScrapbookContext";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import { Sticker } from "@/components/scrapbook/Sticker";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";

const ALBUM_TABS = [
  "All",
  "Moonlit",
  "Blooming",
  "Golden Hour",
  "Everyday Magic",
] as const;

export default function MemoriesScene() {
  const [activeTab, setActiveTab] =
    useState<(typeof ALBUM_TABS)[number]>("All");
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const { openLightbox } = useScrapbook();
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  const filtered =
    activeTab === "All"
      ? HER_ALBUMS
      : HER_ALBUMS.filter((p) => p.album === activeTab);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpotlightIdx((i) => (i + 1) % HER_ALBUMS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const spotlight = HER_ALBUMS[spotlightIdx];

  return (
    <div
      ref={scopeRef}
      className="relative w-full overflow-x-clip px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* FULL-BLEED nature fairycore background + paper scan */}
      <img
        src="/assets/backgrounds/green/0.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.26] mix-blend-multiply"
      />
      <img
        src={craftPaper(PAPER_SCAN.printmakingGrid)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.12] mix-blend-multiply"
      />

      {/* Full-bleed scattered craft & Polished elements */}
      <img
        src={craftElement(CRAFT.redLily)}
        alt=""
        aria-hidden="true"
        data-parallax="0.2"
        className="pointer-events-none absolute top-14 right-2 hidden w-28 rotate-12 opacity-90 md:block"
      />
      <img
        src={craftElement(CRAFT.tornNewsEdge)}
        alt=""
        aria-hidden="true"
        data-parallax="-0.16"
        className="pointer-events-none absolute bottom-10 left-0 hidden w-56 opacity-80 md:block"
      />
      <div
        data-parallax="0.18"
        className="pointer-events-auto absolute top-40 left-4 hidden xl:block"
      >
        <Sticker
          src={POLISHED_STICKERS.green[6]}
          alt="Tree swing"
          rotate={-6}
          size={102}
        />
      </div>
      <div
        data-parallax="-0.15"
        className="pointer-events-auto absolute right-4 bottom-24 hidden xl:block"
      >
        <Sticker
          src={POLISHED_STICKERS.green[1]}
          alt="Bunny traveler"
          rotate={8}
          size={92}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="relative text-center" data-reveal="up">
          <div className="pointer-events-none absolute -top-6 left-2 hidden sm:block">
            <BloomingFlower
              variant="peony"
              size={84}
              petalColor="#d4e6d2"
              innerColor="#649168"
            />
          </div>
          <p data-reveal="write" className="type-label text-xs text-[#3d6b47]">
            FRAMES OF YOU
          </p>
          <h2
            id="memories-title"
            className="type-masthead mt-2 text-5xl text-[#1c281e] sm:text-7xl"
          >
            EVERY FRAME, KEPT IN VERSE
          </h2>
          <p
            data-reveal="write"
            className="type-hand mx-auto mt-2 max-w-2xl text-2xl text-[#3f5c43]"
          >
            Tap any polaroid to flip it into a postcard, or read along below.
          </p>
        </div>

        {/* Auto-animating Poetic Spotlight */}
        <div className="relative mx-auto mt-10 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlight.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55 }}
              className="material-paper relative grid grid-cols-1 items-center gap-6 bg-[#fffdf9] p-6 shadow-[var(--shadow-lifted)] sm:p-8 md:grid-cols-12"
              style={{ transform: "rotate(-0.8deg)" }}
            >
              <WashiTape
                color={spotlight.tapeColor}
                rotate={-3}
                className="-top-3 left-10"
              />
              <div className="bg-white p-2 pb-4 shadow-md md:col-span-4">
                <img
                  src={spotlight.src}
                  alt={spotlight.title}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <div className="md:col-span-8">
                <span className="type-label text-[10px] text-[#3d6b47]">
                  AUTO-PLAYING TRIBUTE · {spotlight.album}
                </span>
                <h3 className="type-serif mt-2 text-2xl font-semibold text-[#1c281e] sm:text-3xl">
                  {spotlight.title}
                </h3>
                <p className="type-serif mt-3 text-base leading-relaxed text-[#2d3b2f] italic sm:text-lg">
                  “{spotlight.poeticCompliment}”
                </p>
                <p className="type-hand mt-3 text-2xl text-[#3d6b47]">
                  {spotlight.whisperNote}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Album filter pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {ALBUM_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition ${
                activeTab === tab
                  ? "bg-[#3d6b47] text-white shadow-sm"
                  : "border border-[#3d6b47]/25 bg-white/75 text-[#26412b] hover:bg-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 3D Flip-Over Postcard Polaroid Spread */}
        <div className="mt-12 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((photo, idx) => (
            <Polaroid
              key={photo.id}
              photo={photo}
              index={idx}
              onSelect={openLightbox}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
