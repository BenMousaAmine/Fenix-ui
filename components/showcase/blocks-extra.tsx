"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { CreditCard, Mail, ShoppingBag, UserPlus } from "lucide-react";
import { BlockFrame } from "@/components/showcase/blocks-frame";
import { AnimatedList } from "@/registry/fenix-ui/blocks/animated-list";
import { BrowserMockup } from "@/registry/fenix-ui/blocks/browser-mockup";
import { CalendarView } from "@/registry/fenix-ui/blocks/calendar-view";
import { ImageCompare } from "@/registry/fenix-ui/blocks/image-compare";
import { Kanban } from "@/registry/fenix-ui/blocks/kanban";
import { MultiStepLoader } from "@/registry/fenix-ui/blocks/multi-step-loader";
import { Terminal } from "@/registry/fenix-ui/blocks/terminal";
import { WorldMap } from "@/registry/fenix-ui/blocks/world-map";
import { Button } from "@/registry/fenix-ui/ui/button";

function Pad({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-content px-[var(--fenix-gutter)] py-10 ${className ?? ""}`}>{children}</div>;
}

type Notice = { icon: ComponentType<{ className?: string }>; title: string; text: string; tone: string };
type StreamItem = Notice & { id: string; when: string };

const notices: Array<Notice> = [
  { icon: ShoppingBag, title: "Nuovo ordine", text: "Giulia ha comprato una giacca · 149 €", tone: "bg-fenix-green-9" },
  { icon: UserPlus, title: "Nuovo iscritto", text: "Marco si è registrato al piano Pro", tone: "bg-fenix-blue-9" },
  { icon: Mail, title: "Messaggio", text: "Sara: ci sentiamo dopo la demo?", tone: "bg-fenix-purple-9" },
  { icon: CreditCard, title: "Pagamento ricevuto", text: "Fattura 2026-118 saldata · 1.250 €", tone: "bg-fenix-amber-9" },
];

function NotificationStream() {
  const [items, setItems] = useState<Array<StreamItem>>(() => (notices[0] ? [{ ...notices[0], id: "0", when: "ora" }] : []));
  useEffect(() => {
    const timer = window.setInterval(() => {
      setItems((current) => {
        const count = Number(current[0]?.id ?? 0) + 1;
        const notice = notices[count % notices.length];
        if (!notice) return current;
        return [{ ...notice, id: String(count), when: "ora" }, ...current.map((item) => ({ ...item, when: item.when === "ora" ? "1 min" : item.when }))].slice(0, 6);
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <AnimatedList
      items={items}
      max={4}
      label="Notifiche in arrivo"
      className="mx-auto w-full max-w-sm"
      render={(item) => {
        const Icon = item.icon;
        return (
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm">
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-white ${item.tone}`}>
              <Icon className="size-4.5" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center justify-between text-body-sm font-medium">
                {item.title}
                <span className="text-caption font-normal text-muted-foreground">{item.when}</span>
              </span>
              <span className="truncate text-footnote text-muted-foreground">{item.text}</span>
            </span>
          </div>
        );
      }}
    />
  );
}

function Landscape({ graded }: { graded: boolean }) {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden"
      style={{ filter: graded ? "none" : "grayscale(0.85) contrast(0.85) brightness(0.92)" }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-linear-to-b from-[oklch(0.72_0.12_240)] via-[oklch(0.85_0.09_70)] to-[oklch(0.78_0.13_40)]" />
      <div className="absolute left-[62%] top-[18%] size-[14%] rounded-full bg-[oklch(0.95_0.1_90)] shadow-[0_0_60px_20px_oklch(0.95_0.12_90/0.6)]" />
      <div className="absolute inset-x-0 bottom-[32%] h-[30%] bg-[oklch(0.45_0.08_250)] [clip-path:polygon(0_100%,0_55%,14%_20%,28%_60%,42%_10%,58%_58%,72%_25%,88%_62%,100%_35%,100%_100%)]" />
      <div className="absolute inset-x-0 bottom-[18%] h-[26%] bg-[oklch(0.35_0.07_160)] [clip-path:polygon(0_100%,0_40%,20%_65%,38%_30%,55%_70%,75%_35%,100%_60%,100%_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[22%] bg-linear-to-b from-[oklch(0.55_0.1_220)] to-[oklch(0.35_0.08_230)]" />
    </div>
  );
}

const loaderSteps = ["Controllo i file", "Ottimizzo le immagini", "Genero le pagine", "Pubblico sulla rete", "Svuoto la cache"];

function LoaderDemo() {
  const [run, setRun] = useState(0);
  const [overlay, setOverlay] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <MultiStepLoader key={run} steps={loaderSteps} title="Pubblico il sito" />
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => setRun((current) => current + 1)}>
          Ricomincia
        </Button>
        <Button size="sm" onClick={() => setOverlay(true)}>
          A tutto schermo
        </Button>
      </div>
      {overlay && <MultiStepLoader steps={loaderSteps} overlay title="Pubblico il sito" onCancel={() => setOverlay(false)} onComplete={() => window.setTimeout(() => setOverlay(false), 900)} />}
    </div>
  );
}

export function BlocksInteractive() {
  const [kanbanKey, setKanbanKey] = useState(0);
  return (
    <>
      <BlockFrame name="kanban" title="Kanban" onReset={() => setKanbanKey((current) => current + 1)}>
        <Pad>
          <p className="mb-4 max-w-prose text-footnote text-muted-foreground">Trascina le schede con il mouse o con la maniglia sul telefono. Da tastiera: Spazio per sollevare, frecce per spostare, Spazio per rilasciare, Esc per annullare.</p>
          <Kanban key={kanbanKey} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="calendar-view" title="Calendario">
        <Pad>
          <CalendarView />
        </Pad>
      </BlockFrame>
      <BlockFrame name="world-map" title="Mappa del mondo">
        <Pad className="max-w-4xl">
          <WorldMap />
        </Pad>
      </BlockFrame>
      <BlockFrame name="image-compare" title="Confronto prima e dopo">
        <Pad className="max-w-3xl">
          <ImageCompare before={<Landscape graded={false} />} after={<Landscape graded />} beforeLabel="Originale" afterLabel="Con il filtro" />
        </Pad>
      </BlockFrame>
      <div className="grid border-t border-border lg:grid-cols-2">
        <BlockFrame name="terminal" title="Terminale">
          <Pad>
            <Terminal />
          </Pad>
        </BlockFrame>
        <BlockFrame name="animated-list" title="Lista animata">
          <Pad>
            <NotificationStream />
          </Pad>
        </BlockFrame>
      </div>
      <div className="grid lg:grid-cols-2">
        <BlockFrame name="multi-step-loader" title="Caricamento a più passi">
          <Pad>
            <LoaderDemo />
          </Pad>
        </BlockFrame>
        <BlockFrame name="browser-mockup" title="Mockup del browser">
          <Pad>
            <BrowserMockup url="negozio.example/prodotti">
              <div className="grid grid-cols-3 gap-3 p-4">
                {Array.from({ length: 6 }, (_, index) => (
                  <div key={index} className="flex flex-col gap-2">
                    <span className="aspect-square rounded-xl" style={{ background: `oklch(0.8 0.1 ${index * 55})` }} />
                    <span className="h-2 w-3/4 rounded-full bg-muted" />
                    <span className="h-2 w-1/3 rounded-full bg-muted" />
                  </div>
                ))}
              </div>
            </BrowserMockup>
          </Pad>
        </BlockFrame>
      </div>
    </>
  );
}
