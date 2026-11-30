"use client";

import { Bell, Check, CreditCard, Search } from "lucide-react";
import { ThemePanel } from "@/registry/fenix-ui/components/theme-customizer";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Progress } from "@/registry/fenix-ui/ui/progress";
import { Switch } from "@/registry/fenix-ui/ui/switch";

const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const scales = [
  { name: "blue", label: "Principale", note: "fenix-blue · segue il colore scelto nel tema" },
  { name: "gray", label: "Grigi", note: "fenix-gray · segue i grigi scelti nel tema" },
  { name: "green", label: "Verde", note: "fenix-green · successo" },
  { name: "amber", label: "Ambra", note: "fenix-amber · avviso" },
  { name: "red", label: "Rosso", note: "fenix-red · errore" },
  { name: "purple", label: "Viola", note: "fenix-purple" },
  { name: "indigo", label: "Indaco", note: "fenix-indigo" },
  { name: "pink", label: "Rosa", note: "fenix-pink" },
  { name: "orange", label: "Arancio", note: "fenix-orange" },
  { name: "lime", label: "Lime", note: "fenix-lime" },
  { name: "teal", label: "Verde acqua", note: "fenix-teal" },
  { name: "cyan", label: "Ciano", note: "fenix-cyan" },
  { name: "sand", label: "Sabbia", note: "fenix-sand · grigio caldo" },
  { name: "stone", label: "Pietra", note: "fenix-stone · grigio neutro" },
] as const;

const usage = [
  { steps: "1–2", text: "Sfondi della pagina e delle card" },
  { steps: "3–5", text: "Sfondi tenui, hover e selezione" },
  { steps: "6–8", text: "Bordi, separatori e focus" },
  { steps: "9–10", text: "Colore pieno: pulsanti, badge, indicatori" },
  { steps: "11–12", text: "Testo colorato e testo ad alto contrasto" },
];

const semantic = [
  { bg: "background", fg: "foreground" },
  { bg: "card", fg: "card-foreground" },
  { bg: "primary", fg: "primary-foreground" },
  { bg: "secondary", fg: "secondary-foreground" },
  { bg: "muted", fg: "muted-foreground" },
  { bg: "accent", fg: "accent-foreground" },
  { bg: "destructive", fg: "destructive-foreground" },
  { bg: "success", fg: "success-foreground" },
  { bg: "warning", fg: "warning-foreground" },
  { bg: "info", fg: "info-foreground" },
] as const;

const statuses = [
  { soft: "success-soft", text: "success-text", label: "Pagamento riuscito" },
  { soft: "warning-soft", text: "warning-text", label: "In revisione" },
  { soft: "danger-soft", text: "danger-text", label: "Carta rifiutata" },
  { soft: "info-soft", text: "info-text", label: "Nuova versione" },
] as const;

const charts = [1, 2, 3, 4, 5] as const;

function Preview() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-border bg-background p-5" aria-label="Anteprima del tema">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-caption text-muted-foreground">Anteprima</p>
          <p className="text-title-sm">Il tuo sistema</p>
        </div>
        <div className="relative w-full max-w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input placeholder="Cerca" aria-label="Cerca nell'anteprima" className="pl-9" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-body-sm font-medium">
              <CreditCard className="size-4 text-primary" aria-hidden="true" />
              Piano Pro
            </span>
            <Badge variant="soft">Attivo</Badge>
          </div>
          <p className="text-display-sm tabular-nums tracking-tight">24 €</p>
          <Progress value={68} aria-label="Consumo del piano" />
          <div className="flex gap-2">
            <Button size="sm">Passa ad annuale</Button>
            <Button size="sm" variant="outline">
              Dettagli
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <span className="flex items-center gap-2 text-body-sm font-medium">
            <Bell className="size-4 text-primary" aria-hidden="true" />
            Notifiche
          </span>
          {["Nuovi ordini", "Messaggi del team", "Report settimanale"].map((label, index) => (
            <label key={label} className="flex items-center justify-between gap-3 text-body-sm">
              {label}
              <Switch defaultChecked={index !== 2} />
            </label>
          ))}
          <label className="flex items-center gap-2 text-footnote text-muted-foreground">
            <Checkbox defaultChecked />
            Avvisami anche via email
          </label>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {statuses.map((status) => (
          <span key={status.soft} className="rounded-full px-3 py-1 text-footnote font-medium" style={{ background: `var(--${status.soft})`, color: `var(--${status.text})` }}>
            {status.label}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-info-soft p-3 text-body-sm text-info-text">
        <Check className="size-4 shrink-0" aria-hidden="true" />
        Il tema si applica a componenti, blocchi, schermate e modelli.
      </div>
    </div>
  );
}

export function Colors() {
  return (
    <div className="flex flex-col gap-12">
      <div className="grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
        <div className="rounded-3xl border border-border bg-card p-5 lg:sticky lg:top-20">
          <ThemePanel />
        </div>
        <Preview />
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-title-sm">Scale da 12 passi</h3>
          <ul className="grid gap-2 text-footnote sm:grid-cols-5">
            {usage.map((item) => (
              <li key={item.steps} className="rounded-xl bg-muted/60 p-3">
                <span className="font-mono font-medium">{item.steps}</span>
                <span className="block text-muted-foreground">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        {scales.map((scale) => (
          <div key={scale.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-body font-medium">{scale.label}</h4>
              <span className="font-mono text-caption text-muted-foreground">{scale.note}</span>
            </div>
            <div className="mt-2 grid grid-cols-6 gap-1.5 sm:grid-cols-12">
              {steps.map((step) => (
                <div key={step} className="flex flex-col gap-1">
                  <div className="aspect-[4/3] rounded-md border border-border/60" style={{ background: `var(--fenix-${scale.name}-${step})` }} title={`fenix-${scale.name}-${step}`} />
                  <span className="font-mono text-caption text-muted-foreground tabular-nums">{step}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-title-sm">Ruoli semantici</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {semantic.map((role) => (
            <div key={role.bg} className="flex h-24 flex-col justify-between rounded-lg border border-border p-3" style={{ background: `var(--${role.bg})`, color: `var(--${role.fg})` }}>
              <span className="text-title-sm">Aa</span>
              <span className="font-mono text-caption">{role.bg}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-title-sm">Grafici</h3>
        <div className="mt-4 flex items-end gap-2">
          {charts.map((chart, index) => (
            <div key={chart} className="flex flex-col items-center gap-1.5">
              <div className="w-10 rounded-t-md" style={{ background: `var(--chart-${chart})`, height: `${40 + index * 14}px` }} />
              <span className="font-mono text-caption text-muted-foreground">{chart}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
