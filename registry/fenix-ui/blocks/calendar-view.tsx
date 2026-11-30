"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Tone = "blue" | "green" | "amber" | "red" | "purple" | "teal";

export type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  tone?: Tone;
  location?: string;
};

const toneClasses: Record<Tone, { chip: string; block: string; dot: string }> = {
  blue: { chip: "bg-fenix-blue-3 text-fenix-blue-11", block: "border-fenix-blue-9 bg-fenix-blue-3 text-fenix-blue-11", dot: "bg-fenix-blue-9" },
  green: { chip: "bg-fenix-green-3 text-fenix-green-11", block: "border-fenix-green-9 bg-fenix-green-3 text-fenix-green-11", dot: "bg-fenix-green-9" },
  amber: { chip: "bg-fenix-amber-3 text-fenix-amber-11", block: "border-fenix-amber-9 bg-fenix-amber-3 text-fenix-amber-11", dot: "bg-fenix-amber-9" },
  red: { chip: "bg-fenix-red-3 text-fenix-red-11", block: "border-fenix-red-9 bg-fenix-red-3 text-fenix-red-11", dot: "bg-fenix-red-9" },
  purple: { chip: "bg-fenix-purple-3 text-fenix-purple-11", block: "border-fenix-purple-9 bg-fenix-purple-3 text-fenix-purple-11", dot: "bg-fenix-purple-9" },
  teal: { chip: "bg-fenix-teal-3 text-fenix-teal-11", block: "border-fenix-teal-9 bg-fenix-teal-3 text-fenix-teal-11", dot: "bg-fenix-teal-9" },
};

const DAY = 86_400_000;
const HOUR_HEIGHT = 48;
const FIRST_HOUR = 8;
const LAST_HOUR = 20;

function parse(value: string): { day: number; minutes: number } {
  const [date = "", time = "00:00"] = value.split("T");
  const [year = 0, month = 1, dayOfMonth = 1] = date.split("-").map(Number);
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return { day: Date.UTC(year, month - 1, dayOfMonth), minutes: hours * 60 + minutes };
}

const monthTitle = new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric", timeZone: "UTC" });
const weekday = new Intl.DateTimeFormat("it-IT", { weekday: "short", timeZone: "UTC" });
const dayLabel = new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const shortDay = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "short", timeZone: "UTC" });

