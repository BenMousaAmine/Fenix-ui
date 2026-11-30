"use client";

import { Fragment, useEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import {
  columnFilteringFeature,
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrIncludesSome,
  filterFn_includesString,
  globalFilteringFeature,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type Cell,
  type Column,
  type ColumnDef,
  type Header,
  type ReactTable,
  type Row,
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
import { PaginationPages } from "@/registry/fenix-ui/ui/pagination";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Separator } from "@/registry/fenix-ui/ui/separator";
import { Skeleton } from "@/registry/fenix-ui/ui/skeleton";
import { TableBody, TableCell, TableHead, TableHeader, TableRow, tableVariants, type TableDensity, type TableVariant } from "@/registry/fenix-ui/ui/table";

export type DataTableColumnMeta = {
  label?: string;
  priority?: 1 | 2 | 3;
  align?: "start" | "end";
  card?: "title" | "field" | "actions" | "hidden";
};

export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  columnPinningFeature,
  columnSizingFeature,
  columnResizingFeature,
  rowExpandingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  expandedRowModel: createExpandedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, datetime: sortFn_datetime, text: sortFn_text },
  filterFns: { includesString: filterFn_includesString, arrIncludesSome: filterFn_arrIncludesSome },
  columnMeta: {} as DataTableColumnMeta,
});

export type DataTableFeatures = typeof dataTableFeatures;
export type DataTableInstance<TData extends RowData> = ReactTable<DataTableFeatures, TData>;
export type DataTableColumnDef<TData extends RowData> = ColumnDef<DataTableFeatures, TData, any>;

type AnyColumn<TData extends RowData> = Column<DataTableFeatures, TData, unknown>;
type AnyCell<TData extends RowData> = Cell<DataTableFeatures, TData, unknown>;
type AnyHeader<TData extends RowData> = Header<DataTableFeatures, TData, unknown>;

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
    enableResizing: false,
    size: 40,
  };
}

