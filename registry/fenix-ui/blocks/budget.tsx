"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, Check, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "@/registry/fenix-ui/blocks/transaction-list";
import { categories, money, type Category } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Slider } from "@/registry/fenix-ui/ui/slider";

type BudgetLine = { category: Category; limit: number; spent: number };

type BudgetProps = {
  lines?: ReadonlyArray<BudgetLine>;
  day?: number;
  daysInMonth?: number;
  className?: string;
};

const defaultLines: ReadonlyArray<BudgetLine> = [
  { category: "groceries", limit: 450, spent: 365 },
  { category: "dining", limit: 200, spent: 248 },
  { category: "transport", limit: 120, spent: 88 },
  { category: "entertainment", limit: 150, spent: 112 },
  { category: "subscriptions", limit: 60, spent: 54 },
];

function Budget({ lines: initial = defaultLines, day = 27, daysInMonth = 30, className }: BudgetProps) {
  const [lines, setLines] = useState(() => initial.map((line) => ({ ...line })));
  const [editing, setEditing] = useState<Category | null>(null);
  const elapsed = day / daysInMonth;
  const totalLimit = lines.reduce((sum, line) => sum + line.limit, 0);
  const totalSpent = lines.reduce((sum, line) => sum + line.spent, 0);
  const left = totalLimit - totalSpent;
  const perDay = Math.max(0, left) / Math.max(1, daysInMonth - day);

  return (
    <section data-slot="budget" aria-label="Monthly budget" className={cn("flex flex-col gap-5 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-title-sm">November budget</h2>
          <p className="text-footnote text-muted-foreground">
            {daysInMonth - day} {daysInMonth - day === 1 ? "day" : "days"} left · you can spend {money(perDay)} a day
          </p>
        </div>
        <p className="text-right">
          <span className={cn("block text-title tabular-nums", left < 0 && "text-danger-text")}>{money(left)}</span>
          <span className="text-caption text-muted-foreground">left of {money(totalLimit)}</span>
        </p>
      </div>
      <ul className="flex flex-col gap-4">
        {lines.map((line) => {
          const ratio = line.spent / line.limit;
          const over = ratio > 1;
          const ahead = !over && ratio > elapsed + 0.1;
          const label = categories[line.category].label;
          return (
            <li key={line.category} className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <CategoryIcon category={line.category} className="size-8" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center gap-1.5 text-body-sm font-medium">
                    {label}
                    {over && <AlertTriangle className="size-3.5 text-danger-text" aria-label="Over budget" />}
                  </span>
                  <span className={cn("text-caption", over ? "text-danger-text" : ahead ? "text-warning-text" : "text-muted-foreground")}>
                    {over ? `Over by ${money(line.spent - line.limit)}` : ahead ? "You're spending faster than usual" : `${money(line.limit - line.spent)} available`}
                  </span>
                </span>
                <span className="text-body-sm tabular-nums">
                  {money(line.spent)} <span className="text-muted-foreground">/ {money(line.limit)}</span>
                </span>
                <Button variant="ghost" size="icon-xs" aria-label={editing === line.category ? `Confirm ${label} budget` : `Edit ${label} budget`} aria-expanded={editing === line.category} onClick={() => setEditing(editing === line.category ? null : line.category)}>
                  {editing === line.category ? <Check /> : <Pencil />}
                </Button>
              </div>
              <div className="relative h-2.5 overflow-hidden rounded-full bg-fenix-gray-4" role="meter" aria-label={`${label}: ${Math.round(ratio * 100)}% of budget`} aria-valuemin={0} aria-valuemax={line.limit} aria-valuenow={line.spent}>
                <motion.span className={cn("absolute inset-y-0 left-0 rounded-full", over ? "bg-fenix-red-9" : ahead ? "bg-fenix-amber-9" : "bg-primary")} initial={{ width: 0 }} animate={{ width: `${Math.min(1, ratio) * 100}%` }} transition={spring.smooth} />
                <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-foreground/40" style={{ left: `${elapsed * 100}%` }} title="Today" />
              </div>
              {editing === line.category && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={spring.snappy} className="flex items-center gap-3 overflow-hidden pl-11">
                  <Slider value={line.limit} min={50} max={1000} step={10} aria-label={`Limit for ${label}`} onValueChange={(value) => setLines((current) => current.map((item) => (item.category === line.category ? { ...item, limit: Array.isArray(value) ? (value[0] ?? item.limit) : value } : item)))} />
                  <span className="w-20 text-right text-footnote tabular-nums">{money(line.limit)}</span>
                </motion.div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="flex items-center gap-2 text-caption text-muted-foreground">
        <span aria-hidden="true" className="h-3 w-0.5 bg-foreground/40" />
        The line shows where you should be today, day {day} of the month.
      </p>
    </section>
  );
}

export { Budget };
