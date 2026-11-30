"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { spring, springSpecs, toPhysics, type SpringToken } from "@/registry/fenix-ui/lib/motion";
import { Slider } from "@/registry/fenix-ui/ui/slider";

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

function TokenRows() {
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

const cssMap: Record<Token, { duration: string; ease: string; note?: string }> = {
  none: { duration: "0ms", ease: "linear", note: "Nessuna transizione: cambia subito." },
  micro: { duration: "--fenix-duration-micro", ease: "spring" },
  snappy: { duration: "--fenix-duration-snappy", ease: "spring" },
  smooth: { duration: "--fenix-duration-smooth", ease: "spring" },
  sheet: { duration: "--fenix-duration-sheet", ease: "drawer" },
  release: { duration: "--fenix-duration-sheet", ease: "delight", note: "In CSS manca la velocità del gesto: per il rilascio vero usa motion." },
  delight: { duration: "--fenix-duration-delight", ease: "delight" },
  effect: { duration: "--fenix-duration-effect", ease: "fenix-out" },
};

const easeVar: Record<string, string> = { spring: "--fenix-ease-spring", drawer: "--fenix-ease-drawer", delight: "--fenix-ease-spring-delight", "fenix-out": "--fenix-ease-out", linear: "linear" };

function snippets(token: Token) {
  const css = cssMap[token];
  const duration = css.duration.startsWith("--") ? `var(${css.duration})` : css.duration;
  const ease = easeVar[css.ease] === "linear" ? "linear" : `var(${easeVar[css.ease]})`;
  const property = token === "effect" ? "opacity" : "transform";
  return {
    motion: `import { motion } from "motion/react";\nimport { spring } from "@/lib/motion";\n\n<motion.div\n  animate={{ ${token === "effect" ? "opacity: 1" : "x: 120"} }}\n  transition={spring.${token}}\n/>`,
    css: `.elemento {\n  transition: ${property} ${duration} ${ease};\n}`,
    tailwind: `<div className="transition-${token === "effect" ? "opacity" : "transform"} duration-[${duration}] ${css.ease === "linear" ? "ease-linear" : `ease-${css.ease}`}" />`,
    note: css.note,
  };
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative">
      <pre className="overflow-x-auto rounded-2xl bg-fenix-gray-12 p-4 font-mono text-caption leading-relaxed text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
          } catch {
            setCopied(false);
          }
        }}
        className="absolute right-2 top-2 rounded-md bg-white/10 px-2 py-1 text-caption text-white/80 transition-colors hover:bg-white/20"
      >
        {copied ? "Copiato" : "Copia"}
      </button>
    </div>
  );
}

function Usage() {
  const [token, setToken] = useState<Token>("smooth");
  const [tab, setTab] = useState<"motion" | "css" | "tailwind">("motion");
  const code = snippets(token);
  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <div className="flex flex-col gap-3">
        <p className="text-body-sm text-muted-foreground">Scegli il token: il codice cambia per motion, CSS e Tailwind. In CSS le molle diventano una curva <code className="font-mono">linear()</code> con la durata giusta.</p>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Token">
          {rows.map((row) => (
            <button key={row.token} type="button" role="radio" aria-checked={token === row.token} onClick={() => setToken(row.token)} className="rounded-full border border-border px-3 py-1 font-mono text-caption transition-colors aria-checked:border-primary aria-checked:bg-primary aria-checked:text-primary-foreground">
              {row.token}
            </button>
          ))}
        </div>
        <p className="text-footnote text-muted-foreground">{rows.find((row) => row.token === token)?.use}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex gap-1" role="tablist" aria-label="Linguaggio">
          {(["motion", "css", "tailwind"] as const).map((item) => (
            <button key={item} type="button" role="tab" aria-selected={tab === item} onClick={() => setTab(item)} className="rounded-lg px-3 py-1.5 text-footnote font-medium text-muted-foreground transition-colors hover:text-foreground aria-selected:bg-accent aria-selected:text-foreground">
              {item === "motion" ? "motion" : item === "css" ? "CSS" : "Tailwind"}
            </button>
          ))}
        </div>
        <CodeBlock code={code[tab]} />
        {code.note && <p className="text-footnote text-warning-text">{code.note}</p>}
      </div>
    </div>
  );
}

