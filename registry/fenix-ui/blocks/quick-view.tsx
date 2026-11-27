"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useCartOptional } from "@/registry/fenix-ui/blocks/cart";
import { ColorSwatches } from "@/registry/fenix-ui/blocks/color-swatches";
import { price, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { SizeSelector } from "@/registry/fenix-ui/blocks/size-guide";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";

type QuickViewProps = {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
  onAdd?: (product: Product, options: { color: string; size?: string; quantity: number }) => void;
  detailsHref?: string;
};

function QuickView({ product, onOpenChange, onAdd, detailsHref = "#" }: QuickViewProps) {
  const cart = useCartOptional();
  const [color, setColor] = useState("");
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [missingSize, setMissingSize] = useState(false);

  useEffect(() => {
    if (!product) return;
    setColor(product.colors[0]?.name ?? "");
    setSize(null);
    setQuantity(1);
    setMissingSize(false);
  }, [product]);

  const add = () => {
    if (!product) return;
    if (product.sizes && !size) {
      setMissingSize(true);
      return;
    }
    const options = { color, size: size ?? undefined, quantity };
    if (onAdd) onAdd(product, options);
    else cart?.add(product, options);
    onOpenChange(false);
  };

  const colorIndex = Math.max(0, product?.colors.findIndex((item) => item.name === color) ?? 0);

  return (
    <Dialog open={product !== null} onOpenChange={onOpenChange}>
      {product && (
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          <div className="grid md:grid-cols-2">
            <ProductArt icon={product.icon} hue={product.hue} tint={product.colors[colorIndex]?.hex} angle={colorIndex} className="rounded-none md:aspect-auto md:h-full" label={`${product.name}, ${color}`} />
            <div className="flex flex-col gap-5 p-6">
              <div className="flex flex-col gap-1">
                <p className="text-footnote text-muted-foreground">{product.brand}</p>
                <DialogTitle className="text-title">{product.name}</DialogTitle>
                <span className="flex items-center gap-1.5 text-footnote text-muted-foreground">
                  <Star className="size-3.5 fill-fenix-amber-9 text-fenix-amber-9" aria-hidden="true" />
                  {product.rating.toLocaleString("it-IT")} · {product.reviews} recensioni
                </span>
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-title tabular-nums">{price(product.price)}</span>
                {product.compareAt && <span className="text-body-sm tabular-nums text-muted-foreground line-through">{price(product.compareAt)}</span>}
              </p>
              <DialogDescription className="text-body-sm">{product.description}</DialogDescription>
              <ColorSwatches colors={product.colors} value={color} onValueChange={setColor} size="sm" />
              {product.sizes && (
                <div className="flex flex-col gap-2">
                  <p className="text-body-sm text-muted-foreground">Taglia</p>
                  <SizeSelector sizes={product.sizes} value={size} onValueChange={(next) => { setSize(next); setMissingSize(false); }} invalid={missingSize} />
                  {missingSize && (
                    <p role="alert" className="text-footnote text-danger-text">
                      Scegli una taglia.
                    </p>
                  )}
                </div>
              )}
              <div className="mt-auto flex gap-2">
                <div className="flex items-center rounded-xl border border-border">
                  <Button variant="ghost" size="icon" aria-label="Diminuisci quantità" disabled={quantity <= 1} onClick={() => setQuantity((value) => value - 1)}>
                    <Minus />
                  </Button>
                  <span className="w-8 text-center text-body-sm tabular-nums" aria-live="polite">
                    {quantity}
                  </span>
                  <Button variant="ghost" size="icon" aria-label="Aumenta quantità" disabled={quantity >= product.stock} onClick={() => setQuantity((value) => value + 1)}>
                    <Plus />
                  </Button>
                </div>
                <Button size="lg" className="flex-1" onClick={add}>
                  <ShoppingBag />
                  Aggiungi · {price(product.price * quantity)}
                </Button>
              </div>
              <a href={detailsHref} className="text-center text-footnote text-muted-foreground underline underline-offset-4 hover:text-foreground">
                Vedi tutti i dettagli
              </a>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}

export { QuickView };
