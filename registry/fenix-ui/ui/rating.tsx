"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const sizes = { sm: "size-4", md: "size-5", lg: "size-7" } as const;

type RatingProps = {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  allowHalf?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  size?: keyof typeof sizes;
  label?: string;
  className?: string;
};

const decimal = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 1 });

function Rating({ value, defaultValue = 0, onValueChange, max = 5, allowHalf = false, readOnly = false, disabled = false, size = "md", label = "Valutazione", className }: RatingProps) {
  const [inner, setInner] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const current = value ?? inner;
  const shown = hover ?? current;
  const step = allowHalf ? 0.5 : 1;
  const interactive = !readOnly && !disabled;

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(0, Math.round(next / step) * step));
    if (value === undefined) setInner(clamped);
    onValueChange?.(clamped);
  };

  const fromPointer = (event: MouseEvent<HTMLElement>, index: number) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const half = allowHalf && event.clientX - rect.left < rect.width / 2;
    return index + (half ? 0.5 : 1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const moves: Record<string, number> = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step };
    if (event.key in moves) {
      event.preventDefault();
      commit(current + (moves[event.key] ?? 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      commit(0);
    } else if (event.key === "End") {
      event.preventDefault();
      commit(max);
    }
  };

  const text = `${decimal.format(current)} su ${max}`;

  return (
    <div
      data-slot="rating"
      role={interactive ? "slider" : "img"}
      aria-label={interactive ? label : `${label}: ${text}`}
      aria-valuemin={interactive ? 0 : undefined}
      aria-valuemax={interactive ? max : undefined}
      aria-valuenow={interactive ? current : undefined}
      aria-valuetext={interactive ? text : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setHover(null)}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        disabled && "opacity-[var(--fenix-opacity-disabled)]",
        interactive && "cursor-pointer",
        className,
      )}
    >
      {Array.from({ length: max }, (_, index) => {
        const fill = Math.min(1, Math.max(0, shown - index));
        return (
          <span
            key={index}
            aria-hidden="true"
            className={cn("relative inline-flex transition-transform duration-[var(--fenix-duration-micro)] ease-spring motion-reduce:transition-none", interactive && hover !== null && index < Math.ceil(hover) && "scale-110")}
            onPointerMove={interactive ? (event) => setHover(fromPointer(event, index)) : undefined}
            onClick={interactive ? (event) => commit(fromPointer(event, index)) : undefined}
          >
            <Star className={cn(sizes[size], "text-fenix-gray-6")} strokeWidth={1.5} fill="currentColor" />
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className={cn(sizes[size], "text-fenix-amber-9")} strokeWidth={1.5} fill="currentColor" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export { Rating };
