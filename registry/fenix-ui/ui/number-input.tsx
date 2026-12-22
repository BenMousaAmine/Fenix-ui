"use client";

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const stepClasses =
  "fenix-press flex h-full w-9 shrink-0 select-none items-center justify-center text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:bg-accent data-disabled:opacity-[var(--fenix-opacity-disabled)] [&_svg]:size-4";

function NumberInput({ className, ...props }: NumberFieldPrimitive.Root.Props) {
  return (
    <NumberFieldPrimitive.Root data-slot="number-input" className={cn("w-40", className)} {...props}>
      <NumberFieldPrimitive.Group className="flex h-9 w-full overflow-hidden rounded-lg border border-input bg-card shadow-xs transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/40 not-focus-within:data-readonly:border-border data-disabled:opacity-[var(--fenix-opacity-disabled)] data-invalid:border-destructive">
        <NumberFieldPrimitive.Decrement aria-label="Decrease" className={cn(stepClasses, "border-r border-border")}>
          <Minus />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input className="w-full min-w-0 bg-transparent text-center text-body-sm pointer-coarse:text-body tabular-nums text-foreground outline-none" />
        <NumberFieldPrimitive.Increment aria-label="Increase" className={cn(stepClasses, "border-l border-border")}>
          <Plus />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  );
}

export { NumberInput };
