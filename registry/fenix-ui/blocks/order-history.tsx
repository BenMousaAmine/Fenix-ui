"use client";

import { useState } from "react";
import { FileDown, RefreshCw, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional } from "@/registry/fenix-ui/blocks/cart";
import { findProduct, longDate, orders as demoOrders, price, type Order } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { toast } from "@/registry/fenix-ui/ui/toast";

const statusStyle: Record<Order["status"], { label: string; variant: "soft" | "warning" | "success" | "secondary" }> = {
  "in preparazione": { label: "In preparazione", variant: "warning" },
  spedito: { label: "Spedito", variant: "soft" },
  consegnato: { label: "Consegnato", variant: "success" },
  reso: { label: "Reso", variant: "secondary" },
};

type OrderHistoryProps = {
  orders?: ReadonlyArray<Order>;
  onTrack?: (order: Order) => void;
  className?: string;
};

function OrderHistory({ orders = demoOrders, onTrack, className }: OrderHistoryProps) {
  const cart = useCartOptional();
  const [filter, setFilter] = useState<"tutti" | "in corso" | "consegnati">("tutti");
  const visible = orders.filter((order) => filter === "tutti" || (filter === "in corso" ? order.status === "in preparazione" || order.status === "spedito" : order.status === "consegnato"));

  const reorder = (order: Order) => {
    order.items.forEach((item, index) => {
      const product = findProduct(item.productId);
      if (product) cart?.add(product, { color: item.color, size: item.size, quantity: item.quantity, openCart: index === order.items.length - 1 });
    });
    if (!cart) toast.success(`Prodotti dell'ordine ${order.id} aggiunti al carrello`);
  };

  return (
    <section data-slot="order-history" aria-label="I tuoi ordini" className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-title-sm">I tuoi ordini</h2>
        <SegmentedControl value={filter} onValueChange={setFilter} size="sm" aria-label="Filtra ordini">
          <SegmentedControlItem value="tutti">Tutti</SegmentedControlItem>
          <SegmentedControlItem value="in corso">In corso</SegmentedControlItem>
          <SegmentedControlItem value="consegnati">Consegnati</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ul className="flex flex-col gap-3">
        {visible.map((order) => (
          <li key={order.id} className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border bg-muted/40 px-5 py-3 text-footnote">
              <span>
                <span className="text-muted-foreground">Ordine </span>
                <span className="font-mono font-medium">{order.id}</span>
              </span>
              <span className="text-muted-foreground">{longDate(order.date)}</span>
              <span className="tabular-nums">{price(order.total)}</span>
              <Badge variant={statusStyle[order.status].variant} size="sm" dot className="ml-auto">
                {statusStyle[order.status].label}
              </Badge>
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <ul className="flex flex-1 flex-col gap-3">
                {order.items.map((item) => {
                  const product = findProduct(item.productId);
                  if (!product) return null;
                  return (
                    <li key={item.productId} className="flex items-center gap-3">
                      <ProductArt icon={product.icon} hue={product.hue} tint={product.colors.find((color) => color.name === item.color)?.hex} className="size-14 shrink-0 rounded-xl" />
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-body-sm font-medium">{product.name}</span>
                        <span className="text-caption text-muted-foreground">
                          {[item.color, item.size, `${item.quantity} pz`].filter(Boolean).join(" · ")}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap gap-2 sm:flex-col">
                {order.status === "spedito" && (
                  <Button size="sm" onClick={() => (onTrack ? onTrack(order) : toast(`Tracking: ${order.tracking}`))}>
                    <Truck />
                    Segui la spedizione
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={() => reorder(order)}>
                  <RefreshCw />
                  Ordina di nuovo
                </Button>
                <Button size="sm" variant="ghost" onClick={() => toast(`Fattura ${order.id}.pdf scaricata`)}>
                  <FileDown />
                  Fattura
                </Button>
              </div>
            </div>
          </li>
        ))}
        {visible.length === 0 && <li className="rounded-3xl border border-dashed border-border px-6 py-10 text-center text-body-sm text-muted-foreground">Nessun ordine in questa vista.</li>}
      </ul>
    </section>
  );
}

export { OrderHistory };
