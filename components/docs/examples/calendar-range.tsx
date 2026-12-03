"use client";

import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";

export default function CalendarRange() {
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2026, 10, 10), to: new Date(2026, 10, 20) });

  return (
    <div className="w-fit rounded-2xl border border-border bg-card shadow-xs">
      <Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} defaultMonth={new Date(2026, 10)} />
    </div>
  );
}
