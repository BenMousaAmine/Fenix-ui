"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Star, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { price, products as catalog, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { Switch } from "@/registry/fenix-ui/ui/switch";

type Spec = { label: string; values: Record<string, string> };

const defaultSpecs: ReadonlyArray<Spec> = [
  { label: "Autonomia", values: { p6: "40 ore", p3: "42 ore di riserva", p4: "—" } },
  { label: "Impermeabile", values: { p6: "No", p3: "100 m", p4: "Idrorepellente" } },
  { label: "Peso", values: { p6: "250 g", p3: "120 g", p4: "780 g" } },
  { label: "Garanzia", values: { p6: "2 anni", p3: "5 anni", p4: "2 anni" } },
  { label: "Spedizione", values: { p6: "Gratis", p3: "Gratis", p4: "Gratis" } },
];

type ProductCompareProps = {
  initial?: ReadonlyArray<string>;
  products?: ReadonlyArray<Product>;
  specs?: ReadonlyArray<Spec>;
  max?: number;
  className?: string;
};

function ProductCompare({ initial = ["p6", "p3", "p4"], products = catalog, specs = defaultSpecs, max = 3, className }: ProductCompareProps) {
  const [ids, setIds] = useState<Array<string>>(() => [...initial]);
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const selected = ids.map((id) => products.find((product) => product.id === id)).filter((product): product is Product => Boolean(product));

  const rows: ReadonlyArray<{ label: string; cells: ReadonlyArray<string> }> = [
    { label: "Prezzo", cells: selected.map((product) => price(product.price)) },
    { label: "Valutazione", cells: selected.map((product) => `${product.rating.toLocaleString("it-IT")} (${product.reviews})`) },
    { label: "Colori", cells: selected.map((product) => String(product.colors.length)) },
    ...specs.map((spec) => ({ label: spec.label, cells: selected.map((product) => spec.values[product.id] ?? "—") })),
  ];
  const visibleRows = onlyDifferences ? rows.filter((row) => new Set(row.cells).size > 1) : rows;

  return (
    <section data-slot="product-compare" aria-label="Confronto prodotti" className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-title-sm">Confronta {selected.length} prodotti</h2>
        <label className="flex items-center gap-2 text-body-sm">
          <Switch checked={onlyDifferences} onCheckedChange={setOnlyDifferences} />
          Solo le differenze
        </label>
      </div>
      <div className="relative overflow-x-auto rounded-3xl border border-border bg-card">
        <table className="w-full min-w-[36rem] table-fixed border-separate border-spacing-0 text-left text-body-sm">
          <thead>
            <tr>
              <td className="w-36 p-4" />
              <AnimatePresence initial={false}>
                {selected.map((product) => (
                  <motion.th key={product.id} scope="col" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.snappy} className="p-4 align-top font-normal">
                    <div className="relative flex max-w-36 flex-col gap-2">
                      <Button variant="ghost" size="icon-xs" aria-label={`Togli ${product.name} dal confronto`} onClick={() => setIds((current) => current.filter((id) => id !== product.id))} className="absolute right-1.5 top-1.5 z-10 bg-background/80">
                        <X />
                      </Button>
                      <ProductArt icon={product.icon} hue={product.hue} className="w-full max-w-36 rounded-xl" />
                      <span className="text-body-sm font-medium">{product.name}</span>
                      <span className="flex items-center gap-1 text-caption text-muted-foreground">
                        <Star className="size-3 fill-fenix-amber-9 text-fenix-amber-9" aria-hidden="true" />
                        {product.rating.toLocaleString("it-IT")}
                      </span>
                    </div>
                  </motion.th>
                ))}
              </AnimatePresence>
              {selected.length < max && (
                <th scope="col" className="p-4 align-top font-normal">
                  <Popover>
                    <PopoverTrigger className="flex aspect-square w-full max-w-36 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border text-body-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                      <Plus className="size-5" aria-hidden="true" />
                      Aggiungi
                    </PopoverTrigger>
                    <PopoverContent className="w-64 p-2">
                      <PopoverTitle className="px-2 py-1 text-footnote font-medium text-muted-foreground">Aggiungi al confronto</PopoverTitle>
                      <ul className="mt-1 flex max-h-64 flex-col overflow-y-auto">
                        {products
                          .filter((product) => !ids.includes(product.id))
                          .map((product) => (
                            <li key={product.id}>
                              <button type="button" onClick={() => setIds((current) => [...current, product.id])} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-body-sm hover:bg-accent">
                                <ProductArt icon={product.icon} hue={product.hue} className="size-8 rounded-md" />
                                <span className="truncate">{product.name}</span>
                              </button>
                            </li>
                          ))}
                      </ul>
                    </PopoverContent>
                  </Popover>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => {
              const different = new Set(row.cells).size > 1;
              return (
                <tr key={row.label}>
                  <th scope="row" className="border-t border-border p-4 font-normal text-muted-foreground">
                    {row.label}
                  </th>
                  {row.cells.map((cell, index) => (
                    <td key={index} className={cn("border-t border-border p-4 tabular-nums", different && !onlyDifferences && "font-medium")}>
                      {cell}
                    </td>
                  ))}
                  {selected.length < max && <td className="border-t border-border" />}
                </tr>
              );
            })}
            {visibleRows.length === 0 && (
              <tr>
                <td colSpan={selected.length + 2} className="border-t border-border p-6 text-center text-muted-foreground">
                  Nessuna differenza tra questi prodotti.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export { ProductCompare };
