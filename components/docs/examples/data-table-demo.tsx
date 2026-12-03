"use client";

import { CircleCheck, CircleX, Clock, Download } from "lucide-react";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, selectColumn } from "@/registry/fenix-ui/ui/data-table";

type Payment = { id: string; customer: string; email: string; status: "paid" | "pending" | "failed"; amount: number; date: string };

const payments: Array<Payment> = [
  { id: "p1", customer: "Northwind", email: "billing@northwind.com", status: "paid", amount: 1250, date: "2026-11-28" },
  { id: "p2", customer: "Globex", email: "ap@globex.com", status: "pending", amount: 480, date: "2026-11-27" },
  { id: "p3", customer: "Initech", email: "finance@initech.com", status: "paid", amount: 2100, date: "2026-11-25" },
  { id: "p4", customer: "Umbrella", email: "pay@umbrella.com", status: "failed", amount: 760, date: "2026-11-24" },
  { id: "p5", customer: "Hooli", email: "invoices@hooli.com", status: "paid", amount: 3400, date: "2026-11-22" },
  { id: "p6", customer: "Stark Labs", email: "ops@starklabs.com", status: "pending", amount: 920, date: "2026-11-20" },
  { id: "p7", customer: "Wayne & Co", email: "ledger@wayneco.com", status: "paid", amount: 1580, date: "2026-11-18" },
  { id: "p8", customer: "Acme", email: "hello@acme.com", status: "failed", amount: 310, date: "2026-11-15" },
  { id: "p9", customer: "Soylent", email: "billing@soylent.com", status: "paid", amount: 2750, date: "2026-11-12" },
  { id: "p10", customer: "Vandelay", email: "art@vandelay.com", status: "pending", amount: 640, date: "2026-11-10" },
  { id: "p11", customer: "Cyberdyne", email: "ap@cyberdyne.com", status: "paid", amount: 4100, date: "2026-11-07" },
  { id: "p12", customer: "Tyrell", email: "accounts@tyrell.com", status: "paid", amount: 1890, date: "2026-11-03" },
];

const statusStyle = {
  paid: { label: "Paid", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  failed: { label: "Failed", variant: "danger" },
} as const;

const statusOptions = [
  { value: "paid", label: "Paid", icon: CircleCheck },
  { value: "pending", label: "Pending", icon: Clock },
  { value: "failed", label: "Failed", icon: CircleX },
];

const usd = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
const day = (value: string) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

const helper = createDataTableColumns<Payment>();

const columns = helper.columns([
  selectColumn<Payment>(),
  helper.accessor("customer", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" />,
    cell: ({ row }) => (
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{row.original.customer}</span>
        <span className="truncate text-caption text-muted-foreground">{row.original.email}</span>
      </span>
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
  helper.accessor("date", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />,
    cell: ({ getValue }) => <span className="text-muted-foreground">{day(getValue())}</span>,
  }),
  helper.accessor("amount", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Amount" />,
    cell: ({ getValue }) => <span className="tabular-nums">{usd(getValue())}</span>,
  }),
]);

export default function DataTableDemo() {
  return (
    <DataTable
      className="w-full"
      label="Payments"
      columns={columns}
      data={payments}
      getRowId={(row) => row.id}
      pageSize={5}
      pageSizes={[5, 10, 20]}
      searchPlaceholder="Search customers…"
      toolbar={(table) => <DataTableFacetFilter column={table.getColumn("status")} title="Status" options={statusOptions} />}
      bulkActions={(rows, clear) => (
        <Button variant="ghost" size="sm" onClick={clear}>
          <Download />
          Export {rows.length}
        </Button>
      )}
    />
  );
}
