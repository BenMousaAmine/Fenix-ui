"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "@/lib/utils";

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />;
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "fenix-press peer inline-flex size-[1.125rem] shrink-0 items-center justify-center rounded-full border border-input bg-card shadow-xs outline-none hover:border-fenix-gray-10 focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:border-primary data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-[var(--fenix-opacity-disabled)]",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        keepMounted
        className="size-2 rounded-full bg-primary-foreground transition-[opacity,scale] duration-[var(--fenix-duration-micro)] ease-spring data-unchecked:scale-0 data-unchecked:opacity-0 motion-reduce:data-unchecked:scale-100"
      />
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
