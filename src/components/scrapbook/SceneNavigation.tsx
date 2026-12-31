"use client";

import { SCENES } from "@/content/story";
import { useScrapbook } from "./ScrapbookContext";

export function SceneNavigation() {
  const { scene, scrollToScene, sparkFireworks } = useScrapbook();

  return (
    <nav
      aria-label="Scrapbook chapters"
      className="fixed bottom-4 left-1/2 z-40 flex max-w-[95vw] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-full border border-white/20 bg-[#1a0c14]/85 px-3 py-2 text-xs text-amber-50 shadow-2xl backdrop-blur-md"
    >
      {SCENES.map((item) => {
        const active = scene === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToScene(item.id)}
            className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 transition-all ${
              active
                ? "bg-amber-300/90 font-semibold text-[#1a0c14] shadow-sm"
                : "text-amber-50/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="mr-1 opacity-60">{item.chapter}</span>
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        );
      })}

      <span aria-hidden="true" className="mx-1 h-4 w-px bg-white/20" />

      <button
        type="button"
        onClick={sparkFireworks}
        title="Launch New Year fireworks"
        className="cursor-pointer whitespace-nowrap rounded-full border border-amber-300/40 bg-rose-900/60 px-3 py-1 font-medium text-amber-200 transition hover:bg-rose-800/80"
      >
        Fireworks
      </button>
    </nav>
  );
}
