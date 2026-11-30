"use client";

import { MoreHorizontal } from "lucide-react";
import { currency, shortDate, statusTone, type Order, type OrderStatus } from "@/components/showcase/tables-demo-data";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTableColumnHeader, selectColumn, type DataTableColumnDef } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { toast } from "@/registry/fenix-ui/ui/toast";

const statusLabel: Record<OrderStatus, string> = {
  delivered: "Delivered",
  shipped: "Shipped",
  processing: "Processing",
  canceled: "Canceled",
  returned: "Returned",
};

export const orderStatusOptions = (Object.keys(statusLabel) as Array<OrderStatus>).map((value) => ({ value, label: statusLabel[value] }));

export const orderChannelOptions = ["Web", "App", "Store", "Marketplace"].map((value) => ({ value, label: value }));

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={statusTone[status]} dot>
      {statusLabel[status]}
    </Badge>
  );
}

function OrderActions({ order }: { order: Order }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for order ${order.id}`} />}>
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => toast(`Order ${order.id} opened`)}>Open order</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast(`Number ${order.id} copied`)}>Copy number</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => toast.success(`Order ${order.id} refunded`)}>
          Refund
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const helper = createDataTableColumns<Order>();

export const customerColumn = helper.accessor("customer", {
  header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" />,
  meta: { label: "Customer", card: "title" },
  cell: ({ row }) => (
    <div className="flex min-w-0 flex-col">
      <span className="truncate font-medium">{row.original.customer}</span>
      <span className="truncate text-caption text-muted-foreground">{row.original.email}</span>
    </div>
  ),
});

export const orderColumns: Array<DataTableColumnDef<Order>> = helper.columns([
  selectColumn<Order>(),
  customerColumn,
  helper.accessor("id", {
    header: "Order",
    meta: { label: "Order", priority: 2 },
    cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span>,
  }),
  helper.accessor("date", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />,
    meta: { label: "Date" },
    cell: ({ getValue }) => <span className="text-muted-foreground">{shortDate.format(new Date(getValue()))}</span>,
  }),
  helper.accessor("status", {
    header: "Status",
    meta: { label: "Status" },
    filterFn: "arrIncludesSome",
    cell: ({ getValue }) => <OrderStatusBadge status={getValue()} />,
  }),
  helper.accessor("channel", { header: "Channel", meta: { label: "Channel", priority: 3 }, filterFn: "arrIncludesSome" }),
  helper.accessor("payment", { header: "Payment", meta: { label: "Payment", priority: 3 } }),
  helper.accessor("items", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Items" />,
    meta: { label: "Items", priority: 2, align: "end" },
  }),
  helper.accessor("total", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />,
    meta: { label: "Total", align: "end" },
    cell: ({ getValue }) => <span className="font-medium">{currency.format(getValue())}</span>,
  }),
  helper.display({
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableHiding: false,
    meta: { card: "actions" },
    cell: ({ row }) => <OrderActions order={row.original} />,
  }),
]);
