"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/registry/fenix-ui/ui/alert-dialog";
import { Button } from "@/registry/fenix-ui/ui/button";
import { daysLate, euro, flats, floors, type Flat } from "@/components/showcase/landing/trades/flats-data";

function ReminderDialog({ flat, onSend }: { flat: Flat; onSend: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button />}>Send reminder</AlertDialogTrigger>
      <AlertDialogContent className="world-flats font-sans">
        <AlertDialogHeader>
          <AlertDialogTitle>Remind {flat.tenant}?</AlertDialogTitle>
          <AlertDialogDescription>
            They get an email now: {euro.format(flat.rent)} for December, {daysLate} days late. An email cannot be called back.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" />}>Not yet</AlertDialogClose>
          <AlertDialogClose render={<Button />} onClick={onSend}>
            Email {flat.tenant.split(" ")[0]}
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function LateRow({ flat, reminded, onSend }: { flat: Flat; reminded: boolean; onSend: () => void }) {
  return (
    <li className="flex items-center justify-between gap-3 border-t border-foreground py-3">
      <div>
        <p className="text-body-lg font-semibold">{flat.tenant}</p>
        <p className="text-body-sm tabular-nums text-muted-foreground">
          Flat {flat.id}, {euro.format(flat.rent)}, {daysLate} days late
        </p>
      </div>
      {reminded ? (
        <p className="flex h-9 items-center gap-1.5 text-body-sm font-medium">
          <Check className="size-4" aria-hidden="true" />
          Reminded today
        </p>
      ) : (
        <ReminderDialog flat={flat} onSend={onSend} />
      )}
    </li>
  );
}

function Door({ flat }: { flat: Flat }) {
  const late = flat.paidOn === null;
  return (
    <li className={cn("flex flex-col justify-between border border-foreground p-2", late ? "bg-primary text-primary-foreground" : "bg-card")}>
      <span className="text-body-sm font-semibold">{flat.id}</span>
      <span>
        <span className="block truncate text-footnote">{flat.tenant}</span>
        <span className={cn("block text-caption", late ? "font-semibold" : "text-muted-foreground")}>{late ? "Not paid" : `Paid ${flat.paidOn}`}</span>
      </span>
    </li>
  );
}

function Building() {
  return (
    <div className="flex flex-col gap-1.5 p-5 @2xl:w-80 @2xl:shrink-0 @2xl:border-l @2xl:border-border">
      {floors.map((floor) => (
        <ul key={floor.name} aria-label={floor.name} className="grid min-h-24 flex-1 grid-cols-3 gap-1.5">
          {floor.flats.map((flat) => (
            <Door key={flat.id} flat={flat} />
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Flats() {
  const [reminded, setReminded] = useState<ReadonlyArray<string>>([]);
  const late = flats.filter((flat) => flat.paidOn === null);
  const missing = late.reduce((sum, flat) => sum + flat.rent, 0);
  const expected = flats.reduce((sum, flat) => sum + flat.rent, 0);
  return (
    <div className="flex flex-1 flex-col @2xl:flex-row">
      <div className="flex flex-1 flex-col p-5">
        <h3 className="max-w-[14ch] text-balance text-[2.5rem] font-medium leading-[1.05] tracking-tight">Two rents are missing for December.</h3>
        <p className="mt-3 text-body tabular-nums text-muted-foreground">
          {euro.format(expected - missing)} of {euro.format(expected)} has arrived.
        </p>
        <ul className="mt-auto pt-6">
          {late.map((flat) => (
            <LateRow key={flat.id} flat={flat} reminded={reminded.includes(flat.id)} onSend={() => setReminded((current) => [...current, flat.id])} />
          ))}
        </ul>
      </div>
      <Building />
    </div>
  );
}
