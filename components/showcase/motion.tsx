"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { spring, springSpecs, toPhysics, type SpringToken } from "@/registry/fenix-ui/lib/motion";

type Token = SpringToken | "none";

type Row = {
  token: Token;
  use: string;
  mode: "move" | "fade";
};

const rows: Row[] = [
  { token: "none", use: "Azioni da tastiera, ⌘K, cambio tema", mode: "move" },
  { token: "micro", use: "Press, toggle, checkbox, thumb dello switch", mode: "move" },
  { token: "snappy", use: "Popover, menu, select, indicatore delle tab", mode: "move" },
  { token: "smooth", use: "Dialog, accordion, layout, riordino", mode: "move" },
  { token: "sheet", use: "Drawer, sheet, sidebar, pannelli", mode: "move" },
  { token: "release", use: "Rilascio di una gesture con la sua velocità", mode: "move" },
  { token: "delight", use: "Momenti rari: onboarding, successo", mode: "move" },
  { token: "effect", use: "Opacità e colore, nessuno spostamento", mode: "fade" },
];

const PUCK = 32;

function useTrackWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

function format(value: number, digits: number): string {
  return value.toFixed(digits).replace(".", ",");
}

function Values({ token }: { token: Token }) {
  if (token === "none") {
    return <span>0 ms</span>;
  }
  const spec = springSpecs[token];
  const physics = toPhysics(spec);
  return (
    <>
      <span>
        {Math.round(spec.duration * 1000)} ms · bounce {format(spec.bounce, 1)}
      </span>
      <span>
        k {format(physics.stiffness, 0)} · c {format(physics.damping, 1)}
      </span>
    </>
  );
}

function SpringRow({ row, on, onPlay }: { row: Row; on: boolean; onPlay: () => void }) {
  const [trackRef, width] = useTrackWidth();
  const travel = Math.max(0, width - PUCK);
  const animate = row.mode === "fade" ? { opacity: on ? 1 : 0.15 } : { x: on ? travel : 0 };

  return (
    <div className="grid items-center gap-x-6 gap-y-3 border-t border-border py-4 md:grid-cols-[13rem_minmax(0,1fr)_10rem_auto]">
      <div className="min-w-0">
        <p className="font-mono text-body-sm font-medium">{row.token}</p>
        <p className="text-footnote text-muted-foreground">{row.use}</p>
      </div>
      <div className="rounded-full border border-border bg-muted p-1.5">
        <div ref={trackRef} className="relative h-8">
          <motion.div
            className="absolute left-0 top-0 size-8 rounded-full bg-primary shadow-md"
            style={row.mode === "fade" ? { x: travel / 2 } : undefined}
            initial={false}
            animate={animate}
            transition={spring[row.token]}
          />
        </div>
      </div>
      <div className="flex flex-col font-mono text-caption text-muted-foreground tabular-nums">
        <Values token={row.token} />
      </div>
      <button
        type="button"
        onClick={onPlay}
        className="justify-self-start rounded-full border border-border bg-card px-4 py-1.5 text-footnote font-medium shadow-xs transition-transform duration-150 hover:bg-accent active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Prova
      </button>
    </div>
  );
}

export function Motion() {
  const [state, setState] = useState<Record<Token, boolean>>({
    none: false,
    micro: false,
    snappy: false,
    smooth: false,
    sheet: false,
    release: false,
    delight: false,
    effect: true,
  });

  const toggle = (token: Token) => setState((current) => ({ ...current, [token]: !current[token] }));
  const toggleAll = () =>
    setState((current) => {
      const next = { ...current };
      rows.forEach((row) => {
        next[row.token] = !current[row.token];
      });
      return next;
    });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-prose text-body-sm text-muted-foreground">
          Ogni molla è definita da durata percepita e rimbalzo. Rigidità e smorzamento si calcolano con la formula di
          Apple: k = (2π ÷ durata)², c = 4π(1 − rimbalzo) ÷ durata.
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-full bg-primary px-4 py-2 text-footnote font-medium text-primary-foreground shadow-sm transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Prova tutte
        </button>
      </div>
      <div className="mt-6">
        {rows.map((row) => (
          <SpringRow key={row.token} row={row} on={state[row.token]} onPlay={() => toggle(row.token)} />
        ))}
      </div>
    </div>
  );
}