function Example({ title, token, text, children }: { title: string; token: Token; text: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4">
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-muted/60">{children}</div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-body-sm font-medium">{title}</p>
          <p className="text-caption text-muted-foreground">{text}</p>
        </div>
        <span className="shrink-0 rounded-full bg-fenix-blue-3 px-2 py-0.5 font-mono text-caption text-fenix-blue-11">{token}</span>
      </div>
    </div>
  );
}

function PressDemo() {
  return (
    <motion.button type="button" whileTap={{ scale: 0.97 }} transition={spring.micro} className="rounded-xl bg-primary px-5 py-2.5 text-body-sm font-medium text-primary-foreground shadow-sm">
      Tienimi premuto
    </motion.button>
  );
}

function SwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <button type="button" role="switch" aria-checked={on} aria-label="Interruttore di prova" onClick={() => setOn((value) => !value)} className="flex h-9 w-16 items-center rounded-full p-1 transition-colors duration-[var(--fenix-duration-micro)]" style={{ background: on ? "var(--primary)" : "var(--fenix-gray-7)" }}>
      <motion.span className="size-7 rounded-full bg-white shadow" animate={{ x: on ? 28 : 0 }} transition={spring.micro} />
    </button>
  );
}

function MenuDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="rounded-xl border border-border bg-card px-4 py-2 text-body-sm font-medium shadow-xs">
        Azioni
      </button>
      <motion.ul initial={false} animate={open ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: -4 }} transition={open ? spring.snappy : { ...spring.snappy, visualDuration: (spring.snappy.visualDuration ?? 0.2) * 0.8 }} style={{ transformOrigin: "top center", pointerEvents: open ? "auto" : "none" }} className="absolute left-1/2 top-full mt-2 w-36 -translate-x-1/2 rounded-xl border border-border bg-card p-1 shadow-lg">
        {["Duplica", "Rinomina", "Archivia"].map((item) => (
          <li key={item} className="rounded-lg px-3 py-1.5 text-footnote hover:bg-accent">
            {item}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl bg-primary px-4 py-2 text-body-sm font-medium text-primary-foreground">
        Apri
      </button>
      <motion.div initial={false} animate={{ opacity: open ? 1 : 0 }} transition={spring.effect} style={{ pointerEvents: open ? "auto" : "none" }} className="absolute inset-0 flex items-center justify-center bg-scrim" onClick={() => setOpen(false)}>
        <motion.div initial={false} animate={open ? { scale: 1, opacity: 1 } : { scale: 0.96, opacity: 0 }} transition={spring.smooth} className="w-44 rounded-2xl bg-card p-3 text-center shadow-xl">
          <p className="text-footnote font-medium">Eliminare il file?</p>
          <p className="text-caption text-muted-foreground">Tocca fuori per chiudere</p>
        </motion.div>
      </motion.div>
    </>
  );
}

function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((value) => !value)} className="rounded-xl border border-border bg-card px-4 py-2 text-body-sm font-medium shadow-xs">
        {open ? "Chiudi" : "Apri il cassetto"}
      </button>
      <motion.div initial={false} animate={{ x: open ? 0 : "105%" }} transition={spring.sheet} className="absolute inset-y-2 right-2 flex w-28 flex-col gap-2 rounded-xl bg-card p-3 shadow-xl">
        <span className="h-2 w-12 rounded-full bg-fenix-gray-6" />
        <span className="h-2 w-16 rounded-full bg-fenix-gray-5" />
        <span className="h-2 w-10 rounded-full bg-fenix-gray-5" />
      </motion.div>
    </>
  );
}

function ListDemo() {
  const [items, setItems] = useState(["Bozza", "In revisione", "Pubblicato"]);
  return (
    <div className="flex w-48 flex-col gap-1">
      {items.map((item) => (
        <motion.div key={item} layout transition={spring.smooth} className="rounded-lg bg-card px-3 py-1.5 text-caption shadow-xs">
          {item}
        </motion.div>
      ))}
      <button type="button" onClick={() => setItems((current) => [...current.slice(1), current[0] ?? ""])} className="mt-1 text-caption font-medium text-primary">
        Sposta il primo in fondo
      </button>
    </div>
  );
}

