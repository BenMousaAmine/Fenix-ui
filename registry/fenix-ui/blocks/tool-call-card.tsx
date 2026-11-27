"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Wrench, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToolCall } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";

function ToolCallCard({ call, className }: { call: ToolCall; className?: string }) {
  const [open, setOpen] = useState(false);
  const status = call.status === "running" ? "In corso" : call.status === "done" ? "Fatto" : "Errore";
  return (
    <div data-slot="tool-call-card" className={cn("overflow-hidden rounded-2xl border border-border bg-card", className)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex w-full items-center gap-3 px-3 py-2 text-left outline-none transition-colors hover:bg-accent/50 focus-visible:bg-accent/50">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <Wrench className="size-3.5" aria-hidden="true" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-footnote font-medium">{call.label}</span>
          <span className="truncate font-mono text-caption text-muted-foreground">{call.name}</span>
        </span>
        <span className={cn("flex items-center gap-1.5 text-caption", call.status === "done" ? "text-success-text" : call.status === "error" ? "text-danger-text" : "text-muted-foreground")} aria-live="polite">
          {call.status === "running" ? <Spinner className="size-3.5" /> : call.status === "done" ? <Check className="size-3.5" aria-hidden="true" /> : <X className="size-3.5" aria-hidden="true" />}
          {status}
          {call.status === "done" && <span className="tabular-nums text-muted-foreground">· {call.duration.toLocaleString("it-IT")} s</span>}
        </span>
        <ChevronDown className={cn("size-3.5 text-muted-foreground transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={spring.smooth} className="overflow-hidden">
            <div className="grid gap-3 border-t border-border p-3 text-caption sm:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-medium text-muted-foreground">Input</span>
                <pre className="overflow-x-auto rounded-lg bg-muted p-2 font-mono">{JSON.stringify(call.input, null, 2)}</pre>
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-medium text-muted-foreground">Risultato</span>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-muted p-2 font-mono">{call.status === "running" ? "…" : call.output}</pre>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { ToolCallCard };
