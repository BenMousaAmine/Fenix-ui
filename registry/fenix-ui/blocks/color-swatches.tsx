"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductColor } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";

type ColorSwatchesProps = {
  colors: ReadonlyArray<ProductColor>;
  value: string;
  onValueChange: (name: string) => void;
  unavailable?: ReadonlyArray<string>;
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
};

function isLight(hex: string): boolean {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return r * 0.299 + g * 0.587 + b * 0.114 > 170;
}

function ColorSwatches({ colors, value, onValueChange, unavailable = [], size = "md", showLabel = true, className }: ColorSwatchesProps) {
  return (
    <div data-slot="color-swatches" className={cn("flex flex-col gap-2", className)}>
      {showLabel && (
        <p className="text-body-sm">
          <span className="text-muted-foreground">Colore: </span>
          <span className="font-medium">{value}</span>
        </p>
      )}
      <div role="radiogroup" aria-label="Colore" className="flex flex-wrap gap-2">
        {colors.map((color) => {
          const selected = color.name === value;
          const disabled = unavailable.includes(color.name);
          return (
            <button
              key={color.name}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={disabled ? `${color.name}, esaurito` : color.name}
              disabled={disabled}
              title={color.name}
              onClick={() => onValueChange(color.name)}
              className={cn("relative rounded-full p-0.5 outline-none ring-offset-background transition-shadow focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed", size === "sm" ? "size-7" : "size-10")}
            >
              {selected && <motion.span layoutId={`swatch-ring-${colors.map((item) => item.name).join("")}`} transition={spring.snappy} className="absolute inset-0 rounded-full ring-2 ring-foreground" />}
              <span className={cn("relative flex size-full items-center justify-center rounded-full border border-black/10 dark:border-white/25", disabled && "opacity-40")} style={{ background: color.hex }}>
                {selected && <Check className={cn("size-1/2", isLight(color.hex) ? "text-black/70" : "text-white")} aria-hidden="true" />}
                {disabled && <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -rotate-45 bg-foreground/70" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { ColorSwatches };
