"use client";

import type { ReactNode } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type ChoiceContent = {
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  aside?: ReactNode;
  indicator?: "start" | "end" | "none";
};

const cardClasses =
  "fenix-press group/choice relative flex w-full cursor-default select-none items-start gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-xs outline-none transition-[scale,border-color,background-color,box-shadow] duration-150 hover:border-fenix-gray-8 focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:border-primary data-checked:bg-fenix-blue-2 data-checked:shadow-[0_0_0_1px_var(--primary)] data-disabled:cursor-not-allowed data-disabled:opacity-[var(--fenix-opacity-disabled)]";

function ChoiceBody({ label, description, icon, aside }: Omit<ChoiceContent, "indicator">) {
  return (
    <>
      {icon && (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground transition-colors duration-150 group-data-checked/choice:bg-fenix-blue-4 group-data-checked/choice:text-fenix-blue-11 [&_svg]:size-4">
          {icon}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-baseline justify-between gap-3 text-body-sm font-medium text-foreground">
          <span className="min-w-0">{label}</span>
          {aside && <span className="shrink-0 tabular-nums">{aside}</span>}
        </span>
        {description && <span className="text-footnote text-muted-foreground">{description}</span>}
      </span>
    </>
  );
}

function RadioCardGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-card-group" className={cn("grid gap-3", className)} {...props} />;
}

function RadioDot() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex size-[1.125rem] shrink-0 items-center justify-center rounded-full border border-input bg-card transition-colors duration-150 group-data-checked/choice:border-primary group-data-checked/choice:bg-primary"
    >
      <RadioPrimitive.Indicator
        keepMounted
        className="size-2 rounded-full bg-primary-foreground transition-[opacity,scale] duration-[var(--fenix-duration-micro)] ease-spring data-unchecked:scale-0 data-unchecked:opacity-0 motion-reduce:data-unchecked:scale-100"
      />
    </span>
  );
}

function RadioCard({ className, label, description, icon, aside, indicator = "end", ...props }: Omit<RadioPrimitive.Root.Props, "children"> & ChoiceContent) {
  return (
    <RadioPrimitive.Root data-slot="radio-card" className={cn(cardClasses, className)} {...props}>
      {indicator === "start" && <RadioDot />}
      <ChoiceBody label={label} description={description} icon={icon} aside={aside} />
      {indicator === "end" && <RadioDot />}
    </RadioPrimitive.Root>
  );
}

function CheckMark() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex size-[1.125rem] shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground transition-colors duration-150 group-data-checked/choice:border-primary group-data-checked/choice:bg-primary"
    >
      <CheckboxPrimitive.Indicator
        keepMounted
        className="grid place-content-center transition-[opacity,scale] duration-[var(--fenix-duration-micro)] ease-spring data-unchecked:scale-50 data-unchecked:opacity-0 motion-reduce:data-unchecked:scale-100"
      >
        <Check className="size-3.5 stroke-3" />
      </CheckboxPrimitive.Indicator>
    </span>
  );
}

function CheckboxCard({ className, label, description, icon, aside, indicator = "end", ...props }: Omit<CheckboxPrimitive.Root.Props, "children"> & ChoiceContent) {
  return (
    <CheckboxPrimitive.Root data-slot="checkbox-card" className={cn(cardClasses, className)} {...props}>
      {indicator === "start" && <CheckMark />}
      <ChoiceBody label={label} description={description} icon={icon} aside={aside} />
      {indicator === "end" && <CheckMark />}
    </CheckboxPrimitive.Root>
  );
}

export { CheckboxCard, RadioCard, RadioCardGroup };
