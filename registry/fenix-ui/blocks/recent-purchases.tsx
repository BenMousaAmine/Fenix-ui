"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { products } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { spring } from "@/registry/fenix-ui/lib/motion";

type Purchase = { name: string; city: string; productId: string; ago: string };

type RecentPurchasesProps = {
  purchases?: ReadonlyArray<Purchase>;
  interval?: number;
  visibleFor?: number;
  placement?: "fixed" | "inline";
  className?: string;
};

const defaultPurchases: ReadonlyArray<Purchase> = [
  { name: "Mark", city: "New York", productId: "p2", ago: "2 min ago" },
  { name: "Emma", city: "Chicago", productId: "p6", ago: "5 min ago" },
  { name: "Luke", city: "San Diego", productId: "p1", ago: "8 min ago" },
  { name: "Sarah", city: "Austin", productId: "p7", ago: "12 min ago" },
];

function RecentPurchases({ purchases = defaultPurchases, interval = 9000, visibleFor = 5000, placement = "fixed", className }: RecentPurchasesProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const show = window.setTimeout(() => setVisible(true), 1200);
    const cycle = window.setInterval(() => {
      setVisible(true);
      setIndex((current) => (current + 1) % purchases.length);
    }, interval);
    return () => {
      window.clearTimeout(show);
      window.clearInterval(cycle);
    };
  }, [dismissed, interval, purchases.length]);

  useEffect(() => {
    if (!visible) return;
    const hide = window.setTimeout(() => setVisible(false), visibleFor);
    return () => window.clearTimeout(hide);
  }, [visible, index, visibleFor]);

  const purchase = purchases[index];
  const product = products.find((item) => item.id === purchase?.productId);

  return (
    <AnimatePresence>
      {visible && !dismissed && purchase && product && (
        <motion.div
          key={index}
          role="status"
          aria-live="polite"
          data-slot="recent-purchases"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          transition={spring.sheet}
          data-material="frosted-thick"
          className={cn("z-[var(--fenix-z-toast)] flex w-[min(22rem,calc(100vw-2rem))] items-center gap-3 rounded-2xl p-3 pr-10 shadow-xl", placement === "fixed" ? "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4" : "relative", className)}
        >
          <ProductArt icon={product.icon} hue={product.hue} className="size-14 shrink-0 rounded-xl" />
          <p className="text-footnote">
            <strong className="font-medium">
              {purchase.name} from {purchase.city}
            </strong>{" "}
            bought <span className="font-medium">{product.name}</span>
            <span className="block text-caption text-muted-foreground">{purchase.ago}</span>
          </p>
          <button type="button" aria-label="Close" onClick={() => setDismissed(true)} className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
            <X className="size-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export { RecentPurchases };
