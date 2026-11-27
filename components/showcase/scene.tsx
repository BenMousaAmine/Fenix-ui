import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Scene({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative isolate overflow-hidden rounded-3xl bg-[oklch(0.93_0.04_262)] p-6 dark:bg-[oklch(0.22_0.05_262)]", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-10 -top-10 size-48 rounded-full bg-[oklch(0.62_0.24_262)]" />
        <div className="absolute left-1/2 top-1/3 size-40 rounded-full bg-[oklch(0.66_0.24_340)]" />
        <div className="absolute -bottom-12 right-6 size-52 rounded-full bg-[oklch(0.84_0.16_80)]" />
      </div>
      {children}
    </div>
  );
}
