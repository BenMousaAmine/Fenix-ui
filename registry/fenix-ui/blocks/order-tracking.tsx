"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Check, Copy, Home, MapPin, Package, PackageCheck, ShoppingBag, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type Step = { id: string; label: string; icon: LucideIcon; date?: string };

type TrackingEvent = { time: string; place: string; text: string };

type OrderTrackingProps = {
  orderId?: string;
  eta?: string;
  current?: number;
  carrier?: string;
  trackingNumber?: string;
  steps?: ReadonlyArray<Step>;
  events?: ReadonlyArray<TrackingEvent>;
  className?: string;
};

const defaultSteps: ReadonlyArray<Step> = [
  { id: "ordered", label: "Ordinato", icon: ShoppingBag, date: "24 nov" },
  { id: "packed", label: "Preparato", icon: Package, date: "25 nov" },
  { id: "shipped", label: "Spedito", icon: Truck, date: "25 nov" },
  { id: "out", label: "In consegna", icon: MapPin },
  { id: "delivered", label: "Consegnato", icon: Home },
];

const defaultEvents: ReadonlyArray<TrackingEvent> = [
  { time: "27 nov, 07:42", place: "Milano, centro di smistamento", text: "Il pacco è partito verso il tuo indirizzo." },
  { time: "26 nov, 22:10", place: "Bologna, hub", text: "In transito." },
  { time: "25 nov, 18:05", place: "Firenze, magazzino Fenix", text: "Consegnato al corriere." },
  { time: "25 nov, 11:30", place: "Firenze, magazzino Fenix", text: "Ordine preparato e imballato." },
];

function OrderTracking({ orderId = "FX-10482", eta = "oggi, entro le 18", current = 3, carrier = "Corriere Espresso", trackingNumber = "1Z 999 AA1 0123 4567 84", steps = defaultSteps, events = defaultEvents, className }: OrderTrackingProps) {
  const [copied, setCopied] = useState(false);
  const progress = current / (steps.length - 1);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(trackingNumber.replace(/\s/g, ""));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section data-slot="order-tracking" aria-label={`Spedizione dell'ordine ${orderId}`} className={cn("flex flex-col gap-6 rounded-3xl border border-border bg-card p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-footnote text-muted-foreground">Ordine {orderId}</p>
          <h2 className="mt-1 text-title">
            Arriva <span className="text-primary">{eta}</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2 text-footnote">
          <PackageCheck className="size-4 text-muted-foreground" aria-hidden="true" />
          <span className="flex flex-col">
            <span className="text-muted-foreground">{carrier}</span>
            <span className="font-mono">{trackingNumber}</span>
          </span>
          <Button variant="ghost" size="icon-xs" aria-label={copied ? "Copiato" : "Copia il numero di spedizione"} onClick={copy}>
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>
      </div>
      <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }} aria-label="Stato della spedizione">
        <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-5 h-1 rounded-full bg-fenix-gray-5" />
        <motion.span aria-hidden="true" className="absolute left-[10%] top-5 h-1 rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${progress * 80}%` }} transition={{ ...spring.smooth, delay: 0.2 }} />
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li key={step.id} aria-current={active ? "step" : undefined} className="relative flex flex-col items-center gap-2 text-center">
              <span className={cn("relative flex size-11 items-center justify-center rounded-full border-2 transition-colors", done ? "border-primary bg-primary text-primary-foreground" : active ? "border-primary bg-card text-primary" : "border-fenix-gray-6 bg-card text-muted-foreground")}>
                {active && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-primary/25 motion-reduce:animate-none" />}
                {done ? <Check className="size-5" aria-hidden="true" /> : <step.icon className="size-5" aria-hidden="true" />}
              </span>
              <span className={cn("text-caption sm:text-footnote", active ? "font-semibold text-foreground" : done ? "text-foreground" : "text-muted-foreground")}>{step.label}</span>
              {step.date && <span className="hidden text-caption text-muted-foreground sm:block">{step.date}</span>}
              <span className="sr-only">{done ? "completato" : active ? "in corso" : "da fare"}</span>
            </li>
          );
        })}
      </ol>
      <div className="border-t border-border pt-5">
        <h3 className="text-body-sm font-medium">Aggiornamenti</h3>
        <ol className="mt-4 flex flex-col gap-4 border-l border-border pl-5">
          {events.map((event, index) => (
            <li key={event.time} className="relative">
              <span aria-hidden="true" className={cn("absolute -left-[1.6rem] top-1 size-2.5 rounded-full ring-4 ring-card", index === 0 ? "bg-primary" : "bg-fenix-gray-7")} />
              <p className="text-body-sm">{event.text}</p>
              <p className="text-caption text-muted-foreground">
                {event.time} · {event.place}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export { OrderTracking };
