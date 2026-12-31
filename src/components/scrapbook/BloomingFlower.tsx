"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface BloomingFlowerProps {
  variant?: "peony" | "blossom" | "rose";
  size?: number;
  className?: string;
  petalColor?: string;
  innerColor?: string;
  goldCenter?: string;
  delay?: number;
}

/**
 * Delicate botanical peony / rose / cherry-blossom SVG that blooms open
 * as it enters the viewport and responds gently to hover/tap.
 */
export function BloomingFlower({
  variant = "peony",
  size = 120,
  className = "",
  petalColor = "#f4b8c8",
  innerColor = "#d96b8a",
  goldCenter = "#f0c966",
  delay = 0,
}: BloomingFlowerProps) {
  const [pulse, setPulse] = useState(0);
  const outerPetals = variant === "blossom" ? 5 : 8;
  const innerPetals = variant === "blossom" ? 5 : 6;

  return (
    <motion.button
      type="button"
      aria-label="Bloom flower"
      onClick={() => setPulse((p) => p + 1)}
      whileHover={{ scale: 1.08, rotate: 6 }}
      whileTap={{ scale: 0.94 }}
      className={`relative inline-flex cursor-pointer items-center justify-center border-0 bg-transparent p-0 focus-visible:outline-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="overflow-visible drop-shadow-[0_6px_14px_rgba(30,10,20,0.22)]"
      >
        {/* Soft botanical leaves */}
        <motion.g
          initial={{ scale: 0.3, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay, ease: [0.22, 0.68, 0.24, 1] }}
          style={{ transformOrigin: "60px 60px" }}
        >
          <path
            d="M60 60 C35 85, 16 88, 12 68 C22 58, 42 54, 60 60 Z"
            fill="#5e8260"
            opacity="0.78"
          />
          <path
            d="M60 60 C85 85, 104 88, 108 68 C98 58, 78 54, 60 60 Z"
            fill="#486b4b"
            opacity="0.78"
          />
        </motion.g>

        {/* Outer petals */}
        {Array.from({ length: outerPetals }).map((_, i) => {
          const angle = (360 / outerPetals) * i;
          return (
            <motion.g
              key={`outer-${i}-${pulse}`}
              initial={{ scale: 0.2, opacity: 0, rotate: angle - 18 }}
              whileInView={{ scale: 1, opacity: 0.95, rotate: angle }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 1.05,
                delay: delay + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "60px 60px" }}
            >
              <path
                d={
                  variant === "blossom"
                    ? "M60 60 C46 42, 46 16, 60 12 C74 16, 74 42, 60 60 Z"
                    : "M60 60 C40 46, 38 14, 60 10 C82 14, 80 46, 60 60 Z"
                }
                fill={petalColor}
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="0.8"
              />
            </motion.g>
          );
        })}

        {/* Inner petals */}
        {Array.from({ length: innerPetals }).map((_, i) => {
          const angle = (360 / innerPetals) * i + 22;
          return (
            <motion.g
              key={`inner-${i}-${pulse}`}
              initial={{ scale: 0.15, opacity: 0, rotate: angle + 15 }}
              whileInView={{ scale: 1, opacity: 0.96, rotate: angle }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.95,
                delay: delay + 0.18 + i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "60px 60px" }}
            >
              <path
                d="M60 60 C46 48, 48 24, 60 22 C72 24, 74 48, 60 60 Z"
                fill={innerColor}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="0.6"
              />
            </motion.g>
          );
        })}

        {/* Golden stamen center */}
        <motion.circle
          cx="60"
          cy="60"
          r={variant === "blossom" ? 6 : 8}
          fill={goldCenter}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: delay + 0.35 }}
        />
        <circle cx="57" cy="57" r="1.5" fill="#fff7d6" />
        <circle cx="63" cy="58" r="1.3" fill="#fff7d6" />
        <circle cx="60" cy="63" r="1.4" fill="#fff7d6" />
      </svg>
    </motion.button>
  );
}
