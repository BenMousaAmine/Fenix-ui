"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { orderColumns, orderStatusOptions } from "@/components/showcase/tables-orders";
import { currency, generateOrders, integer } from "@/components/showcase/tables-demo-data";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { DataTable, DataTableFacetFilter } from "@/registry/fenix-ui/ui/data-table";
import { PaginationPages } from "@/registry/fenix-ui/ui/pagination";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, type TableDensity, type TableVariant } from "@/registry/fenix-ui/ui/table";

const inventory = [
  { sku: "WJ-149", name: "Waterproof jacket", category: "Outerwear", stock: 42, price: 149, state: "In stock" },
  { sku: "MS-089", name: "Merino wool sweater", category: "Knitwear", stock: 8, price: 89, state: "Low stock" },
  { sku: "LS-129", name: "Leather sneakers", category: "Shoes", stock: 0, price: 129, state: "Sold out" },
  { sku: "CB-079", name: "City backpack", category: "Accessories", stock: 115, price: 79, state: "In stock" },
  { sku: "IB-024", name: "Insulated bottle", category: "Accessories", stock: 260, price: 24, state: "In stock" },
  { sku: "CP-069", name: "Chino pants", category: "Pants", stock: 14, price: 69, state: "Low stock" },
] as const;

const stateTone = { "In stock": "success", "Low stock": "warning", "Sold out": "danger" } as const;

const variants: Array<{ value: TableVariant; label: string }> = [
  { value: "lines", label: "Lines" },
  { value: "striped", label: "Striped" },
  { value: "grid", label: "Grid" },
  { value: "plain", label: "Borderless" },
];

const densities: Array<{ value: TableDensity; label: string }> = [
  { value: "compact", label: "Compact" },
  { value: "normal", label: "Normal" },
  { value: "comfortable", label: "Comfortable" },
];

function Control({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

function Snippet({ children }: { children: ReactNode }) {
  return <code className="block overflow-x-auto whitespace-nowrap rounded-xl bg-muted/60 px-3 py-2 font-mono text-caption text-muted-foreground">{children}</code>;
}

export function TablesStyles() {
  const [variant, setVariant] = useState<TableVariant>("lines");
  const [density, setDensity] = useState<TableDensity>("normal");
  const props = [variant !== "lines" && `variant="${variant}"`, density !== "normal" && `density="${density}"`].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-4">
        <Control label="variant">
          <SegmentedControl aria-label="Table style" size="sm" value={variant} onValueChange={setVariant}>
            {variants.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Control>
        <Control label="density">
          <SegmentedControl aria-label="Table density" size="sm" value={density} onValueChange={setDensity}>
            {densities.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Control>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <Table variant={variant} density={density} aria-label="Inventory">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.sku}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="font-mono text-footnote text-muted-foreground">{item.sku}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>
                  <Badge variant={stateTone[item.state]} size="sm" dot>
                    {item.state}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{integer.format(item.stock)}</TableCell>
                <TableCell className="text-right">{currency.format(item.price)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Snippet>{`<Table${props ? ` ${props}` : ""}>`}</Snippet>
    </div>
  );
}

const paginationStyles = [
  { value: "classic", label: "Classic" },
  { value: "numbers", label: "Numbers" },
  { value: "simple", label: "Simple" },
  { value: "load-more", label: "Load more" },
] as const;

type PaginationStyle = (typeof paginationStyles)[number]["value"];

export function TablesPagination() {
  const data = useMemo(() => generateOrders(124, 3), []);
  const [numbers, setNumbers] = useState(6);
  const [simple, setSimple] = useState(2);
  const [compact, setCompact] = useState(14);
  const [style, setStyle] = useState<PaginationStyle>("numbers");

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 lg:grid-cols-2">
        {[
          { label: 'variant="numbers"', note: "With ellipses when there are many pages. Below 384 px it becomes 6 / 20.", node: <PaginationPages page={numbers} pageCount={20} onPageChange={setNumbers} /> },
          { label: 'variant="simple"', note: "For short lists or when the total does not matter.", node: <PaginationPages variant="simple" page={simple} pageCount={8} onPageChange={setSimple} /> },
          { label: 'variant="compact"', note: "Type a number and press Enter to jump.", node: <PaginationPages variant="compact" page={compact} pageCount={48} onPageChange={setCompact} /> },
        ].map((item) => (
          <div key={item.label} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 first:lg:col-span-2">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-caption text-primary">{item.label}</span>
              <span className="text-footnote text-muted-foreground">{item.note}</span>
            </div>
            {item.node}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <Control label="pagination">
          <SegmentedControl aria-label="Table pagination" size="sm" value={style} onValueChange={setStyle}>
            {paginationStyles.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Control>
        <DataTable
          key={style}
          columns={orderColumns}
          data={data}
          getRowId={(row) => row.id}
          pagination={style}
          pageSize={style === "load-more" ? 6 : 8}
          searchPlaceholder="Search customer or order…"
          toolbar={(table) => <DataTableFacetFilter column={table.getColumn("status")} title="Status" options={orderStatusOptions} />}
        />
      </div>
    </div>
  );
}

const overview = [
  { id: "styles", title: "Styles", text: "Lines, striped, grid, borderless and three densities" },
  { id: "pagination", title: "Pagination", text: "Numbers, simple, compact and load more" },
  { id: "server", title: "Server side", text: "Paging, search and sorting with skeleton rows" },
  { id: "wide", title: "Extra wide", text: "28 columns, pinned columns and draggable widths" },
  { id: "responsive", title: "Responsive", text: "Columns by priority, then cards on mobile" },
  { id: "details", title: "Details and totals", text: "Expandable rows and a totals row" },
  { id: "virtual", title: "10,000 rows", text: "Virtualized, filters across every row" },
];

export function TablesOverview() {
  const data = useMemo(() => generateOrders(64, 7), []);
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {overview.map((item) => (
          <li key={item.id}>
            <Link
              href={`/components/tables#${item.id}`}
              className="group flex h-full flex-col gap-1 rounded-2xl border border-border bg-card p-4 outline-none transition-colors duration-150 hover:border-fenix-blue-7 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="flex items-center justify-between gap-2 text-body-sm font-medium">
                {item.title}
                <ArrowRight className="size-4 text-muted-foreground transition-transform duration-[var(--fenix-duration-snappy)] ease-spring group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none" aria-hidden="true" />
              </span>
              <span className="text-footnote text-muted-foreground">{item.text}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/components/tables"
            className="flex h-full items-center justify-center gap-2 rounded-2xl bg-primary p-4 text-body-sm font-medium text-primary-foreground outline-none transition-colors duration-150 hover:bg-[var(--primary-hover,var(--fenix-blue-10))] dark:hover:bg-[var(--primary-hover,color-mix(in_oklab,var(--primary)_92%,var(--fenix-black)))] focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            All tables
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </li>
      </ul>
      <DataTable
        columns={orderColumns}
        data={data}
        getRowId={(row) => row.id}
        pagination="numbers"
        pageSize={6}
        mobile="cards"
        searchPlaceholder="Search customer or order…"
        toolbar={(table) => <DataTableFacetFilter column={table.getColumn("status")} title="Status" options={orderStatusOptions} />}
      />
    </div>
  );
}
