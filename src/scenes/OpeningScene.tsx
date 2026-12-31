"use client";

import { useRef } from "react";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { Sticker } from "@/components/scrapbook/Sticker";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";
import { HER_STRENGTHS_AND_FAVS } from "@/content/universe";

export default function OpeningScene() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  return (
    <div
      ref={scopeRef}
      className="relative w-full overflow-x-clip px-5 pt-28 pb-36 sm:px-8 sm:pt-36 sm:pb-44"
    >
      {/* FULL-BLEED moon & stars background + paper scan (no empty sidebars!) */}
      <img
        src="/assets/backgrounds/white/0.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.28] mix-blend-multiply"
      />
      <img
        src={craftPaper(PAPER_SCAN.starredNotebook)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.16] mix-blend-multiply"
      />

      {/* Full-width edge scatter (phone + tablet + desktop visible!) */}
      <img
        src={craftElement(CRAFT.minaret)}
        alt=""
        aria-hidden="true"
        data-parallax="0.22"
        className="pointer-events-none absolute top-10 left-1 w-16 opacity-90 sm:w-28 lg:left-6 lg:w-32"
      />
      <img
        src={craftElement(CRAFT.tornNewsEdge)}
        alt=""
        aria-hidden="true"
        data-parallax="-0.16"
        className="pointer-events-none absolute top-8 right-0 w-32 rotate-6 opacity-85 sm:w-56 lg:w-64"
      />
      <img
        src={craftElement(CRAFT.pocketWatch)}
        alt=""
        aria-hidden="true"
        data-parallax="0.24"
        className="lift-soft pointer-events-none absolute top-28 right-4 w-16 rotate-12 opacity-90 sm:w-24 lg:right-12"
      />
      <img
        src={craftElement(CRAFT.driedRoses)}
        alt=""
        aria-hidden="true"
        data-parallax="0.2"
        className="lift-soft pointer-events-none absolute bottom-14 left-1 w-20 -rotate-12 opacity-90 sm:w-36 lg:left-8"
      />
      <img
        src={POLISHED_STICKERS.gothic[6]}
        alt=""
        aria-hidden="true"
        data-parallax="0.18"
        className="pointer-events-none absolute top-4 left-[44%] w-16 -rotate-6 opacity-85 sm:w-24"
      />
      <img
        src={POLISHED_STICKERS.white[6]}
        alt=""
        aria-hidden="true"
        data-parallax="-0.15"
        className="pointer-events-none absolute top-[54%] left-1 hidden w-20 rotate-12 opacity-90 md:block lg:left-6"
      />
      <img
        src={POLISHED_STICKERS.pink[2]}
        alt=""
        aria-hidden="true"
        data-parallax="0.14"
        className="pointer-events-none absolute right-2 bottom-10 w-16 -rotate-6 opacity-90 sm:w-24 lg:right-10"
      />

      {/* Interactive scattered stickers at varied heights & scales */}
      <div
        data-parallax="0.2"
        className="absolute top-12 left-[22%] z-20 hidden md:block"
      >
        <Sticker
          src={POLISHED_STICKERS.pink[0]}
          alt="Gingham bow cherries"
          whisper="Balletcore bows, ribbons, and soft pink."
          rotate={-14}
          size={72}
        />
      </div>
      <div
        data-parallax="-0.18"
        className="absolute bottom-10 left-[10%] z-20"
      >
        <Sticker
          src={POLISHED_STICKERS.purple[4]}
          alt="Lavender typewriter"
          whisper="For every novel & chapter of Book of Fates."
          rotate={-8}
          size={114}
        />
      </div>
      <div
        data-parallax="0.15"
        className="absolute top-[60%] right-[46%] z-20 hidden lg:block"
      >
        <Sticker
          src={POLISHED_STICKERS.golden[5]}
          alt="Stack of books"
          whisper="NEET, MBBS, and an unstoppable mind."
          rotate={7}
          size={92}
        />
      </div>
      <div
        data-parallax="-0.22"
        className="absolute right-[12%] bottom-6 z-20"
      >
        <Sticker
          src={POLISHED_STICKERS.green[5]}
          alt="Green glass lantern"
          whisper="White wooden house surrounded by trees."
          rotate={11}
          size={104}
        />
      </div>

      {/* Centered content grid */}
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-12">
        <div
          data-reveal="left"
          className="material-paper relative bg-[#fffdf9] p-7 shadow-[var(--shadow-lifted)] sm:p-10 md:col-span-6"
          style={{ transform: "rotate(-1.4deg)" }}
        >
          <WashiTape color="#b83b5e" rotate={-4} className="-top-3 left-10" />
          <p data-reveal="write" className="type-label text-xs text-[#6c3fa0]">
            FOR YOU, SHEREEN
          </p>
          <h2
            id="opening-title"
            className="type-masthead mt-2 text-5xl text-[#251e2c] sm:text-6xl"
          >
            PIECES OF YOU
          </h2>
          <p
            data-reveal="write"
            data-reveal-delay="0.1"
            className="type-hand mt-3 text-2xl text-[#6c3fa0]"
          >
            “I’ll welcome every new year with you in my heart.”
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {HER_STRENGTHS_AND_FAVS.map((item) => (
              <div
                key={item.label}
                className="border-t border-dashed border-[#8b5fbf]/35 pt-3"
              >
                <h3 className="type-label text-[11px] text-[#8e172c]">
                  {item.label}
                </h3>
                <p className="type-serif mt-1 text-xs leading-relaxed text-[#463d52] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Full-frame upright polaroid + tucked stickers */}
        <div
          data-reveal="right"
          className="relative flex flex-col items-center md:col-span-6"
        >
          <div
            className="relative w-full max-w-[380px] bg-white p-4 pb-8 shadow-[var(--shadow-lifted)]"
            style={{ transform: "rotate(2.2deg)" }}
          >
            <WashiTape color="#e4c98f" rotate={5} className="-top-3 right-8" />
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#1b1218]">
              <img
                src="/assets/her/photos/3841035542871049.jpg"
                alt="Shereen smiling with star and heart"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute -top-7 -left-7">
              <BloomingFlower
                variant="peony"
                size={96}
                petalColor="#f7c4d4"
                innerColor="#c44569"
              />
            </div>
            <div className="absolute -right-7 bottom-8">
              <Sticker
                src={POLISHED_STICKERS.texts[1]}
                alt="Favorite person"
                whisper="Still my favorite person in 2027."
                rotate={8}
                size={128}
              />
            </div>
            <p className="type-hand mt-3 text-center text-2xl text-[#4c2b75]">
              My favorite person, then &amp; now.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
