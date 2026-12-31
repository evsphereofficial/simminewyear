"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FILM_LINES, KEEPSAKES } from "@/content/keepsakes";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { Sticker } from "@/components/scrapbook/Sticker";
import { useParallax } from "@/components/scrapbook/ChapterSection";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";
import { ensureGsap, gsap } from "@/lib/gsap";

const KEEPSAKE_THEMES = [
  {
    bg: "#efe4d6",
    bgDeep: "#cbb392",
    accent: "#8e3e56",
    ink: "#2b2118",
    gingham: "#a9855a",
    bgImg: "/assets/backgrounds/red/0.jpg",
    craftA: CRAFT.ribbonDoodle,
    craftB: CRAFT.driedRoses,
    paper: PAPER_SCAN.oldNewspaper,
    scatter: POLISHED_STICKERS.red.slice(0, 5),
  },
  {
    bg: "#eef2e8",
    bgDeep: "#c3d1b2",
    accent: "#486b42",
    ink: "#1f2b1c",
    gingham: "#6e9167",
    bgImg: "/assets/backgrounds/green/1.jpg",
    craftA: CRAFT.books,
    craftB: CRAFT.tornLinedNote,
    paper: PAPER_SCAN.printmakingGrid,
    scatter: POLISHED_STICKERS.green.slice(0, 5),
  },
  {
    bg: "#fbeee0",
    bgDeep: "#e7c19e",
    accent: "#c0392b",
    ink: "#2d1c12",
    gingham: "#c0392b",
    bgImg: "/assets/backgrounds/golden/1.jpg",
    craftA: CRAFT.moon,
    craftB: CRAFT.starCluster,
    paper: PAPER_SCAN.starredNotebook,
    scatter: POLISHED_STICKERS.golden.slice(0, 5),
  },
  {
    bg: "#f0e7d8",
    bgDeep: "#cbb89c",
    accent: "#7a2128",
    ink: "#261e16",
    gingham: "#4a4750",
    bgImg: "/assets/backgrounds/white/1.jpg",
    craftA: CRAFT.pocketWatch,
    craftB: CRAFT.tornNewsEdge,
    paper: PAPER_SCAN.notepadCollage,
    scatter: POLISHED_STICKERS.white.slice(0, 5),
  },
  {
    bg: "#f9e3e8",
    bgDeep: "#e5a8b8",
    accent: "#9c2229",
    ink: "#35141c",
    gingham: "#c0392b",
    bgImg: "/assets/backgrounds/pink/1.jpg",
    craftA: CRAFT.bowDoodle,
    craftB: CRAFT.pinkLetterPaper,
    paper: PAPER_SCAN.ginghamNoteCard,
    scatter: POLISHED_STICKERS.pink.slice(0, 5),
  },
  {
    bg: "#dceaf6",
    bgDeep: "#9fc0df",
    accent: "#275782",
    ink: "#162738",
    gingham: "#6e93b8",
    bgImg: "/assets/backgrounds/purple/1.jpg",
    craftA: CRAFT.angelWings,
    craftB: CRAFT.sparkles,
    paper: PAPER_SCAN.blueShatteredStars,
    scatter: POLISHED_STICKERS.purple.slice(0, 5),
  },
] as const;

/** Full-width Gold-Foil Scratch-Off Canvas */
function ScratchFoil({
  reveal,
  subtext,
}: {
  reveal: string;
  subtext?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scratched, setScratched] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = (canvas.width = 640);
    const h = (canvas.height = 240);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#c89d28");
    grad.addColorStop(0.5, "#f5d77f");
    grad.addColorStop(1, "#a67918");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    for (let i = 0; i < 90; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }

    ctx.fillStyle = "#2d1c12";
    ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH OFF THE GOLD FOIL", w / 2, h / 2 - 4);
    ctx.font = "500 15px sans-serif";
    ctx.fillText("(Rub with finger or mouse)", w / 2, h / 2 + 24);
  }, []);

  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 36, 0, Math.PI * 2);
    ctx.fill();
    setScratched((s) => Math.min(100, s + 3));
  };

  return (
    <div className="relative min-h-[240px] w-full overflow-hidden rounded-xl border-2 border-[#c0392b]/45 bg-[#fffaf2] p-6 sm:p-10">
      <div className="relative z-0">
        <p className="type-label text-[10px] text-[#c0392b]">
          MOON MEMORY UNLOCKED
        </p>
        <p className="type-serif mt-2 text-lg leading-relaxed text-[#2d1c12] sm:text-2xl">
          {reveal}
        </p>
        {subtext && (
          <p className="type-hand mt-3 text-2xl text-[#c0392b]">{subtext}</p>
        )}
      </div>

      {scratched < 100 && (
        <canvas
          ref={canvasRef}
          onPointerMove={(e) => {
            if (e.buttons === 1 || e.pointerType === "touch") {
              scratch(e.clientX, e.clientY);
            }
          }}
          onPointerDown={(e) => scratch(e.clientX, e.clientY)}
          className="absolute inset-0 z-20 h-full w-full cursor-crosshair touch-none"
        />
      )}
    </div>
  );
}

