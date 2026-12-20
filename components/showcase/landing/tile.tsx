import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tile({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md", className)}>{children}</div>;
}
