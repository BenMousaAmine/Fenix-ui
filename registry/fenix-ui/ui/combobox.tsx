"use client";

import { useRef, type ComponentPropsWithRef } from "react";
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { Check, ChevronsUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { inputClasses } from "@/registry/fenix-ui/ui/input";

const Combobox = ComboboxPrimitive.Root;

function ComboboxValue(props: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

const iconButtonClasses =
  "flex size-7 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4";

type ComboboxInputProps = ComboboxPrimitive.Input.Props & {
  showClear?: boolean;
  showTrigger?: boolean;
  wrapperClassName?: string;
};

function ComboboxInput({ className, wrapperClassName, showClear = false, showTrigger = true, disabled, ...props }: ComboboxInputProps) {
  return (
    <div data-slot="combobox-input-wrapper" className={cn("relative w-64", wrapperClassName)}>
      <ComboboxPrimitive.Input data-slot="combobox-input" disabled={disabled} className={cn(inputClasses, "pr-16", className)} {...props} />
      <div className="absolute inset-y-0 right-1 flex items-center gap-0.5">
        {showClear && (
          <ComboboxPrimitive.Clear aria-label="Clear" disabled={disabled} className={iconButtonClasses}>
            <X />
          </ComboboxPrimitive.Clear>
        )}
        {showTrigger && (
          <ComboboxPrimitive.Trigger aria-label="Show options" disabled={disabled} className={iconButtonClasses}>
            <ChevronsUpDown />
          </ComboboxPrimitive.Trigger>
        )}
      </div>
    </div>
  );
}

type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "anchor">;

function ComboboxContent({ className, side = "bottom", sideOffset = 6, align = "start", alignOffset = 0, anchor, ...props }: ComboboxContentProps) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner side={side} sideOffset={sideOffset} align={align} alignOffset={alignOffset} anchor={anchor} className="isolate z-[var(--fenix-z-popover)]">
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-material="frosted-regular"
          className={cn("fenix-pop max-h-[min(var(--available-height),22rem)] w-(--anchor-width) min-w-48 max-w-(--available-width) overflow-y-auto rounded-xl p-1 outline-none", className)}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return <ComboboxPrimitive.List data-slot="combobox-list" className={cn("outline-none data-empty:p-0", className)} {...props} />;
}

function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex w-full cursor-default select-none items-center gap-2 rounded-md py-1.5 pl-2 pr-8 text-body-sm outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-[var(--fenix-opacity-disabled)] [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator className="absolute right-2 flex size-4 items-center justify-center text-primary">
        <Check />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return <ComboboxPrimitive.Empty data-slot="combobox-empty" className={cn("px-2 py-6 text-center text-body-sm text-muted-foreground empty:hidden", className)} {...props} />;
}

function ComboboxGroup(props: ComboboxPrimitive.Group.Props) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" {...props} />;
}

function ComboboxLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
  return <ComboboxPrimitive.GroupLabel data-slot="combobox-label" className={cn("px-2 py-1.5 text-caption font-medium text-muted-foreground", className)} {...props} />;
}

function ComboboxSeparator({ className, ...props }: ComboboxPrimitive.Separator.Props) {
  return <ComboboxPrimitive.Separator data-slot="combobox-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}

function ComboboxChips({ className, ...props }: ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> & ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-9 w-80 flex-wrap items-center gap-1 rounded-lg border border-input bg-card px-1.5 py-1 text-body-sm shadow-xs transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/40",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxChip({ className, children, ...props }: ComboboxPrimitive.Chip.Props) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn("flex h-6 items-center gap-1 rounded-md bg-fenix-blue-3 pl-2 pr-0.5 text-footnote font-medium text-fenix-blue-12 outline-none data-highlighted:ring-2 data-highlighted:ring-ring/60", className)}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ChipRemove aria-label="Remove" className="flex size-5 items-center justify-center rounded-sm opacity-60 hover:bg-fenix-blue-5 hover:opacity-100 [&_svg]:size-3">
        <X />
      </ComboboxPrimitive.ChipRemove>
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput({ className, ...props }: ComboboxPrimitive.Input.Props) {
  return <ComboboxPrimitive.Input data-slot="combobox-chips-input" className={cn("h-7 min-w-20 flex-1 bg-transparent px-1.5 pointer-coarse:text-body outline-none placeholder:text-muted-foreground", className)} {...props} />;
}

function useComboboxAnchor() {
  return useRef<HTMLDivElement | null>(null);
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
};
