"use client";

import { createDataTableColumns, DataTable, DataTableColumnHeader, expandColumn } from "@/registry/fenix-ui/ui/data-table";

type Order = { id: string; customer: string; items: Array<{ name: string; quantity: number }>; total: number };

const orders: Array<Order> = [
  { id: "#3210", customer: "Ada Park", items: [{ name: "Desk lamp", quantity: 1 }, { name: "Bulb", quantity: 2 }], total: 96 },
  { id: "#3209", customer: "Leo Brandt", items: [{ name: "Notebook", quantity: 3 }], total: 42 },
  { id: "#3208", customer: "Mia Chen", items: [{ name: "Headphones", quantity: 1 }], total: 249 },
  { id: "#3207", customer: "Jon Reyes", items: [{ name: "Mug", quantity: 4 }, { name: "Coasters", quantity: 1 }], total: 58 },
  { id: "#3206", customer: "Sara Kim", items: [{ name: "Backpack", quantity: 1 }], total: 129 },
];

const usd = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });

const helper = createDataTableColumns<Order>();

const columns = helper.columns([
  expandColumn<Order>(),
  helper.accessor("id", { header: "Order", cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.accessor("customer", { header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" /> }),
  helper.accessor("total", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />,
    cell: ({ getValue }) => <span className="tabular-nums">{usd(getValue())}</span>,
  }),
]);

export default function DataTableDetails() {
  return (
    <DataTable
      className="w-full"
      label="Orders"
      columns={columns}
      data={orders}
      getRowId={(row) => row.id}
      variant="striped"
      pagination="simple"
      mobile="cards"
      renderDetail={(order) => (
        <ul className="flex flex-col gap-1 text-footnote text-muted-foreground">
          {order.items.map((item) => (
            <li key={item.name}>
              {item.quantity} × {item.name}
            </li>
          ))}
        </ul>
      )}
    />
  );
}
