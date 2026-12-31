"use client";

import { useRef } from "react";
import { Sticker } from "@/components/scrapbook/Sticker";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { POLISHED_STICKERS } from "@/content/stickers";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";

const FAVORITE_SPREADS = [
  {
    title: "What Plays While You Paint",
    tag: "Music & Lullabies",
    items:
      "BTS since 2018 (Magic Shop, Spring Day, Mikrokosmos, Pied Piper), Aditya Rikhari, Nani's lullabies, NewJeans, Enhypen, Katseye, UNI5, Taylor Swift, Ariana Grande, The Weeknd.",
    sticker: POLISHED_STICKERS.gothic[8],
    rotate: -2,
  },
  {
    title: "3 A.M. Stories & Manhwas",
    tag: "Reads & Games",
    items:
      "Viral Hit (always #1), Omniscient Reader's Viewpoint, The Greatest Estate Developer, Who Made Me a Princess, Solo Leveling, Lord of the Mysteries, Dandadan, Genshin Impact (Zhongli & Kaveh).",
    sticker: POLISHED_STICKERS.gothic[4],
    rotate: 2.2,
  },
  {
    title: "What You Would Order",
    tag: "Food & Comfort",
    items:
      "Pomegranates first, grapes then oranges. Paneer any way, sambar & idli, pulao, a whole plate of pickles, kheer & gulab jamun, coffee-chocolate ice cream, and cold winter chai.",
    sticker: POLISHED_STICKERS.gothic[5],
    rotate: -1.4,
  },
  {
    title: "Romantic Goth x Balletcore",
    tag: "Style & Flowers",
    items:
      "Ruby & amethyst stones, stacked silver rings (never diamonds), lavender or cherry-red lehenga, hot pink pants on Fridays, dark lipstick, grunge eyes, and peonies over everything.",
    sticker: POLISHED_STICKERS.gothic[2],
    rotate: 1.8,
  },
] as const;

export default function FavoritesScene() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  return (
    <div
      ref={scopeRef}
      className="relative w-full overflow-x-clip px-5 py-28 sm:px-8 sm:py-36"
    >
      {/* Full-bleed Gothic Cathedral & Red Collage */}
      <img
        src="/assets/backgrounds/white/2.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.22] mix-blend-multiply"
      />
      <img
        src={craftPaper(PAPER_SCAN.redGinghamSwatch)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.1] mix-blend-multiply"
      />

      {/* ALL 9 Gothic Elements scattered large & overlapping! */}
      {POLISHED_STICKERS.gothic.map((src, idx) => (
        <div
          key={src}
          data-parallax={idx % 2 === 0 ? "0.2" : "-0.18"}
          className={`pointer-events-auto absolute z-10 ${
            idx === 0
              ? "top-10 left-2"
              : idx === 1
                ? "top-14 right-2"
                : idx === 2
                  ? "top-[38%] -left-4"
                  : idx === 3
                    ? "top-[44%] -right-4"
                    : idx === 4
                      ? "bottom-12 left-4"
                      : idx === 5
                        ? "bottom-10 right-4"
                        : idx === 6
                          ? "top-6 left-[42%] hidden sm:block"
                          : idx === 7
                            ? "bottom-6 left-[38%] hidden md:block"
                            : "top-[68%] right-[12%] hidden md:block"
          }`}
        >
          <Sticker
            src={src}
            alt={`Gothic element ${idx + 1}`}
            rotate={(idx % 2 === 0 ? -1 : 1) * (8 + idx * 2)}
            size={idx % 2 === 0 ? 150 : 128}
          />
        </div>
      ))}

      <img
        src={craftElement(CRAFT.driedRoses)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-12 hidden w-40 rotate-12 opacity-90 lg:block"
      />

      <div className="relative z-20 mx-auto max-w-6xl">
        <div className="text-center" data-reveal="up">
          <p className="type-label text-xs text-[#7a0c1a]">
            ALL THE THINGS YOU LOVE
          </p>
          <h2
            id="favorites-title"
            className="type-masthead mt-2 text-5xl text-[#261217] sm:text-7xl"
          >
            SONGS, STORIES &amp; PEONIES
          </h2>
          <p className="type-hand mx-auto mt-2 max-w-xl text-2xl text-[#7a0c1a]">
            Everything you love, collected because I was always listening.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
          {FAVORITE_SPREADS.map((f, idx) => (
            <div
              key={f.title}
              data-reveal={idx % 2 === 0 ? "left" : "right"}
              className="edge-deckled material-paper relative bg-[#fffcf9] p-7 shadow-[var(--shadow-lifted)] sm:p-9"
              style={{ transform: `rotate(${f.rotate}deg)` }}
            >
              <WashiTape
                color={idx % 2 === 0 ? "#9e1b32" : "#7a0c1a"}
                rotate={idx % 2 === 0 ? -4 : 4}
                className="-top-3 left-8"
              />
              <img
                src={f.sticker}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -right-4 h-28 w-28 object-contain opacity-95 drop-shadow-md"
              />
              <span className="type-label text-[10px] text-[#7a0c1a]">
                {f.tag}
              </span>
              <h3 className="type-serif mt-2 pr-16 text-2xl font-semibold text-[#261217] sm:text-3xl">
                {f.title}
              </h3>
              <p className="type-serif mt-3 text-base leading-relaxed text-[#3d2329]">
                {f.items}
              </p>
              <div className="pointer-events-none absolute -right-3 -bottom-4">
                <BloomingFlower
                  variant={idx % 2 === 0 ? "peony" : "rose"}
                  size={74}
                  petalColor="#f0cfd5"
                  innerColor="#7a0c1a"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
