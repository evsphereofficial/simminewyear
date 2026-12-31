"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { gsap } from "@/lib/gsap";
import { useScrapbook } from "@/components/scrapbook/ScrapbookContext";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import { WashiTape } from "@/components/scrapbook/WashiTape";
import { Sticker } from "@/components/scrapbook/Sticker";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";
import { POLISHED_STICKERS } from "@/content/stickers";
import { STORY_META } from "@/content/story";

export default function CoverScene() {
  const { reducedMotion, scrollToScene, sparkFireworks } = useScrapbook();
  const [userOpened, setUserOpened] = useState(false);
  const open = userOpened || reducedMotion;

  const scopeRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bookRef = useRef<HTMLDivElement | null>(null);
  const coverRef = useRef<HTMLDivElement | null>(null);
  const curlSheenRef = useRef<HTMLDivElement | null>(null);
  const inviteRef = useRef<HTMLDivElement | null>(null);

  const dragSession = useRef<{
    pointerId: number;
    startX: number;
    width: number;
    progress: number;
    moved: boolean;
  } | null>(null);

  useParallax(scopeRef, !reducedMotion);
  useChapterReveal(scopeRef);

  useEffect(() => {
    if (!reducedMotion) return;
    gsap.set(stageRef.current, { x: 0 });
    gsap.set(coverRef.current, { rotateY: -170 });
  }, [reducedMotion]);

  const applyBend = (progress: number) => {
    const bend = Math.sin(progress * Math.PI);
    gsap.set(coverRef.current, {
      rotateY: -170 * progress,
      skewY: -7.5 * bend,
      scaleX: 1 - 0.04 * bend,
    });
    if (curlSheenRef.current) {
      gsap.set(curlSheenRef.current, {
        opacity: 0.15 + 0.55 * bend,
        xPercent: -35 * progress,
      });
    }
    if (
      typeof window !== "undefined" &&
      window.innerWidth >= 768 &&
      stageRef.current
    ) {
      const baseShift = -(stageRef.current.clientWidth * 0.25);
      gsap.set(stageRef.current, { x: baseShift * (1 - progress) });
    }
  };

  const completeOpen = () => {
    if (open) return;
    setUserOpened(true);
    sparkFireworks();
    const inviteItems = inviteRef.current
      ? Array.from(inviteRef.current.querySelectorAll("[data-invite]"))
      : [];
    const state = { p: dragSession.current?.progress ?? 0 };
    const tl = gsap.timeline();
    tl.to(
      state,
      {
        p: 1,
        duration: 1.05,
        ease: "power3.inOut",
        onUpdate: () => applyBend(state.p),
      },
      0
    );
    if (inviteItems.length > 0) {
      tl.from(
        inviteItems,
        {
          y: 18,
          opacity: 0,
          stagger: 0.09,
          duration: 0.45,
          ease: "power2.out",
        },
        0.48
      );
    }
  };

  const snapClosed = () => {
    if (open) return;
    const state = { p: dragSession.current?.progress ?? 0 };
    gsap.to(state, {
      p: 0,
      duration: 0.48,
      ease: "power3.out",
      onUpdate: () => applyBend(state.p),
      onComplete: () => {
        gsap.set([stageRef.current, coverRef.current], {
          clearProps: "transform",
        });
      },
    });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (open) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const width = event.currentTarget.getBoundingClientRect().width || 360;
    dragSession.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      width,
      progress: 0,
      moved: false,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = dragSession.current;
    if (!active || active.pointerId !== event.pointerId || open) return;
    const deltaX = active.startX - event.clientX;
    if (Math.abs(deltaX) > 6) active.moved = true;
    const progress = Math.min(1, Math.max(0, deltaX / (active.width * 0.78)));
    active.progress = progress;
    applyBend(progress);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = dragSession.current;
    if (!active || active.pointerId !== event.pointerId) return;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    dragSession.current = null;
    if (!active.moved || active.progress >= 0.2) {
      completeOpen();
    } else {
      snapClosed();
    }
  };

  const handlePointerCancel = () => {
    dragSession.current = null;
    snapClosed();
  };

  return (
    <div
      ref={scopeRef}
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 pt-10 pb-24 sm:px-6 sm:py-16"
    >
      <h1 id="cover-title" className="sr-only">
        {STORY_META.title} Happy New Year 2027, Shereen
      </h1>

      {/* ── Desk ground: New Year background + old newspaper + crowded scatter ── */}
      <img
        src="/assets/backgrounds/extras/1.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
      />
      <img
        src={craftPaper(PAPER_SCAN.oldNewspaper)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-22 mix-blend-overlay"
      />
      <img
        src={craftPaper(PAPER_SCAN.redGinghamSwatch)}
        alt=""
        aria-hidden="true"
        data-parallax="0.32"
        className="lift-soft pointer-events-none absolute top-4 -left-10 w-44 -rotate-[14deg] opacity-90 sm:w-72"
      />
      <img
        src={craftElement(CRAFT.driedRoses)}
        alt=""
        aria-hidden="true"
        data-parallax="0.28"
        className="lift-soft pointer-events-none absolute top-6 right-2 w-28 rotate-[14deg] opacity-95 sm:top-12 sm:right-10 sm:w-40"
      />
      <img
        src={craftElement(CRAFT.books)}
        alt=""
        aria-hidden="true"
        data-parallax="0.2"
        className="lift-soft pointer-events-none absolute bottom-16 -left-6 w-28 -rotate-[8deg] opacity-90 sm:w-44"
      />
      <img
        src={POLISHED_STICKERS.red[8]}
        alt=""
        aria-hidden="true"
        data-parallax="-0.22"
        className="lift-soft pointer-events-none absolute right-4 bottom-12 hidden w-32 rotate-[8deg] opacity-95 sm:block sm:w-40"
      />
      <img
        src={craftElement(CRAFT.pocketWatch)}
        alt=""
        aria-hidden="true"
        data-parallax="0.24"
        className="lift-soft pointer-events-none absolute top-32 left-4 hidden w-24 -rotate-[10deg] opacity-90 sm:block sm:w-32"
      />
      <img
        src={POLISHED_STICKERS.golden[3]}
        alt=""
        aria-hidden="true"
        data-parallax="0.18"
        className="lift-soft pointer-events-none absolute top-24 right-24 hidden w-24 opacity-95 md:block"
      />
      <img
        src={POLISHED_STICKERS.red[2]}
        alt=""
        aria-hidden="true"
        data-parallax="-0.15"
        className="lift-soft pointer-events-none absolute top-1/2 -left-6 hidden w-28 -rotate-12 opacity-90 lg:block"
      />
      <img
        src={POLISHED_STICKERS.gothic[2]}
        alt=""
        aria-hidden="true"
        data-parallax="0.16"
        className="lift-soft pointer-events-none absolute top-1/2 right-6 hidden w-28 rotate-12 opacity-90 lg:block"
      />
      <div className="pointer-events-auto absolute bottom-8 left-[22%] z-20 hidden lg:block">
        <Sticker
          src={POLISHED_STICKERS.texts[0]}
          alt="Love you"
          whisper="Happy New Year 2027, my love."
          rotate={-12}
          size={94}
        />
      </div>

      {/* ── Physical 3D Hinged Scrapbook (explicit height so it NEVER vanishes!) ── */}
      <div className="relative z-10 mx-auto w-full max-w-[380px] md:max-w-[54rem]">
        <div ref={stageRef} className="cover-stage w-full">
          <div
            ref={bookRef}
            className="book h-[500px] w-full sm:h-[540px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Right-hand inside page: The Invitation */}
            <div
              ref={inviteRef}
              className="absolute inset-y-0 right-0 left-0 overflow-hidden rounded-[10px] border border-[#d8c9a9] bg-[#fbf7f1] px-6 py-8 text-[#242326] shadow-[var(--shadow-lifted)] md:left-1/2 md:rounded-l-none md:px-10 md:py-10"
              style={{ visibility: open ? "visible" : "hidden" }}
            >
              <div
                aria-hidden="true"
                className="material-lined pointer-events-none absolute inset-0 opacity-65"
              />
              <img
                src={craftPaper(PAPER_SCAN.ginghamNoteCard)}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -right-10 w-44 rotate-[10deg] opacity-70"
              />
              <WashiTape color="#b83b5e" rotate={-8} className="top-6 -left-3" />
              <div
                aria-hidden="true"
                className="lace-trim pointer-events-none absolute inset-x-0 bottom-0 h-4 text-[#efe4d6] opacity-85"
              />

              {/* Full-frame mini polaroid inside the invitation */}
              <div
                className="pointer-events-none absolute right-4 bottom-6 z-20 hidden w-28 bg-white p-1.5 pb-4 shadow-lg sm:block"
                style={{ transform: "rotate(6deg)" }}
              >
                <img
                  src="/assets/her/photos/2088354442099496.jpg"
                  alt="Shereen"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <div className="relative z-10 flex h-full flex-col justify-center gap-3.5">
                <p
                  data-invite
                  className="type-label text-[11px] text-[#9e1b32]"
                >
                  31 DECEMBER 2026 · MIDNIGHT EDITION
                </p>
                <h2
                  data-invite
                  className="type-masthead text-[clamp(2rem,4.5vw,3.1rem)] text-[#24161c]"
                >
                  HAPPY NEW YEAR 2027, SHEREEN
                </h2>
                <p
                  data-invite
                  className="type-hand text-[clamp(1.25rem,2.6vw,1.65rem)] leading-snug text-[#6c3fa0]"
                >
                  “I am the happiest person alive to be starting one more year
                  with you.”
                </p>
                <p
                  data-invite
                  className="type-serif max-w-xs text-sm leading-relaxed text-[#4a3b42]"
                >
                  Scroll down through our 2026, your six colors, every poem
                  written for your frames, and a letter waiting at midnight.
                </p>
                <div data-invite className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToScene("opening")}
                    className="cursor-pointer rounded-full border-2 border-[#24161c] bg-[#9e1b32] px-5 py-2 text-xs font-bold tracking-widest text-white uppercase shadow-md transition hover:-translate-y-0.5"
                  >
                    Turn to Chapter 01 ↓
                  </button>
                </div>
              </div>
            </div>

            {/* Front Cover (drag left or tap to swing open in 3D) */}
            <div
              ref={coverRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              className="book-cover absolute inset-y-0 right-0 left-0 cursor-grab select-none active:cursor-grabbing md:left-1/2"
              style={{
                transform: "rotateY(0deg)",
                touchAction: "pan-y",
                pointerEvents: open ? "none" : "auto",
              }}
            >
              <div className="book-face rounded-[10px] border border-[#4a1824] bg-[#45111e] shadow-[var(--shadow-lifted)]">
                <div
                  aria-hidden="true"
                  className="material-kraft pointer-events-none absolute inset-0 opacity-30"
                />
                <img
                  src="/assets/backgrounds/golden/0.jpg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
                />

                <div
                  ref={curlSheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 opacity-0"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 20%, rgba(255,250,240,0.32) 48%, rgba(30,16,6,0.28) 72%, transparent 90%)",
                  }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[6px] border border-[#e4c98f]/75"
                />

                <div
                  data-ribbon
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-8 w-7 bg-gradient-to-r from-[#7a0c1a] via-[#b82038] to-[#5e0814] shadow-md"
                />

                <div className="pointer-events-none absolute top-4 right-4">
                  <BloomingFlower
                    variant="peony"
                    size={76}
                    petalColor="#f2b5c4"
                    innerColor="#9e1b32"
                  />
                </div>

                <div className="relative z-10 flex h-full flex-col items-center justify-center px-10 text-center text-[#fdf4eb]">
                  <p className="type-label text-[10px] text-amber-200/95">
                    FOR MY MOON CHILD · 2027
                  </p>
                  <h2 className="type-masthead mt-3 text-[clamp(2.4rem,5.5vw,3.8rem)] text-amber-50 drop-shadow-md">
                    UNDER A NEW MOON
                  </h2>
                  <p className="type-hand mt-2 text-3xl text-rose-200">
                    Shereen Afreen
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      completeOpen();
                    }}
                    className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-200/80 bg-[#9e1b32] px-6 py-2.5 text-xs font-bold tracking-[0.18em] text-amber-50 uppercase shadow-lg transition hover:scale-105"
                  >
                    Break Seal &amp; Open
                  </button>
                  <span className="mt-2.5 text-[10px] tracking-[0.2em] text-amber-100/70 uppercase">
                    or swipe cover left
                  </span>
                </div>
              </div>

              <div className="book-face book-face-back rounded-[10px] border border-[#d8c9a9] bg-[#f3e7d5] p-6 shadow-inner">
                <div className="flex h-full flex-col items-center justify-center border border-dashed border-[#a9855a]/50 p-6 text-center text-[#4a3525]">
                  <img
                    src={POLISHED_STICKERS.red[7]}
                    alt=""
                    className="w-28 opacity-95"
                  />
                  <p className="type-hand mt-4 text-2xl">
                    “Every season but summer, and every year with you.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
