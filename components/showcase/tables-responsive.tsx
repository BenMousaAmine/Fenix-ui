"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Laptop, Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";
import { orderChannelOptions, orderColumns, orderStatusOptions } from "@/components/showcase/tables-orders";
import { generateOrders } from "@/components/showcase/tables-demo-data";
import { DataTable, DataTableFacetFilter } from "@/registry/fenix-ui/ui/data-table";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

const presets = [
  { value: "desktop", label: "Desktop", width: null, icon: Monitor },
  { value: "laptop", label: "Laptop", width: 960, icon: Laptop },
  { value: "tablet", label: "Tablet", width: 720, icon: Tablet },
  { value: "mobile", label: "Mobile", width: 390, icon: Smartphone },
] as const;

type Preset = (typeof presets)[number]["value"] | "custom";

const rules = [
  { from: "oltre 1024 px", text: "Tutte le colonne" },
  { from: "768 – 1024 px", text: "Spariscono canale e pagamento (priorità 3)" },
  { from: "672 – 768 px", text: "Spariscono anche ordine e articoli (priorità 2)" },
  { from: "sotto 672 px", text: "Ogni riga diventa una card, con ordinamento e selezione" },
];

const minWidth = 340;

export function ResponsiveFrame({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<Preset>("desktop");
  const [width, setWidth] = useState<number | null>(null);
  const [measured, setMeasured] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; width: number } | null>(null);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setMeasured(Math.round(entry.contentRect.width));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const available = () => frameRef.current?.parentElement?.clientWidth ?? 1200;

  const choose = (value: Preset) => {
    setPreset(value);
    const match = presets.find((item) => item.value === value);
    if (match) setWidth(match.width);
  };

  const resize = (next: number) => {
    const max = available();
    const clamped = Math.round(Math.min(max, Math.max(minWidth, next)));
    setPreset("custom");
    setWidth(clamped >= max ? null : clamped);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, width: frameRef.current?.offsetWidth ?? available() };
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    resize(drag.current.width + event.clientX - drag.current.x);
  };

  const stop = () => {
    drag.current = null;
    setDragging(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 80 : 20;
    const current = frameRef.current?.offsetWidth ?? available();
    if (event.key === "ArrowLeft") resize(current - step);
    else if (event.key === "ArrowRight") resize(current + step);
    else return;
    event.preventDefault();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl aria-label="Larghezza della cornice" size="sm" value={preset} onValueChange={choose}>
          {presets.map((item) => (
            <SegmentedControlItem key={item.value} value={item.value}>
              <item.icon />
              <span className="hidden sm:inline">{item.label}</span>
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <span className="font-mono text-caption tabular-nums text-muted-foreground" aria-live="polite">
          {measured ? `${measured} px` : ""}
        </span>
      </div>
      <div className="relative">
        <div
          ref={frameRef}
          className={cn("relative max-w-full overflow-hidden rounded-2xl border border-border bg-background shadow-sm", !dragging && "transition-[width] duration-[var(--fenix-duration-smooth)] ease-spring motion-reduce:transition-none")}
          style={{ width: width ?? "100%" }}
        >
          <div className="flex items-center gap-1.5 border-b border-border bg-muted/50 px-3 py-2">
            <span className="size-2.5 rounded-full bg-fenix-red-9/70" />
            <span className="size-2.5 rounded-full bg-fenix-amber-9/70" />
            <span className="size-2.5 rounded-full bg-fenix-green-9/70" />
            <span className="ml-2 truncate rounded-md bg-card px-2 py-0.5 font-mono text-caption text-muted-foreground">negozio.example/ordini</span>
          </div>
          <div className="p-3 sm:p-4">{children}</div>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Allarga o stringi la cornice"
            aria-valuemin={minWidth}
            aria-valuemax={1200}
            aria-valuenow={measured ?? 0}
            aria-valuetext={measured ? `${measured} pixel` : undefined}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stop}
            onPointerCancel={stop}
            onKeyDown={onKeyDown}
            className="absolute inset-y-0 right-0 flex w-4 cursor-ew-resize touch-none items-center justify-center outline-none after:h-12 after:w-1 after:rounded-full after:bg-fenix-gray-7 hover:after:bg-primary focus-visible:after:bg-primary"
          />
        </div>
      </div>
      <ul className="grid gap-2 text-footnote sm:grid-cols-2 lg:grid-cols-4" aria-label="Larghezza della tabella">
        {rules.map((rule) => (
          <li key={rule.from} className="rounded-xl bg-muted/60 p-3">
            <span className="font-mono font-medium tabular-nums">{rule.from}</span>
            <span className="block text-muted-foreground">{rule.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TablesResponsive() {
  const data = useMemo(() => generateOrders(46, 17), []);
  return (
    <ResponsiveFrame>
      <DataTable
        columns={orderColumns}
        data={data}
        getRowId={(row) => row.id}
        mobile="cards"
        pagination="numbers"
        pageSize={6}
        searchPlaceholder="Cerca cliente o ordine…"
        toolbar={(table) => (
          <>
            <DataTableFacetFilter column={table.getColumn("status")} title="Stato" options={orderStatusOptions} />
            <DataTableFacetFilter column={table.getColumn("channel")} title="Canale" options={orderChannelOptions} />
          </>
        )}
      />
    </ResponsiveFrame>
  );
}
