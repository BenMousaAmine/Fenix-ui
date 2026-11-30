"use client";

import { useState, type ComponentProps } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";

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

type PageRangeItem = number | "start-ellipsis" | "end-ellipsis";

function getPageRange(page: number, pageCount: number, siblings = 1): Array<PageRangeItem> {
  const count = Math.max(1, pageCount);
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);
  if (count <= siblings * 2 + 5) return range(1, count);
  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, count);
  const edge = siblings * 2 + 3;
  if (left <= 2) return [...range(1, edge), "end-ellipsis", count];
  if (right >= count - 1) return [1, "start-ellipsis", ...range(count - edge + 1, count)];
  return [1, "start-ellipsis", ...range(left, right), "end-ellipsis", count];
}

type PaginationPagesProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  variant?: "numbers" | "simple" | "compact";
  siblings?: number;
  align?: "start" | "center" | "end";
  size?: "sm" | "md";
  label?: string;
  className?: string;
};

const alignClasses = { start: "justify-start", center: "justify-center", end: "justify-end" } as const;

function PageJump({ page, pageCount, onPageChange, size }: { page: number; pageCount: number; onPageChange: (page: number) => void; size: "sm" | "md" }) {
  const [draft, setDraft] = useState(String(page));
  const commit = () => {
    const next = Math.min(pageCount, Math.max(1, Math.round(Number(draft)) || page));
    setDraft(String(next));
    if (next !== page) onPageChange(next);
  };
  return (
    <span className="flex items-center gap-2 px-1 text-footnote tabular-nums text-muted-foreground">
      <input
        value={draft}
        inputMode="numeric"
        aria-label={`Vai alla pagina, da 1 a ${pageCount}`}
        onChange={(event) => setDraft(event.target.value.replace(/\D/g, ""))}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit();
        }}
        className={cn(
          "w-12 rounded-md border border-input bg-card text-center text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
          size === "sm" ? "h-8" : "h-9",
        )}
      />
      di {pageCount}
    </span>
  );
}

function PaginationPages({ page, pageCount, onPageChange, variant = "numbers", siblings = 1, align = "center", size = "md", label = "Paginazione", className }: PaginationPagesProps) {
  const count = Math.max(1, pageCount);
  const current = Math.min(Math.max(1, page), count);
  const go = (next: number) => onPageChange(Math.min(count, Math.max(1, next)));
  const canPrevious = current > 1;
  const canNext = current < count;
  const iconSize = size === "sm" ? "icon-sm" : "icon";
  const textSize = size === "sm" ? "sm" : "md";

  const previous = (
    <Button variant="ghost" size={textSize} className="gap-1 pl-2" onClick={() => go(current - 1)} disabled={!canPrevious} aria-label="Pagina precedente">
      <ChevronLeft />
      <span className="hidden @lg:inline">Precedente</span>
    </Button>
  );
  const next = (
    <Button variant="ghost" size={textSize} className="gap-1 pr-2" onClick={() => go(current + 1)} disabled={!canNext} aria-label="Pagina successiva">
      <span className="hidden @lg:inline">Successiva</span>
      <ChevronRight />
    </Button>
  );

  return (
    <nav aria-label={label} data-slot="pagination-pages" data-variant={variant} className={cn("@container w-full", className)}>
      <ul className={cn("flex items-center gap-1", alignClasses[align])}>
        {variant === "numbers" && (
          <>
            <li>{previous}</li>
            {getPageRange(current, count, siblings).map((item) =>
              typeof item === "number" ? (
                <li key={item} className="hidden @sm:block">
                  <Button
                    variant={item === current ? "outline" : "ghost"}
                    size={iconSize}
                    className="tabular-nums"
                    aria-label={`Pagina ${item}`}
                    aria-current={item === current ? "page" : undefined}
                    onClick={() => go(item)}
                  >
                    {item}
                  </Button>
                </li>
              ) : (
                <li key={item} aria-hidden="true" className={cn("hidden size-9 items-center justify-center text-muted-foreground @sm:flex", size === "sm" && "size-8")}>
                  <MoreHorizontal className="size-4" />
                </li>
              ),
            )}
            <li className="px-2 text-footnote tabular-nums text-muted-foreground @sm:hidden" aria-current="page">
              {current} / {count}
            </li>
            <li>{next}</li>
          </>
        )}
        {variant === "simple" && (
          <>
            <li>{previous}</li>
            <li className="px-2 text-footnote tabular-nums text-muted-foreground" aria-current="page">
              Pagina {current} di {count}
            </li>
            <li>{next}</li>
          </>
        )}
        {variant === "compact" && (
          <>
            <li>
              <Button variant="outline" size={iconSize} aria-label="Prima pagina" onClick={() => go(1)} disabled={!canPrevious}>
                <ChevronsLeft />
              </Button>
            </li>
            <li>
              <Button variant="outline" size={iconSize} aria-label="Pagina precedente" onClick={() => go(current - 1)} disabled={!canPrevious}>
                <ChevronLeft />
              </Button>
            </li>
            <li>
              <PageJump key={current} page={current} pageCount={count} onPageChange={go} size={size} />
            </li>
            <li>
              <Button variant="outline" size={iconSize} aria-label="Pagina successiva" onClick={() => go(current + 1)} disabled={!canNext}>
                <ChevronRight />
              </Button>
            </li>
            <li>
              <Button variant="outline" size={iconSize} aria-label="Ultima pagina" onClick={() => go(count)} disabled={!canNext}>
                <ChevronsRight />
              </Button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export { getPageRange, Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPages, PaginationPrevious };
export type { PageRangeItem, PaginationPagesProps };
