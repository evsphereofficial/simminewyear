"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { HerAlbumPhoto, SceneId } from "@/content/types";

interface ScrapbookContextValue {
  scene: SceneId;
  setScene: (id: SceneId) => void;
  scrollToScene: (id: SceneId) => void;
  lightboxPhoto: HerAlbumPhoto | null;
  openLightbox: (photo: HerAlbumPhoto) => void;
  closeLightbox: () => void;
  reducedMotion: boolean;
  fireworkTrigger: number;
  sparkFireworks: () => void;
  bookOpened: boolean;
  openBook: () => void;
}

const ScrapbookContext = createContext<ScrapbookContextValue | null>(null);

export function ScrapbookProvider({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState<SceneId>("cover");
  const [lightboxPhoto, setLightboxPhoto] = useState<HerAlbumPhoto | null>(
    null
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const [fireworkTrigger, setFireworkTrigger] = useState(0);
  const [bookOpened, setBookOpened] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const scrollToScene = useCallback((id: SceneId) => {
    const el = document.getElementById(`scene-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const sparkFireworks = useCallback(() => {
    setFireworkTrigger((c) => c + 1);
  }, []);

  const openBook = useCallback(() => {
    setBookOpened(true);
    setFireworkTrigger((c) => c + 1);
    setTimeout(() => {
      scrollToScene("opening");
    }, 320);
  }, [scrollToScene]);

  const openLightbox = useCallback((photo: HerAlbumPhoto) => {
    setLightboxPhoto(photo);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxPhoto(null);
  }, []);

  return (
    <ScrapbookContext.Provider
      value={{
        scene,
        setScene,
        scrollToScene,
        lightboxPhoto,
        openLightbox,
        closeLightbox,
        reducedMotion,
        fireworkTrigger,
        sparkFireworks,
        bookOpened,
        openBook,
      }}
    >
      {children}
    </ScrapbookContext.Provider>
  );
}

export function useScrapbook() {
  const ctx = useContext(ScrapbookContext);
  if (!ctx) {
    throw new Error("useScrapbook must be used inside ScrapbookProvider");
  }
  return ctx;
}
