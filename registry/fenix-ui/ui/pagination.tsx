import type { ComponentProps } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

function Pagination({ className, ...props }: ComponentProps<"nav">) {
  return <nav aria-label="Paginazione" data-slot="pagination" className={cn("mx-auto flex w-full justify-center", className)} {...props} />;
}

function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("flex flex-row items-center gap-1", className)} {...props} />;
}

function PaginationItem(props: ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = ComponentProps<"a"> & {
  isActive?: boolean;
  size?: "icon" | "md";
};

function PaginationLink({ className, isActive = false, size = "icon", ...props }: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(buttonVariants({ variant: isActive ? "outline" : "ghost", size }), "tabular-nums", className)}
      {...props}
    />
  );
}

function PaginationPrevious({ className, label = "Precedente", ...props }: ComponentProps<"a"> & { label?: string }) {
  return (
    <PaginationLink aria-label={label} size="md" className={cn("gap-1 pl-2.5", className)} {...props}>
      <ChevronLeft />
      <span className="hidden sm:block">{label}</span>
    </PaginationLink>
  );
}

function PaginationNext({ className, label = "Successiva", ...props }: ComponentProps<"a"> & { label?: string }) {
  return (
    <PaginationLink aria-label={label} size="md" className={cn("gap-1 pr-2.5", className)} {...props}>
      <span className="hidden sm:block">{label}</span>
      <ChevronRight />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span aria-hidden="true" data-slot="pagination-ellipsis" className={cn("flex size-9 items-center justify-center text-muted-foreground", className)} {...props}>
      <MoreHorizontal className="size-4" />
      <span className="sr-only">Altre pagine</span>
    </span>
  );
}

export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious };
