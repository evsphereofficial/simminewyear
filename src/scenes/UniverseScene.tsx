"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { COLOR_WORLDS, type RichColorWorld } from "@/content/universe";
import { Sticker } from "@/components/scrapbook/Sticker";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { HandwrittenNote } from "@/components/scrapbook/HandwrittenNote";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { ensureGsap, gsap } from "@/lib/gsap";

const SPREAD_CRAFT = [
  [CRAFT.cornerFlourish, CRAFT.moon, CRAFT.tornLinedNote],
  [CRAFT.bowDoodle, CRAFT.driedRoses, CRAFT.pinkLetterPaper],
  [CRAFT.books, CRAFT.redLily, CRAFT.tornNewsEdge],
  [CRAFT.starCluster, CRAFT.angelWings, CRAFT.starGarland],
  [CRAFT.pocketWatch, CRAFT.crownDoodle, CRAFT.sparkles],
  [CRAFT.redGingham, CRAFT.doubleHeart, CRAFT.ribbonDoodle],
] as const;

const SPREAD_PAPERS = [
  PAPER_SCAN.starredNotebook,
  PAPER_SCAN.notepadCollage,
  PAPER_SCAN.oldNewspaper,
  PAPER_SCAN.blueShatteredStars,
  PAPER_SCAN.printmakingGrid,
  PAPER_SCAN.scriptOnBlack,
] as const;

const STAGE_TRANSITIONS: gsap.TweenVars[] = [
  { x: -38, y: 12, opacity: 0.35 },
  { scale: 0.92, y: 24, opacity: 0.35 },
  { y: -30, rotate: 2, opacity: 0.35 },
  { x: 38, y: 12, opacity: 0.35 },
  { y: 30, rotateX: 12, scale: 0.95, opacity: 0.35 },
  { y: 26, rotate: -3, scale: 0.93, opacity: 0.35 },
];

const SCATTER_SLOTS = [
  "top-14 right-[8%]",
  "bottom-12 left-[6%]",
  "top-[44%] -left-4",
  "bottom-24 right-[4%]",
  "top-20 left-[38%]",
  "bottom-8 left-[36%]",
  "top-[64%] right-[3%]",
  "top-10 left-[14%]",
] as const;

