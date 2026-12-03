"use client";

import { useState } from "react";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";

export default function CalendarDropdown() {
  const [date, setDate] = useState<Date | undefined>(new Date(1994, 4, 12));

  return (
    <div className="w-fit rounded-2xl border border-border bg-card shadow-xs">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        captionLayout="dropdown"
        defaultMonth={new Date(1994, 4)}
        startMonth={new Date(1930, 0)}
        endMonth={new Date(2026, 11)}
      />
    </div>
  );
}
