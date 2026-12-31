"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useScrapbook } from "./ScrapbookContext";
import { ensureGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import type { Palette, SceneId } from "@/content/types";

interface ChapterSectionProps {
  id: SceneId;
  titleId: string;
  palette: Palette;
  torn?: boolean;
  children: ReactNode;
}

export function ChapterSection({
  id,
  titleId,
  palette,
  torn = true,
  children,
}: ChapterSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { setScene } = useScrapbook();

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    ensureGsap();

    const st = ScrollTrigger.create({
      trigger: node,
      start: "top 45%",
      end: "bottom 45%",
      onEnter: () => setScene(id),
      onEnterBack: () => setScene(id),
    });

    const band = node.querySelector<HTMLElement>("[data-chapter-band]");
    let bandTween: gsap.core.Tween | null = null;
    if (
      band &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      bandTween = gsap.fromTo(
        band,
        { xPercent: -100 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top bottom",
            end: "top 55%",
            scrub: 0.4,
          },
        }
      );
    }

    return () => {
      st.kill();
      bandTween?.scrollTrigger?.kill();
      bandTween?.kill();
    };
  }, [id, setScene]);

  return (
    <section
      ref={sectionRef}
      id={`scene-${id}`}
      aria-labelledby={titleId}
      className="relative isolate overflow-x-clip"
      style={{ color: palette.ink }}
    >
      {/* Full-bleed paper stock */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ backgroundColor: palette.bg }}
      />

      {/* Scrubbed gingham hand-over band */}
      {torn && (
        <div
          aria-hidden="true"
          data-chapter-band
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-9 sm:h-12"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, ${palette.gingham} 0 12px, transparent 12px 24px), repeating-linear-gradient(0deg, ${palette.gingham} 0 12px, transparent 12px 24px)`,
            opacity: 0.28,
          }}
        />
      )}

      {/* Torn-paper top edge overlapping previous chapter */}
      {torn && (
        <div
          aria-hidden="true"
          className="edge-torn-top pointer-events-none absolute inset-x-0 top-[-32px] z-10 h-[44px] sm:top-[-44px] sm:h-[58px]"
          style={{
            backgroundColor: palette.bg,
            filter: "drop-shadow(0 6px 6px rgb(24 12 18 / 0.28))",
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </section>
  );
}

/**
 * Scroll reveal without pre-hiding elements at opacity: 0 on mount.
 */
export function useChapterReveal(
  scopeRef: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const node = scopeRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(node.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (items.length === 0) return;

    const animated = new WeakSet<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (animated.has(el)) return;
          animated.add(el);
          observer.unobserve(el);

          const mode = el.dataset.reveal || "up";
          const delay = Number.parseFloat(el.dataset.revealDelay ?? "0") || 0;
          let fromVars: gsap.TweenVars = {
            y: 28,
            opacity: 0.3,
            rotate: i % 2 === 0 ? -1.5 : 1.5,
          };
          let toVars: gsap.TweenVars = {
            x: 0,
            y: 0,
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.62,
            delay,
            ease: "power3.out",
            clearProps: "opacity,transform,clipPath",
          };

          if (mode === "left") {
            fromVars = { x: -34, y: 8, opacity: 0.3, rotate: -2 };
          } else if (mode === "right") {
            fromVars = { x: 34, y: 8, opacity: 0.3, rotate: 2 };
          } else if (mode === "pop") {
            fromVars = { scale: 0.82, opacity: 0.3, rotate: -5 };
            toVars = { ...toVars, duration: 0.52, ease: "back.out(1.6)" };
          } else if (mode === "write") {
            fromVars = { clipPath: "inset(0 100% 0 0)", opacity: 0.5, x: -8 };
            toVars = {
              ...toVars,
              clipPath: "inset(0 0% 0 0)",
              opacity: 1,
              x: 0,
              duration: 0.78,
              ease: "power2.out",
            };
          }

          gsap.fromTo(el, fromVars, toVars);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );

    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, [scopeRef]);
}

/**
 * Desktop parallax drift for scattered scrapbook elements.
 */
export function useParallax(
  scopeRef: React.RefObject<HTMLElement | null>,
  enabled = true
) {
  useEffect(() => {
    const node = scopeRef.current;
    if (!node || !enabled) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureGsap();
    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>("[data-parallax]");
      for (const layer of layers) {
        const speed = Number.parseFloat(layer.dataset.parallax ?? "0.15");
        if (!Number.isFinite(speed)) continue;
        gsap.fromTo(
          layer,
          { yPercent: speed * 28 },
          {
            yPercent: -speed * 28,
            ease: "none",
            scrollTrigger: {
              trigger: layer,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, node);

    return () => ctx.revert();
  }, [scopeRef, enabled]);
}
