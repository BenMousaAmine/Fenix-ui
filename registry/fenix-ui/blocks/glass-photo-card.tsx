"use client";

import { useId, useState, type ReactNode } from "react";
import { Heart, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

type GlassPhotoCardProps = {
  title: string;
  location?: string;
  author?: string;
  likes?: number;
  badge?: string;
  photo?: ReactNode;
  className?: string;
};

function Landscape() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.62 0.16 262)" />
          <stop offset="0.55" stopColor="oklch(0.78 0.13 320)" />
          <stop offset="1" stopColor="oklch(0.9 0.11 70)" />
        </linearGradient>
        <linearGradient id={`${id}-lake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.7 0.12 300)" />
          <stop offset="1" stopColor="oklch(0.4 0.1 262)" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${id}-sky)`} />
      <circle cx="268" cy="250" r="46" fill="oklch(0.96 0.08 85)" />
      <path d="M0 300 L70 200 L120 250 L190 150 L260 240 L320 190 L400 270 L400 330 L0 330 Z" fill="oklch(0.46 0.09 285)" />
      <path d="M0 320 L60 260 L130 300 L210 230 L290 300 L350 270 L400 300 L400 340 L0 340 Z" fill="oklch(0.34 0.08 270)" />
      <rect y="330" width="400" height="170" fill={`url(#${id}-lake)`} />
      <ellipse cx="268" cy="372" rx="58" ry="6" fill="oklch(0.95 0.08 85 / 0.7)" />
      <ellipse cx="268" cy="394" rx="38" ry="4" fill="oklch(0.95 0.08 85 / 0.45)" />
      <ellipse cx="268" cy="414" rx="22" ry="3" fill="oklch(0.95 0.08 85 / 0.3)" />
    </svg>
  );
}

function GlassPhotoCard({ title, location, author, likes = 0, badge, photo, className }: GlassPhotoCardProps) {
  const [liked, setLiked] = useState(false);
  const count = likes + (liked ? 1 : 0);
  return (
    <figure className={cn("group relative isolate aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-lg", className)}>
      <div className="absolute inset-0 -z-10 transition-transform duration-[var(--fenix-duration-delight)] ease-spring group-hover:scale-105 motion-reduce:group-hover:scale-100">{photo ?? <Landscape />}</div>
      {badge && (
        <GlassSurface radius={14} optics={{ thickness: 12, bevel: 10, frost: 3, tint: 0.18 }} className="absolute right-3 top-3 px-2.5 py-1 text-caption font-semibold text-white">
          {badge}
        </GlassSurface>
      )}
      <figcaption className="absolute inset-x-3 bottom-3">
        <GlassSurface radius={22} optics={{ thickness: 22, bevel: 18, frost: 5, tint: 0.16 }} className="flex items-center gap-3 p-3.5 text-white [--card-foreground:white]">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="line-clamp-2 text-body font-semibold leading-snug">{title}</span>
            {(location || author) && (
              <span className="flex items-center gap-1 truncate text-caption text-white/80">
                {location && <MapPin className="size-3.5 shrink-0" aria-hidden="true" />}
                <span className="truncate">{[location, author].filter(Boolean).join(" · ")}</span>
              </span>
            )}
          </div>
          <button
            type="button"
            aria-pressed={liked}
            aria-label={liked ? "Unlike" : "Like"}
            onClick={() => setLiked((value) => !value)}
            className="fenix-press flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-3 text-caption font-semibold tabular-nums outline-none ring-1 ring-white/30 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Heart className={cn("size-4", liked && "fill-fenix-pink-9 text-fenix-pink-9")} aria-hidden="true" />
            {count.toLocaleString("en-US")}
          </button>
        </GlassSurface>
      </figcaption>
    </figure>
  );
}

export { GlassPhotoCard };
