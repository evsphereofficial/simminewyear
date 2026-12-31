"use client";

import { useEffect, useRef } from "react";
import { useScrapbook } from "../scrapbook/ScrapbookContext";
import { HER_ALBUMS } from "@/content/albums";
import { WashiTape } from "../scrapbook/WashiTape";

const ALBUM_COLORS = {
  Moonlit: { accent: "#6c3fa0", bg: "#f4effa" },
  Blooming: { accent: "#b83b5e", bg: "#fcf2f5" },
  "Golden Hour": { accent: "#9e6b14", bg: "#fcf7eb" },
  "Everyday Magic": { accent: "#3d6b47", bg: "#f2f8f3" },
} as const;

export function MemoryLightbox() {
  const { lightboxPhoto, openLightbox, closeLightbox } = useScrapbook();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxPhoto) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxPhoto]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };

    const onClose = () => closeLightbox();
    dialog.addEventListener("click", onClick);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("click", onClick);
      dialog.removeEventListener("close", onClose);
    };
  }, [closeLightbox]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const idx = HER_ALBUMS.findIndex((p) => p.id === lightboxPhoto.id);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && idx >= 0) {
        openLightbox(HER_ALBUMS[(idx + 1) % HER_ALBUMS.length]);
      }
      if (e.key === "ArrowLeft" && idx >= 0) {
        openLightbox(
          HER_ALBUMS[(idx - 1 + HER_ALBUMS.length) % HER_ALBUMS.length]
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxPhoto, openLightbox]);

  const currentIdx = lightboxPhoto
    ? HER_ALBUMS.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;
  const goPrev = () => {
    if (currentIdx < 0) return;
    openLightbox(
      HER_ALBUMS[(currentIdx - 1 + HER_ALBUMS.length) % HER_ALBUMS.length]
    );
  };
  const goNext = () => {
    if (currentIdx < 0) return;
    openLightbox(HER_ALBUMS[(currentIdx + 1) % HER_ALBUMS.length]);
  };

  const colors = lightboxPhoto
    ? ALBUM_COLORS[lightboxPhoto.album]
    : ALBUM_COLORS.Moonlit;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="lightbox-title"
      className="scrapbook-dialog"
    >
      {lightboxPhoto && (
        <div
          className="material-paper relative grid max-h-[88dvh] w-full grid-cols-1 overflow-y-auto p-4 text-[#251e2c] shadow-2xl sm:p-6 md:grid-cols-2 md:gap-6"
          style={{ backgroundColor: colors.bg }}
        >
          <WashiTape
            color={lightboxPhoto.tapeColor}
            rotate={-3}
            className="-top-3 left-10"
          />

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close photo"
            className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white/90 text-sm text-[#251e2c] shadow-sm hover:bg-white"
          >
            ✕
          </button>

          <div className="relative flex items-center justify-center bg-white p-3 pb-6 shadow-md">
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="max-h-[62dvh] w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between py-2 sm:py-4">
            <div>
              <span
                className="type-label text-[11px]"
                style={{ color: colors.accent }}
              >
                {lightboxPhoto.album} Album
              </span>
              <h3
                id="lightbox-title"
                className="type-masthead mt-2 text-3xl text-[#251e2c] sm:text-4xl"
              >
                {lightboxPhoto.title}
              </h3>
              <p className="type-serif mt-4 text-base leading-relaxed text-[#3a2d36] italic sm:text-lg">
                “{lightboxPhoto.poeticCompliment}”
              </p>
              <p
                className="type-hand mt-5 text-2xl"
                style={{ color: colors.accent }}
              >
                {lightboxPhoto.whisperNote}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4">
              <button
                type="button"
                onClick={goPrev}
                className="cursor-pointer rounded-full border border-black/20 bg-white px-4 py-1.5 text-xs font-semibold tracking-wider uppercase hover:bg-black/5"
              >
                ← Prev
              </button>
              <span className="text-xs text-black/55">
                {currentIdx + 1} / {HER_ALBUMS.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="cursor-pointer rounded-full border border-black/20 bg-white px-4 py-1.5 text-xs font-semibold tracking-wider uppercase hover:bg-black/5"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
