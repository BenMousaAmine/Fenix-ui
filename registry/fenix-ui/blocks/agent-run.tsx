"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Check, Circle, FileSpreadsheet, Pause, Play, RotateCcw, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { agentPlan } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Progress } from "@/registry/fenix-ui/ui/progress";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";

type Step = (typeof agentPlan)[number];
type Status = "idle" | "running" | "paused" | "stopped" | "done";

type AgentRunProps = {
  goal?: string;
  plan?: ReadonlyArray<Step>;
  speed?: number;
  onOpenResult?: () => void;
  className?: string;
};

const results = [
  { name: "Pipeline", price: "$15 / seat", score: 4.6, note: "Easiest to adopt" },
  { name: "Nimbus CRM", price: "$22 / seat", score: 4.4, note: "Best automations" },
  { name: "Contactly", price: "$9 / seat", score: 4.1, note: "Cheapest" },
];

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

function AgentRun({ goal = "Compare 5 CRMs for a 12-person sales team and recommend the best one", plan = agentPlan, speed = 1, onOpenResult, className }: AgentRunProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [log, setLog] = useState<Array<{ time: number; text: string }>>([]);
  const logRef = useRef<HTMLOListElement>(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (status !== "running") return;
    const timer = window.setInterval(() => {
      elapsedRef.current += 0.1;
      setElapsed(elapsedRef.current);
      setProgress((current) => current + 0.1 * speed);
    }, 100);
    return () => window.clearInterval(timer);
  }, [status, speed]);

  useEffect(() => {
    if (status !== "running") return;
    const step = plan[index];
    if (!step) return;
    if (progress < step.seconds) return;
    setLog((current) => [...current, { time: elapsedRef.current, text: `✓ ${step.title}: ${step.detail}` }]);
    if (index + 1 >= plan.length) {
      setStatus("done");
      return;
    }
    const next = plan[index + 1];
    setIndex(index + 1);
    setProgress(0);
    if (next) setLog((current) => [...current, { time: elapsedRef.current, text: next.tool ? `→ ${next.title} with ${next.tool}` : `→ ${next.title}` }]);
  }, [progress, index, plan, status]);

  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [log.length]);

  const start = () => {
    elapsedRef.current = 0;
    setElapsed(0);
    setIndex(0);
    setProgress(0);
    setLog([{ time: 0, text: `→ ${plan[0]?.title ?? "Starting"}` }]);
    setStatus("running");
  };

  const total = plan.reduce((sum, step) => sum + step.seconds, 0);
  const done = plan.slice(0, index).reduce((sum, step) => sum + step.seconds, 0) + Math.min(progress, plan[index]?.seconds ?? 0);
  const percent = status === "done" ? 100 : status === "idle" ? 0 : (done / total) * 100;
  const badge: Record<Status, { label: string; variant: "secondary" | "soft" | "warning" | "danger" | "success" }> = {
    idle: { label: "Ready", variant: "secondary" },
    running: { label: "Working", variant: "soft" },
    paused: { label: "Paused", variant: "warning" },
    stopped: { label: "Stopped", variant: "danger" },
    done: { label: "Done", variant: "success" },
  };

  return (
    <section data-slot="agent-run" aria-label="Agent" className={cn("flex flex-col gap-5 rounded-[2rem] border border-border bg-card p-5 sm:p-6", className)}>
      <div className="flex flex-wrap items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-fenix-blue-9 to-[oklch(0.6_0.2_300)] text-white">
          <Bot className="size-5" aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-body font-medium">Research agent</h2>
            <Badge variant={badge[status].variant} size="sm" dot>
              {badge[status].label}
            </Badge>
            <span className="font-mono text-caption tabular-nums text-muted-foreground" aria-label={`Elapsed time ${Math.floor(elapsed)} seconds`}>
              {clock(elapsed)}
            </span>
          </div>
          <p className="text-body-sm text-muted-foreground">{goal}</p>
        </div>
        <div className="flex gap-2">
          {status === "idle" || status === "stopped" || status === "done" ? (
            <Button onClick={start}>
              {status === "idle" ? <Play /> : <RotateCcw />}
              {status === "idle" ? "Start" : "Run again"}
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => setStatus(status === "paused" ? "running" : "paused")}>
                {status === "paused" ? <Play /> : <Pause />}
                {status === "paused" ? "Resume" : "Pause"}
              </Button>
              <Button variant="destructive-soft" onClick={() => setStatus("stopped")}>
                <Square />
                Stop
              </Button>
            </>
          )}
        </div>
      </div>
      <Progress value={percent} aria-label="Agent progress" />
      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <ol className="flex flex-col">
          {plan.map((step, stepIndex) => {
            const state = status === "idle" ? "pending" : stepIndex < index || status === "done" ? "done" : stepIndex === index ? (status === "stopped" ? "stopped" : "active") : "pending";
            return (
              <li key={step.id} className="relative flex gap-3 pb-4 last:pb-0">
                {stepIndex < plan.length - 1 && <span aria-hidden="true" className={cn("absolute left-3 top-7 h-[calc(100%-1.5rem)] w-px", state === "done" ? "bg-primary" : "bg-border")} />}
                <span className={cn("relative flex size-6 shrink-0 items-center justify-center rounded-full", state === "done" ? "bg-primary text-primary-foreground" : state === "active" ? "bg-fenix-blue-3 text-primary" : "bg-muted text-muted-foreground")}>
                  {state === "done" ? <Check className="size-3.5" aria-hidden="true" /> : state === "active" && status === "running" ? <Spinner className="size-3.5" label="In progress" /> : <Circle className="size-2 fill-current" aria-hidden="true" />}
                </span>
                <div className="flex min-w-0 flex-col pt-0.5">
                  <span className={cn("text-body-sm", state === "pending" ? "text-muted-foreground" : "font-medium")}>{step.title}</span>
                  <AnimatePresence initial={false}>
                    {state !== "pending" && (
                      <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={spring.snappy} className="text-caption text-muted-foreground">
                        {step.detail}
                        {step.tool && <span className="ml-1.5 rounded bg-muted px-1 font-mono">{step.tool}</span>}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="flex min-h-48 flex-col overflow-hidden rounded-2xl bg-fenix-gray-12 text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12">
          <p className="border-b border-white/10 px-3 py-2 text-caption text-white/60">Log</p>
          <ol ref={logRef} className="flex max-h-56 flex-1 flex-col gap-1 overflow-y-auto p-3 font-mono text-caption" aria-live="polite">
            {log.length === 0 && <li className="text-white/50">Waiting to start…</li>}
            {log.map((entry, entryIndex) => (
              <li key={entryIndex} className="flex gap-2">
                <span className="shrink-0 tabular-nums text-white/40">{clock(entry.time)}</span>
                <span className="text-white/85">{entry.text}</span>
              </li>
            ))}
            {status === "stopped" && <li className="text-[oklch(0.75_0.15_25)]">■ Stopped by the user</li>}
          </ol>
        </div>
      </div>
      <AnimatePresence>
        {status === "done" && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={spring.smooth} className="flex flex-col gap-3 rounded-2xl border border-border bg-muted/40 p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-body-sm font-medium">My recommendation: Pipeline</h3>
              {onOpenResult && (
                <Button variant="outline" size="sm" onClick={onOpenResult}>
                  <FileSpreadsheet />
                  Open the comparison
                </Button>
              )}
            </div>
            <ul className="grid gap-2 sm:grid-cols-3">
              {results.map((item, itemIndex) => (
                <li key={item.name} className={cn("flex flex-col gap-0.5 rounded-xl border bg-card p-3", itemIndex === 0 ? "border-primary" : "border-border")}>
                  <span className="text-body-sm font-medium">{item.name}</span>
                  <span className="text-caption text-muted-foreground">{item.price}</span>
                  <span className="text-caption">
                    {item.score.toLocaleString("en-US")} / 5 · {item.note}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export { AgentRun };
