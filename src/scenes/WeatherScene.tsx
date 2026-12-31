"use client";

import { useEffect, useRef } from "react";
import { Sticker } from "@/components/scrapbook/Sticker";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";
import { ensureGsap, gsap } from "@/lib/gsap";

const WEATHER_CHAPTERS = [
  {
    id: "rain",
    tag: "WEATHER 01",
    title: "Monsoon Rain",
    line: "Monsoon on the window, everything smelling like wet earth.",
    note: "I always picture you watching the rain hit the glass while your chai goes cold beside your books.",
    photo: "/assets/her/photos/2437538883352959.jpg",
    sidenote: "You in white lace feels just like the quiet calm right after monsoon rain.",
    stickerA: POLISHED_STICKERS.gothic[2],
    stickerB: POLISHED_STICKERS.white[6],
    craft: CRAFT.moon,
  },
  {
    id: "thunder",
    tag: "WEATHER 02",
    title: "Thunder",
    line: "The loud kind: you clap along with the sky.",
    note: "Most people flinch at thunder, and somehow you are the one laughing and clapping with it.",
    photo: "/assets/her/photos/3860144754292679.jpg",
    sidenote: "Quiet on the outside, fearless when the sky gets loud.",
    stickerA: POLISHED_STICKERS.gothic[0],
    stickerB: POLISHED_STICKERS.purple[5],
    craft: CRAFT.starCluster,
  },
  {
    id: "breeze",
    tag: "WEATHER 03",
    title: "Breezy Wind",
    line: "No rain, just wind deciding where to go.",
    note: "You always loved the wind more than the sun, every season except summer.",
    photo: "/assets/her/photos/3777060285768411.jpg",
    sidenote: "Your smile here has the exact lightness of a cool evening breeze.",
    stickerA: POLISHED_STICKERS.gothic[5],
    stickerB: POLISHED_STICKERS.green[5],
    craft: CRAFT.driedRoses,
  },
  {
    id: "sunset",
    tag: "WEATHER 04",
    title: "Golden Sunset",
    line: "The sky doing its best work, five minutes a day, never summer.",
    note: "Five minutes to seven, when the whole sky softens into gold just for a moment.",
    photo: "/assets/her/photos/2314617185734901.jpg",
    sidenote: "Even golden hour looks like it is trying to keep up with your hair.",
    stickerA: POLISHED_STICKERS.golden[3],
    stickerB: POLISHED_STICKERS.gothic[6],
    craft: CRAFT.pocketWatch,
  },
  {
    id: "winter",
    tag: "WEATHER 05",
    title: "Cold Winter",
    line: "Sweaters, warm water, chai going cold because you forgot it.",
    note: "Your birthday moon was the new moon, and winter is where you belong most.",
    photo: "/assets/her/photos/3269911783195955.jpg",
    sidenote: "Wrapped in white like snowfall, entering 2027 with me.",
    stickerA: POLISHED_STICKERS.gothic[7],
    stickerB: POLISHED_STICKERS.purple[8],
    craft: CRAFT.angelWings,
  },
] as const;

