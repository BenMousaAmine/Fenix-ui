"use client";

import { useState } from "react";
import { DatePicker } from "@/registry/fenix-ui/ui/date-picker";

export default function DatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 26));

  return <DatePicker value={date} onValueChange={setDate} className="w-60" />;
}
