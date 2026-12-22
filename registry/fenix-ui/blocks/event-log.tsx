"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Check, ChevronRight, Copy, Pause, Play, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { makeEvent, type LogEvent, type LogLevel } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

const levels: ReadonlyArray<{ level: LogLevel; label: string; tone: string }> = [
  { level: "error", label: "Errors", tone: "bg-fenix-red-9" },
  { level: "warning", label: "Warnings", tone: "bg-fenix-amber-9" },
  { level: "info", label: "Info", tone: "bg-primary" },
  { level: "debug", label: "Debug", tone: "bg-fenix-gray-8" },
];

const services = [
  { value: "all", label: "All services" },
  { value: "api", label: "api" },
  { value: "auth", label: "auth" },
  { value: "payments", label: "payments" },
  { value: "worker", label: "worker" },
  { value: "webhook", label: "webhook" },
];

function CopyJson({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy JSON"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1500);
        } catch {
          setCopied(false);
        }
      }}
      className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-md text-white/60 hover:bg-white/10 hover:text-white"
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  );
}

function EventLog({ initialCount = 40, className }: { initialCount?: number; className?: string }) {
  const [events, setEvents] = useState<Array<LogEvent & { fresh?: boolean }>>(() => Array.from({ length: initialCount }, (_, index) => makeEvent(index + 1)));
  const [live, setLive] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ReadonlySet<LogLevel>>(new Set(["error", "warning", "info"]));
  const [service, setService] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const counter = useRef(0);

  useEffect(() => {
    if (!live || hovering) return;
    const timer = window.setInterval(() => {
      counter.current += 1;
      const event = makeEvent(1000 + counter.current, Date.UTC(2026, 10, 27, 14, 32, 10) + counter.current * 1200);
      setEvents((current) => [{ ...event, id: `live-${counter.current}`, fresh: true }, ...current.map((item) => (item.fresh ? { ...item, fresh: false } : item))].slice(0, 200));
    }, 1200);
    return () => window.clearInterval(timer);
  }, [live, hovering]);

  const counts = useMemo(() => Object.fromEntries(levels.map(({ level }) => [level, events.filter((event) => event.level === level).length])) as Record<LogLevel, number>, [events]);
  const visible = events.filter((event) => active.has(event.level) && (service === "all" || event.service === service) && `${event.message} ${event.requestId} ${event.payload.path}`.toLowerCase().includes(query.trim().toLowerCase()));

  const toggle = (level: LogLevel) =>
    setActive((current) => {
      const next = new Set(current);
      if (next.has(level)) next.delete(level);
      else next.add(level);
      return next;
    });

  return (
    <section data-slot="event-log" aria-label="Event log" className={cn("relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card", className)}>
      <div className="flex flex-wrap items-center gap-2 border-b border-border p-3">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search message, request id or path" aria-label="Search events" className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40" />
        </div>
        <Select items={services} value={service} onValueChange={(value) => setService(String(value))}>
          <SelectTrigger size="sm" aria-label="Service" className="w-40 min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {services.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <button type="button" aria-pressed={live} onClick={() => setLive((value) => !value)} className={cn("flex h-9 items-center gap-2 rounded-lg border px-3 text-footnote font-medium transition-colors", live ? "border-fenix-green-6 bg-success-soft text-success-text" : "border-border text-muted-foreground hover:text-foreground")}>
          {live ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
          {live && <span className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" aria-hidden="true" />}
          {live ? (hovering ? "Paused" : "Live") : "Resume"}
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5 border-b border-border px-3 py-2" role="group" aria-label="Levels">
        {levels.map((item) => (
          <button key={item.level} type="button" aria-pressed={active.has(item.level)} onClick={() => toggle(item.level)} className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-caption text-muted-foreground transition-colors aria-pressed:border-foreground/30 aria-pressed:bg-accent aria-pressed:text-foreground">
            <span className={cn("size-1.5 rounded-full", item.tone)} aria-hidden="true" />
            {item.label}
            <span className="tabular-nums">{counts[item.level]}</span>
          </button>
        ))}
        <span className="ml-auto self-center text-caption tabular-nums text-muted-foreground" aria-live="polite">
          {visible.length} {visible.length === 1 ? "event" : "events"}
        </span>
      </div>
      <div className="relative max-h-[28rem] overflow-auto" onPointerEnter={() => setHovering(true)} onPointerLeave={() => setHovering(false)}>
        <table className="w-full min-w-[40rem] text-left font-mono text-caption">
          <thead className="sticky top-0 z-10 bg-card text-muted-foreground shadow-[0_1px_0_var(--border)]">
            <tr>
              <th scope="col" className="w-8 px-3 py-2">
                <span className="sr-only">Details</span>
              </th>
              <th scope="col" className="px-2 py-2 font-medium">Time</th>
              <th scope="col" className="px-2 py-2 font-medium">Level</th>
              <th scope="col" className="px-2 py-2 font-medium">Service</th>
              <th scope="col" className="px-2 py-2 font-medium">Message</th>
              <th scope="col" className="px-3 py-2 font-medium">Request id</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((event) => {
              const expanded = open === event.id;
              const tone = levels.find((item) => item.level === event.level)?.tone;
              return (
                <Fragment key={event.id}>
                  <motion.tr initial={event.fresh ? { backgroundColor: "var(--accent)" } : false} animate={{ backgroundColor: "rgba(0,0,0,0)" }} transition={{ duration: 1.4 }} className={cn("cursor-pointer border-t border-border hover:bg-accent/40", event.level === "error" && "text-danger-text")} onClick={() => setOpen(expanded ? null : event.id)}>
                    <td className="px-3 py-1.5">
                      <button type="button" aria-expanded={expanded} aria-label={expanded ? "Hide details" : "Show details"} onClick={(clickEvent) => { clickEvent.stopPropagation(); setOpen(expanded ? null : event.id); }} className="flex size-5 items-center justify-center rounded text-muted-foreground hover:text-foreground">
                        <ChevronRight className={cn("size-3.5 transition-transform", expanded && "rotate-90")} />
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-2 py-1.5 tabular-nums text-muted-foreground">{event.time}</td>
                    <td className="px-2 py-1.5">
                      <span className="flex items-center gap-1.5 uppercase">
                        <span className={cn("size-1.5 rounded-full", tone)} aria-hidden="true" />
                        {event.level}
                      </span>
                    </td>
                    <td className="px-2 py-1.5 text-muted-foreground">{event.service}</td>
                    <td className="px-2 py-1.5">{event.message}</td>
                    <td className="px-3 py-1.5 text-muted-foreground">{event.requestId}</td>
                  </motion.tr>
                  {expanded && (
                    <tr className="bg-muted/40">
                      <td colSpan={6} className="px-3 py-2">
                        <div className="relative rounded-xl bg-fenix-gray-12 p-3 text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12">
                          <CopyJson value={JSON.stringify({ ...event.payload, request_id: event.requestId, time: event.time }, null, 2)} />
                          <pre className="overflow-x-auto text-caption leading-relaxed">{JSON.stringify({ ...event.payload, request_id: event.requestId, time: event.time }, null, 2)}</pre>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-10 text-center font-sans text-body-sm text-muted-foreground">
                  No events match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export { EventLog };
