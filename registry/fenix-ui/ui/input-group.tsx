import type { ComponentProps } from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/registry/fenix-ui/ui/button";

const groupSizes = {
  sm: "h-8 text-footnote",
  md: "h-9 text-body-sm",
  lg: "h-11 rounded-xl text-body",
} as const;

type InputGroupProps = ComponentProps<"div"> & {
  size?: keyof typeof groupSizes;
  appearance?: "default" | "filled" | "glass";
};

function InputGroup({ className, size = "md", appearance = "default", ...props }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      data-size={size}
      data-material={appearance === "glass" ? "frosted-thin" : undefined}
      role="group"
      className={cn(
        "flex w-full min-w-0 items-center overflow-hidden rounded-lg border border-input bg-card text-foreground shadow-xs transition-[border-color,box-shadow,background-color] duration-150 hover:border-fenix-gray-8 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/40 has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-3 has-[input[aria-invalid=true]]:ring-destructive/20 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-[var(--fenix-opacity-disabled)]",
        appearance === "filled" && "border-transparent bg-muted shadow-none hover:border-transparent hover:bg-fenix-gray-4 has-[input:focus-visible]:bg-card",
        appearance === "glass" && "border-[var(--m-rim)] bg-[var(--m-bg)] shadow-[inset_0_1px_3px_rgb(0_0_0/0.14)] hover:border-[var(--m-rim)] [&_input]:placeholder:text-foreground/55",
        groupSizes[size],
        className,
      )}
      {...props}
    />
  );
}

function InputGroupInput({ className, ...props }: InputPrimitive.Props) {
  return (
    <InputPrimitive
      data-slot="input-group-input"
      className={cn(
        "h-full w-full min-w-0 flex-1 bg-transparent px-3 text-inherit outline-none placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

type InputGroupAddonProps = ComponentProps<"div"> & {
  align?: "start" | "end";
  variant?: "icon" | "text";
};

function InputGroupAddon({ className, align = "start", variant = "icon", ...props }: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      data-variant={variant}
      className={cn(
        "flex h-full shrink-0 select-none items-center gap-1.5 text-muted-foreground [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        variant === "icon" && (align === "start" ? "-mr-1.5 pl-3" : "-ml-1.5 pr-1"),
        variant === "icon" && align === "end" && "[&:not(:has(button))]:pr-3",
        variant === "text" && "bg-muted/60 px-3",
        variant === "text" && (align === "start" ? "border-r border-input" : "border-l border-input"),
        align === "start" ? "order-first" : "order-last",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupButton({ variant = "ghost", size = "icon-xs", className, ...props }: ButtonProps) {
  return <Button data-slot="input-group-button" variant={variant} size={size} className={cn("shrink-0", className)} {...props} />;
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput };
