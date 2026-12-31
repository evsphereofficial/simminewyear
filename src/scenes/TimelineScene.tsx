"use client";

import { useEffect, useRef } from "react";
import { TIMELINE_BEATS } from "@/content/story";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import { Sticker } from "@/components/scrapbook/Sticker";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";
import { ensureGsap, gsap } from "@/lib/gsap";

const COUNTERPART_CLUSTERS = [
  {
    bg: "/assets/backgrounds/purple/0.jpg",
    stickerA: POLISHED_STICKERS.purple[4],
    stickerB: POLISHED_STICKERS.purple[9],
    craft: CRAFT.books,
    note: "Pages that breathed with life.",
  },
  {
    bg: "/assets/backgrounds/pink/0.jpg",
    stickerA: POLISHED_STICKERS.pink[0],
    stickerB: POLISHED_STICKERS.pink[3],
    craft: CRAFT.bowDoodle,
    note: "The warmest voice in my DMs.",
  },
  {
    bg: "/assets/backgrounds/red/1.jpg",
    stickerA: POLISHED_STICKERS.red[5],
    stickerB: POLISHED_STICKERS.red[7],
    craft: CRAFT.doubleHeart,
    note: "12 January cover blown.",
  },
  {
    bg: "/assets/backgrounds/golden/0.jpg",
    stickerA: POLISHED_STICKERS.golden[2],
    stickerB: POLISHED_STICKERS.golden[5],
    craft: CRAFT.pocketWatch,
    note: "An entire book written for me.",
  },
  {
    bg: "/assets/backgrounds/white/2.jpg",
    stickerA: POLISHED_STICKERS.gothic[2],
    stickerB: POLISHED_STICKERS.gothic[6],
    craft: CRAFT.moon,
    note: "You fought longer than anyone knew.",
  },
  {
    bg: "/assets/backgrounds/green/0.jpg",
    stickerA: POLISHED_STICKERS.green[5],
    stickerB: POLISHED_STICKERS.green[6],
    craft: CRAFT.driedRoses,
    note: "Softening back into the Shereen I know.",
  },
  {
    bg: "/assets/backgrounds/extras/1.jpg",
    stickerA: POLISHED_STICKERS.golden[3],
    stickerB: POLISHED_STICKERS.red[8],
    craft: CRAFT.starCluster,
    note: "One more year together 2027.",
  },
] as const;

