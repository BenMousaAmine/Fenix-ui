"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarPlus, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/fenix-ui/ui/avatar";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Session = { time: string; title: string; room: string; track: "Prodotto" | "Design" | "Tecnica" | "Pausa"; speakers: ReadonlyArray<string> };

type EventDay = { id: string; label: string; date: string; sessions: ReadonlyArray<Session> };

type EventScheduleProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  days?: ReadonlyArray<EventDay>;
  calendarHref?: string;
  className?: string;
};

const trackTone: Record<Session["track"], string> = {
  Prodotto: "bg-info-soft text-info-text",
  Design: "bg-[oklch(0.94_0.05_320)] text-[oklch(0.45_0.15_320)] dark:bg-[oklch(0.3_0.08_320)] dark:text-[oklch(0.85_0.1_320)]",
  Tecnica: "bg-success-soft text-success-text",
  Pausa: "bg-muted text-muted-foreground",
};

const defaultDays: ReadonlyArray<EventDay> = [
  {
    id: "d1",
    label: "Giorno 1",
    date: "12 marzo",
    sessions: [
      { time: "09:30", title: "Apertura: il futuro degli strumenti di lavoro", room: "Sala grande", track: "Prodotto", speakers: ["GR", "LM"] },
      { time: "10:30", title: "Design system che scalano a 100 persone", room: "Sala 2", track: "Design", speakers: ["AS"] },
      { time: "11:30", title: "Pausa caffè", room: "Terrazza", track: "Pausa", speakers: [] },
      { time: "12:00", title: "Realtime senza dolore con i CRDT", room: "Sala 3", track: "Tecnica", speakers: ["FB", "CT"] },
    ],
  },
  {
    id: "d2",
    label: "Giorno 2",
    date: "13 marzo",
    sessions: [
      { time: "09:30", title: "Dalla ricerca utenti alla roadmap", room: "Sala grande", track: "Prodotto", speakers: ["EL"] },
      { time: "10:30", title: "Motion design per interfacce", room: "Sala 2", track: "Design", speakers: ["MR", "SB"] },
      { time: "12:00", title: "Edge computing in pratica", room: "Sala 3", track: "Tecnica", speakers: ["TP"] },
    ],
  },
];

function EventSchedule({
  eyebrow = "Programma",
  title = "Due giorni, tre sale, ventiquattro talk",
  description = "Milano, Superstudio. Il programma può cambiare: lo aggiorniamo qui in tempo reale.",
  days = defaultDays,
  calendarHref = "#",
  className,
}: EventScheduleProps) {
  const [active, setActive] = useState(days[0]?.id ?? "");
  const current = days.find((day) => day.id === active) ?? days[0];

  return (
    <section data-slot="event-schedule" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <SegmentedControl value={active} onValueChange={setActive} aria-label="Giorno">
            {days.map((day) => (
              <SegmentedControlItem key={day.id} value={day.id}>
                {day.label} · {day.date}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <a href={calendarHref} className={buttonVariants({ variant: "ghost", size: "sm" })}>
            <CalendarPlus />
            Aggiungi al calendario
          </a>
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <AnimatePresence mode="wait" initial={false}>
            {current && (
              <motion.ol key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={spring.smooth} className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
                {current.sessions.map((session) => (
                  <li key={`${session.time}-${session.title}`} className="grid gap-3 p-5 sm:grid-cols-[5rem_1fr_auto] sm:items-center">
                    <time className="font-mono text-body-sm tabular-nums text-muted-foreground">{session.time}</time>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-body font-medium">{session.title}</span>
                      <span className="flex flex-wrap items-center gap-2 text-footnote text-muted-foreground">
                        <span className={cn("rounded-full px-2 py-0.5 text-caption font-medium", trackTone[session.track])}>{session.track}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {session.room}
                        </span>
                      </span>
                    </div>
                    {session.speakers.length > 0 && (
                      <AvatarGroup aria-label={`Relatori: ${session.speakers.join(", ")}`}>
                        {session.speakers.map((initials, index) => (
                          <Avatar key={initials} size="sm" className="ring-2 ring-card">
                            <AvatarFallback className="text-white" style={{ background: `oklch(0.6 0.15 ${(index * 90 + initials.charCodeAt(0) * 7) % 360})` }}>
                              {initials}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </AvatarGroup>
                    )}
                  </li>
                ))}
              </motion.ol>
            )}
          </AnimatePresence>
        </div>
      </BlockContainer>
    </section>
  );
}

export { EventSchedule };
