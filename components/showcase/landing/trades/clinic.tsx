"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { siteToast } from "@/components/showcase/site-toast";
import { caller, chairs, clock, dayEnd, dayStart, fits, now, toSlots, type Slot, type Visit } from "@/components/showcase/landing/trades/clinic-data";

type Booking = { chair: string; start: number };

const total = dayEnd - dayStart;
const shortVisit = 30;

function place(start: number, end: number) {
  return { top: `${((start - dayStart) / total) * 100}%`, height: `${((end - start) / total) * 100}%` };
}

function VisitBlock({ visit }: { visit: Visit }) {
  return (
    <div className={cn("flex h-full overflow-hidden rounded-lg border px-2.5 leading-tight", visit.end - visit.start <= shortVisit ? "items-center gap-2" : "flex-col py-1", visit.fresh ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card", visit.end <= now && "opacity-55")}>
      <span className="truncate text-footnote font-semibold">{visit.patient}</span>
      <span className={cn("truncate text-caption", !visit.fresh && "text-muted-foreground", visit.end - visit.start <= shortVisit && "hidden @2xl:block")}>
        {clock(visit.start)} {visit.treatment}
      </span>
    </div>
  );
}

function GapBlock({ slot, chair, open, onBook }: { slot: Slot; chair: string; open: boolean; onBook: (booking: Booking) => void }) {
  const minutes = slot.end - slot.start;
  if (!open || !fits(slot)) return null;
  return (
    <button
      type="button"
      aria-label={`Book ${caller.patient} at ${clock(slot.start)}, ${chair}`}
      onClick={() => onBook({ chair, start: slot.start })}
      className={cn("fenix-press flex h-full w-full items-center justify-center rounded-lg border-2 border-dashed border-fenix-blue-8 bg-fenix-blue-3 text-info-text outline-none hover:bg-fenix-blue-4 focus-visible:ring-3 focus-visible:ring-ring/50", minutes <= shortVisit ? "gap-2" : "flex-col")}
    >
      <span className="text-body-sm font-bold tabular-nums">{clock(slot.start)}</span>
      <span className="text-caption">{minutes} min free</span>
    </button>
  );
}

function CallBar({ booking, gaps }: { booking: Booking | null; gaps: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 pb-3 pt-4">
      <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Phone className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-body font-bold">{booking ? `${caller.patient} comes at ${clock(booking.start)}` : `${caller.patient} is on the line`}</h3>
        <p className="text-footnote text-muted-foreground">
          {caller.treatment}, {caller.minutes} min
        </p>
      </div>
      <Badge variant={booking ? "success" : "soft"}>{booking ? booking.chair : `${gaps} gaps fit`}</Badge>
    </div>
  );
}

function ChairColumn({ name, visits, open, onBook }: { name: string; visits: ReadonlyArray<Visit>; open: boolean; onBook: (booking: Booking) => void }) {
  return (
    <section aria-label={name} className="flex min-w-0 flex-col">
      <h4 className="pb-1 text-footnote font-semibold text-muted-foreground">{name}</h4>
      <ul className="relative min-h-72 flex-1 rounded-xl bg-muted">
        {toSlots(visits).map((slot) => (
          <li key={slot.start} className="absolute inset-x-0 p-0.5" style={place(slot.start, slot.end)}>
            {slot.visit ? <VisitBlock visit={slot.visit} /> : <GapBlock slot={slot} chair={name} open={open} onBook={onBook} />}
          </li>
        ))}
      </ul>
    </section>
  );
}

function NowLine() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 bottom-4 top-[1.375rem]">
      <div className="absolute inset-x-0 h-0.5 bg-foreground" style={{ top: place(now, now).top }}>
        <span className="absolute -top-2.5 right-0 rounded-full bg-foreground px-2 text-caption font-semibold tabular-nums leading-5 text-background">{clock(now)}</span>
      </div>
    </div>
  );
}

function visitsWith(visits: ReadonlyArray<Visit>, booking: Booking | null, chair: string): ReadonlyArray<Visit> {
  if (booking?.chair !== chair) return visits;
  return [...visits, { start: booking.start, end: booking.start + caller.minutes, patient: caller.patient, treatment: caller.treatment, fresh: true }];
}

export function Clinic() {
  const [booking, setBooking] = useState<Booking | null>(null);
  const gaps = chairs.flatMap((chair) => toSlots(chair.visits)).filter(fits).length;

  function book(next: Booking) {
    setBooking(next);
    siteToast.success(`${caller.patient} booked at ${clock(next.start)}, ${next.chair}`, { action: { label: "Undo", onClick: () => setBooking(null) } });
  }

  return (
    <div className="flex flex-1 flex-col">
      <CallBar booking={booking} gaps={gaps} />
      <div className="relative grid flex-1 grid-cols-3 gap-2 px-5 pb-4">
        {chairs.map((chair) => (
          <ChairColumn key={chair.name} name={chair.name} visits={visitsWith(chair.visits, booking, chair.name)} open={booking === null} onBook={book} />
        ))}
        <NowLine />
      </div>
    </div>
  );
}
