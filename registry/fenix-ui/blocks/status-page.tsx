"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { incidents, statusServices, type Service, type ServiceStatus } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

const statusStyle: Record<ServiceStatus, { label: string; text: string; icon: typeof CheckCircle2 }> = {
  operativo: { label: "Operativo", text: "text-success-text", icon: CheckCircle2 },
  degradato: { label: "Prestazioni ridotte", text: "text-warning-text", icon: AlertTriangle },
  interrotto: { label: "Interrotto", text: "text-danger-text", icon: XCircle },
};

function dayLabel(offset: number): string {
  const date = new Date(Date.UTC(2026, 10, 27) - (89 - offset) * 86400000);
  return new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", timeZone: "UTC" }).format(date);
}

function UptimeBars({ service }: { service: Service }) {
  const average = service.uptime.reduce((sum, value) => sum + value, 0) / service.uptime.length;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex h-8 gap-[2px]" role="img" aria-label={`${service.name}: ${average.toLocaleString("it-IT", { maximumFractionDigits: 2 })}% di disponibilità negli ultimi 90 giorni`}>
        {service.uptime.map((value, index) => (
          <Tooltip key={index}>
            <TooltipTrigger render={<span />} className={cn("flex-1 rounded-[2px] transition-opacity hover:opacity-70", value >= 99.9 ? "bg-fenix-green-9" : value >= 99 ? "bg-fenix-amber-9" : "bg-fenix-red-9", index < 45 && "max-sm:hidden")} />
            <TooltipContent>
              {dayLabel(index)}: {value.toLocaleString("it-IT", { maximumFractionDigits: 2 })}%{value < 99.9 ? " · disservizio" : ""}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <div className="flex justify-between text-caption text-muted-foreground">
        <span className="max-sm:hidden">90 giorni fa</span>
        <span className="sm:hidden">45 giorni fa</span>
        <span className="tabular-nums">{average.toLocaleString("it-IT", { maximumFractionDigits: 2 })}% disponibilità</span>
        <span>Oggi</span>
      </div>
    </div>
  );
}

function StatusPage({ services = statusServices, className }: { services?: ReadonlyArray<Service>; className?: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const worst: ServiceStatus = services.some((service) => service.status === "interrotto") ? "interrotto" : services.some((service) => service.status === "degradato") ? "degradato" : "operativo";
  const overall = { operativo: "Tutti i sistemi funzionano", degradato: "Alcuni servizi hanno problemi", interrotto: "Disservizio in corso" }[worst];
  const Icon = statusStyle[worst].icon;
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (valid) setSubscribed(true);
  };

  return (
    <section data-slot="status-page" aria-label="Stato dei servizi" className={cn("mx-auto flex w-full max-w-3xl flex-col gap-6", className)}>
      <div className={cn("flex items-center gap-3 rounded-3xl p-5", worst === "operativo" ? "bg-success-soft" : worst === "degradato" ? "bg-warning-soft" : "bg-danger-soft")} role="status">
        <Icon className={cn("size-7 shrink-0", statusStyle[worst].text)} aria-hidden="true" />
        <div>
          <p className={cn("text-title-sm", statusStyle[worst].text)}>{overall}</p>
          <p className="text-footnote text-muted-foreground">Aggiornato alle 14:32 · si aggiorna ogni minuto</p>
        </div>
      </div>
      <ul className="flex flex-col divide-y divide-border rounded-3xl border border-border bg-card">
        {services.map((service) => {
          const style = statusStyle[service.status];
          return (
            <li key={service.id} className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-body-sm font-medium">{service.name}</span>
                <span className={cn("flex items-center gap-1.5 text-footnote", style.text)}>
                  <style.icon className="size-4" aria-hidden="true" />
                  {style.label}
                </span>
              </div>
              <UptimeBars service={service} />
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col gap-3">
        <h2 className="text-body font-medium">Incidenti recenti</h2>
        <ol className="flex flex-col gap-3">
          {incidents.map((incident) => (
            <li key={incident.id} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-body-sm font-medium">{incident.title}</h3>
                <span className={cn("rounded-full px-2 py-0.5 text-caption font-medium", incident.status === "Risolto" ? "bg-success-soft text-success-text" : "bg-warning-soft text-warning-text")}>{incident.status}</span>
              </div>
              <ol className="flex flex-col gap-2 border-l border-border pl-4">
                {incident.updates.map((update) => (
                  <li key={update.time} className="text-footnote">
                    <span className="font-medium tabular-nums">
                      {incident.day}, {update.time}
                    </span>{" "}
                    <span className="text-muted-foreground">{update.text}</span>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
      <form onSubmit={subscribe} className="flex flex-col gap-2 rounded-3xl border border-border bg-card p-5" noValidate>
        <label htmlFor={`${id}-email`} className="text-body-sm font-medium">
          Ricevi gli aggiornamenti per email
        </label>
        {subscribed ? (
          <p role="status" className="flex items-center gap-2 text-body-sm text-success-text">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            Fatto. Ti scriviamo solo quando c&apos;è un incidente.
          </p>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input id={`${id}-email`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nome@azienda.example" autoComplete="email" className="flex-1" />
            <Button type="submit" disabled={!valid}>
              Iscriviti
            </Button>
          </div>
        )}
      </form>
    </section>
  );
}

export { StatusPage };