function ColorPage({ world, index }: { world: RichColorWorld; index: number }) {
  const spreadRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [spotIdx, setSpotIdx] = useState(0);
  const even = index % 2 === 0;
  const { palette } = world;
  const craftSet = SPREAD_CRAFT[index % SPREAD_CRAFT.length];
  const activePhoto = world.cutoutGallery[spotIdx] ?? world.portraitCutout;
  const sideNote =
    world.sidePanelNotes[spotIdx] ?? world.portraitCompliment;

  useParallax(spreadRef, true);
  useChapterReveal(spreadRef);

  useEffect(() => {
    const node = spreadRef.current;
    const frame = frameRef.current;
    const stage = stageRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureGsap();
    const ctx = gsap.context(() => {
      if (frame) {
        gsap.fromTo(
          frame,
          { yPercent: 10, rotate: even ? -3.5 : 3.5 },
          {
            yPercent: -5,
            rotate: even ? -1.2 : 1.2,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }

      const band = node.querySelector<HTMLElement>("[data-spread-band]");
      if (band) {
        gsap.fromTo(
          band,
          { xPercent: -100 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              start: "top bottom",
              end: "top 60%",
              scrub: 0.4,
            },
          }
        );
      }

      if (stage) {
        gsap.from(stage, {
          ...STAGE_TRANSITIONS[index % STAGE_TRANSITIONS.length],
          duration: 0.85,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: node, start: "top 75%", once: true },
        });
      }
    }, node);

    return () => ctx.revert();
  }, [even, index]);

  return (
    <article
      ref={spreadRef}
      data-spread={world.id}
      className="relative isolate flex min-h-dvh flex-col justify-center overflow-x-clip"
      style={{ color: palette.ink }}
    >
      {/* Full-bleed color stock */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, ${palette.bg} 0%, ${palette.bgDeep}4a 50%, ${palette.bg} 100%)`,
        }}
      />

      {/* Visible Moon & Stars background from Assets/Backgrounds/<color>/ */}
      <img
        src={world.backgroundImg}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover ${
          palette.dark
            ? "opacity-[0.38] mix-blend-screen"
            : "opacity-[0.28] mix-blend-multiply"
        }`}
      />
      <img
        src={craftPaper(SPREAD_PAPERS[index % SPREAD_PAPERS.length])}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.14] mix-blend-multiply"
      />

      {/* Torn-paper divider + scrubbed gingham band + lace */}
      <div
        aria-hidden="true"
        className="edge-torn-top pointer-events-none absolute inset-x-0 top-[-34px] z-20 h-[48px] sm:top-[-46px] sm:h-[60px]"
        style={{
          backgroundColor: palette.bg,
          filter: "drop-shadow(0 6px 6px rgb(20 10 16 / 0.28))",
        }}
      />
      <div
        aria-hidden="true"
        data-spread-band
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-9 sm:h-12"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, ${palette.gingham} 0 14px, transparent 14px 28px), repeating-linear-gradient(0deg, ${palette.gingham} 0 14px, transparent 14px 28px)`,
          opacity: 0.34,
        }}
      />
      <div
        aria-hidden="true"
        className="lace-trim pointer-events-none absolute inset-x-0 top-9 z-20 h-4 opacity-55 sm:top-12"
        style={{ color: palette.paper }}
      />

      {/* Crowded margin craft elements */}
      <img
        src={craftElement(craftSet[0])}
        alt=""
        aria-hidden="true"
        data-parallax="0.24"
        className="pointer-events-none absolute top-14 -left-8 w-36 -rotate-12 opacity-85 sm:w-48"
      />
      <img
        src={craftElement(craftSet[1])}
        alt=""
        aria-hidden="true"
        data-parallax="-0.22"
        className="pointer-events-none absolute top-20 -right-6 w-32 rotate-12 opacity-85 sm:w-44"
      />
      <img
        src={craftElement(craftSet[2])}
        alt=""
        aria-hidden="true"
        data-parallax="0.18"
        className="pointer-events-none absolute bottom-4 left-2 w-44 opacity-80 sm:w-64"
      />

      {/* Scatter ALL Assets/Polished stickers of this color at ENLARGED varied scales */}
      {world.stickers.slice(0, SCATTER_SLOTS.length).map((s, sIdx) => (
        <div
          key={`${s}-${sIdx}`}
          data-parallax={sIdx % 2 === 0 ? "0.2" : "-0.18"}
          className={`pointer-events-auto absolute z-10 w-24 sm:w-28 lg:w-36 ${
            sIdx >= 5 ? "hidden sm:block" : ""
          } ${SCATTER_SLOTS[sIdx]}`}
        >
          <Sticker
            src={s}
            alt={`${world.name} element ${sIdx + 1}`}
            rotate={(sIdx % 2 === 0 ? -1 : 1) * (8 + sIdx * 3)}
            size={sIdx % 3 === 0 ? 156 : sIdx % 2 === 0 ? 128 : 108}
          />
        </div>
      ))}

      {world.extraBackgrounds[0] && (
        <div
          data-parallax="0.14"
          className={`pointer-events-none absolute bottom-10 hidden w-44 rotate-[-7deg] bg-white p-1.5 shadow-lg lg:block ${
            even ? "right-6" : "left-6"
          }`}
        >
          <img
            src={world.extraBackgrounds[0]}
            alt=""
            className="h-28 w-full object-cover"
          />
        </div>
      )}

      {/* Main editorial + full-frame polaroid + Side Panel Dossier */}
      <div
        ref={stageRef}
        className={`relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-24 sm:px-8 sm:py-32 lg:gap-12 ${
          even ? "lg:grid-cols-[0.95fr_1.15fr]" : "lg:grid-cols-[1.15fr_0.95fr]"
        }`}
      >
        <div
          data-reveal={even ? "left" : "right"}
          className={even ? "" : "lg:order-2"}
        >
          <p
            data-reveal="write"
            className="type-label text-[11px]"
            style={{ color: palette.accent }}
          >
            {world.subtitle}
          </p>

          <h3
            data-reveal={even ? "left" : "right"}
            className="type-masthead mt-2 text-[clamp(2.6rem,7vw,4.9rem)] leading-[0.9]"
          >
            {world.name}
          </h3>

          <p
            data-reveal="write"
            data-reveal-delay="0.08"
            className="type-hand mt-2 text-[clamp(1.35rem,2.8vw,1.9rem)]"
            style={{ color: palette.accent }}
          >
            {world.meaning}
          </p>

          <div
            data-reveal="pop"
            className="mt-4 flex items-center gap-2"
            aria-hidden="true"
          >
            {[palette.bg, palette.bgDeep, palette.accent, palette.gingham].map(
              (swatch) => (
                <span
                  key={swatch}
                  className="h-6 w-6 rounded-full border-2 border-white shadow-[0_2px_6px_rgb(0_0_0/0.25)]"
                  style={{ backgroundColor: swatch }}
                />
              )
            )}
          </div>

          <blockquote
            data-reveal="write"
            className="mt-5 max-w-md border-l-4 pl-4"
            style={{ borderColor: palette.accent }}
          >
            <p className="type-serif text-base leading-relaxed italic sm:text-lg">
              “{world.portraitCompliment}”
            </p>
          </blockquote>

          <HandwrittenNote
            stock="paper"
            rotate={even ? -1.4 : 1.4}
            tapeColor={palette.gingham}
            className="mt-6 max-w-md"
          >
            <p className="type-serif text-sm leading-relaxed">
              {world.poeticLine}
            </p>
          </HandwrittenNote>
        </div>

        {/* Full-frame Polaroid Mat + Pinned Side Panel for EVERY pick */}
        <div
          className={`relative flex flex-col items-center gap-4 sm:flex-row sm:items-end ${
            even ? "" : "lg:order-1"
          }`}
        >
          {world.extraBackgrounds[1] && (
            <img
              src={world.extraBackgrounds[1]}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-4 hidden h-40 w-36 rotate-[-8deg] border-4 border-white object-cover opacity-90 shadow-lg sm:block"
            />
          )}

          {/* Polaroid */}
          <div
            ref={frameRef}
            className="relative w-full max-w-[360px] shrink-0 bg-[#fffdf9] p-4 pb-5 shadow-[var(--shadow-lifted)]"
          >
            <WashiTape
              color={palette.gingham}
              rotate={even ? -6 : 6}
              className="-top-3 left-6"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1a1016]">
              <img
                src={activePhoto}
                alt={world.name}
                className="h-full w-full object-cover object-top transition-transform duration-500"
              />
            </div>

            <div className="pointer-events-none absolute -top-7 -right-6">
              <BloomingFlower
                variant={index % 2 === 0 ? "peony" : "blossom"}
                size={92}
                petalColor={palette.accentSoft}
                innerColor={palette.accent}
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {world.cutoutGallery.map((thumb, tIdx) => {
                const selected = tIdx === spotIdx;
                return (
                  <button
                    key={thumb}
                    type="button"
                    onClick={() => setSpotIdx(tIdx)}
                    aria-label={`View photo ${tIdx + 1} in ${world.name}`}
                    className={`h-12 w-12 cursor-pointer overflow-hidden bg-[#f4efe8] p-0.5 transition ${
                      selected
                        ? "scale-105 ring-2 ring-[#c0392b]"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={thumb}
                      alt=""
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pinned Side Panel beside every pick */}
          <AnimatePresence mode="wait">
            <motion.aside
              key={`${world.id}-${spotIdx}`}
              initial={{ opacity: 0, x: 12, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: even ? 2.4 : -2.4 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.35 }}
              className="material-lined relative w-full max-w-[230px] bg-[#fffcf5] p-5 text-[#251e2c] shadow-[var(--shadow-paper)]"
            >
              <WashiTape
                color={palette.accent}
                rotate={-4}
                className="-top-3 left-1/2 -translate-x-1/2"
              />
              <span
                className="type-label text-[10px]"
                style={{ color: palette.accent }}
              >
                FRAME 0{spotIdx + 1} / 05
              </span>
              <p className="type-hand mt-2 text-xl leading-snug text-[#251e2c]">
                “{sideNote}”
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3">
                <img
                  src={world.stickers[spotIdx % world.stickers.length]}
                  alt=""
                  className="h-12 w-12 object-contain drop-shadow-sm"
                />
                <span className="type-label text-[9px] text-black/50">
                  {world.id.toUpperCase()} · 2027
                </span>
              </div>
            </motion.aside>
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}

export default function UniverseScene() {
  return (
    <div className="relative">
      <div className="mx-auto max-w-4xl px-5 pt-24 pb-20 text-center sm:px-8">
        <p className="type-label text-xs text-[#6c3fa0]">
          EVERY SHADE OF YOU
        </p>
        <h2
          id="universe-title"
          className="type-masthead mt-3 text-5xl text-[#20172e] sm:text-7xl"
        >
          SIX COLORS OF YOU
        </h2>
        <p className="type-hand mx-auto mt-3 max-w-xl text-2xl text-[#523975] sm:text-3xl">
          Every color here holds something I adore about you.
        </p>
      </div>

      {COLOR_WORLDS.map((world, index) => (
        <ColorPage key={world.id} world={world} index={index} />
      ))}
    </div>
  );
}