function DragDemo() {
  const area = useRef<HTMLDivElement>(null);
  return (
    <div ref={area} className="absolute inset-3 flex items-center justify-center">
      <motion.div drag dragConstraints={area} dragElastic={0.2} dragSnapToOrigin dragTransition={{ bounceStiffness: toPhysics(springSpecs.release).stiffness, bounceDamping: toPhysics(springSpecs.release).damping }} whileDrag={{ scale: 1.08 }} className="flex size-14 cursor-grab touch-none items-center justify-center rounded-2xl bg-primary text-caption font-medium text-primary-foreground shadow-lg active:cursor-grabbing">
        Lancia
      </motion.div>
    </div>
  );
}

function SuccessDemo() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount((value) => value + 1)} className="flex flex-col items-center gap-2">
      <motion.span key={count} initial={{ scale: 0.4, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={spring.delight} className="flex size-14 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg">
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12l5 5L20 7" />
        </svg>
      </motion.span>
      <span className="text-caption text-muted-foreground">Tocca per ripetere</span>
    </button>
  );
}

function Examples() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Example title="Pulsante" token="micro" text="La pressione scala a 0,97 e torna subito.">
        <PressDemo />
      </Example>
      <Example title="Interruttore" token="micro" text="La manopola segue il dito, senza rimbalzo.">
        <SwitchDemo />
      </Example>
      <Example title="Menu" token="snappy" text="Cresce dal punto da cui nasce, esce più in fretta.">
        <MenuDemo />
      </Example>
      <Example title="Finestra modale" token="smooth" text="Scala da 0,96 e sfondo in dissolvenza con effect.">
        <DialogDemo />
      </Example>
      <Example title="Cassetto" token="sheet" text="Spazi grandi chiedono una molla più lenta.">
        <SheetDemo />
      </Example>
      <Example title="Riordino" token="smooth" text="Le voci scivolano al nuovo posto con layout.">
        <ListDemo />
      </Example>
      <Example title="Trascina e rilascia" token="release" text="Al rilascio conserva la velocità e torna al suo posto.">
        <DragDemo />
      </Example>
      <Example title="Successo" token="delight" text="Un rimbalzo vero, solo nei momenti rari.">
        <SuccessDemo />
      </Example>
    </div>
  );
}

function simulate(duration: number, bounce: number) {
  const { stiffness, damping } = toPhysics({ duration, bounce });
  const dt = 1 / 1000;
  let x = 0;
  let v = 0;
  let t = 0;
  const samples: Array<{ t: number; x: number }> = [{ t: 0, x: 0 }];
  let settled = 0;
  while (t < 4) {
    const a = -stiffness * (x - 1) - damping * v;
    v += a * dt;
    x += v * dt;
    t += dt;
    if (Math.round(t * 1000) % 5 === 0) samples.push({ t, x });
    if (Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.01) {
      settled = t;
      break;
    }
  }
  const total = settled || t;
  const points = Array.from({ length: 33 }, (_, index) => {
    const target = (index / 32) * total;
    const sample = samples.reduce((best, item) => (Math.abs(item.t - target) < Math.abs(best.t - target) ? item : best), samples[0] ?? { t: 0, x: 0 });
    return index === 32 ? 1 : Math.round(sample.x * 10000) / 10000;
  });
  return { samples, total, points, stiffness, damping, peak: Math.max(...samples.map((item) => item.x)) };
}

