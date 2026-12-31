"use client";

import { useEffect } from "react";
import { ChapterSection } from "./ChapterSection";
import { ensureGsap } from "@/lib/gsap";
import { SCENES } from "@/content/story";
import { chapterPalettes } from "@/content/palettes";
import CoverScene from "@/scenes/CoverScene";
import OpeningScene from "@/scenes/OpeningScene";
import TimelineScene from "@/scenes/TimelineScene";
import MemoriesScene from "@/scenes/MemoriesScene";
import UniverseScene from "@/scenes/UniverseScene";
import WeatherScene from "@/scenes/WeatherScene";
import DreamsScene from "@/scenes/DreamsScene";
import ChatsScene from "@/scenes/ChatsScene";
import FavoritesScene from "@/scenes/FavoritesScene";
import KeepsakesScene from "@/scenes/KeepsakesScene";
import LetterScene from "@/scenes/LetterScene";
import FinaleScene from "@/scenes/FinaleScene";
import type { SceneId } from "@/content/types";

const SCENE_COMPONENTS: Record<SceneId, React.ComponentType> = {
  cover: CoverScene,
  opening: OpeningScene,
  timeline: TimelineScene,
  memories: MemoriesScene,
  universe: UniverseScene,
  weather: WeatherScene,
  dreams: DreamsScene,
  chats: ChatsScene,
  favorites: FavoritesScene,
  keepsakes: KeepsakesScene,
  letter: LetterScene,
  finale: FinaleScene,
};

export function SceneHost() {
  useEffect(() => {
    const { ScrollTrigger } = ensureGsap();
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main id="main" className="relative z-10 pb-20" tabIndex={-1}>
      {SCENES.map((meta, index) => {
        const Scene = SCENE_COMPONENTS[meta.id];
        return (
          <ChapterSection
            key={meta.id}
            id={meta.id}
            titleId={`${meta.id}-title`}
            palette={chapterPalettes[meta.id]}
            torn={index > 0}
          >
            <Scene />
          </ChapterSection>
        );
      })}
    </main>
  );
}
