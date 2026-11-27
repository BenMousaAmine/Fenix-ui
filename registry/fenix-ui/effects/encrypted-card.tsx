"use client";

import { useRef, useState, type ComponentProps, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function randomString(length: number): string {
  let result = "";
  for (let index = 0; index < length; index += 1) result += CHARSET.charAt(Math.floor(Math.random() * CHARSET.length));
  return result;
}

type EncryptedCardProps = ComponentProps<"div"> & {
  color?: string;
  density?: number;
};

function EncryptedCard({ className, color = "var(--primary)", density = 1600, children, onPointerMove, ...props }: EncryptedCardProps) {
  const [noise, setNoise] = useState("");
  const last = useRef(0);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    element.style.setProperty("--my", `${event.clientY - rect.top}px`);
    const now = performance.now();
    if (now - last.current < 60) return;
    last.current = now;
    setNoise(randomString(density));
  };

  const mask = "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), #000 20%, transparent 70%)";

  return (
    <div
      data-slot="encrypted-card"
      onPointerMove={handleMove}
      className={cn("group/encrypted relative isolate overflow-hidden rounded-2xl border border-border bg-card", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-[var(--fenix-duration-snappy)] group-hover/encrypted:opacity-100"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        <div className="absolute inset-0 opacity-80" style={{ background: `linear-gradient(135deg, ${color}, var(--chart-4))` }} />
        <p className="absolute inset-0 break-words font-mono text-caption leading-4 text-white/80 mix-blend-overlay">{noise}</p>
      </div>
      {children}
    </div>
  );
}

export { EncryptedCard };
