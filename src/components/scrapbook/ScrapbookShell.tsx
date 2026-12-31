"use client";

import { MotionConfig } from "framer-motion";
import { ScrapbookProvider, useScrapbook } from "./ScrapbookContext";
import { SceneHost } from "./SceneHost";
import { FireworksCanvas } from "./FireworksCanvas";
import { ScrapbookLoader } from "./ScrapbookLoader";
import { MusicPlayer } from "./MusicPlayer";
import { MemoryLightbox } from "@/components/overlay/MemoryLightbox";
import { chapterPalettes } from "@/content/palettes";

function Backdrop() {
  const { scene, reducedMotion } = useScrapbook();
  const palette = chapterPalettes[scene];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden transform-gpu"
    >
      <div
        className="absolute inset-0 transition-[background-color] duration-[900ms] ease-in-out"
        style={{ backgroundColor: palette.bg }}
      />
      <div
        className="absolute inset-0 transition-[background-color] duration-[900ms] ease-in-out"
        style={{
          background: `radial-gradient(120% 90% at 50% 0%, transparent 30%, ${palette.bgDeep}88 100%)`,
        }}
      />
      <div className="material-paper absolute inset-0 opacity-30" />
      {!reducedMotion && (
        <div className="animate-idle-sway absolute inset-0 bg-[radial-gradient(58%_42%_at_20%_10%,rgb(255_244_220/0.25),transparent_60%)]" />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(125%_95%_at_50%_35%,transparent_38%,rgb(18_8_14/0.32)_100%)]" />
    </div>
  );
}

export function ScrapbookShell() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrapbookProvider>
        <div className="relative min-h-dvh">
          <ScrapbookLoader />
          <MusicPlayer />
          <a href="#main" className="skip-link">
            Skip to the scrapbook
          </a>
          <Backdrop />
          <FireworksCanvas />
          <SceneHost />
          <MemoryLightbox />
        </div>
      </ScrapbookProvider>
    </MotionConfig>
  );
}
