"use client";

import { Children, type ComponentProps } from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cn } from "@/lib/utils";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
type AvatarShape = "circle" | "square";

const sizes: Record<AvatarSize, string> = {
  xs: "size-6 text-[0.625rem]",
  sm: "size-7 text-caption",
  md: "size-9 text-footnote",
  lg: "size-12 text-body",
  xl: "size-16 text-title-sm",
  "2xl": "size-20 text-title",
};

const squareRadius: Record<AvatarSize, string> = {
  xs: "rounded-md",
  sm: "rounded-md",
  md: "rounded-lg",
  lg: "rounded-xl",
  xl: "rounded-2xl",
  "2xl": "rounded-3xl",
};

type AvatarProps = AvatarPrimitive.Root.Props & { size?: AvatarSize; shape?: AvatarShape };

function Avatar({ className, size = "md", shape = "circle", ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-shape={shape}
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-muted align-middle",
        sizes[size],
        shape === "square" && squareRadius[size],
        className,
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return <AvatarPrimitive.Image data-slot="avatar-image" className={cn("size-full object-cover", className)} {...props} />;
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn("flex size-full items-center justify-center bg-fenix-blue-4 font-medium text-fenix-blue-11", className)}
      {...props}
    />
  );
}

type AvatarGroupProps = ComponentProps<"div"> & {
  max?: number;
  size?: AvatarSize;
};

function AvatarGroup({ className, max, size = "md", children, ...props }: AvatarGroupProps) {
  const items = Children.toArray(children);
  const visible = max && items.length > max ? items.slice(0, max) : items;
  const hidden = items.length - visible.length;
  return (
    <div
      data-slot="avatar-group"
      className={cn("flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background", className)}
      {...props}
    >
      {visible}
      {hidden > 0 && (
        <span
          data-slot="avatar"
          role="img"
          aria-label={`${hidden} more ${hidden === 1 ? "person" : "people"}`}
          className={cn("relative inline-flex shrink-0 items-center justify-center rounded-full bg-muted font-medium tabular-nums text-muted-foreground ring-2 ring-background", sizes[size])}
        >
          +{hidden}
        </span>
      )}
    </div>
  );
}

function AvatarStatus({ className, status = "online", ...props }: ComponentProps<"span"> & { status?: "online" | "busy" | "away" }) {
  return (
    <span
      data-slot="avatar-status"
      data-status={status}
      className={cn(
        "absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-background data-[status=away]:bg-warning data-[status=busy]:bg-destructive data-[status=online]:bg-success",
        className,
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarFallback, AvatarGroup, AvatarImage, AvatarStatus };
export type { AvatarShape, AvatarSize };
