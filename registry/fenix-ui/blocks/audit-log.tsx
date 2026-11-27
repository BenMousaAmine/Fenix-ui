"use client";

import { useState, type CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { CreditCard, Database, Download, KeyRound, Search, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { auditLog as demo, type AuditEntry } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { Button } from "@/registry/fenix-ui/ui/button";
import { toast } from "@/registry/fenix-ui/ui/toast";

const categories: ReadonlyArray<{ id: AuditEntry["category"]; label: string; icon: LucideIcon }> = [
  { id: "accesso", label: "Accesso", icon: KeyRound },
  { id: "membri", label: "Membri", icon: Users },
  { id: "fatturazione", label: "Fatturazione", icon: CreditCard },
  { id: "impostazioni", label: "Impostazioni", icon: Settings },
  { id: "dati", label: "Dati", icon: Database },
];

function AuditLog({ entries = demo, className }: { entries?: ReadonlyArray<AuditEntry>; className?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<AuditEntry["category"] | null>(null);
  const visible = entries.filter((entry) => (!category || entry.category === category) && `${entry.actor} ${entry.action} ${entry.target} ${entry.ip}`.toLowerCase().includes(query.trim().toLowerCase()));
  const days = Array.from(new Set(visible.map((entry) => entry.day)));

  return (
    <section data-slot="audit-log" aria-label="Registro delle attività" className={cn("flex flex-col gap-4 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-body font-medium">Registro delle attività</h2>
          <p className="text-footnote text-muted-foreground">Chi ha fatto cosa nel workspace, conservato per 365 giorni.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => toast.success(`Esportazione di ${visible.length} attività avviata. Ti mandiamo il file per email.`)}>
          <Download />
          Esporta CSV
        </Button>
      </div>
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cerca per persona, azione o indirizzo IP" aria-label="Cerca nel registro" className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-body-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40" />
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Categorie">
          <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)} className="rounded-full border border-border px-3 py-1 text-footnote transition-colors aria-pressed:border-primary aria-pressed:bg-fenix-blue-3 aria-pressed:text-fenix-blue-11">
            Tutte
          </button>
          {categories.map((item) => (
            <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => setCategory(category === item.id ? null : item.id)} className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-footnote transition-colors aria-pressed:border-primary aria-pressed:bg-fenix-blue-3 aria-pressed:text-fenix-blue-11">
              <item.icon className="size-3.5" aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-5" aria-live="polite">
        {days.map((day) => (
          <div key={day} className="flex flex-col gap-2">
            <h3 className="text-caption font-medium uppercase tracking-wider text-muted-foreground">{day}</h3>
            <ol className="flex flex-col divide-y divide-border rounded-2xl border border-border">
              {visible
                .filter((entry) => entry.day === day)
                .map((entry) => {
                  const Icon = categories.find((item) => item.id === entry.category)?.icon ?? Settings;
                  return (
                    <li key={entry.id} className="flex items-start gap-3 px-4 py-3">
                      <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[oklch(0.94_0.04_var(--hue))] text-caption font-semibold text-[oklch(0.45_0.14_var(--hue))] dark:bg-[oklch(0.3_0.07_var(--hue))] dark:text-[oklch(0.85_0.1_var(--hue))]" style={{ "--hue": entry.actorHue } as CSSProperties}>
                        {entry.actor === "Sistema" ? <Icon className="size-4" /> : entry.actor.split(" ").map((part) => part[0]).join("")}
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <p className="text-body-sm">
                          <strong className="font-medium">{entry.actor}</strong> {entry.action} <strong className="font-medium">{entry.target}</strong>
                        </p>
                        <p className="flex flex-wrap items-center gap-x-2 text-caption text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Icon className="size-3" aria-hidden="true" />
                            {categories.find((item) => item.id === entry.category)?.label}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{entry.ip}</span>
                        </p>
                      </div>
                      <time className="shrink-0 text-caption tabular-nums text-muted-foreground">{entry.time}</time>
                    </li>
                  );
                })}
            </ol>
          </div>
        ))}
        {visible.length === 0 && <p className="rounded-2xl border border-dashed border-border p-8 text-center text-body-sm text-muted-foreground">Nessuna attività trovata.</p>}
      </div>
    </section>
  );
}

export { AuditLog };
