"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ArrowDownLeft, Bus, Clapperboard, Coffee, HeartPulse, Home, Repeat, Search, ShoppingCart, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { categories, dayLabel, money, timeLabel, transactions as demo, type Category, type Transaction } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/registry/fenix-ui/ui/drawer";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

const icons: Record<Category, LucideIcon> = {
  groceries: ShoppingCart,
  dining: Coffee,
  transport: Bus,
  home: Home,
  entertainment: Clapperboard,
  health: HeartPulse,
  subscriptions: Repeat,
  salary: Wallet,
  transfer: ArrowDownLeft,
};

function CategoryIcon({ category, className }: { category: Category; className?: string }) {
  const Icon = icons[category];
  const hue = categories[category].hue;
  return (
    <span aria-hidden="true" className={cn("flex size-10 shrink-0 items-center justify-center rounded-full bg-[oklch(0.94_0.04_var(--hue))] text-[oklch(0.5_0.15_var(--hue))] dark:bg-[oklch(0.3_0.07_var(--hue))] dark:text-[oklch(0.82_0.12_var(--hue))]", className)} style={{ "--hue": hue } as CSSProperties}>
      <Icon className="size-[45%]" />
    </span>
  );
}

type TransactionListProps = {
  transactions?: ReadonlyArray<Transaction>;
  title?: string;
  limit?: number;
  onSplit?: (transaction: Transaction) => void;
  onReport?: (transaction: Transaction) => void;
  className?: string;
};

function TransactionList({ transactions = demo, title = "Transactions", limit, onSplit, onReport, className }: TransactionListProps) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "income" | "spending">("all");
  const [open, setOpen] = useState<Transaction | null>(null);

  const groups = useMemo(() => {
    const filtered = transactions
      .filter((transaction) => (kind === "all" ? true : kind === "income" ? transaction.amount > 0 : transaction.amount < 0))
      .filter((transaction) => `${transaction.merchant} ${categories[transaction.category].label} ${transaction.note ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()))
      .slice(0, limit);
    const map = new Map<string, Array<Transaction>>();
    for (const transaction of filtered) {
      const key = transaction.date.slice(0, 10);
      map.set(key, [...(map.get(key) ?? []), transaction]);
    }
    return [...map.entries()];
  }, [transactions, kind, query, limit]);

  return (
    <section data-slot="transaction-list" aria-label={title} className={cn("flex flex-col gap-4 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-title-sm">{title}</h2>
        <SegmentedControl value={kind} onValueChange={setKind} size="sm" aria-label="Transaction type">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="income">Income</SegmentedControlItem>
          <SegmentedControlItem value="spending">Spending</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search transactions" aria-label="Search transactions" className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50" />
      </div>
      <div className="flex flex-col gap-4" aria-live="polite">
        {groups.length === 0 && <p className="py-8 text-center text-body-sm text-muted-foreground">No transactions found.</p>}
        <AnimatePresence initial={false} mode="popLayout">
          {groups.map(([day, items]) => {
            const total = items.reduce((sum, item) => sum + (item.status === "declined" ? 0 : item.amount), 0);
            return (
              <motion.div key={day} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.snappy}>
                <div className="flex items-baseline justify-between px-1 pb-1.5 text-footnote text-muted-foreground">
                  <h3 className="font-medium capitalize">{dayLabel(day)}</h3>
                  <span className="tabular-nums">{money(total, "USD", { sign: true })}</span>
                </div>
                <ul className="flex flex-col">
                  {items.map((transaction) => (
                    <li key={transaction.id}>
                      <button type="button" onClick={() => setOpen(transaction)} className="flex w-full items-center gap-3 rounded-2xl px-1 py-2 text-left outline-none transition-colors hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-2">
                        <CategoryIcon category={transaction.category} />
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-body-sm font-medium">{transaction.merchant}</span>
                          <span className="truncate text-caption text-muted-foreground">
                            {categories[transaction.category].label} · {timeLabel(transaction.date)}
                          </span>
                        </span>
                        <span className="flex flex-col items-end gap-0.5">
                          <span className={cn("text-body-sm font-medium tabular-nums", transaction.amount > 0 && "text-success-text", transaction.status === "declined" && "text-muted-foreground line-through")}>{money(transaction.amount, "USD", { sign: true })}</span>
                          {transaction.status !== "completed" && (
                            <Badge variant={transaction.status === "declined" ? "danger" : "warning"} size="sm">
                              {transaction.status === "declined" ? "Declined" : "Pending"}
                            </Badge>
                          )}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <Drawer open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        <DrawerContent>
          {open && (
            <>
              <DrawerHeader className="items-center text-center">
                <CategoryIcon category={open.category} className="size-14" />
                <DrawerTitle className="mt-2">{open.merchant}</DrawerTitle>
                <DrawerDescription className={cn("text-display-sm tabular-nums tracking-tight text-foreground", open.amount > 0 && "text-success-text")}>{money(open.amount, "USD", { sign: true })}</DrawerDescription>
              </DrawerHeader>
              <dl className="mx-4 mb-4 divide-y divide-border rounded-2xl border border-border text-body-sm">
                {[
                  ["Status", open.status],
                  ["Date", `${dayLabel(open.date)}, ${timeLabel(open.date)}`],
                  ["Category", categories[open.category].label],
                  ["Method", open.method],
                  ...(open.note ? [["Reference", open.note]] : []),
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right capitalize">{value}</dd>
                  </div>
                ))}
              </dl>
              {(onSplit || onReport) && (
                <div className="flex gap-2 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                  {onSplit && (
                    <Button variant="outline" className="flex-1" onClick={() => onSplit(open)}>
                      Split expense
                    </Button>
                  )}
                  {onReport && (
                    <Button variant="outline" className="flex-1" onClick={() => onReport(open)}>
                      Report a problem
                    </Button>
                  )}
                </div>
              )}
            </>
          )}
        </DrawerContent>
      </Drawer>
    </section>
  );
}

export { CategoryIcon, TransactionList };
