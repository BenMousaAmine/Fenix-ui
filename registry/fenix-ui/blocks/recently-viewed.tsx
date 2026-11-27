"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional } from "@/registry/fenix-ui/blocks/cart";
import { products as catalog, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductCard } from "@/registry/fenix-ui/blocks/product-card";
import { QuickView } from "@/registry/fenix-ui/blocks/quick-view";
import { Button } from "@/registry/fenix-ui/ui/button";

type RecentlyViewedProps = {
  title?: string;
  products?: ReadonlyArray<Product>;
  productHref?: (product: Product) => string;
  className?: string;
};

function RecentlyViewed({ title = "Visti di recente", products = catalog.slice(2, 9), productHref, className }: RecentlyViewedProps) {
  const cart = useCartOptional();
  const scroller = useRef<HTMLUListElement>(null);
  const [items, setItems] = useState(() => [...products]);
  const [quick, setQuick] = useState<Product | null>(null);
  const scroll = (direction: 1 | -1) => scroller.current?.scrollBy({ left: direction * scroller.current.clientWidth * 0.8, behavior: "smooth" });

  if (items.length === 0) return null;

  return (
    <section data-slot="recently-viewed" aria-label={title} className={cn("flex flex-col gap-4", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-sm">{title}</h2>
        <div className="flex items-center gap-1">
          <Button variant="link" size="sm" onClick={() => setItems([])}>
            Cancella
          </Button>
          <Button variant="outline" size="icon-sm" aria-label="Scorri a sinistra" onClick={() => scroll(-1)}>
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon-sm" aria-label="Scorri a destra" onClick={() => scroll(1)}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      <ul ref={scroller} className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {items.map((product) => (
          <li key={product.id} className="w-44 shrink-0 snap-start sm:w-52">
            <ProductCard product={product} href={productHref?.(product)} onQuickView={setQuick} onAdd={cart ? (item, color) => (item.sizes ? setQuick(item) : cart.add(item, { color })) : undefined} />
          </li>
        ))}
      </ul>
      <QuickView product={quick} detailsHref={quick && productHref ? productHref(quick) : undefined} onOpenChange={(open) => !open && setQuick(null)} />
    </section>
  );
}

export { RecentlyViewed };
