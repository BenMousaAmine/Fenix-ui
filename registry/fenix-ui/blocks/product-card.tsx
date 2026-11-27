"use client";

import { useState } from "react";
import { Plus, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { price, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { WishlistButton } from "@/registry/fenix-ui/blocks/wishlist-button";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";

type ProductCardProps = {
  product: Product;
  onQuickView?: (product: Product) => void;
  onAdd?: (product: Product, color?: string) => void;
  href?: string;
  className?: string;
};

function ProductCard({ product, onQuickView, onAdd, href = "#", className }: ProductCardProps) {
  const [color, setColor] = useState(0);
  const selected = product.colors[color];
  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  return (
    <article data-slot="product-card" className={cn("group/product relative flex flex-col gap-3", className)}>
      <div className="relative">
        <a href={href} className="block rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50" aria-label={product.name}>
          <ProductArt icon={product.icon} hue={product.hue} tint={selected?.hex} angle={color} className="transition-transform duration-[var(--fenix-duration-smooth)] ease-spring group-hover/product:scale-[1.02] motion-reduce:transform-none" />
        </a>
        {product.badge && (
          <Badge variant={product.badge === "Saldi" ? "danger" : product.badge === "Ultimi pezzi" ? "warning" : "primary"} size="sm" className="absolute left-3 top-3">
            {product.badge === "Saldi" ? `−${discount}%` : product.badge}
          </Badge>
        )}
        <WishlistButton label={product.name} size="sm" className="absolute right-3 top-3" />
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 transition-[opacity,translate] duration-[var(--fenix-duration-snappy)] ease-spring group-focus-within/product:translate-y-0 group-focus-within/product:opacity-100 group-hover/product:translate-y-0 group-hover/product:opacity-100 max-md:opacity-100 md:translate-y-2">
          {onQuickView && (
            <Button size="sm" variant="glass" className="flex-1" onClick={() => onQuickView(product)}>
              Vista rapida
            </Button>
          )}
          {onAdd && (
            <Button size="sm" className={cn(!onQuickView && "flex-1")} onClick={() => onAdd(product, selected?.name)} aria-label={`Aggiungi ${product.name} al carrello`}>
              <Plus />
              {!onQuickView && "Aggiungi"}
            </Button>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1 px-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-caption text-muted-foreground">{product.brand}</p>
            <h3 className="truncate text-body-sm font-medium">
              <a href={href} className="outline-none hover:underline">
                {product.name}
              </a>
            </h3>
          </div>
          <div className="flex shrink-0 flex-col items-end">
            <span className="text-body-sm font-semibold tabular-nums">{price(product.price)}</span>
            {product.compareAt && <span className="text-caption tabular-nums text-muted-foreground line-through">{price(product.compareAt)}</span>}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 text-caption text-muted-foreground">
            <Star className="size-3 fill-fenix-amber-9 text-fenix-amber-9" aria-hidden="true" />
            <span className="tabular-nums">{product.rating.toLocaleString("it-IT")}</span>
            <span>({product.reviews})</span>
          </span>
          <span className="flex gap-1" role="radiogroup" aria-label="Colore">
            {product.colors.map((option, index) => (
              <button
                key={option.name}
                type="button"
                role="radio"
                aria-checked={index === color}
                aria-label={option.name}
                onClick={() => setColor(index)}
                className="size-4 rounded-full border border-black/10 outline-none dark:border-white/25 ring-offset-2 ring-offset-background transition-shadow aria-checked:ring-2 aria-checked:ring-foreground focus-visible:ring-2 focus-visible:ring-ring"
                style={{ background: option.hex }}
              />
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}

export { ProductCard };
