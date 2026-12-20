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
  processing: { label: "Processing", variant: "warning" },
  shipped: { label: "Shipped", variant: "soft" },
  delivered: { label: "Delivered", variant: "success" },
  returned: { label: "Returned", variant: "secondary" },
};

type OrderHistoryProps = {
  orders?: ReadonlyArray<Order>;
  onTrack?: (order: Order) => void;
  onDownloadInvoice?: (order: Order) => void;
  className?: string;
};

function OrderHistory({ orders = demoOrders, onTrack, onDownloadInvoice, className }: OrderHistoryProps) {
  const cart = useCartOptional();
  const [filter, setFilter] = useState<"all" | "active" | "delivered">("all");
  const visible = orders.filter((order) => filter === "all" || (filter === "active" ? order.status === "processing" || order.status === "shipped" : order.status === "delivered"));

  const reorder = (order: Order) => {
    order.items.forEach((item, index) => {
      const product = findProduct(item.productId);
      if (product) cart?.add(product, { color: item.color, size: item.size, quantity: item.quantity, openCart: index === order.items.length - 1 });
    });
  };

  return (
    <section data-slot="order-history" aria-label="Your orders" className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-title-sm">Your orders</h2>
        <SegmentedControl value={filter} onValueChange={setFilter} size="sm" aria-label="Filter orders">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="active">In progress</SegmentedControlItem>
          <SegmentedControlItem value="delivered">Delivered</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ul className="flex flex-col gap-3">
        {visible.map((order) => (
          <li key={order.id} className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border bg-muted/40 px-5 py-3 text-footnote">
              <span>
                <span className="text-muted-foreground">Order </span>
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
                          {[item.color, item.size, `Qty ${item.quantity}`].filter(Boolean).join(" · ")}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap gap-2 empty:hidden sm:flex-col">
                {order.status === "shipped" && (
                  <Button size="sm" onClick={() => (onTrack ? onTrack(order) : toast(`Tracking: ${order.tracking}`))}>
                    <Truck />
                    Track shipment
                  </Button>
                )}
                {cart && (
                  <Button size="sm" variant="outline" onClick={() => reorder(order)}>
                    <RefreshCw />
                    Buy again
                  </Button>
                )}
                {onDownloadInvoice && (
                  <Button size="sm" variant="ghost" onClick={() => onDownloadInvoice(order)}>
                    <FileDown />
                    Invoice
                  </Button>
                )}
              </div>
            </div>
          </li>
        ))}
        {visible.length === 0 && <li className="rounded-3xl border border-dashed border-border px-6 py-10 text-center text-body-sm text-muted-foreground">No orders in this view.</li>}
      </ul>
    </section>
  );
}

export { OrderHistory };
export type { OrderHistoryProps };
