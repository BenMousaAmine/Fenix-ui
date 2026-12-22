"use client";

import { useId, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Clock, MapPin, Navigation, Phone, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";

type Store = { id: string; name: string; city: string; address: string; phone: string; hours: string; open: boolean; distance: number; x: number; y: number; services: ReadonlyArray<string> };

const defaultStores: ReadonlyArray<Store> = [
  { id: "s1", name: "Fenix SoHo", city: "New York", address: "123 Market Street", phone: "+1 (212) 555-0101", hours: "10 AM–8 PM", open: true, distance: 1.2, x: 32, y: 30, services: ["In-store pickup", "Alterations"] },
  { id: "s2", name: "Fenix Chelsea", city: "New York", address: "8 Hudson Avenue", phone: "+1 (212) 555-0102", hours: "10 AM–7:30 PM", open: true, distance: 2.8, x: 44, y: 52, services: ["In-store pickup"] },
  { id: "s3", name: "Fenix Chicago Loop", city: "Chicago", address: "3 Sample Plaza", phone: "+1 (312) 555-0103", hours: "10 AM–7 PM", open: false, distance: 126, x: 14, y: 62, services: ["In-store pickup", "Returns"] },
  { id: "s4", name: "Fenix Austin", city: "Austin", address: "21 Model Street", phone: "+1 (512) 555-0104", hours: "9:30 AM–7:30 PM", open: true, distance: 201, x: 62, y: 78, services: ["Returns"] },
  { id: "s5", name: "Fenix Denver", city: "Denver", address: "5 Demo Avenue", phone: "+1 (303) 555-0105", hours: "10 AM–7 PM", open: true, distance: 145, x: 72, y: 34, services: ["In-store pickup", "Alterations", "Returns"] },
];

type StoreLocatorProps = {
  stores?: ReadonlyArray<Store>;
  onLocate?: () => void;
  onDirections?: (store: Store) => void;
  className?: string;
};

function StoreLocator({ stores = defaultStores, onLocate, onDirections, className }: StoreLocatorProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [selected, setSelected] = useState(stores[0]?.id ?? null);
  const visible = useMemo(() => stores.filter((store) => (!openOnly || store.open) && `${store.name} ${store.city} ${store.address}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => a.distance - b.distance), [stores, query, openOnly]);

  return (
    <section data-slot="store-locator" aria-label="Find a store" className={cn("grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[22rem_1fr]", className)}>
      <div className="flex max-h-[36rem] flex-col border-b border-border lg:border-b-0 lg:border-r">
        <div className="flex flex-col gap-3 border-b border-border p-4">
          <h2 className="text-title-sm">Find a store</h2>
          <div className="relative">
            <label htmlFor={`${id}-q`} className="sr-only">
              City or address
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input id={`${id}-q`} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="City or address" className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50" />
          </div>
          <div className="flex items-center justify-between">
            <button type="button" aria-pressed={openOnly} onClick={() => setOpenOnly((value) => !value)} className="rounded-full border border-border px-3 py-1 text-footnote transition-colors aria-pressed:border-primary aria-pressed:bg-fenix-blue-3 aria-pressed:text-fenix-blue-11">
              Open now
            </button>
            {onLocate && (
              <Button variant="ghost" size="sm" onClick={onLocate}>
                <Navigation />
                Near me
              </Button>
            )}
          </div>
        </div>
        <ul className="flex-1 overflow-y-auto p-2" aria-live="polite">
          {visible.map((store) => (
            <li key={store.id}>
              <button type="button" aria-pressed={selected === store.id} onClick={() => setSelected(store.id)} className="flex w-full flex-col gap-1.5 rounded-2xl p-3 text-left outline-none transition-colors hover:bg-accent/50 aria-pressed:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-body-sm font-medium">{store.name}</span>
                  <span className="text-caption tabular-nums text-muted-foreground">{store.distance.toLocaleString("en-US")} km</span>
                </span>
                <span className="text-footnote text-muted-foreground">
                  {store.address}, {store.city}
                </span>
                <span className="flex flex-wrap items-center gap-2 text-caption">
                  <Badge variant={store.open ? "success" : "secondary"} size="sm" dot>
                    {store.open ? "Open" : "Closed"}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-muted-foreground">
                    <Clock className="size-3" aria-hidden="true" />
                    {store.hours}
                  </span>
                </span>
              </button>
            </li>
          ))}
          {visible.length === 0 && <li className="p-6 text-center text-body-sm text-muted-foreground">No stores found.</li>}
        </ul>
      </div>
      <div className="relative min-h-80 overflow-hidden bg-muted" role="img" aria-label={`Map with ${visible.length} ${visible.length === 1 ? "store" : "stores"}`}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full text-fenix-gray-6">
          <path d="M0 40 C 20 35, 30 50, 50 45 S 80 30, 100 38" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M10 100 C 20 70, 40 60, 55 40 S 70 10, 75 0" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <path d="M0 75 L 100 68" fill="none" stroke="currentColor" strokeWidth="0.6" />
          <path d="M30 0 L 38 100" fill="none" stroke="currentColor" strokeWidth="0.6" />
          <path d="M60 60 C 70 65, 80 70, 100 72 L 100 100 L 52 100 Z" fill="var(--fenix-blue-3)" opacity="0.6" />
        </svg>
        {visible.map((store) => {
          const active = selected === store.id;
          return (
            <motion.button
              key={store.id}
              type="button"
              aria-label={store.name}
              onClick={() => setSelected(store.id)}
              className="absolute -translate-x-1/2 -translate-y-full outline-none"
              style={{ left: `${store.x}%`, top: `${store.y}%` }}
              animate={{ scale: active ? 1.2 : 1 }}
              transition={spring.snappy}
            >
              <MapPin className={cn("size-8 drop-shadow-md", active ? "fill-primary text-primary-foreground" : "fill-card text-foreground")} />
            </motion.button>
          );
        })}
        {(() => {
          const store = visible.find((item) => item.id === selected);
          if (!store) return null;
          return (
            <motion.div key={store.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring.smooth} data-material="frosted-thick" className="absolute inset-x-4 bottom-4 flex flex-col gap-2 rounded-2xl p-4 shadow-lg sm:left-auto sm:w-80">
              <span className="text-body-sm font-medium">{store.name}</span>
              <span className="text-footnote text-muted-foreground">
                {store.address}, {store.city} · {store.hours}
              </span>
              <span className="flex flex-wrap gap-1">
                {store.services.map((service) => (
                  <Badge key={service} variant="outline" size="sm">
                    {service}
                  </Badge>
                ))}
              </span>
              <span className="mt-1 flex gap-2">
                {onDirections && (
                  <Button size="sm" className="flex-1" onClick={() => onDirections(store)}>
                    <Navigation />
                    Directions
                  </Button>
                )}
                <a href={`tel:${store.phone.replace(/[^+\d]/g, "")}`} aria-label={`Call ${store.name}`} className={buttonVariants({ size: "sm", variant: "outline" })}>
                  <Phone />
                </a>
              </span>
            </motion.div>
          );
        })()}
      </div>
    </section>
  );
}

export { StoreLocator };
