import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Marquee3dProps = {
  items: ReadonlyArray<ReactNode>;
  columns?: number;
  duration?: number;
  label?: string;
  className?: string;
};

function Marquee3d({ items, columns = 4, duration = 26, label, className }: Marquee3dProps) {
  const groups = Array.from({ length: columns }, (_, column) => items.filter((_, index) => index % columns === column));
  return (
    <div
      data-slot="marquee-3d"
      role={label ? "region" : undefined}
      aria-label={label}
      className={cn("relative h-[32rem] overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]", className)}
    >
      <div className="absolute left-1/2 top-1/2 flex w-[140%] -translate-x-1/2 -translate-y-1/2 justify-center gap-4 [transform:translate(-50%,-50%)_rotateX(52deg)_rotateZ(-42deg)] [transform-style:preserve-3d]">
        {groups.map((group, column) => (
          <div key={column} className="flex w-56 shrink-0 flex-col overflow-visible" style={{ "--marquee-gap": "1rem" } as CSSProperties}>
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy > 0 || undefined}
                data-fenix-motion
                className="flex flex-col gap-4 pb-4"
                style={{ animation: `fenix-marquee-y ${duration + column * 4}s linear infinite`, animationDirection: column % 2 ? "reverse" : "normal" }}
              >
                {group.map((item, index) => (
                  <div key={index}>{item}</div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export { Marquee3d };
