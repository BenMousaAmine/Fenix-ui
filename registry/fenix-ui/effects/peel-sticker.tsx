import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type PeelStickerProps = ComponentProps<"div"> & {
  peel?: number;
};

function PeelSticker({ className, peel = 34, children, style, ...props }: PeelStickerProps) {
  return (
    <div
      data-slot="peel-sticker"
      className={cn("group/peel relative isolate [--peel:0px] hover:[--peel:var(--peel-size)] focus-within:[--peel:var(--peel-size)]", className)}
      style={{ "--peel-size": `${peel}px`, ...style } as CSSProperties}
      {...props}
    >
      <div
        className="relative h-full overflow-hidden rounded-2xl border border-border bg-card shadow-md transition-[clip-path] duration-[var(--fenix-duration-snappy)] ease-spring"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - var(--peel)), calc(100% - var(--peel)) 100%, 0 100%)" }}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 size-(--peel) rounded-tl-lg shadow-[-3px_-3px_8px_oklch(0_0_0/0.18)] transition-[width,height] duration-[var(--fenix-duration-snappy)] ease-spring"
        style={{ background: "linear-gradient(135deg, var(--fenix-gray-2) 0%, var(--fenix-gray-5) 50%, transparent 50%)" }}
      />
    </div>
  );
}

export { PeelSticker };
