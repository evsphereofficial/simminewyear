"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useScrapbook } from "@/components/scrapbook/ScrapbookContext";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { Sticker } from "@/components/scrapbook/Sticker";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";

export default function FinaleScene() {
  const { sparkFireworks, scrollToScene } = useScrapbook();
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  return (
    <footer
      ref={scopeRef}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-8"
    >
      {/* Full-bleed New Year + Gothic Cathedral + Newspaper collage */}
      <img
        src="/assets/backgrounds/extras/1.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
      />
      <img
        src="/assets/backgrounds/white/2.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-20 mix-blend-screen"
      />
      <img
        src={craftPaper(PAPER_SCAN.scriptOnBlack)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-15 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#08040a] via-[#120a16]/60 to-[#120a16]/80"
      />

      {/* Enlarged, overlapping Gothic + Golden + Craft scatter */}
      <img
        src={craftElement(CRAFT.starCluster)}
        alt=""
        aria-hidden="true"
        data-parallax="0.22"
        className="pointer-events-none absolute top-14 left-2 w-28 opacity-90 sm:left-8 sm:w-44"
      />
      <img
        src={craftElement(CRAFT.moon)}
        alt=""
        aria-hidden="true"
        data-parallax="-0.2"
        className="pointer-events-none absolute top-14 right-2 w-24 opacity-90 sm:right-8 sm:w-36"
      />
      <div
        data-parallax="0.18"
        className="pointer-events-auto absolute bottom-12 left-2 z-20 sm:left-10"
      >
        <Sticker
          src={POLISHED_STICKERS.gothic[6]}
          alt="Gothic wings"
          rotate={-12}
          size={148}
        />
      </div>
      <div
        data-parallax="-0.16"
        className="pointer-events-auto absolute right-2 bottom-12 z-20 sm:right-10"
      >
        <Sticker
          src={POLISHED_STICKERS.red[8]}
          alt="Gothic candelabra"
          rotate={10}
          size={144}
        />
      </div>
      <div
        data-parallax="0.14"
        className="pointer-events-auto absolute top-[45%] left-4 z-10 hidden md:block"
      >
        <Sticker
          src={POLISHED_STICKERS.gothic[2]}
          alt="Gothic moon filigree"
          rotate={-8}
          size={130}
        />
      </div>
      <div
        data-parallax="-0.14"
        className="pointer-events-auto absolute top-[42%] right-4 z-10 hidden md:block"
      >
        <Sticker
          src={POLISHED_STICKERS.golden[3]}
          alt="Golden stars"
          rotate={12}
          size={132}
        />
      </div>

      {/* Overlapping Polaroids + Central Midnight Wish */}
      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center">
        <div className="relative mb-10 flex items-center justify-center">
          <div
            className="relative -mr-6 w-36 bg-white p-2 pb-5 shadow-2xl sm:w-44"
            style={{ transform: "rotate(-7deg)" }}
          >
            <WashiTape
              color="#d4af37"
              rotate={-6}
              className="-top-3 left-4"
            />
            <img
              src="/assets/her/photos/2088354442099496.jpg"
              alt="Shereen"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>

          <div
            className="relative z-10 -ml-6 w-36 bg-white p-2 pb-5 shadow-2xl sm:w-44"
            style={{ transform: "rotate(6deg)" }}
          >
            <WashiTape
              color="#9e1b32"
              rotate={5}
              className="-top-3 right-4"
            />
            <img
              src="/assets/her/photos/2437538883352959.jpg"
              alt="Shereen"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>

          <div className="pointer-events-none absolute -top-6 -left-10">
            <BloomingFlower
              variant="peony"
              size={92}
              petalColor="#f4b8c8"
              innerColor="#c44569"
            />
          </div>
          <div className="pointer-events-none absolute -right-10 -bottom-6">
            <BloomingFlower
              variant="blossom"
              size={88}
              petalColor="#dfd3f3"
              innerColor="#8b5fbf"
              delay={0.2}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="px-4"
        >
          <p className="type-label text-xs text-amber-300">
            FOR SHEREEN, ENTERING 2027
          </p>
          <h2
            id="finale-title"
            className="type-masthead mt-3 text-5xl text-amber-50 sm:text-7xl"
          >
            HAPPY NEW YEAR 2027, SIMMI
          </h2>
          <p className="type-serif mx-auto mt-4 max-w-xl text-lg leading-relaxed text-rose-100/90 italic">
            May this year bring you gentle mornings, conquered NEET dreams,
            endless stories, cold winter chai, and every piece of peace your
            heart deserves.
          </p>
          <p className="type-hand mt-4 text-3xl text-amber-200">
            “Still here. Still grateful. Still choosing you.”
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={sparkFireworks}
              className="cursor-pointer rounded-full bg-gradient-to-r from-[#d4af37] to-[#f0c966] px-7 py-3 text-sm font-bold tracking-wider text-[#1a0c14] uppercase shadow-[0_10px_26px_rgba(240,201,102,0.4)] transition hover:scale-105"
            >
              Launch Fireworks
            </button>
            <button
              type="button"
              onClick={() => scrollToScene("cover")}
              className="cursor-pointer rounded-full border border-amber-200/40 bg-white/10 px-6 py-3 text-xs font-semibold tracking-widest text-amber-100 uppercase transition hover:bg-white/20"
            >
              Back to the Start ↑
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
