"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { fireConfetti } from "@/registry/fenix-ui/effects/confetti";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type ChecklistTask = { id: string; title: string; text: string; action: string; minutes: number };

type OnboardingChecklistProps = {
  tasks?: ReadonlyArray<ChecklistTask>;
  initialDone?: ReadonlyArray<string>;
  onAction?: (task: ChecklistTask) => void;
  className?: string;
};

const defaultTasks: ReadonlyArray<ChecklistTask> = [
  { id: "profile", title: "Complete your profile", text: "Add a photo and your role so the team knows who you are.", action: "Open profile", minutes: 1 },
  { id: "import", title: "Import your customers", text: "Upload a CSV file or connect your online store.", action: "Import", minutes: 3 },
  { id: "invite", title: "Invite your team", text: "Working together is what Fenix is all about.", action: "Invite", minutes: 1 },
  { id: "automation", title: "Create your first automation", text: "For example, an alert when stock runs low.", action: "Create", minutes: 2 },
  { id: "report", title: "Schedule a report", text: "Get the week's numbers every Monday.", action: "Schedule", minutes: 1 },
];

function ProgressRing({ value }: { value: number }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg viewBox="0 0 48 48" className="size-12 -rotate-90" aria-hidden="true">
      <circle cx="24" cy="24" r={radius} fill="none" stroke="var(--fenix-gray-5)" strokeWidth="5" />
      <motion.circle cx="24" cy="24" r={radius} fill="none" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" strokeDasharray={circumference} animate={{ strokeDashoffset: circumference * (1 - value) }} transition={spring.smooth} />
    </svg>
  );
}

function OnboardingChecklist({ tasks = defaultTasks, initialDone = ["profile"], onAction, className }: OnboardingChecklistProps) {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set(initialDone));
  const [open, setOpen] = useState(tasks.find((task) => !initialDone.includes(task.id))?.id ?? null);
  const [dismissed, setDismissed] = useState(false);
  const progress = done.size / tasks.length;

  const complete = (task: ChecklistTask) => {
    onAction?.(task);
    const next = new Set(done);
    next.add(task.id);
    setDone(next);
    setOpen(tasks.find((item) => !next.has(item.id))?.id ?? null);
    if (next.size === tasks.length) fireConfetti({ particleCount: 100, spread: 80 });
  };

  if (dismissed) return null;

  return (
    <section data-slot="onboarding-checklist" aria-label="Getting started" className={cn("w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card shadow-sm", className)}>
      <div className="flex items-center gap-4 p-5">
        <div className="relative">
          <ProgressRing value={progress} />
          <span className="absolute inset-0 flex items-center justify-center text-caption font-semibold tabular-nums">{Math.round(progress * 100)}%</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-body font-medium">{progress === 1 ? "All set!" : "Getting started with Fenix"}</h2>
          <p className="text-footnote text-muted-foreground">
            {done.size} of {tasks.length} completed
          </p>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Hide checklist" onClick={() => setDismissed(true)}>
          <X />
        </Button>
      </div>
      <ul className="border-t border-border">
        {tasks.map((task) => {
          const isDone = done.has(task.id);
          const isOpen = open === task.id;
          return (
            <li key={task.id} className="border-b border-border last:border-b-0">
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : task.id)} className="flex w-full items-center gap-3 px-5 py-3.5 text-left outline-none transition-colors hover:bg-accent/40 focus-visible:bg-accent/40">
                <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors", isDone ? "border-primary bg-primary text-primary-foreground" : "border-fenix-gray-7")}>
                  <AnimatePresence>{isDone && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.delight}><Check className="size-3" strokeWidth={3} aria-hidden="true" /></motion.span>}</AnimatePresence>
                </span>
                <span className={cn("flex-1 text-body-sm", isDone ? "text-muted-foreground line-through decoration-fenix-gray-7" : "font-medium")}>{task.title}</span>
                <span className="text-caption text-muted-foreground">{task.minutes} min</span>
                <ChevronDown className={cn("size-4 text-muted-foreground transition-transform duration-[var(--fenix-duration-snappy)]", isOpen && "rotate-180")} aria-hidden="true" />
                <span className="sr-only">{isDone ? "completed" : "to do"}</span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring.smooth} className="overflow-hidden">
                    <div className="flex flex-col gap-3 px-5 pb-4 pl-13">
                      <p className="text-body-sm text-muted-foreground">{task.text}</p>
                      {!isDone && (
                        <Button size="sm" className="w-fit" onClick={() => complete(task)}>
                          {task.action}
                        </Button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export { OnboardingChecklist };