function clock(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function startOfWeek(day: number): number {
  const weekdayIndex = (new Date(day).getUTCDay() + 6) % 7;
  return day - weekdayIndex * DAY;
}

function isoDay(day: number): string {
  return new Date(day).toISOString().slice(0, 10);
}

function demoEvents(today: string): Array<CalendarEvent> {
  const base = parse(`${today}T00:00`).day;
  const at = (offset: number, start: string, end: string) => [`${isoDay(base + offset * DAY)}T${start}`, `${isoDay(base + offset * DAY)}T${end}`] as const;
  const list: Array<[string, number, string, string, Tone, string?]> = [
    ["Stand-up del team", 0, "09:30", "09:45", "blue", "Sala Vetro"],
    ["Revisione del design", 0, "11:00", "12:00", "purple", "Sala Vetro"],
    ["Pranzo con Giulia", 0, "13:00", "14:00", "green", "Trattoria Da Rino"],
    ["Demo al cliente", 0, "15:30", "16:30", "amber", "Online"],
    ["Stand-up del team", 1, "09:30", "09:45", "blue"],
    ["Colloquio frontend", 1, "10:00", "11:00", "teal"],
    ["Pianificazione sprint", 2, "14:00", "15:30", "blue", "Sala Onda"],
    ["Dentista", 2, "17:30", "18:30", "red"],
    ["Stand-up del team", 3, "09:30", "09:45", "blue"],
    ["Workshop accessibilità", 3, "10:00", "12:30", "purple", "Auditorium"],
    ["Rilascio 2.4", 4, "16:00", "17:00", "green"],
    ["Aperitivo di fine anno", 4, "18:30", "20:00", "amber", "Terrazza"],
    ["Corsa al parco", 5, "08:30", "09:30", "teal"],
    ["Revisione dei conti", -3, "10:00", "11:30", "red"],
    ["Retrospettiva", -2, "15:00", "16:00", "blue"],
    ["Fiera del design", -9, "09:00", "18:00", "purple", "Milano"],
    ["Offsite del team", 9, "09:00", "17:00", "green", "Lago di Como"],
    ["Consegna report", 14, "12:00", "13:00", "amber"],
  ];
  return list.map(([title, offset, start, end, tone, location], index) => {
    const [from, to] = at(offset, start, end);
    return { id: `e${index}`, title, start: from, end: to, tone, location };
  });
}

type CalendarViewProps = {
  events?: ReadonlyArray<CalendarEvent>;
  today?: string;
  defaultView?: "month" | "week";
  className?: string;
};

function CalendarView({ events, today = "2026-11-30", defaultView = "month", className }: CalendarViewProps) {
  const list = useMemo(() => events ?? demoEvents(today), [events, today]);
  const todayDay = parse(`${today}T00:00`).day;
  const [view, setView] = useState<"month" | "week">(defaultView);
  const [cursor, setCursor] = useState(todayDay);
  const [selected, setSelected] = useState<string | null>(null);
  const [focusDay, setFocusDay] = useState(todayDay);

  const byDay = useMemo(() => {
    const map = new Map<number, Array<CalendarEvent & { from: number; to: number }>>();
    list.forEach((event) => {
      const start = parse(event.start);
      const end = parse(event.end);
      const entry = { ...event, from: start.minutes, to: end.minutes };
      map.set(start.day, [...(map.get(start.day) ?? []), entry].sort((a, b) => a.from - b.from));
    });
    return map;
  }, [list]);

  const cursorDate = new Date(cursor);
  const monthStart = Date.UTC(cursorDate.getUTCFullYear(), cursorDate.getUTCMonth(), 1);
  const gridStart = startOfWeek(monthStart);
  const weekStart = startOfWeek(cursor);
  const chosen = list.find((event) => event.id === selected) ?? null;

  const shift = (direction: number) => {
    if (view === "month") {
      setCursor(Date.UTC(cursorDate.getUTCFullYear(), cursorDate.getUTCMonth() + direction, 1));
    } else {
      setCursor(cursor + direction * 7 * DAY);
      setFocusDay(focusDay + direction * 7 * DAY);
    }
  };

  const title =
    view === "month" ? monthTitle.format(cursorDate) : `${shortDay.format(new Date(weekStart))} – ${shortDay.format(new Date(weekStart + 6 * DAY))} ${new Date(weekStart + 6 * DAY).getUTCFullYear()}`;
  const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, index) => FIRST_HOUR + index);
  const week = Array.from({ length: 7 }, (_, index) => weekStart + index * DAY);

  return (
    <div data-slot="calendar-view" className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-title-sm first-letter:uppercase">{title}</h3>
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setCursor(todayDay);
              setFocusDay(todayDay);
            }}
          >
            Oggi
          </Button>
          <div className="flex">
            <Button variant="ghost" size="icon-sm" aria-label={view === "month" ? "Mese precedente" : "Settimana precedente"} onClick={() => shift(-1)}>
              <ChevronLeft />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label={view === "month" ? "Mese successivo" : "Settimana successiva"} onClick={() => shift(1)}>
              <ChevronRight />
            </Button>
          </div>
          <SegmentedControl aria-label="Vista del calendario" size="sm" value={view} onValueChange={setView}>
            <SegmentedControlItem value="month">Mese</SegmentedControlItem>
            <SegmentedControlItem value="week">Settimana</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
        {view === "month" ? (
          <div role="table" aria-label={title} className="overflow-hidden rounded-2xl border border-border bg-card">
            <div role="row" className="grid grid-cols-7 border-b border-border bg-muted/40">
              {week.map((day) => (
                <span key={day} role="columnheader" className="py-2 text-center text-caption font-medium uppercase tracking-wide text-muted-foreground">
                  {weekday.format(new Date(day)).slice(0, 3)}
                </span>
              ))}
            </div>
            {Array.from({ length: 6 }, (_, row) => (
              <div key={row} role="row" className="grid grid-cols-7 border-b border-border last:border-0">
                {Array.from({ length: 7 }, (_, column) => {
                  const day = gridStart + (row * 7 + column) * DAY;
                  const date = new Date(day);
                  const inMonth = date.getUTCMonth() === cursorDate.getUTCMonth();
                  const items = byDay.get(day) ?? [];
                  const isToday = day === todayDay;
                  return (
                    <div key={day} role="cell" aria-label={`${dayLabel.format(date)}, ${items.length ? `${items.length} eventi` : "nessun evento"}`} className={cn("flex min-h-16 flex-col gap-1 border-r border-border p-1 last:border-r-0 sm:min-h-24 sm:p-1.5", !inMonth && "bg-muted/30")}>
                      <span className={cn("flex size-6 items-center justify-center self-end rounded-full text-caption tabular-nums sm:self-start", isToday ? "bg-primary font-semibold text-primary-foreground" : inMonth ? "text-foreground" : "text-muted-foreground/60")}>
                        {date.getUTCDate()}
                      </span>
                      <div className="hidden flex-col gap-0.5 sm:flex">
                        {items.slice(0, 3).map((event) => (
                          <button
                            key={event.id}
                            type="button"
                            onClick={() => setSelected(event.id)}
                            className={cn("truncate rounded-md px-1.5 py-0.5 text-left text-caption font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring/60", toneClasses[event.tone ?? "blue"].chip, selected === event.id && "ring-2 ring-ring/60")}
                          >
                            <span className="tabular-nums opacity-70">{clock(event.from)}</span> {event.title}
                          </button>
                        ))}
                        {items.length > 3 && <span className="px-1.5 text-caption text-muted-foreground">+{items.length - 3} altri</span>}
                      </div>
                      {items.length > 0 && (
                        <button type="button" onClick={() => setSelected(items[0]?.id ?? null)} aria-label={`Apri gli eventi del ${dayLabel.format(date)}`} className="flex flex-wrap gap-0.5 sm:hidden">
                          {items.slice(0, 4).map((event) => (
                            <span key={event.id} className={cn("size-1.5 rounded-full", toneClasses[event.tone ?? "blue"].dot)} />
                          ))}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid grid-cols-[3rem_minmax(0,1fr)] border-b border-border bg-muted/40 sm:grid-cols-[3.5rem_repeat(7,minmax(0,1fr))]">
              <span />
              {week.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setFocusDay(day)}
                  className={cn(
                    "flex-col items-center py-2 text-caption outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/60 sm:flex",
                    day === focusDay ? "flex" : "hidden",
                    day === todayDay && "text-primary",
                  )}
                >
                  <span className="uppercase tracking-wide text-muted-foreground">{weekday.format(new Date(day)).slice(0, 3)}</span>
                  <span className={cn("mt-0.5 flex size-7 items-center justify-center rounded-full text-body-sm font-semibold tabular-nums", day === todayDay && "bg-primary text-primary-foreground")}>{new Date(day).getUTCDate()}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between border-b border-border px-2 py-1.5 sm:hidden">
              <Button variant="ghost" size="icon-xs" aria-label="Giorno precedente" onClick={() => setFocusDay(Math.max(weekStart, focusDay - DAY))}>
                <ChevronLeft />
              </Button>
              <span className="text-footnote font-medium first-letter:uppercase">{dayLabel.format(new Date(focusDay))}</span>
              <Button variant="ghost" size="icon-xs" aria-label="Giorno successivo" onClick={() => setFocusDay(Math.min(weekStart + 6 * DAY, focusDay + DAY))}>
                <ChevronRight />
              </Button>
            </div>
            <div className="max-h-[30rem] overflow-y-auto">
              <div className="grid grid-cols-[3rem_minmax(0,1fr)] sm:grid-cols-[3.5rem_repeat(7,minmax(0,1fr))]">
                <div>
                  {hours.map((hour) => (
                    <div key={hour} className="relative border-b border-border/60 pr-2 text-right text-caption tabular-nums text-muted-foreground" style={{ height: HOUR_HEIGHT }}>
                      <span className={cn("relative", hour === FIRST_HOUR ? "top-1" : "-top-2")}>{clock(hour * 60)}</span>
                    </div>
                  ))}
                </div>
                {week.map((day) => (
                  <div key={day} className={cn("relative border-l border-border/60 sm:block", day === focusDay ? "block" : "hidden", day === todayDay && "bg-fenix-blue-2/40")}>
                    {hours.map((hour) => (
                      <div key={hour} className="border-b border-border/60" style={{ height: HOUR_HEIGHT }} />
                    ))}
                    {(byDay.get(day) ?? []).map((event) => {
                      const top = ((Math.max(event.from, FIRST_HOUR * 60) - FIRST_HOUR * 60) / 60) * HOUR_HEIGHT;
                      const height = Math.max(20, ((Math.min(event.to, LAST_HOUR * 60) - Math.max(event.from, FIRST_HOUR * 60)) / 60) * HOUR_HEIGHT - 2);
                      return (
                        <button
                          key={event.id}
                          type="button"
                          onClick={() => setSelected(event.id)}
                          className={cn("absolute inset-x-1 overflow-hidden rounded-md border-l-[3px] px-1.5 py-1 text-left text-caption outline-none focus-visible:ring-2 focus-visible:ring-ring/60", toneClasses[event.tone ?? "blue"].block, selected === event.id && "ring-2 ring-ring/60")}
                          style={{ top, height }}
                        >
                          <span className="block truncate font-medium">{event.title}</span>
                          {height > 34 && <span className="block truncate tabular-nums opacity-75">{`${clock(event.from)} – ${clock(event.to)}`}</span>}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <aside aria-label="Dettagli dell'evento" aria-live="polite" className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          {chosen ? (
            <>
              <span className={cn("h-1.5 w-10 rounded-full", toneClasses[chosen.tone ?? "blue"].dot)} />
              <p className="text-body font-semibold">{chosen.title}</p>
              <p className="flex items-center gap-2 text-body-sm text-muted-foreground">
                <Clock className="size-4 shrink-0" aria-hidden="true" />
                <span className="first-letter:uppercase">
                  {dayLabel.format(new Date(parse(chosen.start).day))} · {clock(parse(chosen.start).minutes)} – {clock(parse(chosen.end).minutes)}
                </span>
              </p>
              {chosen.location && (
                <p className="flex items-center gap-2 text-body-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  {chosen.location}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="text-body-sm font-medium">Oggi</p>
              {(byDay.get(todayDay) ?? []).map((event) => (
                <button key={event.id} type="button" onClick={() => setSelected(event.id)} className="flex items-center gap-2 rounded-lg px-1 py-1 text-left text-body-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60">
                  <span className={cn("size-2 shrink-0 rounded-full", toneClasses[event.tone ?? "blue"].dot)} />
                  <span className="w-11 shrink-0 tabular-nums text-muted-foreground">{clock(event.from)}</span>
                  <span className="truncate">{event.title}</span>
                </button>
              ))}
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export { CalendarView };
