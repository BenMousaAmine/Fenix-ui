"use client";

import { motion } from "motion/react";
import { PartyPopper, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { price } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";

type FreeShippingBarProps = {
  subtotal: number;
  threshold?: number;
  className?: string;
};

function FreeShippingBar({ subtotal, threshold = 79, className }: FreeShippingBarProps) {
  const progress = Math.min(1, subtotal / threshold);
  const missing = Math.max(0, threshold - subtotal);
  const reached = missing === 0;
  return (
    <div data-slot="free-shipping-bar" className={cn("flex flex-col gap-2", className)} role="status" aria-live="polite">
      <p className="flex items-center gap-2 text-body-sm">
        {reached ? <PartyPopper className="size-4 text-success-text" aria-hidden="true" /> : <Truck className="size-4 text-muted-foreground" aria-hidden="true" />}
        {reached ? (
          <span className="font-medium text-success-text">You&apos;ve unlocked free shipping!</span>
        ) : (
          <span>
            You&apos;re <strong className="font-semibold tabular-nums">{price(missing)}</strong> away from free shipping
          </span>
        )}
      </p>
      <div className="relative h-2 overflow-hidden rounded-full bg-fenix-gray-5" aria-hidden="true">
        <motion.span className={cn("absolute inset-y-0 left-0 rounded-full", reached ? "bg-fenix-green-9" : "bg-primary")} initial={false} animate={{ width: `${progress * 100}%` }} transition={spring.smooth} />
      </div>
    </div>
  );
}

export { FreeShippingBar };
