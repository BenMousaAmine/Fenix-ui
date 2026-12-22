"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { demoBrands, type DemoBrand } from "@/registry/fenix-ui/blocks/demo-logos";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/registry/fenix-ui/ui/dialog";

type Integration = { id: string; brand: DemoBrand; category: string; text: string; features: ReadonlyArray<string>; popular?: boolean; hue: number };

type IntegrationsDirectoryProps = {
  title?: string;
  description?: string;
  integrations?: ReadonlyArray<Integration>;
  className?: string;
};

const categoriesFor = ["Payments", "E-commerce", "Communication", "Accounting", "Analytics"];

const defaultIntegrations: ReadonlyArray<Integration> = demoBrands.map((brand, index) => ({
  id: brand.name.toLowerCase(),
  brand,
  category: categoriesFor[index % categoriesFor.length] ?? "Other",
  text: `Sync ${brand.name} with Fenix in real time, both ways.`,
  features: ["Syncs every minute", "Guided field mapping", "Import history"],
  popular: index < 3,
  hue: (index * 37 + 200) % 360,
}));

function IntegrationsDirectory({
  title = "Integrations",
  description = "Connect Fenix to the tools you already use. Every integration turns on in one click.",
  integrations = defaultIntegrations,
  className,
}: IntegrationsDirectoryProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Integration | null>(null);
  const [connected, setConnected] = useState<ReadonlySet<string>>(new Set());
  const categories = useMemo(() => ["All", ...Array.from(new Set(integrations.map((item) => item.category)))], [integrations]);
  const visible = integrations.filter((item) => (category === "All" || item.category === category) && `${item.brand.name} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase()));

  const toggle = (item: Integration) =>
    setConnected((current) => {
      const next = new Set(current);
      if (next.has(item.id)) next.delete(item.id);
      else next.add(item.id);
      return next;
    });

  return (
    <div data-slot="integrations-directory" className={cn("pb-24 pt-16", className)}>
      <BlockContainer>
        <h1 className="text-display tracking-tight">{title}</h1>
        <p className="mt-4 max-w-2xl text-body-lg text-muted-foreground">{description}</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[14rem_1fr]">
          <aside className="flex flex-col gap-6">
            <div className="relative">
              <label htmlFor={`${id}-search`} className="sr-only">
                Search integrations
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                id={`${id}-search`}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search…"
                className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              />
            </div>
            <nav aria-label="Categories" className="flex gap-1 overflow-x-auto lg:flex-col [scrollbar-width:none]">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className="shrink-0 rounded-lg px-3 py-2 text-left text-body-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground aria-pressed:bg-accent aria-pressed:font-medium aria-pressed:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {item}
                </button>
              ))}
            </nav>
          </aside>
          <div>
            <p className="text-footnote text-muted-foreground" aria-live="polite">
              {visible.length} {visible.length === 1 ? "integration" : "integrations"}
            </p>
            <motion.ul layout className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence initial={false} mode="popLayout">
                {visible.map((item) => (
                  <motion.li key={item.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={spring.smooth}>
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="flex h-full w-full flex-col gap-4 rounded-3xl border border-border bg-card p-5 text-left outline-none transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0"
                    >
                      <span className="flex items-start justify-between">
                        <span className="flex size-12 items-center justify-center rounded-2xl text-white" style={{ background: `oklch(0.58 0.15 ${item.hue})` }}>
                          <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
                            {item.brand.mark}
                          </svg>
                        </span>
                        {connected.has(item.id) ? (
                          <Badge variant="success" size="sm">
                            <Check />
                            Connected
                          </Badge>
                        ) : (
                          item.popular && (
                            <Badge variant="soft" size="sm">
                              Popular
                            </Badge>
                          )
                        )}
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="text-body font-medium">{item.brand.name}</span>
                        <span className="text-caption text-muted-foreground">{item.category}</span>
                      </span>
                      <span className="text-body-sm text-muted-foreground">{item.text}</span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>
        </div>
      </BlockContainer>
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <span className="flex size-14 items-center justify-center rounded-2xl text-white" style={{ background: `oklch(0.58 0.15 ${selected.hue})` }}>
                <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden="true">
                  {selected.brand.mark}
                </svg>
              </span>
              <DialogTitle className="mt-3">{selected.brand.name}</DialogTitle>
              <DialogDescription>{selected.text}</DialogDescription>
            </DialogHeader>
            <ul className="flex flex-col gap-2.5">
              {selected.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 text-body-sm">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelected(null)}>
                Close
              </Button>
              <Button variant={connected.has(selected.id) ? "destructive-soft" : "primary"} onClick={() => toggle(selected)}>
                {connected.has(selected.id) ? "Disconnect" : `Connect ${selected.brand.name}`}
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}

export { IntegrationsDirectory };
