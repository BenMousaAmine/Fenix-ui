"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/registry/fenix-ui/blocks/cart";
import { findProduct, price } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { FreeShippingBar } from "@/registry/fenix-ui/blocks/free-shipping-bar";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/registry/fenix-ui/ui/drawer";

type MiniCartProps = {
  checkoutHref?: string;
  threshold?: number;
  className?: string;
};

function MiniCart({ checkoutHref = "#", threshold = 79, className }: MiniCartProps) {
  const cart = useCart();
  return (
    <>
      <Button variant="outline" size="icon" onClick={() => cart.setOpen(true)} aria-label={cart.count === 0 ? "Carrello vuoto" : cart.count === 1 ? "Carrello, 1 articolo" : `Carrello, ${cart.count} articoli`} className={cn("relative", className)}>
        <ShoppingBag />
        <AnimatePresence>
          {cart.count > 0 && (
            <motion.span key={cart.count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={spring.delight} className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold tabular-nums text-primary-foreground ring-2 ring-background">
              {cart.count}
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
      <Drawer open={cart.open} onOpenChange={cart.setOpen} swipeDirection="right">
        <DrawerContent className="sm:[--drawer-content-width:26rem]">
          <DrawerHeader>
            <DrawerTitle>Carrello {cart.count > 0 && <span className="text-muted-foreground">({cart.count})</span>}</DrawerTitle>
            <DrawerDescription className="sr-only">Prodotti nel carrello</DrawerDescription>
          </DrawerHeader>
          {cart.lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
              <ShoppingBag className="size-10 text-muted-foreground" aria-hidden="true" />
              <p className="text-body font-medium">Il carrello è vuoto</p>
              <p className="text-body-sm text-muted-foreground">Aggiungi qualcosa che ti piace.</p>
              <Button variant="outline" onClick={() => cart.setOpen(false)}>
                Continua lo shopping
              </Button>
            </div>
          ) : (
            <>
              <div className="px-4 pb-3">
                <FreeShippingBar subtotal={cart.subtotal} threshold={threshold} />
              </div>
              <ul className="flex flex-1 flex-col gap-3 overflow-y-auto border-t border-border px-4 py-4">
                <AnimatePresence initial={false}>
                  {cart.lines.map((line) => {
                    const product = findProduct(line.productId);
                    if (!product) return null;
                    const tint = product.colors.find((color) => color.name === line.color)?.hex;
                    return (
                      <motion.li key={line.key} layout initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24, height: 0 }} transition={spring.snappy} className="flex gap-3">
                        <ProductArt icon={product.icon} hue={product.hue} tint={tint} className="size-20 shrink-0 rounded-xl" />
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <div className="flex justify-between gap-2">
                            <span className="truncate text-body-sm font-medium">{product.name}</span>
                            <span className="text-body-sm tabular-nums">{price(product.price * line.quantity)}</span>
                          </div>
                          <span className="text-caption text-muted-foreground">{[line.color, line.size && `Taglia ${line.size}`].filter(Boolean).join(" · ")}</span>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center rounded-lg border border-border">
                              <Button variant="ghost" size="icon-xs" aria-label={`Diminuisci ${product.name}`} onClick={() => cart.setQuantity(line.key, line.quantity - 1)}>
                                <Minus />
                              </Button>
                              <span className="w-6 text-center text-caption tabular-nums">{line.quantity}</span>
                              <Button variant="ghost" size="icon-xs" aria-label={`Aumenta ${product.name}`} disabled={line.quantity >= product.stock} onClick={() => cart.setQuantity(line.key, line.quantity + 1)}>
                                <Plus />
                              </Button>
                            </div>
                            <Button variant="ghost" size="icon-xs" aria-label={`Rimuovi ${product.name}`} onClick={() => cart.remove(line.key)} className="hover:text-danger-text">
                              <Trash2 />
                            </Button>
                          </div>
                        </div>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
              <DrawerFooter className="border-t border-border">
                <div className="flex items-baseline justify-between">
                  <span className="text-body-sm text-muted-foreground">Subtotale</span>
                  <span className="text-title-sm tabular-nums">{price(cart.subtotal)}</span>
                </div>
                <p className="text-caption text-muted-foreground">Spedizione e sconti calcolati al checkout.</p>
                <a href={checkoutHref} onClick={() => cart.setOpen(false)} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
                  Vai al checkout
                </a>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
}

export { MiniCart };
