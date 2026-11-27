"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional } from "@/registry/fenix-ui/blocks/cart";
import { price, products as catalog, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductCard } from "@/registry/fenix-ui/blocks/product-card";
import { QuickView } from "@/registry/fenix-ui/blocks/quick-view";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/registry/fenix-ui/ui/drawer";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Slider } from "@/registry/fenix-ui/ui/slider";

type Sort = "rilevanza" | "prezzo-asc" | "prezzo-desc" | "valutazione";

const sorts = [
  { value: "rilevanza", label: "Rilevanza" },
  { value: "prezzo-asc", label: "Prezzo crescente" },
  { value: "prezzo-desc", label: "Prezzo decrescente" },
  { value: "valutazione", label: "Più votati" },
];

type Filters = { categories: ReadonlyArray<string>; colors: ReadonlyArray<string>; max: number; onSale: boolean };

type CategoryPageProps = {
  title?: string;
  description?: string;
  products?: ReadonlyArray<Product>;
  productHref?: (product: Product) => string;
  className?: string;
};

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-3 border-b border-border pb-5">
      <legend className="mb-3 text-body-sm font-medium">{title}</legend>
      {children}
    </fieldset>
  );
}

function CategoryPage({ title = "Nuovi arrivi", description = "Capi e accessori pensati per durare, scelti dal nostro team.", products = catalog, productHref, className }: CategoryPageProps) {
  const cart = useCartOptional();
  const ceiling = Math.ceil(Math.max(...products.map((product) => product.price)) / 50) * 50;
  const empty: Filters = { categories: [], colors: [], max: ceiling, onSale: false };
  const [filters, setFilters] = useState<Filters>(empty);
  const [sort, setSort] = useState<Sort>("rilevanza");
  const [drawer, setDrawer] = useState(false);
  const [quick, setQuick] = useState<Product | null>(null);

  const categories = useMemo(() => Array.from(new Set(products.map((product) => product.category))), [products]);
  const colorOptions = useMemo(() => Array.from(new Map(products.flatMap((product) => product.colors).map((color) => [color.name, color])).values()), [products]);

  const visible = useMemo(() => {
    const filtered = products.filter(
      (product) =>
        (filters.categories.length === 0 || filters.categories.includes(product.category)) &&
        (filters.colors.length === 0 || product.colors.some((color) => filters.colors.includes(color.name))) &&
        product.price <= filters.max &&
        (!filters.onSale || Boolean(product.compareAt)),
    );
    if (sort === "prezzo-asc") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "prezzo-desc") return [...filtered].sort((a, b) => b.price - a.price);
    if (sort === "valutazione") return [...filtered].sort((a, b) => b.rating - a.rating);
    return filtered;
  }, [products, filters, sort]);

  const toggle = (key: "categories" | "colors", value: string) => setFilters((current) => ({ ...current, [key]: current[key].includes(value) ? current[key].filter((item) => item !== value) : [...current[key], value] }));

  const chips = [
    ...filters.categories.map((value) => ({ label: value, clear: () => toggle("categories", value) })),
    ...filters.colors.map((value) => ({ label: value, clear: () => toggle("colors", value) })),
    ...(filters.max < ceiling ? [{ label: `Fino a ${price(filters.max)}`, clear: () => setFilters((current) => ({ ...current, max: ceiling })) }] : []),
    ...(filters.onSale ? [{ label: "In saldo", clear: () => setFilters((current) => ({ ...current, onSale: false })) }] : []),
  ];

  const panel = (
    <div className="flex flex-col gap-5">
      <FilterGroup title="Categoria">
        {categories.map((category) => (
          <label key={category} className="flex items-center gap-2.5 text-body-sm">
            <Checkbox checked={filters.categories.includes(category)} onCheckedChange={() => toggle("categories", category)} />
            {category}
            <span className="ml-auto text-caption tabular-nums text-muted-foreground">{products.filter((product) => product.category === category).length}</span>
          </label>
        ))}
      </FilterGroup>
      <FilterGroup title="Prezzo">
        <Slider value={filters.max} min={0} max={ceiling} step={10} onValueChange={(next) => setFilters((current) => ({ ...current, max: Array.isArray(next) ? (next[0] ?? ceiling) : next }))} aria-label="Prezzo massimo" />
        <span className="text-footnote text-muted-foreground">Fino a {price(filters.max)}</span>
      </FilterGroup>
      <FilterGroup title="Colore">
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((color) => (
            <button
              key={color.name}
              type="button"
              aria-pressed={filters.colors.includes(color.name)}
              onClick={() => toggle("colors", color.name)}
              className="inline-flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3 text-footnote transition-colors aria-pressed:border-foreground aria-pressed:bg-accent"
            >
              <span className="size-5 rounded-full border border-black/10 dark:border-white/25" style={{ background: color.hex }} aria-hidden="true" />
              {color.name}
            </button>
          ))}
        </div>
      </FilterGroup>
      <label className="flex items-center gap-2.5 text-body-sm">
        <Checkbox checked={filters.onSale} onCheckedChange={(checked) => setFilters((current) => ({ ...current, onSale: checked === true }))} />
        Solo prodotti in saldo
      </label>
    </div>
  );

  return (
    <section data-slot="category-page" className={cn("mx-auto w-full max-w-content px-[var(--fenix-gutter)] py-8", className)}>
      <header className="flex flex-col gap-2 border-b border-border pb-6">
        <h1 className="text-display-sm tracking-tight">{title}</h1>
        <p className="max-w-prose text-body text-muted-foreground">{description}</p>
      </header>
      <div className="flex flex-wrap items-center gap-3 py-4">
        <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setDrawer(true)}>
          <SlidersHorizontal />
          Filtri {chips.length > 0 && `(${chips.length})`}
        </Button>
        <p className="text-body-sm text-muted-foreground" aria-live="polite">
          {visible.length} prodotti
        </p>
        <div className="ml-auto">
          <Select items={sorts} value={sort} onValueChange={(value) => setSort(value as Sort)}>
            <SelectTrigger size="sm" aria-label="Ordina per" className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sorts.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {chips.length > 0 && (
        <ul className="flex flex-wrap items-center gap-2 pb-4" aria-label="Filtri attivi">
          <AnimatePresence initial={false}>
            {chips.map((chip) => (
              <motion.li key={chip.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={spring.snappy}>
                <button type="button" onClick={chip.clear} className="inline-flex items-center gap-1 rounded-full bg-muted py-1 pl-3 pr-2 text-footnote transition-colors hover:bg-accent" aria-label={`Togli il filtro ${chip.label}`}>
                  {chip.label}
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          <li>
            <Button variant="link" size="sm" onClick={() => setFilters(empty)}>
              Togli tutti
            </Button>
          </li>
        </ul>
      )}
      <div className="grid gap-10 lg:grid-cols-[15rem_1fr]">
        <aside aria-label="Filtri" className="hidden lg:block">
          {panel}
        </aside>
        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border px-6 py-16 text-center">
            <p className="text-body font-medium">Nessun prodotto con questi filtri</p>
            <Button variant="outline" onClick={() => setFilters(empty)}>
              Togli i filtri
            </Button>
          </div>
        ) : (
          <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((product) => (
                <motion.li key={product.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={spring.smooth}>
                  <ProductCard product={product} href={productHref?.(product)} onQuickView={setQuick} onAdd={cart ? (item, color) => (item.sizes ? setQuick(item) : cart.add(item, { color })) : undefined} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
      <Drawer open={drawer} onOpenChange={setDrawer} swipeDirection="left">
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filtri</DrawerTitle>
            <DrawerDescription>{visible.length} prodotti corrispondono</DrawerDescription>
          </DrawerHeader>
          <div className="flex-1 overflow-y-auto px-4 pb-4">{panel}</div>
          <DrawerFooter className="flex-row border-t border-border">
            <Button variant="outline" className="flex-1" onClick={() => setFilters(empty)}>
              Azzera
            </Button>
            <Button className="flex-1" onClick={() => setDrawer(false)}>
              Mostra {visible.length}
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <QuickView product={quick} detailsHref={quick && productHref ? productHref(quick) : undefined} onOpenChange={(open) => !open && setQuick(null)} />
    </section>
  );
}

export { CategoryPage };