export default function WeatherScene() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  useEffect(() => {
    const node = scopeRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureGsap();
    const cards = Array.from(
      node.querySelectorAll<HTMLElement>("[data-weather-card]")
    );
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 38,
          x: i % 2 === 0 ? -32 : 32,
          opacity: 0.3,
          rotate: i % 2 === 0 ? -3 : 3,
          duration: 0.78,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, node);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={scopeRef}
      className="relative w-full overflow-x-clip px-4 py-28 sm:px-8 sm:py-36"
    >
      <img
        src="/assets/backgrounds/golden/0.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
      />
      <img
        src={craftPaper(PAPER_SCAN.starredNotebook)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-20 mix-blend-screen"
      />

      <img
        src={POLISHED_STICKERS.gothic[2]}
        alt=""
        aria-hidden="true"
        data-parallax="0.22"
        className="pointer-events-none absolute top-12 left-2 w-32 opacity-90 sm:w-48"
      />
      <img
        src={POLISHED_STICKERS.gothic[6]}
        alt=""
        aria-hidden="true"
        data-parallax="-0.2"
        className="pointer-events-none absolute top-16 right-2 w-32 opacity-90 sm:w-48"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl" data-reveal="left">
          <p className="type-label text-xs text-[#b9a3e3]">
            UNDER YOUR MOON
          </p>
          <h2
            id="weather-title"
            className="type-masthead mt-2 text-5xl text-amber-50 sm:text-7xl"
          >
            EVERY SEASON BUT SUMMER
          </h2>
          <p className="type-hand mt-3 text-2xl text-rose-200 sm:text-3xl">
            “My birthday moon was the new moon.” Every sky reminds me of you.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-4 w-[3px] border-l-[3px] border-dashed border-amber-200/45 md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="relative space-y-16 sm:space-y-24">
            {WEATHER_CHAPTERS.map((w, index) => {
              const even = index % 2 === 0;
              return (
                <li
                  key={w.id}
                  data-weather-card
                  className="relative grid grid-cols-1 items-center gap-10 pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-amber-200 bg-[#171c2b] text-[10px] font-bold text-amber-100 shadow-lg md:left-1/2 md:-translate-x-1/2"
                  >
                    0{index + 1}
                  </span>

                  {/* Weather Prose Card */}
                  <div className={even ? "md:order-1" : "md:order-2"}>
                    <div
                      className="edge-deckled material-paper relative bg-[#fffdf9] p-7 text-[#1b1624] shadow-2xl sm:p-9"
                      style={{ transform: `rotate(${even ? -1.5 : 1.5}deg)` }}
                    >
                      <WashiTape
                        color="#b9a3e3"
                        rotate={even ? -4 : 4}
                        className="-top-3 left-8"
                      />
                      <span className="type-label text-[10px] text-[#6c3fa0]">
                        {w.tag}
                      </span>
                      <h3 className="type-masthead mt-2 text-3xl sm:text-4xl">
                        {w.title}
                      </h3>
                      <p className="type-serif mt-3 text-lg leading-relaxed italic sm:text-xl">
                        “{w.line}”
                      </p>
                      <p className="type-hand mt-3 text-2xl text-[#8e172c]">
                        {w.note}
                      </p>
                    </div>
                  </div>

                  {/* Overlapping Her Photo Polaroid + Pinned Sidenote */}
                  <div
                    className={`relative mx-auto flex w-full max-w-[440px] flex-col items-center gap-4 sm:flex-row sm:items-end ${
                      even ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <img
                      src={craftElement(w.craft)}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-8 -left-6 w-36 -rotate-12 opacity-90 sm:w-44"
                    />

                    <div
                      className="relative z-10 w-56 shrink-0 bg-white p-2.5 pb-5 text-[#171c2b] shadow-2xl sm:w-60"
                      style={{ transform: `rotate(${even ? 3 : -3}deg)` }}
                    >
                      <WashiTape
                        color="#f0c966"
                        rotate={even ? -5 : 5}
                        className="-top-3 left-6"
                      />
                      <img
                        src={w.photo}
                        alt={w.title}
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                      <p className="type-hand mt-2 text-center text-xl">
                        {w.title}
                      </p>
                    </div>

                    {/* Pinned Sidenote beside her photo */}
                    <div
                      className="material-lined relative z-20 w-full max-w-[210px] bg-[#fffcf5] p-4 text-[#1b1624] shadow-xl"
                      style={{ transform: `rotate(${even ? -3 : 3}deg)` }}
                    >
                      <WashiTape
                        color="#d87a96"
                        rotate={4}
                        className="-top-3 left-1/2 -translate-x-1/2"
                      />
                      <p className="type-hand text-xl leading-snug">
                        “{w.sidenote}”
                      </p>
                    </div>

                    <div className="absolute -top-6 -right-4 z-20">
                      <Sticker
                        src={w.stickerA}
                        alt=""
                        rotate={14}
                        size={128}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
