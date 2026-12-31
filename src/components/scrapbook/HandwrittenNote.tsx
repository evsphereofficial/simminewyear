import type { ReactNode } from "react";
import { WashiTape } from "./WashiTape";

interface HandwrittenNoteProps {
  children: ReactNode;
  rotate?: number;
  stock?: "paper" | "kraft" | "lined";
  taped?: boolean;
  tapeColor?: string;
  className?: string;
}

export function HandwrittenNote({
  children,
  rotate = -1.5,
  stock = "paper",
  taped = true,
  tapeColor = "#e4c98f",
  className = "",
}: HandwrittenNoteProps) {
  const stockClass =
    stock === "kraft"
      ? "material-kraft text-[#281b10]"
      : stock === "lined"
        ? "material-lined bg-[#fffcf7] text-[#2b1e24]"
        : "material-paper bg-[#fbf7f1] text-[#2b1e24]";

  return (
    <div
      className={`edge-deckled relative p-6 shadow-[var(--shadow-paper)] sm:p-7 ${stockClass} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {taped && <WashiTape color={tapeColor} className="-top-3 left-1/2 -translate-x-1/2" />}
      {children}
    </div>
  );
}
