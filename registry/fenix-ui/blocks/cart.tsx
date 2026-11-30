"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { findProduct, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";

type CartLine = { key: string; productId: string; quantity: number; color?: string; size?: string };

type CartContextValue = {
  lines: ReadonlyArray<CartLine>;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product, options?: { quantity?: number; color?: string; size?: string; openCart?: boolean }) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function CartProvider({ children, initial = [] }: { children: ReactNode; initial?: ReadonlyArray<CartLine> }) {
  const [lines, setLines] = useState<Array<CartLine>>(() => [...initial]);
  const [open, setOpen] = useState(false);

  const add = useCallback<CartContextValue["add"]>((product, options = {}) => {
    const key = [product.id, options.color, options.size].filter(Boolean).join("|");
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) return current.map((line) => (line.key === key ? { ...line, quantity: Math.min(product.stock, line.quantity + (options.quantity ?? 1)) } : line));
      return [...current, { key, productId: product.id, quantity: options.quantity ?? 1, color: options.color, size: options.size }];
    });
    if (options.openCart ?? true) setOpen(true);
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => setLines((current) => (quantity <= 0 ? current.filter((line) => line.key !== key) : current.map((line) => (line.key === key ? { ...line, quantity } : line)))), []);
  const remove = useCallback((key: string) => setLines((current) => current.filter((line) => line.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((total, line) => total + line.quantity, 0);
    const subtotal = lines.reduce((total, line) => total + (findProduct(line.productId)?.price ?? 0) * line.quantity, 0);
    return { lines, count, subtotal, open, setOpen, add, setQuantity, remove, clear };
  }, [lines, open, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCartOptional(): CartContextValue | null {
  return useContext(CartContext);
}

function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider.");
  return context;
}

export { CartProvider, useCart, useCartOptional };
export type { CartLine };
