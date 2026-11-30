"use client";

import { useMemo } from "react";
import { Package, Truck } from "lucide-react";
import { customerColumn, OrderStatusBadge, orderStatusOptions } from "@/components/showcase/tables-orders";
import { currency, generateOrders, integer, shortDate, type Order } from "@/components/showcase/tables-demo-data";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, expandColumn, selectColumn } from "@/registry/fenix-ui/ui/data-table";

const helper = createDataTableColumns<Order>();

const columns = helper.columns([
  expandColumn<Order>(),
  selectColumn<Order>(),
  { ...customerColumn, footer: ({ table }) => <span>Total · {integer.format(table.getFilteredRowModel().rows.length)} orders</span> },
  helper.accessor("id", { header: "Order", meta: { label: "Order" }, cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.accessor("date", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />,
    meta: { label: "Date" },
    cell: ({ getValue }) => <span className="text-muted-foreground">{shortDate.format(new Date(getValue()))}</span>,
  }),
  helper.accessor("status", { header: "Status", meta: { label: "Status" }, filterFn: "arrIncludesSome", cell: ({ getValue }) => <OrderStatusBadge status={getValue()} /> }),
  helper.accessor("items", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Items" />,
    meta: { label: "Items", align: "end" },
    footer: ({ table }) => integer.format(table.getFilteredRowModel().rows.reduce((sum, row) => sum + row.original.items, 0)),
  }),
  helper.accessor("total", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />,
    meta: { label: "Total", align: "end" },
    cell: ({ getValue }) => <span className="font-medium">{currency.format(getValue())}</span>,
    footer: ({ table }) => currency.format(table.getFilteredRowModel().rows.reduce((sum, row) => sum + row.original.total, 0)),
  }),
]);

function OrderDetail({ order }: { order: Order }) {
  const shipping = order.total >= 79 ? 0 : 6.9;
  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-footnote font-medium">
          <Package className="size-4 text-muted-foreground" aria-hidden="true" />
          Products
        </p>
        <ul className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
          {order.lines.map((line, index) => (
            <li key={index} className="flex items-center justify-between gap-3 px-3 py-2 text-body-sm">
              <span className="min-w-0 truncate">
                {line.name}
                <span className="ml-2 text-muted-foreground">× {line.quantity}</span>
              </span>
              <span className="tabular-nums">{currency.format(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-footnote font-medium">
          <Truck className="size-4 text-muted-foreground" aria-hidden="true" />
          Shipping
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-xl border border-border bg-card p-3 text-body-sm">
          <dt className="text-muted-foreground">Country</dt>
          <dd className="text-right">{order.country}</dd>
          <dt className="text-muted-foreground">Channel</dt>
          <dd className="text-right">{order.channel}</dd>
          <dt className="text-muted-foreground">Payment</dt>
          <dd className="text-right">{order.payment}</dd>
          <dt className="text-muted-foreground">Shipping</dt>
          <dd className="text-right tabular-nums">{shipping ? currency.format(shipping) : "Free"}</dd>
        </dl>
      </div>
    </div>
  );
}

export function TablesDetails() {
  const data = useMemo(() => generateOrders(38, 29), []);
  return (
    <DataTable
      columns={columns}
      data={data}
      getRowId={(row) => row.id}
      pagination="numbers"
      pageSize={8}
      mobile="cards"
      searchPlaceholder="Search customer or order…"
      renderDetail={(order) => <OrderDetail order={order} />}
      toolbar={(table) => <DataTableFacetFilter column={table.getColumn("status")} title="Status" options={orderStatusOptions} />}
    />
  );
}
