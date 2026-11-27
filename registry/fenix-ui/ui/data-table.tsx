"use client";

import { useRef, type ComponentType, type ReactNode } from "react";
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrIncludesSome,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type Column,
  type ColumnDef,
  type ReactTable,
  type RowData,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronsUpDown, CirclePlus, Search, Settings2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Separator } from "@/registry/fenix-ui/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/fenix-ui/ui/table";

export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, datetime: sortFn_datetime, text: sortFn_text },
  filterFns: { includesString: filterFn_includesString, arrIncludesSome: filterFn_arrIncludesSome },
});

export type DataTableFeatures = typeof dataTableFeatures;
export type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>;
export type DataTableColumnDef<TData extends RowData> = ColumnDef<DataTableFeatures, TData, any>;

export function createDataTableColumns<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>();
}

export function selectColumn<TData extends RowData>(): DataTableColumnDef<TData> {
  return {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Seleziona tutte le righe della pagina"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => <Checkbox aria-label="Seleziona la riga" checked={row.getIsSelected()} onCheckedChange={(checked) => row.toggleSelected(checked)} />,
    enableSorting: false,
    enableHiding: false,
    enableGlobalFilter: false,
  };
}

type DataTableColumnHeaderProps<TData extends RowData, TValue> = {
  column: Column<DataTableFeatures, TData, TValue>;
  title: string;
  className?: string;
};

export function DataTableColumnHeader<TData extends RowData, TValue>({ column, title, className }: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) return <span className={className}>{title}</span>;
  const sorted = column.getIsSorted();
  return (
    <button
      type="button"
      onClick={column.getToggleSortingHandler()}
      className={cn(
        "-ml-2 inline-flex h-8 select-none items-center gap-1.5 rounded-md px-2 font-medium outline-none transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[sorted=true]:text-foreground [&_svg]:size-3.5",
        className,
      )}
      data-sorted={sorted ? "true" : undefined}
    >
      {title}
      {sorted === "asc" ? <ArrowUp /> : sorted === "desc" ? <ArrowDown /> : <ChevronsUpDown className="opacity-50" />}
    </button>
  );
}

type FacetOption = {
  label: string;
  value: string;
  icon?: ComponentType<{ className?: string }>;
};

type DataTableFacetFilterProps<TData extends RowData> = {
  column?: Column<DataTableFeatures, TData, unknown>;
  title: string;
  options: ReadonlyArray<FacetOption>;
};

