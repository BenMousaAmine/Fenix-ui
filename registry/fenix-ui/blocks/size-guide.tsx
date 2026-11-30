"use client";

import { useState } from "react";
import { Ruler } from "lucide-react";
import { cn } from "@/lib/utils";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/registry/fenix-ui/ui/drawer";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type SizeRow = { size: string; chest: number; waist: number; hips: number };

const defaultRows: ReadonlyArray<SizeRow> = [
  { size: "XS", chest: 84, waist: 70, hips: 88 },
  { size: "S", chest: 90, waist: 76, hips: 94 },
  { size: "M", chest: 96, waist: 82, hips: 100 },
  { size: "L", chest: 102, waist: 88, hips: 106 },
  { size: "XL", chest: 108, waist: 94, hips: 112 },
];

type SizeSelectorProps = {
  sizes: ReadonlyArray<string>;
  value: string | null;
  onValueChange: (size: string) => void;
  unavailable?: ReadonlyArray<string>;
  lowStock?: ReadonlyArray<string>;
  invalid?: boolean;
  className?: string;
};

function SizeSelector({ sizes, value, onValueChange, unavailable = [], lowStock = [], invalid = false, className }: SizeSelectorProps) {
  return (
    <div role="radiogroup" aria-label="Size" aria-invalid={invalid || undefined} className={cn("grid grid-cols-[repeat(auto-fill,minmax(3.25rem,1fr))] gap-2", className)}>
      {sizes.map((size) => {
        const selected = size === value;
        const disabled = unavailable.includes(size);
        return (
          <button
            key={size}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={disabled ? `${size}, sold out` : lowStock.includes(size) ? `${size}, only a few left` : size}
            disabled={disabled}
            onClick={() => onValueChange(size)}
            className={cn(
              "relative h-11 rounded-xl border text-body-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:text-muted-foreground disabled:line-through",
              selected ? "border-foreground bg-foreground text-background" : invalid ? "border-danger-text" : "border-border hover:border-foreground",
            )}
          >
            {size}
            {lowStock.includes(size) && !disabled && <span aria-hidden="true" className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-fenix-amber-9" />}
          </button>
        );
      })}
    </div>
  );
}

type SizeGuideProps = {
  rows?: ReadonlyArray<SizeRow>;
  triggerLabel?: string;
  className?: string;
};

function SizeGuide({ rows = defaultRows, triggerLabel = "Size guide", className }: SizeGuideProps) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const format = (value: number) => (unit === "cm" ? String(value) : (value / 2.54).toLocaleString("en-US", { maximumFractionDigits: 1 }));
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger className={cn("inline-flex items-center gap-1.5 text-body-sm text-muted-foreground underline underline-offset-4 outline-none hover:text-foreground focus-visible:text-foreground", className)}>
        <Ruler className="size-4" aria-hidden="true" />
        {triggerLabel}
      </DrawerTrigger>
      <DrawerContent className="sm:[--drawer-content-width:28rem]">
        <DrawerHeader>
          <DrawerTitle>Size guide</DrawerTitle>
          <DrawerDescription>Body measurements, not garment measurements. If you&apos;re between sizes, choose the larger one.</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-5 overflow-y-auto px-4 pb-6">
          <SegmentedControl value={unit} onValueChange={setUnit} size="sm" aria-label="Unit of measurement" className="w-fit">
            <SegmentedControlItem value="cm">Centimeters</SegmentedControlItem>
            <SegmentedControlItem value="in">Inches</SegmentedControlItem>
          </SegmentedControl>
          <div className="overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-body-sm">
              <thead className="bg-muted text-footnote text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Size
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Chest
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Waist
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Hips
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.size} className="border-t border-border">
                    <th scope="row" className="px-4 py-2.5 font-medium">
                      {row.size}
                    </th>
                    <td className="px-4 py-2.5 tabular-nums">{format(row.chest)}</td>
                    <td className="px-4 py-2.5 tabular-nums">{format(row.waist)}</td>
                    <td className="px-4 py-2.5 tabular-nums">{format(row.hips)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-2 rounded-2xl bg-muted/60 p-4 text-body-sm">
            <p className="font-medium">How to measure</p>
            <p className="text-muted-foreground">Chest: at the fullest point, under your arms. Waist: at the narrowest point. Hips: at the fullest point, with feet together.</p>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export { SizeGuide, SizeSelector };
