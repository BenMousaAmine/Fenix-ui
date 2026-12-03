"use client";

import { useState } from "react";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";

export default function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 26));

  return (
    <div className="w-fit rounded-2xl border border-border bg-card shadow-xs">
      <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={new Date(2026, 10)} />
    </div>
  );
}