function Lab() {
  const [duration, setDuration] = useState(0.4);
  const [bounce, setBounce] = useState(0.15);
  const [on, setOn] = useState(false);
  const [trackRef, width] = useTrackWidth();
  const result = simulate(duration, bounce);
  const maxX = Math.max(1.05, result.peak + 0.05);
  const path = result.samples.map((item, index) => `${index === 0 ? "M" : "L"}${Math.round((item.t / result.total) * 1000) / 10},${Math.round((100 - (item.x / maxX) * 90) * 10) / 10}`).join(" ");
  const line = `${Math.round(100 - (1 / maxX) * 90)}`;
  const transition = { type: "spring" as const, visualDuration: duration / 1.2, bounce };
  const motionCode = `transition={{ type: "spring", visualDuration: ${(Math.round((duration / 1.2) * 1000) / 1000).toString()}, bounce: ${bounce} }}`;
  const cssCode = `transition: transform ${Math.round(result.total * 1000)}ms linear(${result.points.join(", ")});`;
  const single = (value: number | ReadonlyArray<number>) => (Array.isArray(value) ? (value[0] ?? 0) : (value as number));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3 text-footnote">
          <span className="text-muted-foreground">Durata</span>
          <Slider value={duration} min={0.1} max={1.2} step={0.01} onValueChange={(value) => setDuration(single(value))} aria-label="Durata percepita" />
          <span className="text-right font-mono tabular-nums">{Math.round(duration * 1000)} ms</span>
          <span className="text-muted-foreground">Rimbalzo</span>
          <Slider value={bounce} min={0} max={0.6} step={0.01} onValueChange={(value) => setBounce(single(value))} aria-label="Rimbalzo" />
          <span className="text-right font-mono tabular-nums">{format(bounce, 2)}</span>
        </div>
        <dl className="grid grid-cols-3 gap-2 text-caption">
          {[
            ["Rigidità", format(result.stiffness, 0)],
            ["Smorzamento", format(result.damping, 1)],
            ["Si ferma in", `${Math.round(result.total * 1000)} ms`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-muted/60 p-2.5">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-mono text-body-sm tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="rounded-full border border-border bg-muted p-1.5">
          <div ref={trackRef} className="relative h-8">
            <motion.div className="absolute left-0 top-0 size-8 rounded-full bg-primary shadow-md" initial={false} animate={{ x: on ? Math.max(0, width - PUCK) : 0 }} transition={transition} />
          </div>
        </div>
        <button type="button" onClick={() => setOn((value) => !value)} className="w-fit rounded-full bg-primary px-4 py-2 text-footnote font-medium text-primary-foreground">
          Riproduci
        </button>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-44 w-full rounded-2xl border border-border bg-card" role="img" aria-label={`Curva della molla: ${bounce > 0 ? `supera l'arrivo del ${Math.round((result.peak - 1) * 100)}%` : "arriva senza superare"}`}>
          <line x1="0" x2="100" y1={line} y2={line} stroke="var(--border)" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
          <path d={path} fill="none" stroke="var(--primary)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <CodeBlock code={`// motion\n${motionCode}\n\n/* CSS */\n${cssCode}`} />
      </div>
    </div>
  );
}

const rules = [
  { title: "Le uscite sono più veloci", text: "Chi chiude vuole tornare a quello che faceva: le uscite durano l'80% dell'entrata." },
  { title: "Sfasamento di 40 ms", text: "Negli elenchi ogni elemento parte 40 ms dopo il precedente, mai di più." },
  { title: "Niente animazioni da tastiera", text: "⌘K, scorciatoie e cambio tema sono istantanei: chi usa la tastiera ha fretta." },
  { title: "Solo transform e opacità", text: "Si animano posizione, scala e opacità. Larghezza, altezza e colori restano rari." },
  { title: "Si possono interrompere", text: "Le molle partono dalla velocità attuale: un tocco a metà inverte il movimento senza scatti." },
  { title: "Movimento ridotto", text: "Con la preferenza attiva gli spostamenti diventano dissolvenze brevi e i rimbalzi spariscono." },
];

export function Motion() {
  return (
    <div className="flex flex-col gap-14">
      <TokenRows />
      <div className="flex flex-col gap-4">
        <h3 className="text-title-sm">Come si usano</h3>
        <Usage />
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-title-sm">Esempi dal vivo</h3>
        <Examples />
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-title-sm">Laboratorio</h3>
          <p className="text-body-sm text-muted-foreground">Prova durata e rimbalzo: vedi la curva, i valori fisici e il codice pronto per motion e CSS.</p>
        </div>
        <Lab />
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-title-sm">Regole</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rules.map((rule) => (
            <li key={rule.title} className="rounded-2xl border border-border bg-card p-4">
              <p className="text-body-sm font-medium">{rule.title}</p>
              <p className="mt-1 text-footnote text-muted-foreground">{rule.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
