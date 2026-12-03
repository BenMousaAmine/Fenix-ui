"use client";

import { useState } from "react";
import { Slider } from "@/registry/fenix-ui/ui/slider";

export default function SliderRange() {
  const [range, setRange] = useState<number | ReadonlyArray<number>>([200, 800]);
  const [from, to] = Array.isArray(range) ? range : [range, range];

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex justify-between text-body-sm">
        <span className="font-medium">Price</span>
        <span className="tabular-nums text-muted-foreground">
          ${from} – ${to}
        </span>
      </div>
      <Slider value={range} onValueChange={setRange} min={0} max={1000} step={10} minStepsBetweenValues={5} aria-label="Price range" />
    </div>
  );
}
