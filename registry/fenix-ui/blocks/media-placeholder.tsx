import { useId } from "react";
import { cn } from "@/lib/utils";

type MediaPlaceholderProps = {
  seed: number;
  label?: string;
  className?: string;
};

function random(seed: number) {
  let value = (seed % 2147483646) + 1;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

function MediaPlaceholder({ seed, label, className }: MediaPlaceholderProps) {
  const id = useId().replace(/:/g, "");
  const next = random(seed);
  const hue = Math.round(next() * 360);
  const dusk = next() > 0.5;
  const sunX = Math.round(20 + next() * 60);
  const sunY = Math.round(dusk ? 52 + next() * 10 : 18 + next() * 18);
  const ridges = Array.from({ length: 3 }, (_, layer) => {
    const base = 58 + layer * 12;
    const points = Array.from({ length: 7 }, (_, index) => `${index * (100 / 6)},${Math.round(base - next() * (24 - layer * 6))}`);
    return { d: `M0,100 L${points.join(" L")} L100,100 Z`, light: 0.62 - layer * 0.14 };
  });
  return (
    <svg data-slot="media-placeholder" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cn("size-full", className)}>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`oklch(${dusk ? 0.55 : 0.78} 0.1 ${(hue + 200) % 360})`} />
          <stop offset="1" stopColor={`oklch(${dusk ? 0.8 : 0.93} 0.09 ${(hue + 40) % 360})`} />
        </linearGradient>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0" stopColor="oklch(0.97 0.06 80)" />
          <stop offset="1" stopColor="oklch(0.97 0.06 80 / 0)" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-sky)`} />
      <circle cx={sunX} cy={sunY} r="22" fill={`url(#${id}-sun)`} />
      <circle cx={sunX} cy={sunY} r="5" fill="oklch(0.98 0.04 85)" />
      {ridges.map((ridge, index) => (
        <path key={index} d={ridge.d} fill={`oklch(${ridge.light} 0.07 ${(hue + 180 + index * 12) % 360})`} />
      ))}
    </svg>
  );
}

export { MediaPlaceholder };
