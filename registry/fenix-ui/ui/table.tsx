import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const tableVariants = cva("w-full caption-bottom text-body-sm", {
  variants: {
    variant: {
      lines: "",
      striped:
        "[&_tbody_tr]:border-0 [&_tbody_tr:nth-child(even)]:bg-muted/50 [&_tbody_tr:nth-child(even)>[data-pinned]]:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))]",
      grid: "[&_td]:border-r [&_td]:border-border [&_td:last-child]:border-r-0 [&_th]:border-r [&_th]:border-border [&_th:last-child]:border-r-0",
      plain: "[&_tr]:border-0",
    },
    density: {
      compact: "[&_td]:py-1.5 [&_th]:h-8",
      normal: "",
      comfortable: "[&_td]:py-4 [&_th]:h-12",
    },
  },
  defaultVariants: {
    variant: "lines",
    density: "normal",
  },
});

type TableVariants = VariantProps<typeof tableVariants>;
type TableVariant = NonNullable<TableVariants["variant"]>;
type TableDensity = NonNullable<TableVariants["density"]>;

function Table({ className, variant, density, ...props }: ComponentProps<"table"> & TableVariants) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table data-slot="table" data-variant={variant ?? "lines"} className={cn(tableVariants({ variant, density }), className)} {...props} />
    </div>
  );
}

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b [&_tr]:border-border", className)} {...props} />;
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return <tfoot data-slot="table-footer" className={cn("border-t border-border bg-muted/50 font-medium [&>tr]:last:border-b-0", className)} {...props} />;
}

function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn("border-b border-border transition-colors duration-150 hover:bg-muted/50 data-[state=selected]:bg-fenix-blue-2", className)}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn("h-10 whitespace-nowrap px-3 text-left align-middle text-footnote font-medium text-muted-foreground [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0", className)}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("whitespace-nowrap px-3 py-2.5 align-middle tabular-nums [&:has([role=checkbox])]:pr-0", className)}
      {...props}
    />
  );
}

function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("mt-4 text-footnote text-muted-foreground", className)} {...props} />;
}

export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, tableVariants };
export type { TableDensity, TableVariant };
