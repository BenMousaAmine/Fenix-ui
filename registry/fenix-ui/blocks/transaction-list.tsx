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
  spesa: ShoppingCart,
  ristoranti: Coffee,
  trasporti: Bus,
  casa: Home,
  svago: Clapperboard,
  salute: HeartPulse,
  abbonamenti: Repeat,
  stipendio: Wallet,
  trasferimento: ArrowDownLeft,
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
  className?: string;
};

function TransactionList({ transactions = demo, title = "Movimenti", limit, className }: TransactionListProps) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"tutti" | "entrate" | "uscite">("tutti");
  const [open, setOpen] = useState<Transaction | null>(null);

  const groups = useMemo(() => {
    const filtered = transactions
      .filter((transaction) => (kind === "tutti" ? true : kind === "entrate" ? transaction.amount > 0 : transaction.amount < 0))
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
        <SegmentedControl value={kind} onValueChange={setKind} size="sm" aria-label="Tipo di movimento">
          <SegmentedControlItem value="tutti">Tutti</SegmentedControlItem>
          <SegmentedControlItem value="entrate">Entrate</SegmentedControlItem>
          <SegmentedControlItem value="uscite">Uscite</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cerca un movimento" aria-label="Cerca un movimento" className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-body-sm outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50" />
      </div>
      <div className="flex flex-col gap-4" aria-live="polite">
        {groups.length === 0 && <p className="py-8 text-center text-body-sm text-muted-foreground">Nessun movimento trovato.</p>}
        <AnimatePresence initial={false} mode="popLayout">
          {groups.map(([day, items]) => {
            const total = items.reduce((sum, item) => sum + (item.status === "rifiutata" ? 0 : item.amount), 0);
            return (
              <motion.div key={day} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.snappy}>
                <div className="flex items-baseline justify-between px-1 pb-1.5 text-footnote text-muted-foreground">
                  <h3 className="font-medium capitalize">{dayLabel(day)}</h3>
                  <span className="tabular-nums">{money(total, "EUR", { sign: true })}</span>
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
                          <span className={cn("text-body-sm font-medium tabular-nums", transaction.amount > 0 && "text-success-text", transaction.status === "rifiutata" && "text-muted-foreground line-through")}>{money(transaction.amount, "EUR", { sign: true })}</span>
                          {transaction.status !== "completata" && (
                            <Badge variant={transaction.status === "rifiutata" ? "danger" : "warning"} size="sm">
                              {transaction.status === "rifiutata" ? "Rifiutata" : "In sospeso"}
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
                <DrawerDescription className={cn("text-display-sm tabular-nums tracking-tight text-foreground", open.amount > 0 && "text-success-text")}>{money(open.amount, "EUR", { sign: true })}</DrawerDescription>
              </DrawerHeader>
              <dl className="mx-4 mb-4 divide-y divide-border rounded-2xl border border-border text-body-sm">
                {[
                  ["Stato", open.status],
                  ["Data", `${dayLabel(open.date)}, ${timeLabel(open.date)}`],
                  ["Categoria", categories[open.category].label],
                  ["Metodo", open.method],
                  ...(open.note ? [["Causale", open.note]] : []),
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right capitalize">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex gap-2 px-4 pb-6">
                <Button variant="outline" className="flex-1">
                  Dividi la spesa
                </Button>
                <Button variant="outline" className="flex-1">
                  Segnala un problema
                </Button>
              </div>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </section>
  );
}

export { CategoryIcon, TransactionList };
