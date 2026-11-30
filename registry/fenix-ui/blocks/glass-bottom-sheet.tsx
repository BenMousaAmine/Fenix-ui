"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

export type GlassSheetDetent = "peek" | "half" | "full";

type GlassBottomSheetProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  detent?: GlassSheetDetent;
  defaultDetent?: GlassSheetDetent;
  onDetentChange?: (detent: GlassSheetDetent) => void;
  peekHeight?: number;
  className?: string;
};

const order: ReadonlyArray<GlassSheetDetent> = ["peek", "half", "full"];

function GlassBottomSheet({ title, subtitle, children, detent, defaultDetent = "half", onDetentChange, peekHeight = 96, className }: GlassBottomSheetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState<GlassSheetDetent>(defaultDetent);
  const [drag, setDrag] = useState<{ start: number; base: number; max: number; offset: number } | null>(null);
  const current = detent ?? inner;

  const setDetent = (next: GlassSheetDetent) => {
    setInner(next);
    onDetentChange?.(next);
  };

  const offsetFor = (value: GlassSheetDetent) => {
    const full = ref.current?.offsetHeight ?? 0;
    if (value === "full") return 0;
    if (value === "half") return full / 2;
    return Math.max(full - peekHeight, 0);
  };

  const translate = drag ? Math.min(Math.max(drag.base + drag.offset, 0), drag.max) : null;

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ start: event.clientY, base: offsetFor(current), max: offsetFor("peek"), offset: 0 });
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    setDrag({ ...drag, offset: event.clientY - drag.start });
  };

  const onPointerUp = () => {
    if (!drag) return;
    if (Math.abs(drag.offset) < 4) {
      const index = order.indexOf(current);
      setDetent(order[(index + 1) % order.length] ?? "half");
    } else {
      const position = drag.base + drag.offset;
      const nearest = order.reduce((best, item) => (Math.abs(offsetFor(item) - position) < Math.abs(offsetFor(best) - position) ? item : best), current);
      setDetent(nearest);
    }
    setDrag(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = order.indexOf(current);
    if (event.key === "ArrowUp" && index < order.length - 1) {
      event.preventDefault();
      setDetent(order[index + 1] ?? current);
    } else if (event.key === "ArrowDown" && index > 0) {
      event.preventDefault();
      setDetent(order[index - 1] ?? current);
    }
  };

  const style = translate === null ? { transform: `translateY(${current === "full" ? "0px" : current === "half" ? "50%" : `calc(100% - ${peekHeight}px)`})` } : { transform: `translateY(${translate}px)` };

  return (
    <div ref={ref} style={style} className={cn("absolute inset-x-2 bottom-2 top-6 z-10 will-change-transform", !drag && "transition-transform duration-[var(--fenix-duration-sheet)] ease-spring motion-reduce:transition-none", className)}>
      <GlassSurface radius={30} optics={{ thickness: 26, bevel: 24, frost: 8, tint: 0.45 }} role="dialog" aria-label={title} className="flex size-full flex-col overflow-hidden">
        <div onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={() => setDrag(null)} className="flex shrink-0 cursor-grab touch-none flex-col items-center gap-2 px-5 pb-3 pt-2 active:cursor-grabbing">
          <button
            type="button"
            aria-label={`Resize sheet, ${current}`}
            onKeyDown={onKeyDown}
            className="flex h-4 w-14 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span aria-hidden="true" className="h-1.5 w-10 rounded-full bg-foreground/25" />
          </button>
          <div className="flex w-full flex-col">
            <span className="text-title-sm">{title}</span>
            {subtitle && <span className="text-footnote text-foreground/65">{subtitle}</span>}
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">{children}</div>
      </GlassSurface>
    </div>
  );
}

export { GlassBottomSheet };