export default function TimelineScene() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  useEffect(() => {
    const node = scopeRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureGsap();
    const cards = Array.from(
      node.querySelectorAll<HTMLElement>("[data-month-card]")
    );
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 34,
          x: i % 2 === 0 ? -28 : 28,
          opacity: 0.35,
          rotate: i % 2 === 0 ? -3.5 : 3.5,
          duration: 0.72,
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
      className="relative w-full overflow-x-clip px-4 py-24 sm:px-8 sm:py-32"
    >
      {/* FULL-BLEED background textures */}
      <img
        src="/assets/backgrounds/pink/1.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.24] mix-blend-multiply"
      />
      <img
        src={craftPaper(PAPER_SCAN.oldNewspaper)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.14] mix-blend-multiply"
      />

      {/* Phone + Tablet + Desktop margin scatter */}
      <img
        src={craftElement(CRAFT.tornLinedNote)}
        alt=""
        aria-hidden="true"
        data-parallax="0.18"
        className="pointer-events-none absolute top-14 left-0 w-24 -rotate-12 opacity-85 sm:w-40"
      />
      <img
        src={craftElement(CRAFT.redGingham)}
        alt=""
        aria-hidden="true"
        data-parallax="0.26"
        className="pointer-events-none absolute top-10 right-0 w-28 rotate-12 opacity-85 sm:w-48"
      />
      <img
        src={craftElement(CRAFT.driedRoses)}
        alt=""
        aria-hidden="true"
        data-parallax="0.22"
        className="pointer-events-none absolute right-2 bottom-20 w-24 rotate-6 opacity-90 sm:w-36"
      />
      <img
        src={craftElement(CRAFT.books)}
        alt=""
        aria-hidden="true"
        data-parallax="-0.18"
        className="pointer-events-none absolute bottom-10 left-0 w-24 -rotate-6 opacity-85 sm:w-36"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-16 max-w-xl" data-reveal="left">
          <WashiTape
            color="#d87a96"
            rotate={-3}
            className="relative -top-2 mb-3"
          />
          <p className="type-label text-xs text-[#9e1b32]">
            OUR 2026 RIBBON
          </p>
          <h2
            id="timeline-title"
            className="type-masthead mt-2 text-4xl leading-[0.95] text-[#2c1d24] sm:text-6xl"
          >
            EVERY TURN THAT BROUGHT US HERE
          </h2>
          <p className="type-hand mt-3 text-2xl text-[#6e3a4c]">
            Everything we walked through together, pinned along one ribbon.
          </p>
        </div>

        {/* Stitched vertical ribbon spine */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-4 w-[3px] border-l-[3px] border-dashed border-[#c98a98] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="relative space-y-14 sm:space-y-20">
            {TIMELINE_BEATS.map((beat, index) => {
              const even = index % 2 === 0;
              const cluster =
                COUNTERPART_CLUSTERS[index % COUNTERPART_CLUSTERS.length];

              return (
                <li
                  key={beat.id}
                  data-month-card
                  className="relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  {/* Center ribbon pin */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#9e1b32] bg-[#fffaf8] shadow-md md:left-1/2 md:-translate-x-1/2"
                  >
                    <img
                      src={beat.sticker}
                      alt=""
                      className="h-6 w-6 object-contain"
                    />
                  </span>

                  {/* Story Card Column */}
                  <div className={even ? "md:order-1" : "md:order-2"}>
                    <div
                      className="edge-deckled material-paper relative bg-[#fffcf9] p-6 shadow-[var(--shadow-paper)] sm:p-8"
                      style={{ transform: `rotate(${even ? -1.2 : 1.2}deg)` }}
                    >
                      <WashiTape
                        color={even ? "#d87a96" : "#e4c98f"}
                        rotate={even ? -3 : 3}
                        className="-top-3 left-8"
                      />

                      <span className="type-label text-[10px] text-[#9e1b32]">
                        {beat.date} · {beat.tag}
                      </span>
                      <h3 className="type-serif mt-2 text-2xl font-semibold text-[#2c1d24]">
                        {beat.title}
                      </h3>
                      <p className="type-hand mt-1.5 text-xl text-[#8e3e56]">
                        {beat.shortNote}
                      </p>
                      <p className="type-serif mt-3 text-sm leading-relaxed text-[#432c36] sm:text-base">
                        {beat.fullNote}
                      </p>

                      {beat.photo && (
                        <div
                          className="mt-5 inline-block bg-white p-2 pb-4 shadow-md"
                          style={{ transform: `rotate(${even ? 2 : -2}deg)` }}
                        >
                          <img
                            src={beat.photo}
                            alt={beat.title}
                            className="h-44 w-36 object-cover object-top"
                          />
                        </div>
                      )}

                      {/* Corner sticker visible even on phones */}
                      <div className="absolute -right-4 -bottom-4">
                        <BloomingFlower
                          variant={even ? "peony" : "rose"}
                          size={72}
                          petalColor="#f3c1cd"
                          innerColor="#a8324c"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Overlapping, Enlarged Scrapbook Collage Pile (ZERO neat horizontal rows!) */}
                  <div
                    className={`relative mx-auto flex min-h-[270px] w-full max-w-[340px] items-center justify-center sm:min-h-[320px] ${
                      even ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    {/* Large craft tucked behind polaroid */}
                    <img
                      src={craftElement(cluster.craft)}
                      alt=""
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-6 w-36 opacity-90 sm:w-44 ${
                        even ? "-left-8 -rotate-12" : "-right-8 rotate-12"
                      }`}
                    />

                    {/* Main tilted background polaroid */}
                    <div
                      className="relative z-10 w-52 bg-white p-2.5 pb-5 shadow-xl sm:w-64"
                      style={{ transform: `rotate(${even ? 5 : -5}deg)` }}
                    >
                      <WashiTape
                        color="#9caf88"
                        rotate={even ? -6 : 6}
                        className="-top-3 left-6"
                      />
                      <img
                        src={cluster.bg}
                        alt=""
                        className="h-40 w-full object-cover sm:h-48"
                      />
                      <p className="type-hand mt-2 text-center text-xl text-[#432c36]">
                        {cluster.note}
                      </p>
                    </div>

                    {/* Large overlapping sticker on top-right / top-left */}
                    <div
                      className={`absolute -top-4 z-20 ${
                        even ? "-right-4" : "-left-4"
                      }`}
                    >
                      <Sticker
                        src={cluster.stickerA}
                        alt=""
                        rotate={even ? 14 : -14}
                        size={128}
                      />
                    </div>

                    {/* Enlarged overlapping sticker on bottom-left / bottom-right */}
                    <div
                      className={`absolute -bottom-6 z-20 ${
                        even ? "-left-2" : "-right-2"
                      }`}
                    >
                      <Sticker
                        src={cluster.stickerB}
                        alt=""
                        rotate={even ? -12 : 12}
                        size={138}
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
