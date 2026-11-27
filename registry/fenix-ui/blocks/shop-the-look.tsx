"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Plus, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional } from "@/registry/fenix-ui/blocks/cart";
import { findProduct, price, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Hotspot = { productId: string; x: number; y: number };

type ShopTheLookProps = {
  title?: string;
  description?: string;
  hotspots?: ReadonlyArray<Hotspot>;
  className?: string;
};

const defaultHotspots: ReadonlyArray<Hotspot> = [
  { productId: "p1", x: 34, y: 36 },
  { productId: "p4", x: 66, y: 44 },
  { productId: "p2", x: 42, y: 82 },
  { productId: "p5", x: 30, y: 16 },
];

function Scene() {
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="Look autunnale: giacca cerata, zaino, sneaker e occhiali" className="size-full">
      <defs>
        <linearGradient id="look-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.9 0.05 60)" />
          <stop offset="1" stopColor="oklch(0.78 0.08 40)" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#look-sky)" />
      <rect y="420" width="400" height="80" fill="oklch(0.6 0.06 40)" />
      <circle cx="130" cy="80" r="34" fill="oklch(0.72 0.06 40)" />
      <rect x="110" y="66" width="44" height="12" rx="6" fill="oklch(0.25 0.02 260)" />
      <path d="M78 140 Q130 110 182 140 L198 300 Q130 318 62 300 Z" fill="oklch(0.48 0.07 120)" />
      <rect x="212" y="170" width="92" height="120" rx="22" fill="oklch(0.3 0.02 260)" />
      <rect x="226" y="196" width="64" height="40" rx="10" fill="oklch(0.38 0.02 260)" />
      <path d="M96 300 L118 410 L146 410 L136 300 Z M148 300 L150 410 L178 410 L172 300 Z" fill="oklch(0.32 0.04 260)" />
      <rect x="104" y="404" width="56" height="20" rx="10" fill="oklch(0.96 0.01 90)" />
      <rect x="146" y="404" width="56" height="20" rx="10" fill="oklch(0.96 0.01 90)" />
    </svg>
  );
}

function ShopTheLook({ title = "Il look della settimana", description = "Un'uscita in città quando il meteo non si decide. Tocca i punti per vedere i capi.", hotspots = defaultHotspots, className }: ShopTheLookProps) {
  const cart = useCartOptional();
  const [active, setActive] = useState<string | null>(null);
  const items = hotspots.map((spot) => ({ spot, product: findProduct(spot.productId) })).filter((item): item is { spot: Hotspot; product: Product } => Boolean(item.product));
  const total = items.reduce((sum, item) => sum + item.product.price, 0);

  const add = (product: Product, openCart = true) => {
    if (cart) cart.add(product, { color: product.colors[0]?.name, size: product.sizes?.[2], openCart });
    else toast.success(`${product.name} aggiunto al carrello`);
  };

  return (
    <section data-slot="shop-the-look" className={cn("py-16", className)}>
      <BlockContainer className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem]">
          <Scene />
          {items.map(({ spot, product }, index) => (
            <Popover key={product.id} open={active === product.id} onOpenChange={(open) => setActive(open ? product.id : null)}>
              <PopoverTrigger
                aria-label={`Vedi ${product.name}`}
                className="absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg outline-none ring-offset-2 focus-visible:ring-3 focus-visible:ring-ring/60"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <motion.span aria-hidden="true" className="absolute inset-0 rounded-full bg-white/60" animate={{ scale: [1, 1.7], opacity: [0.7, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.3 }} />
                <Plus className={cn("relative size-4 transition-transform", active === product.id && "rotate-45")} />
              </PopoverTrigger>
              <PopoverContent className="w-64 p-3" sideOffset={10}>
                <div className="flex gap-3">
                  <ProductArt icon={product.icon} hue={product.hue} className="size-16 shrink-0 rounded-xl" />
                  <div className="flex min-w-0 flex-col">
                    <span className="text-caption text-muted-foreground">{product.brand}</span>
                    <PopoverTitle className="truncate text-body-sm font-medium">{product.name}</PopoverTitle>
                    <span className="text-body-sm font-semibold tabular-nums">{price(product.price)}</span>
                  </div>
                </div>
                <Button size="sm" className="mt-3 w-full" onClick={() => { add(product); setActive(null); }}>
                  Aggiungi al carrello
                </Button>
              </PopoverContent>
            </Popover>
          ))}
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading title={title} description={description} align="start" />
          <ul className="flex flex-col divide-y divide-border rounded-3xl border border-border bg-card">
            {items.map(({ product }) => (
              <li key={product.id} className={cn("flex items-center gap-3 p-3 transition-colors", active === product.id && "bg-accent/60")} onPointerEnter={() => setActive(null)}>
                <ProductArt icon={product.icon} hue={product.hue} className="size-14 shrink-0 rounded-xl" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-body-sm font-medium">{product.name}</span>
                  <span className="text-caption tabular-nums text-muted-foreground">{price(product.price)}</span>
                </span>
                <Button variant="outline" size="icon-sm" aria-label={`Aggiungi ${product.name}`} onClick={() => add(product)}>
                  <Plus />
                </Button>
              </li>
            ))}
          </ul>
          <Button size="lg" onClick={() => items.forEach(({ product }, index) => add(product, index === items.length - 1))}>
            <ShoppingBag />
            Compra tutto il look · {price(total)}
          </Button>
        </div>
      </BlockContainer>
    </section>
  );
}

export { ShopTheLook };