export function DataTableFacetFilter<TData extends RowData>({ column, title, options }: DataTableFacetFilterProps<TData>) {
  const current = column?.getFilterValue();
  const selected = new Set(Array.isArray(current) ? (current as string[]) : []);
  const toggle = (value: string) => {
    const next = new Set(selected);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    column?.setFilterValue(next.size ? Array.from(next) : undefined);
  };
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" size="sm" className="border-dashed" />}>
        <CirclePlus />
        {title}
        {selected.size > 0 && (
          <>
            <Separator orientation="vertical" className="mx-0.5 h-4" />
            <Badge variant="soft" size="sm">
              {selected.size}
            </Badge>
          </>
        )}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 gap-1 p-1.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-default items-center gap-2.5 rounded-lg px-2 py-1.5 text-body-sm hover:bg-accent [&_svg]:size-4 [&_svg]:text-muted-foreground"
          >
            <Checkbox checked={selected.has(option.value)} onCheckedChange={() => toggle(option.value)} />
            {option.icon && <option.icon />}
            {option.label}
          </label>
        ))}
        {selected.size > 0 && (
          <>
            <Separator className="my-1" />
            <Button variant="ghost" size="sm" className="w-full" onClick={() => column?.setFilterValue(undefined)}>
              Azzera filtro
            </Button>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

function columnLabel<TData extends RowData>(column: Column<DataTableFeatures, TData, unknown>): string {
  const header = column.columnDef.header;
  return typeof header === "string" ? header : column.id;
}

export function DataTableViewOptions<TData extends RowData>({ table }: { table: DataTableInstance<TData> }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        <Settings2 />
        Colonne
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuLabel>Mostra colonne</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {table
          .getAllLeafColumns()
          .filter((column) => column.getCanHide())
          .map((column) => (
            <DropdownMenuCheckboxItem key={column.id} checked={column.getIsVisible()} onCheckedChange={(value) => column.toggleVisibility(value)}>
              {columnLabel(column)}
            </DropdownMenuCheckboxItem>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const defaultPageSizes = [10, 20, 50, 100] as const;

export function DataTablePagination<TData extends RowData>({ table, pageSizes = defaultPageSizes }: { table: DataTableInstance<TData>; pageSizes?: ReadonlyArray<number> }) {
  const { pageIndex, pageSize } = table.state.pagination;
  const items = pageSizes.map((size) => ({ value: String(size), label: String(size) }));
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-footnote text-muted-foreground">
      <div className="flex items-center gap-2">
        <span>Righe per pagina</span>
        <Select items={items} value={String(pageSize)} onValueChange={(value) => table.setPageSize(Number(value))}>
          <SelectTrigger size="sm" className="min-w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <span className="tabular-nums">
        Pagina {pageIndex + 1} di {Math.max(1, table.getPageCount())}
      </span>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="icon-sm" aria-label="Prima pagina" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
          <ChevronsLeft />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Pagina precedente" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          <ChevronLeft />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Pagina successiva" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          <ChevronRight />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Ultima pagina" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
          <ChevronsRight />
        </Button>
      </div>
    </div>
  );
}

type DataTableProps<TData extends RowData> = {
  columns: Array<DataTableColumnDef<TData>>;
  data: Array<TData>;
  getRowId?: (row: TData) => string;
  searchPlaceholder?: string;
  emptyMessage?: ReactNode;
  pageSize?: number;
  pageSizes?: ReadonlyArray<number>;
  virtual?: { height: number; rowHeight?: number };
  toolbar?: (table: DataTableInstance<TData>) => ReactNode;
  bulkActions?: (rows: Array<TData>, clear: () => void) => ReactNode;
  className?: string;
};

export function DataTable<TData extends RowData>({
  columns,
  data,
  getRowId,
  searchPlaceholder = "Cerca…",
  emptyMessage = "Nessun risultato.",
  pageSize = 10,
  pageSizes,
  virtual,
  toolbar,
  bulkActions,
  className,
}: DataTableProps<TData>) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId,
    globalFilterFn: "includesString",
    initialState: { pagination: { pageIndex: 0, pageSize: virtual ? Number.MAX_SAFE_INTEGER : pageSize } },
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const rows = table.getRowModel().rows;
  const rowHeight = virtual?.rowHeight ?? 44;
  const virtualizer = useVirtualizer({
    count: virtual ? rows.length : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => rowHeight,
    overscan: 12,
  });

  const globalFilter = typeof table.state.globalFilter === "string" ? table.state.globalFilter : "";
  const isFiltered = table.state.columnFilters.length > 0 || globalFilter.length > 0;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const selectedRows = table.getSelectedRowModel().rows;
  const clearSelection = () => table.resetRowSelection();
  const visibleColumnCount = table.getVisibleLeafColumns().length;

  const header = (
    <TableHeader className={cn(virtual && "sticky top-0 z-10 bg-card")}>
      {table.getHeaderGroups().map((group) => (
        <TableRow key={group.id} className="hover:bg-transparent">
          {group.headers.map((cell) => {
            const sorted = cell.column.getIsSorted();
            return (
              <TableHead
                key={cell.id}
                aria-sort={cell.column.getCanSort() ? (sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none") : undefined}
              >
                {cell.isPlaceholder ? null : <table.FlexRender header={cell} />}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeader>
  );

  const emptyRow = (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={visibleColumnCount} className="h-32 text-center text-muted-foreground">
        {emptyMessage}
      </TableCell>
    </TableRow>
  );

  const virtualItems = virtualizer.getVirtualItems();
  const paddingTop = virtualItems[0]?.start ?? 0;
  const paddingBottom = virtualItems.length ? virtualizer.getTotalSize() - (virtualItems[virtualItems.length - 1]?.end ?? 0) : 0;

  return (
    <div data-slot="data-table" className={cn("relative flex flex-col gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={globalFilter}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-8 pl-9"
          />
        </div>
        {toolbar?.(table)}
        {isFiltered && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              table.resetColumnFilters();
              table.setGlobalFilter("");
            }}
          >
            Azzera
            <X />
          </Button>
        )}
        <div className="ml-auto">
          <DataTableViewOptions table={table} />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
        {virtual ? (
          <div ref={scrollRef} className="overflow-auto" style={{ height: virtual.height }}>
            <table className="w-full caption-bottom text-body-sm">
              {header}
              <TableBody>
                {rows.length === 0 && emptyRow}
                {paddingTop > 0 && <tr aria-hidden="true" style={{ height: paddingTop }} />}
                {virtualItems.map((item) => {
                  const row = rows[item.index];
                  if (!row) return null;
                  return (
                    <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined} style={{ height: rowHeight }}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          <table.FlexRender cell={cell} />
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
                {paddingBottom > 0 && <tr aria-hidden="true" style={{ height: paddingBottom }} />}
              </TableBody>
            </table>
          </div>
        ) : (
          <Table>
            {header}
            <TableBody>
              {rows.length === 0
                ? emptyRow
                : rows.map((row) => (
                    <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          <table.FlexRender cell={cell} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-footnote tabular-nums text-muted-foreground">
          {selectedRows.length > 0 ? `${selectedRows.length} di ${filteredCount} selezionate` : `${filteredCount} risultati`}
        </p>
        {!virtual && <DataTablePagination table={table} pageSizes={pageSizes} />}
      </div>

      <AnimatePresence>
        {selectedRows.length > 0 && bulkActions && (
          <motion.div
            data-material="frosted-regular"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={spring.snappy}
            className="sticky bottom-4 z-20 mx-auto flex w-fit items-center gap-2 rounded-2xl py-1.5 pl-4 pr-1.5 text-body-sm"
          >
            <span className="font-medium tabular-nums">{selectedRows.length} selezionate</span>
            <Separator orientation="vertical" className="mx-1 h-5" />
            {bulkActions(
              selectedRows.map((row) => row.original),
              clearSelection,
            )}
            <Button variant="ghost" size="icon-sm" aria-label="Annulla selezione" onClick={clearSelection}>
              <X />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
