interface WashiTapeProps {
  color?: string;
  rotate?: number;
  className?: string;
}

export function WashiTape({
  color = "#e4c98f",
  rotate = -2,
  className = "",
}: WashiTapeProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 h-6 w-24 opacity-80 shadow-sm ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        backgroundColor: color,
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0 6px, transparent 6px 12px)",
        clipPath:
          "polygon(3% 0%, 97% 2%, 100% 50%, 96% 98%, 2% 100%, 0% 50%)",
      }}
    />
  );
}
