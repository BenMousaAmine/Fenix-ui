"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type WishlistButtonProps = {
  label: string;
  defaultSaved?: boolean;
  saved?: boolean;
  onChange?: (saved: boolean) => void;
  size?: "sm" | "md";
  className?: string;
};

function WishlistButton({ label, defaultSaved = false, saved: controlled, onChange, size = "md", className }: WishlistButtonProps) {
  const [internal, setInternal] = useState(defaultSaved);
  const saved = controlled ?? internal;
  const [burst, setBurst] = useState(0);

  const toggle = () => {
    const next = !saved;
    if (controlled === undefined) setInternal(next);
    if (next) setBurst((value) => value + 1);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      data-slot="wishlist-button"
      aria-pressed={saved}
      aria-label={saved ? `Togli ${label} dai preferiti` : `Salva ${label} nei preferiti`}
      onClick={toggle}
      className={cn("relative flex items-center justify-center rounded-full bg-background/80 text-foreground shadow-sm outline-none backdrop-blur transition-colors hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/50", size === "sm" ? "size-8" : "size-10", className)}
    >
      <motion.span key={saved ? "on" : "off"} initial={{ scale: saved ? 0.4 : 1 }} animate={{ scale: 1 }} transition={spring.delight} className="flex">
        <Heart className={cn(size === "sm" ? "size-4" : "size-5", saved && "fill-fenix-red-9 text-fenix-red-9")} />
      </motion.span>
      <AnimatePresence>
        {burst > 0 && saved && (
          <motion.span key={burst} aria-hidden="true" className="pointer-events-none absolute inset-0">
            {Array.from({ length: 6 }, (_, index) => {
              const angle = (index / 6) * Math.PI * 2;
              return (
                <motion.span
                  key={index}
                  className="absolute left-1/2 top-1/2 size-1.5 rounded-full bg-fenix-red-9"
                  initial={{ x: "-50%", y: "-50%", opacity: 1, scale: 1 }}
                  animate={{ x: `calc(-50% + ${Math.cos(angle) * 18}px)`, y: `calc(-50% + ${Math.sin(angle) * 18}px)`, opacity: 0, scale: 0.4 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              );
            })}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export { WishlistButton };
