"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { incidents, statusServices, type Service, type ServiceStatus } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

const statusStyle: Record<ServiceStatus, { label: string; text: string; icon: typeof CheckCircle2 }> = {
  operational: { label: "Operational", text: "text-success-text", icon: CheckCircle2 },
  degraded: { label: "Degraded performance", text: "text-warning-text", icon: AlertTriangle },
  outage: { label: "Outage", text: "text-danger-text", icon: XCircle },
};

function dayLabel(offset: number): string {
  const date = new Date(Date.UTC(2026, 10, 27) - (89 - offset) * 86400000);
  return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long", timeZone: "UTC" }).format(date);
}

function UptimeBars({ service }: { service: Service }) {
  const average = service.uptime.reduce((sum, value) => sum + value, 0) / service.uptime.length;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex h-8 gap-[2px]" role="img" aria-label={`${service.name}: ${average.toLocaleString("en-US", { maximumFractionDigits: 2 })}% uptime over the last 90 days`}>
        {service.uptime.map((value, index) => (
          <Tooltip key={index}>
            <TooltipTrigger render={<span />} className={cn("flex-1 rounded-[2px] transition-opacity hover:opacity-70", value >= 99.9 ? "bg-fenix-green-9" : value >= 99 ? "bg-fenix-amber-9" : "bg-fenix-red-9", index < 45 && "max-sm:hidden")} />
            <TooltipContent>
              {dayLabel(index)}: {value.toLocaleString("en-US", { maximumFractionDigits: 2 })}%{value < 99.9 ? " · incident" : ""}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <div className="flex justify-between text-caption text-muted-foreground">
        <span className="max-sm:hidden">90 days ago</span>
        <span className="sm:hidden">45 days ago</span>
        <span className="tabular-nums">{average.toLocaleString("en-US", { maximumFractionDigits: 2 })}% uptime</span>
        <span>Today</span>
      </div>
    </div>
  );
}

function StatusPage({ services = statusServices, className }: { services?: ReadonlyArray<Service>; className?: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const worst: ServiceStatus = services.some((service) => service.status === "outage") ? "outage" : services.some((service) => service.status === "degraded") ? "degraded" : "operational";
  const overall = { operational: "All systems operational", degraded: "Some services are having issues", outage: "Ongoing outage" }[worst];
  const Icon = statusStyle[worst].icon;
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (valid) setSubscribed(true);
  };

  return (
    <section data-slot="status-page" aria-label="Service status" className={cn("mx-auto flex w-full max-w-3xl flex-col gap-6", className)}>
      <div className={cn("flex items-center gap-3 rounded-3xl p-5", worst === "operational" ? "bg-success-soft" : worst === "degraded" ? "bg-warning-soft" : "bg-danger-soft")} role="status">
        <Icon className={cn("size-7 shrink-0", statusStyle[worst].text)} aria-hidden="true" />
        <div>
          <p className={cn("text-title-sm", statusStyle[worst].text)}>{overall}</p>
          <p className="text-footnote text-muted-foreground">Updated at 2:32 PM · refreshes every minute</p>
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
        <h2 className="text-body font-medium">Recent incidents</h2>
        <ol className="flex flex-col gap-3">
          {incidents.map((incident) => (
            <li key={incident.id} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-body-sm font-medium">{incident.title}</h3>
                <span className={cn("rounded-full px-2 py-0.5 text-caption font-medium", incident.status === "Resolved" ? "bg-success-soft text-success-text" : "bg-warning-soft text-warning-text")}>{incident.status}</span>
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
          Get updates by email
        </label>
        {subscribed ? (
          <p role="status" className="flex items-center gap-2 text-body-sm text-success-text">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            Done. We&apos;ll only email you when there&apos;s an incident.
          </p>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input id={`${id}-email`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.example" autoComplete="email" className="flex-1" />
            <Button type="submit" disabled={!valid}>
              Subscribe
            </Button>
          </div>
        )}
      </form>
    </section>
  );
}

export { StatusPage };
