"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "fenix-press peer inline-flex size-[1.125rem] shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground shadow-xs outline-none hover:border-fenix-gray-10 focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-[var(--fenix-opacity-disabled)] aria-invalid:border-destructive",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        keepMounted
        className="group/indicator grid place-content-center transition-[opacity,scale] duration-[var(--fenix-duration-micro)] ease-spring data-unchecked:scale-50 data-unchecked:opacity-0 motion-reduce:data-unchecked:scale-100"
      >
        <Check className="size-3.5 stroke-3 group-data-indeterminate/indicator:hidden" />
        <Minus className="hidden size-3.5 stroke-3 group-data-indeterminate/indicator:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
