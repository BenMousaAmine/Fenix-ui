"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional, type CartLine } from "@/registry/fenix-ui/blocks/cart";
import { findProduct, price } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import type { Discount } from "@/registry/fenix-ui/blocks/discount-code";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { spring } from "@/registry/fenix-ui/lib/motion";

type OrderSummaryProps = {
  lines?: ReadonlyArray<CartLine>;
  discount?: Discount | null;
  shipping?: number;
  threshold?: number;
  vatRate?: number;
  children?: ReactNode;
  className?: string;
};

function computeTotals(lines: ReadonlyArray<CartLine>, discount: Discount | null | undefined, shipping: number, threshold: number, vatRate: number) {
  const subtotal = lines.reduce((total, line) => total + (findProduct(line.productId)?.price ?? 0) * line.quantity, 0);
  const discountValue = discount?.percent ? Math.round(subtotal * discount.percent) / 100 : 0;
  const shippingValue = discount?.freeShipping || subtotal - discountValue >= threshold || subtotal === 0 ? 0 : shipping;
  const total = subtotal - discountValue + shippingValue;
  const vat = total - total / (1 + vatRate);
  return { subtotal, discountValue, shippingValue, total, vat };
}

function OrderSummary({ lines: provided, discount, shipping = 5.9, threshold = 79, vatRate = 0.22, children, className }: OrderSummaryProps) {
  const cart = useCartOptional();
  const lines = provided ?? cart?.lines ?? [];
  const [open, setOpen] = useState(false);
  const totals = computeTotals(lines, discount, shipping, threshold, vatRate);

  const body = (
    <div className="flex flex-col gap-5">
      <ul className="flex flex-col gap-3">
        {lines.map((line) => {
          const product = findProduct(line.productId);
          if (!product) return null;
          return (
            <li key={line.key} className="flex items-center gap-3">
              <span className="relative">
                <ProductArt icon={product.icon} hue={product.hue} tint={product.colors.find((color) => color.name === line.color)?.hex} className="size-14 rounded-xl" />
                <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-fenix-gray-9 text-caption font-semibold text-white">{line.quantity}</span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-body-sm font-medium">{product.name}</span>
                <span className="truncate text-caption text-muted-foreground">{[line.color, line.size].filter(Boolean).join(" · ")}</span>
              </span>
              <span className="text-body-sm tabular-nums">{price(product.price * line.quantity)}</span>
            </li>
          );
        })}
        {lines.length === 0 && <li className="text-body-sm text-muted-foreground">Nessun prodotto.</li>}
      </ul>
      {children}
      <dl className="flex flex-col gap-2 border-t border-border pt-4 text-body-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotale</dt>
          <dd className="tabular-nums">{price(totals.subtotal)}</dd>
        </div>
        <AnimatePresence initial={false}>
          {totals.discountValue > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={spring.snappy} className="flex justify-between text-success-text">
              <dt>Sconto {discount?.code}</dt>
              <dd className="tabular-nums">−{price(totals.discountValue)}</dd>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Spedizione</dt>
          <dd className="tabular-nums">{totals.shippingValue === 0 ? <span className="text-success-text">Gratis</span> : price(totals.shippingValue)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-border pt-3">
          <dt className="text-body font-medium">Totale</dt>
          <dd className="text-title-sm tabular-nums">{price(totals.total)}</dd>
        </div>
        <p className="text-right text-caption text-muted-foreground">di cui IVA {price(Math.round(totals.vat * 100) / 100)}</p>
      </dl>
    </div>
  );

  return (
    <section data-slot="order-summary" aria-label="Riepilogo dell'ordine" className={cn("rounded-3xl border border-border bg-card", className)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between gap-3 p-5 text-left lg:hidden">
        <span className="flex items-center gap-1.5 text-body-sm font-medium text-primary">
          {open ? "Nascondi" : "Mostra"} il riepilogo
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
        </span>
        <span className="text-title-sm tabular-nums">{price(totals.total)}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring.smooth} className="overflow-hidden lg:hidden">
            <div className="px-5 pb-5">{body}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="hidden p-6 lg:block">
        <h2 className="mb-5 text-title-sm">Riepilogo</h2>
        {body}
      </div>
    </section>
  );
}

export { computeTotals, OrderSummary };