function KeepsakePage({
  keepsake,
  index,
}: {
  keepsake: (typeof KEEPSAKES)[number];
  index: number;
}) {
  const theme = KEEPSAKE_THEMES[index % KEEPSAKE_THEMES.length];
  const spreadRef = useRef<HTMLElement | null>(null);
  const [opened, setOpened] = useState(false);
  const [filmIdx, setFilmIdx] = useState(0);
  const even = index % 2 === 0;

  useParallax(spreadRef, true);

  useEffect(() => {
    const node = spreadRef.current;
    if (!node) return;
    ensureGsap();

    const band = node.querySelector<HTMLElement>("[data-spread-band]");
    const stage = node.querySelector<HTMLElement>("[data-page-stage]");

    const ctx = gsap.context(() => {
      if (
        band &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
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
          x: even ? -32 : 32,
          y: 22,
          opacity: 0.35,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: node, start: "top 76%", once: true },
        });
      }
    }, node);

    return () => ctx.revert();
  }, [even]);

  useEffect(() => {
    if (keepsake.id !== "filmstrip") return;
    const timer = setInterval(() => {
      setFilmIdx((i) => (i + 1) % FILM_LINES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [keepsake.id]);

  return (
    <article
      ref={spreadRef}
      className="relative isolate w-full overflow-x-clip py-24 sm:py-32"
      style={{ color: theme.ink }}
    >
      {/* FULL-BLEED background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, ${theme.bg} 0%, ${theme.bgDeep}44 55%, ${theme.bg} 100%)`,
        }}
      />
      <img
        src={theme.bgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.26] mix-blend-multiply"
      />
      <img
        src={craftPaper(theme.paper)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.14] mix-blend-multiply"
      />

      {/* Torn divider + gingham band */}
      <div
        aria-hidden="true"
        className="edge-torn-top pointer-events-none absolute inset-x-0 top-[-34px] z-20 h-[48px] sm:top-[-46px] sm:h-[60px]"
        style={{
          backgroundColor: theme.bg,
          filter: "drop-shadow(0 6px 6px rgb(24 14 18 / 0.28))",
        }}
      />
      <div
        aria-hidden="true"
        data-spread-band
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-9 sm:h-12"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, ${theme.gingham} 0 14px, transparent 14px 28px), repeating-linear-gradient(0deg, ${theme.gingham} 0 14px, transparent 14px 28px)`,
          opacity: 0.34,
        }}
      />

      {/* Enlarged, overlapping scatter across phone, tablet & desktop */}
      <img
        src={craftElement(theme.craftA)}
        alt=""
        aria-hidden="true"
        data-parallax="0.22"
        className="pointer-events-none absolute top-12 right-0 w-28 rotate-12 opacity-90 sm:w-44 lg:right-4 lg:w-52"
      />
      <img
        src={craftElement(theme.craftB)}
        alt=""
        aria-hidden="true"
        data-parallax="-0.2"
        className="pointer-events-none absolute bottom-4 left-0 w-28 -rotate-12 opacity-90 sm:w-44 lg:left-4 lg:w-52"
      />
      <div
        data-parallax="0.18"
        className="pointer-events-auto absolute top-12 left-1 z-10 w-24 sm:left-6 sm:w-32 lg:w-36"
      >
        <Sticker src={theme.scatter[0]} alt="" rotate={-12} size={136} />
      </div>
      <div
        data-parallax="-0.16"
        className="pointer-events-auto absolute right-2 bottom-4 z-10 w-24 sm:right-8 sm:w-32 lg:w-36"
      >
        <Sticker src={theme.scatter[1]} alt="" rotate={14} size={144} />
      </div>
      <div
        data-parallax="0.14"
        className="pointer-events-auto absolute top-[54%] right-1 z-10 hidden w-28 md:block lg:right-4"
      >
        <Sticker src={theme.scatter[2]} alt="" rotate={-8} size={120} />
      </div>
      <div
        data-parallax="-0.14"
        className="pointer-events-auto absolute top-[46%] left-2 z-10 hidden w-28 md:block lg:left-4"
      >
        <Sticker src={theme.scatter[3]} alt="" rotate={10} size={124} />
      </div>

      {/* Proper full-width grid container (never squished!) */}
      <div
        data-page-stage
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-12"
      >
        <div className={`min-w-0 md:col-span-5 ${even ? "" : "md:order-2"}`}>
          <p className="type-label text-[11px]" style={{ color: theme.accent }}>
            OPEN THIS ONE
          </p>
          <h3 className="type-masthead mt-2 text-4xl sm:text-5xl">
            {keepsake.title}
          </h3>
          <p
            className="type-hand mt-2 text-2xl sm:text-3xl"
            style={{ color: theme.accent }}
          >
            {keepsake.hint}
          </p>
          <div className="mt-6 flex items-center gap-5">
            <Sticker
              src={keepsake.sticker}
              alt={keepsake.title}
              rotate={even ? -6 : 6}
              size={84}
            />
            <BloomingFlower
              variant={index % 2 === 0 ? "peony" : "rose"}
              size={80}
              petalColor={theme.bgDeep}
              innerColor={theme.accent}
            />
          </div>
        </div>

        <div
          className={`w-full min-w-0 md:col-span-7 ${
            even ? "" : "md:order-1"
          }`}
        >
          {/* 1) VELVET DRAWER */}
          {keepsake.id === "drawer" ? (
            <div className="relative min-h-[240px] w-full overflow-hidden rounded-xl border-4 border-[#6e2b3c] bg-[#2a1017] p-6 shadow-[var(--shadow-lifted)] sm:p-8">
              <div className="flex flex-col items-center gap-5 rounded-lg bg-[#fffaf2] p-6 text-[#261e16] sm:flex-row">
                <img
                  src="/assets/her/photos/2088354442099496.jpg"
                  alt=""
                  className="h-32 w-24 shrink-0 rotate-[-3deg] border-4 border-white object-cover shadow-md"
                />
                <div>
                  <p className="type-serif text-lg leading-relaxed">
                    {keepsake.reveal}
                  </p>
                  <p className="type-hand mt-2 text-2xl text-[#8e3e56]">
                    {keepsake.subtext}
                  </p>
                </div>
              </div>

              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 200 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 40) setOpened(true);
                }}
                onClick={() => setOpened((o) => !o)}
                animate={{ y: opened ? "88%" : "0%" }}
                transition={{ type: "spring", stiffness: 200, damping: 22 }}
                className="absolute inset-0 z-20 flex cursor-grab flex-col items-center justify-center bg-gradient-to-b from-[#7a2128] to-[#4f1218] text-amber-100 shadow-2xl active:cursor-grabbing"
              >
                <span className="h-4 w-16 rounded-full border-2 border-amber-200/70 bg-amber-300/20" />
                <p className="type-masthead mt-4 text-2xl tracking-wider">
                  {opened ? "TAP TO SHUT DRAWER" : "PULL RIBBON DOWN"}
                </p>
                <span className="mt-2 text-xs tracking-[0.2em] text-amber-200/80 uppercase">
                  ↕ Drag or tap to slide open
                </span>
              </motion.div>
            </div>
          ) : keepsake.id === "sleeve" ? (
            /* 2) PARCHMENT BOOKMARK POCKET */
            <div className="relative w-full pt-12">
              <motion.div
                drag="y"
                dragConstraints={{ top: -110, bottom: 0 }}
                onClick={() => setOpened((o) => !o)}
                animate={{ y: opened ? -88 : 18 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="material-paper relative z-10 mx-auto w-full cursor-grab border-2 border-[#486b42]/40 bg-[#fffdf7] p-7 shadow-xl active:cursor-grabbing"
              >
                <p className="type-label text-[10px] text-[#486b42]">
                  {opened ? "BOOKMARK PULLED" : "↕ DRAG BOOKMARK UP TO READ"}
                </p>
                <p className="type-serif mt-3 text-lg leading-relaxed text-[#1f2b1c] sm:text-xl">
                  {keepsake.reveal}
                </p>
                <p className="type-hand mt-3 text-2xl text-[#486b42]">
                  {keepsake.subtext}
                </p>
              </motion.div>

              <div
                onClick={() => setOpened((o) => !o)}
                className="material-kraft relative z-20 -mt-32 flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-b-2xl border-t-4 border-dashed border-[#486b42]/60 shadow-2xl"
              >
                <span className="type-masthead text-2xl text-[#243620]">
                  {opened ? "TUCK BACK IN ↓" : "PULL BOOKMARK OUT ↑"}
                </span>
              </div>
            </div>
          ) : keepsake.id === "polaroid" ? (
            /* 3) GOLD-FOIL SCRATCH-OFF */
            <div className="material-paper relative w-full bg-[#fffdf7] p-5 shadow-[var(--shadow-lifted)] sm:p-8">
              <WashiTape color="#c0392b" rotate={-3} className="-top-3 left-8" />
              <ScratchFoil
                reveal={keepsake.reveal}
                subtext={keepsake.subtext}
              />
            </div>
          ) : keepsake.id === "filmstrip" ? (
            /* 4) SPROCKET FILMSTRIP */
            <motion.div
              drag="x"
              dragConstraints={{ left: -24, right: 24 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -15) {
                  setFilmIdx((i) => (i + 1) % FILM_LINES.length);
                } else if (info.offset.x > 15) {
                  setFilmIdx(
                    (i) => (i - 1 + FILM_LINES.length) % FILM_LINES.length
                  );
                }
              }}
              className="relative w-full cursor-grab rounded-xl bg-[#1a1820] p-5 shadow-[var(--shadow-lifted)] active:cursor-grabbing sm:p-7"
            >
              <div
                aria-hidden="true"
                className="mb-3 flex justify-between gap-2 overflow-hidden"
              >
                {Array.from({ length: 20 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-3.5 w-2.5 shrink-0 rounded-[2px] bg-white/80"
                  />
                ))}
              </div>
              <div className="mb-4 grid grid-cols-4 gap-2">
                {FILM_LINES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Frame ${i + 1}`}
                    onClick={() => setFilmIdx(i)}
                    className={`h-2.5 cursor-pointer rounded-full transition-colors ${
                      i === filmIdx ? "bg-rose-300" : "bg-white/25"
                    }`}
                  />
                ))}
              </div>
              <div className="rounded-lg bg-[#fffdf7] px-6 py-10 text-[#261e16]">
                <p className="type-label text-[10px] text-[#9e1b32]">
                  FRAME {filmIdx + 1} OF {FILM_LINES.length} · SWIPE OR TAP
                </p>
                <motion.p
                  key={filmIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="type-serif mt-3 text-xl italic sm:text-2xl"
                >
                  “{FILM_LINES[filmIdx]}”
                </motion.p>
              </div>
              <div
                aria-hidden="true"
                className="mt-4 flex justify-between gap-2 overflow-hidden"
              >
                {Array.from({ length: 20 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-3.5 w-2.5 shrink-0 rounded-[2px] bg-white/80"
                  />
                ))}
              </div>
            </motion.div>
          ) : keepsake.id === "giftbox" ? (
            /* 5) GIFT BOX WITH BOW & LID */
            <div className="relative min-h-[240px] w-full overflow-hidden rounded-xl border-4 border-[#b83b5e] bg-[#fffdf7] p-8 shadow-[var(--shadow-lifted)] sm:p-10">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <img
                  src="/assets/stickers/green/scrapbook_sticker_00045_.png"
                  alt=""
                  className="h-24 w-24 object-contain"
                />
                <div>
                  <p className="type-serif text-xl leading-relaxed text-[#35141c]">
                    {keepsake.reveal}
                  </p>
                  <p className="type-hand mt-2 text-2xl text-[#9c2229]">
                    {keepsake.subtext}
                  </p>
                </div>
              </div>

              <motion.div
                onClick={() => setOpened((o) => !o)}
                animate={{ y: opened ? "-92%" : "0%", rotate: opened ? -4 : 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
                className="absolute inset-0 z-20 flex cursor-pointer flex-col items-center justify-center bg-[#f6cad6] shadow-2xl"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-[#c0392b]/85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 bg-[#c0392b]/85"
                />
                <img
                  src="/assets/stickers/pink/scrapbook_sticker_00050_.png"
                  alt=""
                  className="relative z-10 h-20 w-20 object-contain drop-shadow-md"
                />
                <span className="type-masthead relative z-10 mt-2 rounded-full bg-white/90 px-5 py-1.5 text-lg text-[#8e172c] shadow-sm">
                  {opened ? "TAP TO RE-WRAP" : "UNTIE BOW TO UNWRAP"}
                </span>
              </motion.div>
            </div>
          ) : (
            /* 6) HINGED WINDOW SHUTTERS */
            <div className="relative min-h-[260px] w-full overflow-hidden rounded-xl border-4 border-[#5a7d9a] bg-[#0e1928] p-10 text-amber-50 shadow-[var(--shadow-lifted)] sm:p-14">
              <img
                src="/assets/backgrounds/golden/0.jpg"
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
              />
              <div
                onClick={() => setOpened(false)}
                className="relative z-10 cursor-pointer text-center"
              >
                <p className="type-serif text-lg leading-relaxed sm:text-xl">
                  {keepsake.reveal}
                </p>
                <p className="type-hand mt-3 text-3xl text-amber-200">
                  {keepsake.subtext}
                </p>
              </div>

              <motion.div
                drag="x"
                dragConstraints={{ left: -240, right: 0 }}
                onClick={() => setOpened(true)}
                animate={{ x: opened ? "-92%" : "0%" }}
                transition={{ duration: 0.85, ease: [0.22, 0.68, 0.24, 1] }}
                className="absolute inset-y-0 left-0 z-20 flex w-1/2 cursor-grab items-center justify-end border-r-2 border-amber-200/60 bg-[#dceaf6] pr-3 text-[#275782] shadow-xl active:cursor-grabbing"
              >
                <span className="type-label text-[10px]">← SWIPE</span>
              </motion.div>
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 240 }}
                onClick={() => setOpened(true)}
                animate={{ x: opened ? "92%" : "0%" }}
                transition={{ duration: 0.85, ease: [0.22, 0.68, 0.24, 1] }}
                className="absolute inset-y-0 right-0 z-20 flex w-1/2 cursor-grab items-center justify-start border-l-2 border-amber-200/60 bg-[#dceaf6] pl-3 text-[#275782] shadow-xl active:cursor-grabbing"
              >
                <span className="type-label text-[10px]">OPEN →</span>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function KeepsakesScene() {
  return (
    <div className="relative w-full">
      <div className="mx-auto max-w-4xl px-5 pt-24 pb-16 text-center sm:px-8">
        <p className="type-label text-xs text-[#a8741a]">
          TUCKED INSIDE FOR YOU
        </p>
        <h2
          id="keepsakes-title"
          className="type-masthead mt-3 text-5xl text-[#2b2114] sm:text-7xl"
        >
          LITTLE SECRETS TUCKED INSIDE
        </h2>
        <p className="type-hand mt-2 text-2xl text-[#6b4f1d]">
          Pull the drawer, slide the bookmark, scratch the gold foil, untie the
          bow, and open the window.
        </p>
      </div>

      {KEEPSAKES.map((k, idx) => (
        <KeepsakePage key={k.id} keepsake={k} index={idx} />
      ))}
    </div>
  );
}
