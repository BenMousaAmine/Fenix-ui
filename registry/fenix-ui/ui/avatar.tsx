"use client";

import type { ComponentProps } from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cn } from "@/lib/utils";

type AvatarSize = "sm" | "md" | "lg";

const sizes: Record<AvatarSize, string> = {
  sm: "size-7 text-caption",
  md: "size-9 text-footnote",
  lg: "size-12 text-body",
};

function Avatar({ className, size = "md", ...props }: AvatarPrimitive.Root.Props & { size?: AvatarSize }) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn("relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-muted align-middle", sizes[size], className)}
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

function AvatarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn("flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background", className)}
      {...props}
    />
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
