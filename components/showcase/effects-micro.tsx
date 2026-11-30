"use client";

import { useState, type ReactNode } from "react";
import { Archive, Bell, Bold, Highlighter, Italic, Link2, Palette, Phone, Pin, Timer, Trash2, Type } from "lucide-react";
import { ClickSpark } from "@/registry/fenix-ui/effects/click-spark";
import { DynamicIsland } from "@/registry/fenix-ui/effects/dynamic-island";
import { ExpandableToolbar } from "@/registry/fenix-ui/effects/expandable-toolbar";
import { MorphingPopover, MorphingPopoverClose, MorphingPopoverContent, MorphingPopoverTrigger } from "@/registry/fenix-ui/effects/morphing-popover";
import { NumberTicker } from "@/registry/fenix-ui/effects/number-ticker";
import { SlideToConfirm } from "@/registry/fenix-ui/effects/slide-to-confirm";
import { StatefulButton } from "@/registry/fenix-ui/effects/stateful-button";
import { SwipeRow } from "@/registry/fenix-ui/effects/swipe-row";
import { ThemeTransitionToggle } from "@/registry/fenix-ui/effects/theme-transition";
import { VanishInput } from "@/registry/fenix-ui/effects/vanish-input";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

function Demo({ name, title, children, className }: { name: string; title: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-body-sm font-medium">{title}</p>
        <code className="font-mono text-caption text-muted-foreground">@fenix-ui/{name}</code>
      </div>
      <div className={className ?? "flex min-h-32 flex-1 flex-wrap items-center justify-center gap-4"}>{children}</div>
    </div>
  );
}

const islandViews = [
  { value: "riposo", label: "Riposo" },
  { value: "chiamata", label: "Chiamata" },
  { value: "musica", label: "Musica" },
  { value: "timer", label: "Timer" },
] as const;

type IslandView = (typeof islandViews)[number]["value"];

function IslandContent({ view }: { view: IslandView }) {
  if (view === "chiamata")
    return (
      <div className="flex w-64 items-center gap-3 px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-fenix-green-9">
          <Phone className="size-4" aria-hidden="true" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-caption text-white/60">Chiamata in corso</span>
          <span className="text-body-sm font-medium">Giulia Rossi</span>
        </span>
        <span className="font-mono text-footnote tabular-nums text-fenix-green-9">02:14</span>
      </div>
    );
  if (view === "musica")
    return (
      <div className="flex w-72 max-w-full flex-col gap-3 p-4">
        <div className="flex items-center gap-3">
          <span className="size-12 rounded-xl bg-linear-to-br from-fenix-pink-9 to-fenix-purple-9" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-body-sm font-medium">Rifrazioni</span>
            <span className="text-caption text-white/60">Lago di Notte</span>
          </span>
          <span className="flex h-6 items-end gap-0.5" aria-hidden="true">
            {[0.6, 1, 0.4, 0.8].map((height, index) => (
              <span key={index} className="w-1 rounded-full bg-fenix-pink-9 animate-[fenix-bar_0.9s_ease-in-out_infinite]" style={{ height: `${height * 100}%`, animationDelay: `${index * -0.2}s` }} />
            ))}
          </span>
        </div>
        <span className="h-1 overflow-hidden rounded-full bg-white/20">
          <span className="block h-full w-2/5 rounded-full bg-white" />
        </span>
      </div>
    );
  if (view === "timer")
    return (
      <div className="flex w-40 items-center justify-between gap-3 px-3 py-2">
        <Timer className="size-4 text-fenix-amber-9" aria-hidden="true" />
        <span className="font-mono text-body-sm tabular-nums text-fenix-amber-9">04:59</span>
      </div>
    );
  return <div className="h-8 w-28" />;
}

const inbox = [
  { id: "1", from: "Giulia", text: "Ti mando il file del preventivo" },
  { id: "2", from: "Banca", text: "Accredito di 1.250,00 € ricevuto" },
  { id: "3", from: "Marco", text: "Ci vediamo alle 15 per la demo?" },
];

