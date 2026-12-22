"use client";

import { Suspense, useEffect, useRef, type ComponentProps } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, getDefaultClassNames, type DayButton, type Locale } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";

type CalendarProps = ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, captionLayout = "label", locale, formatters, components, ...props }: CalendarProps) {
  const defaults = getDefaultClassNames();
  return (
    <Suspense fallback={null}>
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn("group/calendar p-3 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(9)]", className)}
        captionLayout={captionLayout}
        locale={locale}
        formatters={{
          formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
          ...formatters,
        }}
        classNames={{
          root: cn("w-fit", defaults.root),
          months: cn("relative flex flex-col gap-4 md:flex-row", defaults.months),
          month: cn("flex w-full flex-col gap-4", defaults.month),
          nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaults.nav),
          button_previous: cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "size-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaults.button_previous),
          button_next: cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "size-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaults.button_next),
          month_caption: cn("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaults.month_caption),
          dropdowns: cn("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-body-sm font-medium", defaults.dropdowns),
          dropdown_root: cn("relative rounded-(--cell-radius)", defaults.dropdown_root),
          dropdown: cn("absolute inset-0 bg-popover opacity-0", defaults.dropdown),
          caption_label: cn(
            "select-none font-medium capitalize",
            captionLayout === "label" ? "text-body-sm" : "flex items-center gap-1 rounded-(--cell-radius) text-body-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
            defaults.caption_label,
          ),
          month_grid: cn("w-full border-collapse", defaults.month_grid),
          weekdays: cn("flex", defaults.weekdays),
          weekday: cn("flex-1 select-none rounded-(--cell-radius) text-caption font-normal capitalize text-muted-foreground", defaults.weekday),
          week: cn("mt-1 flex w-full", defaults.week),
          week_number_header: cn("w-(--cell-size) select-none", defaults.week_number_header),
          week_number: cn("select-none text-caption text-muted-foreground", defaults.week_number),
          day: cn("group/day relative aspect-square h-full w-full select-none p-0 text-center", defaults.day),
          range_start: cn("rounded-l-(--cell-radius) bg-fenix-blue-3", defaults.range_start),
          range_middle: cn("rounded-none bg-fenix-blue-3", defaults.range_middle),
          range_end: cn("rounded-r-(--cell-radius) bg-fenix-blue-3", defaults.range_end),
          today: cn(defaults.today),
          outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaults.outside),
          disabled: cn("text-muted-foreground opacity-50", defaults.disabled),
          hidden: cn("invisible", defaults.hidden),
          ...classNames,
        }}
        components={{
          Root: ({ className: rootClassName, rootRef, ...rootProps }) => <div data-slot="calendar" ref={rootRef} className={cn(rootClassName)} {...rootProps} />,
          Chevron: ({ className: chevronClassName, orientation, ...chevronProps }) => {
            if (orientation === "left") return <ChevronLeft className={cn("size-4", chevronClassName)} {...chevronProps} />;
            if (orientation === "right") return <ChevronRight className={cn("size-4", chevronClassName)} {...chevronProps} />;
            return <ChevronDown className={cn("size-4", chevronClassName)} {...chevronProps} />;
          },
          DayButton: (dayProps) => <CalendarDayButton locale={locale} {...dayProps} />,
          ...components,
        }}
        {...props}
      />
    </Suspense>
  );
}

function CalendarDayButton({ className, day, modifiers, locale, ...props }: ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  const selectedSingle = modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle;
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-today={modifiers.today || undefined}
      data-outside={modifiers.outside || undefined}
      data-selected-single={selectedSingle || undefined}
      data-range-start={modifiers.range_start || undefined}
      data-range-end={modifiers.range_end || undefined}
      data-range-middle={modifiers.range_middle || undefined}
      className={cn(
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-(--cell-radius) border-0 font-normal leading-none tabular-nums",
        "data-outside:text-muted-foreground",
        "data-today:font-semibold data-today:not-data-selected-single:not-data-range-start:not-data-range-end:text-primary",
        "data-selected-single:bg-primary data-selected-single:text-primary-foreground data-selected-single:hover:bg-[var(--primary-hover,var(--fenix-blue-10))] dark:data-selected-single:hover:bg-[var(--primary-hover,color-mix(in_oklab,var(--primary)_92%,var(--fenix-black)))]",
        "data-range-start:bg-primary data-range-start:text-primary-foreground data-range-end:bg-primary data-range-end:text-primary-foreground",
        "data-range-middle:rounded-none data-range-middle:bg-transparent data-range-middle:text-fenix-blue-12 data-range-middle:hover:bg-fenix-blue-4",
        "group-data-[focused=true]/day:ring-3 group-data-[focused=true]/day:ring-ring/50",
        className,
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
export type { CalendarProps };
