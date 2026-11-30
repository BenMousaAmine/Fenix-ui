"use client";

import { CircleCheck, CircleDashed, CircleX, MoreHorizontal, RotateCcw } from "lucide-react";
import { formatCurrency, formatShortDate, type Transaction, type TransactionStatus } from "@/components/showcase/demo-data";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, selectColumn } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { toast } from "@/registry/fenix-ui/ui/toast";

const statusStyle: Record<TransactionStatus, { variant: "success" | "warning" | "secondary" | "danger"; label: string }> = {
  paid: { variant: "success", label: "Paid" },
  pending: { variant: "warning", label: "Pending" },
  refunded: { variant: "secondary", label: "Refunded" },
  failed: { variant: "danger", label: "Failed" },
};

const statusOptions = [
  { value: "paid", label: "Paid", icon: CircleCheck },
  { value: "pending", label: "Pending", icon: CircleDashed },
  { value: "refunded", label: "Refunded", icon: RotateCcw },
  { value: "failed", label: "Failed", icon: CircleX },
];

const methodOptions = [
  { value: "Card", label: "Card" },
  { value: "Transfer", label: "Transfer" },
  { value: "PayPal", label: "PayPal" },
];

const helper = createDataTableColumns<Transaction>();

const columns = helper.columns([
  selectColumn<Transaction>(),
  helper.accessor("customer", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.original.customer}</span>
        <span className="text-caption text-muted-foreground">{row.original.email}</span>
      </div>
    ),
  }),
  helper.accessor("status", {
    header: "Status",
    filterFn: "arrIncludesSome",
    cell: ({ getValue }) => {
      const style = statusStyle[getValue()];
      return (
        <Badge variant={style.variant} dot>
          {style.label}
        </Badge>
      );
    },
  }),
  helper.accessor("method", { header: "Method", filterFn: "arrIncludesSome" }),
  helper.accessor("date", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />,
    cell: ({ getValue }) => <span className="text-muted-foreground">{formatShortDate(getValue())}</span>,
  }),
  helper.accessor("amount", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Amount" />,
    cell: ({ getValue }) => <span className="font-mono">{formatCurrency(getValue())}</span>,
  }),
  helper.display({
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableHiding: false,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.original.id}`} />}>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => toast(`Receipt for ${row.original.id} sent`)}>Send receipt</DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast(`ID ${row.original.id} copied`)}>Copy ID</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => toast.success(`${row.original.id} refunded`)}>
            Refund
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  }),
]);

type TransactionsTableProps = {
  data: Transaction[];
  virtual?: { height: number };
};

export function TransactionsTable({ data, virtual }: TransactionsTableProps) {
  return (
    <DataTable
      columns={columns}
      data={data}
      getRowId={(row) => row.id}
      searchPlaceholder="Search customer, email or ID…"
      emptyMessage="No transactions match these filters."
      virtual={virtual}
      toolbar={(table) => (
        <>
          <DataTableFacetFilter column={table.getColumn("status")} title="Status" options={statusOptions} />
          <DataTableFacetFilter column={table.getColumn("method")} title="Method" options={methodOptions} />
        </>
      )}
      bulkActions={(rows, clear) => (
        <>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              toast.success(`${rows.length} transactions exported to CSV`);
              clear();
            }}
          >
            Export
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              toast(`${rows.length} receipts sent`);
              clear();
            }}
          >
            Send receipts
          </Button>
        </>
      )}
    />
  );
}