export function EffectsMicro() {
  const [amount, setAmount] = useState(12480.5);
  const [view, setView] = useState<IslandView>("musica");
  const [rows, setRows] = useState(inbox);
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Demo name="number-ticker" title="Numero che scorre" className="flex min-h-32 flex-1 flex-col items-center justify-center gap-4">
        <NumberTicker value={amount} format={{ style: "currency", currency: "EUR" }} className="text-display-sm font-semibold tracking-tight" />
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setAmount((current) => Math.max(0, Math.round((current - 1375.25) * 100) / 100))}>
            − 1.375,25
          </Button>
          <Button size="sm" onClick={() => setAmount((current) => Math.round((current + 2468.75) * 100) / 100)}>
            + 2.468,75
          </Button>
        </div>
      </Demo>

      <Demo name="stateful-button" title="Pulsante con stati">
        <StatefulButton action={() => new Promise((resolve) => window.setTimeout(resolve, 1200))}>Salva le modifiche</StatefulButton>
        <StatefulButton variant="outline" action={() => new Promise((_, reject) => window.setTimeout(() => reject(new Error("no")), 1200))}>
          Pubblica
        </StatefulButton>
      </Demo>

      <Demo name="slide-to-confirm" title="Scorri per confermare">
        <SlideToConfirm label="Scorri per pagare 49 €" confirmedLabel="Pagamento inviato" onConfirm={() => toast.success("Pagamento inviato")} />
      </Demo>

      <Demo name="swipe-row" title="Riga con azioni a scorrimento" className="flex flex-1 flex-col gap-2">
        {rows.map((row) => (
          <SwipeRow
            key={row.id}
            label={row.from}
            actions={[
              { id: "fissa", label: "Fissa", icon: <Pin />, tone: "primary", onSelect: () => toast(`${row.from} fissato in alto`) },
              { id: "archivia", label: "Archivia", icon: <Archive />, onSelect: () => toast(`${row.from} archiviato`) },
              { id: "elimina", label: "Elimina", icon: <Trash2 />, tone: "danger", onSelect: () => setRows((current) => current.filter((entry) => entry.id !== row.id)) },
            ]}
          >
            <p className="text-body-sm font-medium">{row.from}</p>
            <p className="truncate text-footnote text-muted-foreground">{row.text}</p>
          </SwipeRow>
        ))}
        {rows.length < inbox.length && (
          <Button variant="ghost" size="sm" className="self-start" onClick={() => setRows(inbox)}>
            Ripristina
          </Button>
        )}
      </Demo>

      <Demo name="click-spark" title="Scintille al clic">
        <ClickSpark className="rounded-2xl">
          <div className="flex h-32 w-56 items-center justify-center rounded-2xl bg-muted text-body-sm text-muted-foreground">Clicca ovunque qui</div>
        </ClickSpark>
      </Demo>

      <Demo name="theme-transition" title="Cambio tema con cerchio">
        <ThemeTransitionToggle />
        <p className="max-w-[14rem] text-footnote text-muted-foreground">Il nuovo tema si apre a cerchio dal pulsante, con le View Transition del browser.</p>
      </Demo>

      <Demo name="dynamic-island" title="Dynamic island" className="flex min-h-40 flex-1 flex-col items-center justify-between gap-4">
        <DynamicIsland view={view} label={islandViews.find((item) => item.value === view)?.label}>
          <IslandContent view={view} />
        </DynamicIsland>
        <SegmentedControl aria-label="Stato dell'isola" size="sm" value={view} onValueChange={setView}>
          {islandViews.map((item) => (
            <SegmentedControlItem key={item.value} value={item.value}>
              {item.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Demo>

      <Demo name="morphing-popover" title="Popover che si trasforma" className="flex min-h-52 flex-1 items-start justify-center pt-6">
        <MorphingPopover>
          <MorphingPopoverTrigger>
            <Bell />
            Lascia un commento
          </MorphingPopoverTrigger>
          <MorphingPopoverContent title="Lascia un commento">
            <form
              className="flex flex-col gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                toast.success("Commento inviato");
              }}
            >
              <Textarea placeholder="Scrivi qui…" aria-label="Commento" className="min-h-24" />
              <div className="flex justify-end gap-2">
                <MorphingPopoverClose className="rounded-lg px-3 py-1.5 text-footnote font-medium text-muted-foreground hover:bg-accent">Annulla</MorphingPopoverClose>
                <Button size="sm" type="submit">
                  Invia
                </Button>
              </div>
            </form>
          </MorphingPopoverContent>
        </MorphingPopover>
      </Demo>

      <Demo name="expandable-toolbar" title="Toolbar espandibile" className="flex min-h-52 flex-1 items-start justify-center pt-6">
        <ExpandableToolbar
          label="Formattazione"
          tools={[
            { id: "grassetto", label: "Grassetto", icon: <Bold />, onSelect: () => toast("Grassetto") },
            { id: "corsivo", label: "Corsivo", icon: <Italic />, onSelect: () => toast("Corsivo") },
            { id: "link", label: "Link", icon: <Link2 />, panel: <Input autoFocus size="sm" placeholder="https://" aria-label="Indirizzo del link" /> },
            {
              id: "colore",
              label: "Colore",
              icon: <Palette />,
              panel: (
                <div className="flex gap-2 p-1">
                  {["blue", "pink", "amber", "green", "purple"].map((color) => (
                    <button key={color} type="button" aria-label={`Colore ${color}`} className="size-7 rounded-full ring-1 ring-black/10" style={{ background: `var(--fenix-${color}-9)` }} />
                  ))}
                </div>
              ),
            },
            { id: "evidenzia", label: "Evidenzia", icon: <Highlighter />, onSelect: () => toast("Evidenziato") },
            { id: "testo", label: "Stile del testo", icon: <Type />, panel: <p className="px-1 text-footnote text-muted-foreground">Titolo, sottotitolo, paragrafo, citazione.</p> },
          ]}
        />
      </Demo>

      <Demo name="vanish-input" title="Campo che svanisce" className="flex min-h-32 flex-1 items-center justify-center md:col-span-2">
        <VanishInput
          placeholders={["Come creo un tema in vetro?", "Mostrami le tabelle da 28 colonne", "Qual è il componente più usato?", "Scrivi un'email al team"]}
          onSubmit={(value) => toast(`Inviato: ${value}`)}
          label="Chiedi all'assistente"
        />
      </Demo>
    </div>
  );
}
