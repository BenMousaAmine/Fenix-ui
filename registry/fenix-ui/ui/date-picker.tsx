"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import type { DateRange, Locale } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";

const triggerClasses =
  "fenix-press flex h-9 w-full min-w-56 select-none items-center gap-2 rounded-lg border border-input bg-card px-3 text-left text-body-sm pointer-coarse:text-body shadow-xs outline-none hover:border-fenix-gray-10 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 data-popup-open:border-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";

function formatDate(date: Date, locale?: Partial<Locale>): string {
  return new Intl.DateTimeFormat(locale?.code, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

type DatePickerProps = {
  value?: Date;
  onValueChange?: (value: Date | undefined) => void;
  placeholder?: string;
  locale?: Partial<Locale>;
  className?: string;
  disabled?: boolean;
};

function DatePicker({ value, onValueChange, placeholder = "Pick a date", locale, className, disabled }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger disabled={disabled} className={cn(triggerClasses, className)}>
        <CalendarDays />
        <span className={cn("flex-1 truncate", !value && "text-muted-foreground")}>{value ? formatDate(value, locale) : placeholder}</span>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(next) => {
            onValueChange?.(next);
            setOpen(false);
          }}
          locale={locale as Locale | undefined}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}

type DateRangePickerProps = {
  value?: DateRange;
  onValueChange?: (value: DateRange | undefined) => void;
  placeholder?: string;
  locale?: Partial<Locale>;
  className?: string;
  disabled?: boolean;
  months?: number;
};

function DateRangePicker({ value, onValueChange, placeholder = "Pick a date range", locale, className, disabled, months = 2 }: DateRangePickerProps) {
  const label = value?.from ? (value.to ? `${formatDate(value.from, locale)} – ${formatDate(value.to, locale)}` : formatDate(value.from, locale)) : placeholder;
  return (
    <Popover>
      <PopoverTrigger disabled={disabled} className={cn(triggerClasses, "min-w-72", className)}>
        <CalendarDays />
        <span className={cn("flex-1 truncate", !value?.from && "text-muted-foreground")}>{label}</span>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="range" selected={value} onSelect={onValueChange} numberOfMonths={months} locale={locale as Locale | undefined} autoFocus />
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker, DateRangePicker };
export type { DateRange };
