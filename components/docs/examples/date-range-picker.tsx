"use client";

import { useState } from "react";
import { DateRangePicker, type DateRange } from "@/registry/fenix-ui/ui/date-picker";

export default function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2026, 10, 10), to: new Date(2026, 10, 20) });

  return <DateRangePicker value={range} onValueChange={setRange} />;
}