export function expandColumn<TData extends RowData>(): DataTableColumnDef<TData> {
  return {
    id: "expand",
    header: () => <span className="sr-only">Dettagli</span>,
    cell: ({ row }) => (
      <Button
        variant="ghost"
        size="icon-xs"
        aria-expanded={row.getIsExpanded()}
        aria-label={row.getIsExpanded() ? "Nascondi i dettagli" : "Mostra i dettagli"}
        onClick={row.getToggleExpandedHandler()}
      >
        <ChevronRight className={cn("transition-transform duration-[var(--fenix-duration-snappy)] ease-spring motion-reduce:transition-none", row.getIsExpanded() && "rotate-90")} />
      </Button>
    ),
    enableSorting: false,
    enableHiding: false,
    enableGlobalFilter: false,
    enableResizing: false,
    size: 44,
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
      <span className="truncate">{title}</span>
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

function columnLabel<TData extends RowData>(column: AnyColumn<TData>): string {
  const meta = column.columnDef.meta;
  if (meta?.label) return meta.label;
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
      <DropdownMenuContent align="end" className="max-h-80 min-w-44 overflow-y-auto">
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

export type DataTableQuery = {
  pageIndex: number;
  pageSize: number;
  sorting: Array<{ id: string; desc: boolean }>;
  search: string;
  filters: Array<{ id: string; value: unknown }>;
};

type DataTableServer = {
  rowCount: number;
  loading?: boolean;
  onQueryChange: (query: DataTableQuery) => void;
};

type DataTablePaginationStyle = "classic" | "numbers" | "simple" | "load-more";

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
  variant?: TableVariant;
  density?: TableDensity;
  pagination?: DataTablePaginationStyle;
  pinned?: { start?: Array<string>; end?: Array<string> };
  resizable?: boolean;
  maxHeight?: number;
  mobile?: "scroll" | "cards";
  renderDetail?: (row: TData) => ReactNode;
  server?: DataTableServer;
  label?: string;
  className?: string;
};

const priorityClasses = { 1: "", 2: "@max-3xl:hidden", 3: "@max-5xl:hidden" } as const;

const pinnedClasses =
  "sticky bg-card transition-[box-shadow] duration-150 group-hover/row:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))] group-data-[state=selected]/row:bg-fenix-blue-2";

const edgeClasses = {
  start:
    "group-data-[overflow-start=true]/scroll:shadow-[inset_-1px_0_0_var(--border),10px_0_12px_-10px_rgb(0_0_0/0.22)] dark:group-data-[overflow-start=true]/scroll:shadow-[inset_-1px_0_0_var(--border),10px_0_14px_-8px_rgb(0_0_0/0.8)]",
  end: "group-data-[overflow-end=true]/scroll:shadow-[inset_1px_0_0_var(--border),-10px_0_12px_-10px_rgb(0_0_0/0.22)] dark:group-data-[overflow-end=true]/scroll:shadow-[inset_1px_0_0_var(--border),-10px_0_14px_-8px_rgb(0_0_0/0.8)]",
  stickyStart:
    "group-data-[overflow-start=true]/scroll:shadow-[inset_0_-1px_0_var(--border),inset_-1px_0_0_var(--border),10px_0_12px_-10px_rgb(0_0_0/0.22)] dark:group-data-[overflow-start=true]/scroll:shadow-[inset_0_-1px_0_var(--border),inset_-1px_0_0_var(--border),10px_0_14px_-8px_rgb(0_0_0/0.8)]",
  stickyEnd:
    "group-data-[overflow-end=true]/scroll:shadow-[inset_0_-1px_0_var(--border),inset_1px_0_0_var(--border),-10px_0_12px_-10px_rgb(0_0_0/0.22)] dark:group-data-[overflow-end=true]/scroll:shadow-[inset_0_-1px_0_var(--border),inset_1px_0_0_var(--border),-10px_0_14px_-8px_rgb(0_0_0/0.8)]",
} as const;

function isActionsColumn<TData extends RowData>(column: AnyColumn<TData>): boolean {
  const role = column.columnDef.meta?.card;
  if (role) return role === "actions";
  return !column.accessorFn && column.id !== "select" && column.id !== "expand";
}

function ResizeHandle<TData extends RowData>({ header, table }: { header: AnyHeader<TData>; table: DataTableInstance<TData> }) {
  const column = header.column;
  const size = header.getSize();
  const min = column.columnDef.minSize ?? 60;
  const max = column.columnDef.maxSize ?? 640;
  const handler = header.getResizeHandler();
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 48 : 16;
    const delta = event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0;
    if (event.key === "Home" || event.key === "Enter") {
      event.preventDefault();
      column.resetSize();
      return;
    }
    if (!delta) return;
    event.preventDefault();
    table.setColumnSizing((current) => ({ ...current, [column.id]: Math.min(max, Math.max(min, (current[column.id] ?? size) + delta)) }));
  };
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={`Larghezza della colonna ${columnLabel(column)}`}
      aria-valuenow={Math.round(size)}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      data-resizing={column.getIsResizing() || undefined}
      onMouseDown={handler}
      onTouchStart={handler}
      onDoubleClick={() => column.resetSize()}
      onKeyDown={onKeyDown}
      className="absolute inset-y-0 right-0 z-[1] w-2.5 cursor-col-resize touch-none select-none outline-none after:absolute after:inset-y-2 after:right-1 after:w-px after:rounded-full after:bg-border after:transition-[background-color,width] hover:after:w-0.5 hover:after:bg-primary focus-visible:after:w-0.5 focus-visible:after:bg-primary data-resizing:after:w-0.5 data-resizing:after:bg-primary"
    />
  );
}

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
  variant,
  density,
  pagination = "classic",
  pinned,
  resizable = false,
  maxHeight,
  mobile = "scroll",
  renderDetail,
  server,
  label,
  className,
}: DataTableProps<TData>) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId,
    globalFilterFn: "includesString",
    enableColumnResizing: resizable,
    columnResizeMode: "onChange",
    getRowCanExpand: renderDetail ? () => true : undefined,
    manualPagination: Boolean(server),
    manualSorting: Boolean(server),
    manualFiltering: Boolean(server),
    rowCount: server?.rowCount,
    initialState: {
      pagination: { pageIndex: 0, pageSize: virtual ? Number.MAX_SAFE_INTEGER : pageSize },
      columnPinning: { start: pinned?.start ?? [], end: pinned?.end ?? [] },
    },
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

  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    const update = () => {
      node.dataset.overflowStart = String(node.scrollLeft > 1);
      node.dataset.overflowEnd = String(node.scrollLeft + node.clientWidth < node.scrollWidth - 1);
      node.style.setProperty("--data-table-viewport", `${node.clientWidth}px`);
    };
    update();
    node.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(() => {
      update();
      setNarrow(node.clientWidth < 600);
    });
    observer.observe(node);
    if (node.firstElementChild) observer.observe(node.firstElementChild);
    return () => {
      node.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const globalFilter = typeof table.state.globalFilter === "string" ? table.state.globalFilter : "";
  const { pageIndex, pageSize: currentPageSize } = table.state.pagination;
  const queryKey = JSON.stringify({ pageIndex, pageSize: currentPageSize, sorting: table.state.sorting, search: globalFilter, filters: table.state.columnFilters });
  const filterKey = JSON.stringify([table.state.sorting, globalFilter, table.state.columnFilters]);
  const isServer = Boolean(server);
  const onQueryChangeRef = useRef(server?.onQueryChange);
  const tableRef = useRef(table);
  const lastFilterKey = useRef(filterKey);

  useEffect(() => {
    onQueryChangeRef.current = server?.onQueryChange;
    tableRef.current = table;
  });

  useEffect(() => {
    if (!isServer) return;
    const query = JSON.parse(queryKey) as DataTableQuery;
    if (lastFilterKey.current !== filterKey) {
      lastFilterKey.current = filterKey;
      if (query.pageIndex !== 0) {
        tableRef.current.setPageIndex(0);
        return;
      }
    }
    onQueryChangeRef.current?.(query);
  }, [queryKey, filterKey, isServer]);

  const isFiltered = table.state.columnFilters.length > 0 || globalFilter.length > 0;
  const totalCount = server ? server.rowCount : table.getFilteredRowModel().rows.length;
  const selectedRows = table.getSelectedRowModel().rows;
  const clearSelection = () => table.resetRowSelection();
  const visibleColumns = table.getVisibleLeafColumns();
  const visibleColumnCount = visibleColumns.length;
  const loading = Boolean(server?.loading);
  const sticky = Boolean(virtual || maxHeight);
  const cards = mobile === "cards" && !virtual;
  const startPinned = narrow ? [] : table.getStartVisibleLeafColumns();
  const endPinned = narrow ? [] : table.getEndVisibleLeafColumns();
  const lastStartId = startPinned[startPinned.length - 1]?.id;
  const firstEndId = endPinned[0]?.id;
  const pinOf = (column: AnyColumn<TData>) => (narrow ? false : column.getIsPinned());

  const cellLayout = (column: AnyColumn<TData>, kind: "head" | "cell"): { className: string; style: CSSProperties | undefined } => {
    const position = pinOf(column);
    const meta = column.columnDef.meta;
    const size = column.getSize();
    const sized = resizable || Boolean(position);
    const style: CSSProperties = {};
    if (sized) Object.assign(style, { width: size, minWidth: size, maxWidth: size });
    if (position === "start") style.left = column.getStart("start");
    if (position === "end") style.right = column.getAfter("end");
    const className = cn(
      priorityClasses[meta?.priority ?? 1],
      meta?.align === "end" && "text-right",
      resizable && "overflow-hidden text-ellipsis",
      resizable && kind === "head" && "[&>button]:max-w-full",
      kind === "head" && sticky && "sticky top-0 z-[3] bg-card shadow-[inset_0_-1px_0_var(--border)]",
      kind === "head" && resizable && !position && !sticky && "relative",
      position && pinnedClasses,
      position && (kind === "head" ? (sticky ? "z-[4]" : "z-[2]") : "z-[1]"),
      column.id === lastStartId && edgeClasses[kind === "head" && sticky ? "stickyStart" : "start"],
      column.id === firstEndId && edgeClasses[kind === "head" && sticky ? "stickyEnd" : "end"],
    );
    return { className, style: Object.keys(style).length ? style : undefined };
  };

  const header = (
    <TableHeader>
      {table.getHeaderGroups().map((group) => (
        <TableRow key={group.id} className="group/row hover:bg-transparent">
          {group.headers.map((cell) => {
            const sorted = cell.column.getIsSorted();
            const layout = cellLayout(cell.column, "head");
            return (
              <TableHead
                key={cell.id}
                aria-sort={cell.column.getCanSort() ? (sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none") : undefined}
                data-pinned={pinOf(cell.column) || undefined}
                className={cn(layout.className, pinOf(cell.column) && "group-hover/row:bg-card")}
                style={layout.style}
              >
                {cell.isPlaceholder ? null : <table.FlexRender header={cell} />}
                {resizable && cell.column.getCanResize() && <ResizeHandle header={cell} table={table} />}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeader>
  );

  const hasFooter = table.getAllLeafColumns().some((column) => column.columnDef.footer !== undefined);
  const footer = hasFooter && (
    <tfoot data-slot="table-footer" className="border-t border-border bg-muted/50 font-medium">
      {table.getFooterGroups().map((group) => (
        <tr key={group.id} className="group/row">
          {group.headers.map((cell) => {
            const layout = cellLayout(cell.column, "cell");
            return (
              <td
                key={cell.id}
                data-pinned={pinOf(cell.column) || undefined}
                className={cn("whitespace-nowrap px-3 py-2.5 align-middle tabular-nums", layout.className, pinOf(cell.column) && "bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))]")}
                style={layout.style}
              >
                {cell.isPlaceholder ? null : <table.FlexRender footer={cell} />}
              </td>
            );
          })}
        </tr>
      ))}
    </tfoot>
  );

  const renderCells = (row: Row<DataTableFeatures, TData>) =>
    row.getVisibleCells().map((cell) => {
      const layout = cellLayout(cell.column, "cell");
      return (
        <TableCell key={cell.id} data-pinned={pinOf(cell.column) || undefined} className={layout.className} style={layout.style}>
          <table.FlexRender cell={cell} />
        </TableCell>
      );
    });

  const detailRow = (row: Row<DataTableFeatures, TData>) =>
    renderDetail &&
    row.getIsExpanded() && (
      <tr data-slot="table-detail" className="border-b border-border bg-muted/30">
        <td colSpan={visibleColumnCount} className="p-0">
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={spring.smooth} className="overflow-hidden">
            <div className="sticky left-0 w-[var(--data-table-viewport,100%)] max-w-full px-4 py-4">{renderDetail(row.original)}</div>
          </motion.div>
        </td>
      </tr>
    );

  const emptyRow = (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={visibleColumnCount} className="h-32 text-center text-muted-foreground">
        <div className="sticky left-0 w-[var(--data-table-viewport,100%)] max-w-full whitespace-normal">{emptyMessage}</div>
      </TableCell>
    </TableRow>
  );

  const skeletonCount = Math.min(currentPageSize, 10);
  const skeletonRows = Array.from({ length: skeletonCount }, (_, index) => (
    <TableRow key={`skeleton-${index}`} className="hover:bg-transparent">
      {visibleColumns.map((column) => {
        const layout = cellLayout(column, "cell");
        return (
          <TableCell key={column.id} className={layout.className} style={layout.style}>
            <Skeleton className={cn("h-4", column.id === "select" || column.id === "expand" ? "size-4" : index % 2 ? "w-3/5" : "w-4/5")} />
          </TableCell>
        );
      })}
    </TableRow>
  ));

  const virtualItems = virtualizer.getVirtualItems();
  const paddingTop = virtualItems[0]?.start ?? 0;
  const paddingBottom = virtualItems.length ? virtualizer.getTotalSize() - (virtualItems[virtualItems.length - 1]?.end ?? 0) : 0;

  const body = virtual ? (
    <TableBody>
      {rows.length === 0 && emptyRow}
      {paddingTop > 0 && <tr aria-hidden="true" style={{ height: paddingTop }} />}
      {virtualItems.map((item) => {
        const row = rows[item.index];
        if (!row) return null;
        return (
          <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined} className="group/row" style={{ height: rowHeight }}>
            {renderCells(row)}
          </TableRow>
        );
      })}
      {paddingBottom > 0 && <tr aria-hidden="true" style={{ height: paddingBottom }} />}
    </TableBody>
  ) : (
    <TableBody>
      {loading
        ? skeletonRows
        : rows.length === 0
          ? emptyRow
          : rows.map((row) => (
              <Fragment key={row.id}>
                <TableRow data-state={row.getIsSelected() ? "selected" : undefined} className="group/row">
                  {renderCells(row)}
                </TableRow>
                {detailRow(row)}
              </Fragment>
            ))}
    </TableBody>
  );

  const tableStyle: CSSProperties | undefined = resizable ? { width: table.getTotalSize(), tableLayout: "fixed" } : undefined;
  const sortable = visibleColumns.filter((column) => column.getCanSort());
  const sortItems = [
    { value: "none", label: "Ordine predefinito" },
    ...sortable.flatMap((column) => [
      { value: `${column.id}:asc`, label: `${columnLabel(column)} · crescente` },
      { value: `${column.id}:desc`, label: `${columnLabel(column)} · decrescente` },
    ]),
  ];
  const activeSort = table.state.sorting[0];
  const sortValue = activeSort ? `${activeSort.id}:${activeSort.desc ? "desc" : "asc"}` : "none";
  const hasSelect = visibleColumns.some((column) => column.id === "select");

  const cardList = cards && (
    <div className="hidden flex-col gap-2 @max-2xl:flex">
      {(hasSelect || sortable.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {hasSelect && (
            <label className="flex items-center gap-2 text-footnote text-muted-foreground">
              <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
                onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
              />
              Seleziona tutte
            </label>
          )}
          {sortable.length > 0 && (
            <Select
              items={sortItems}
              value={sortValue}
              onValueChange={(value) => {
                const next = String(value);
                if (next === "none") {
                  table.setSorting([]);
                  return;
                }
                const [id = "", direction] = next.split(":");
                table.setSorting([{ id, desc: direction === "desc" }]);
              }}
            >
              <SelectTrigger size="sm" aria-label="Ordina per" className="min-w-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      )}
      <ul className="flex flex-col gap-2" aria-busy={loading || undefined}>
        {loading &&
          Array.from({ length: Math.min(currentPageSize, 4) }, (_, index) => (
            <li key={index} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
              <Skeleton className="h-4 w-1/2" />
              <div className="grid grid-cols-2 gap-3">
                <Skeleton className="h-8" />
                <Skeleton className="h-8" />
              </div>
            </li>
          ))}
        {!loading && rows.length === 0 && <li className="rounded-2xl border border-dashed border-border p-8 text-center text-body-sm text-muted-foreground">{emptyMessage}</li>}
        {!loading &&
          rows.map((row) => {
            const cellsList = row.getVisibleCells();
            const selectCell = cellsList.find((cell) => cell.column.id === "select");
            const actionCell = cellsList.find((cell) => isActionsColumn(cell.column));
            const dataCells = cellsList.filter((cell) => cell !== selectCell && cell !== actionCell && cell.column.id !== "expand" && cell.column.columnDef.meta?.card !== "hidden");
            const titleCell = dataCells.find((cell) => cell.column.columnDef.meta?.card === "title") ?? dataCells[0];
            const fields = dataCells.filter((cell) => cell !== titleCell);
            const renderCell = (cell: AnyCell<TData>) => <table.FlexRender cell={cell} />;
            return (
              <li
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 transition-colors duration-150 data-[state=selected]:border-fenix-blue-7 data-[state=selected]:bg-fenix-blue-2"
              >
                <div className="flex items-start gap-3">
                  {selectCell && <div className="pt-0.5">{renderCell(selectCell)}</div>}
                  <div className="min-w-0 flex-1 text-body-sm">{titleCell && renderCell(titleCell)}</div>
                  {actionCell && <div className="-mr-1 -mt-1 shrink-0">{renderCell(actionCell)}</div>}
                </div>
                {fields.length > 0 && (
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {fields.map((cell) => (
                      <div key={cell.id} className="flex min-w-0 flex-col gap-0.5">
                        <dt className="text-caption text-muted-foreground">{columnLabel(cell.column)}</dt>
                        <dd className="min-w-0 truncate text-body-sm tabular-nums">{renderCell(cell)}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {renderDetail && (
                  <>
                    <Button variant="ghost" size="sm" className="-mx-2 w-fit" aria-expanded={row.getIsExpanded()} onClick={row.getToggleExpandedHandler()}>
                      <ChevronRight className={cn("transition-transform duration-[var(--fenix-duration-snappy)] ease-spring motion-reduce:transition-none", row.getIsExpanded() && "rotate-90")} />
                      {row.getIsExpanded() ? "Nascondi i dettagli" : "Mostra i dettagli"}
                    </Button>
                    {row.getIsExpanded() && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={spring.smooth} className="overflow-hidden">
                        <div className="border-t border-border pt-3">{renderDetail(row.original)}</div>
                      </motion.div>
                    )}
                  </>
                )}
              </li>
            );
          })}
      </ul>
    </div>
  );

  const pageCount = Math.max(1, table.getPageCount());
  const shownCount = rows.length;
  const step = pageSize;

  const paginationControls = !virtual && (
    <>
      {pagination === "classic" && <DataTablePagination table={table} pageSizes={pageSizes} />}
      {(pagination === "numbers" || pagination === "simple") && (
        <PaginationPages
          variant={pagination}
          size="sm"
          align="end"
          page={pageIndex + 1}
          pageCount={pageCount}
          onPageChange={(page) => table.setPageIndex(page - 1)}
          className="min-w-0 flex-1 basis-64"
        />
      )}
      {pagination === "load-more" && shownCount < totalCount && (
        <Button variant="outline" size="sm" onClick={() => table.setPageSize(currentPageSize + step)}>
          Carica altri {Math.min(step, totalCount - shownCount)}
        </Button>
      )}
    </>
  );

  const summary =
    selectedRows.length > 0
      ? `${selectedRows.length} di ${totalCount} selezionate`
      : pagination === "load-more" && !virtual
        ? `${Math.min(shownCount, totalCount)} di ${totalCount} mostrati`
        : `${totalCount} risultati`;

  return (
    <div data-slot="data-table" className={cn("@container relative flex flex-col gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full @lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={globalFilter}
            onChange={(event) => {
              table.setGlobalFilter(event.target.value);
              if (server) table.setPageIndex(0);
            }}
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
        <div className={cn("ml-auto", cards && "@max-2xl:hidden")}>
          <DataTableViewOptions table={table} />
        </div>
      </div>

      <div className={cn("overflow-hidden rounded-2xl border border-border bg-card shadow-xs", cards && "@max-2xl:hidden")}>
        <div
          ref={scrollRef}
          role={label ? "region" : undefined}
          aria-label={label}
          tabIndex={label ? 0 : undefined}
          className={cn("group/scroll relative w-full overflow-x-auto outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/40", (virtual || maxHeight) && "overflow-y-auto")}
          style={virtual ? { height: virtual.height } : maxHeight ? { maxHeight } : undefined}
        >
          <table
            data-slot="table"
            data-variant={variant ?? "lines"}
            aria-label={label}
            aria-busy={loading || undefined}
            className={tableVariants({ variant, density })}
            style={tableStyle}
          >
            {header}
            {body}
            {footer}
          </table>
        </div>
      </div>

      {cardList}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-footnote tabular-nums text-muted-foreground" aria-live="polite">
          {summary}
        </p>
        {paginationControls}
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
