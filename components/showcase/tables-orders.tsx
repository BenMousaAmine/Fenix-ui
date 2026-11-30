"use client";

import { MoreHorizontal } from "lucide-react";
import { euro, shortDate, statusTone, type Order, type OrderStatus } from "@/components/showcase/tables-demo-data";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTableColumnHeader, selectColumn, type DataTableColumnDef } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { toast } from "@/registry/fenix-ui/ui/toast";

const statusLabel: Record<OrderStatus, string> = {
  consegnato: "Consegnato",
  spedito: "Spedito",
  "in preparazione": "In preparazione",
  annullato: "Annullato",
  reso: "Reso",
};

export const orderStatusOptions = (Object.keys(statusLabel) as Array<OrderStatus>).map((value) => ({ value, label: statusLabel[value] }));

export const orderChannelOptions = ["Sito", "App", "Negozio", "Marketplace"].map((value) => ({ value, label: value }));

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
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Azioni per l'ordine ${order.id}`} />}>
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => toast(`Ordine ${order.id} aperto`)}>Apri l&apos;ordine</DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast(`Numero ${order.id} copiato`)}>Copia il numero</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => toast.success(`Ordine ${order.id} rimborsato`)}>
          Rimborsa
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const helper = createDataTableColumns<Order>();

export const customerColumn = helper.accessor("customer", {
  header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente" />,
  meta: { label: "Cliente", card: "title" },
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
    header: "Ordine",
    meta: { label: "Ordine", priority: 2 },
    cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span>,
  }),
  helper.accessor("date", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Data" />,
    meta: { label: "Data" },
    cell: ({ getValue }) => <span className="text-muted-foreground">{shortDate.format(new Date(getValue()))}</span>,
  }),
  helper.accessor("status", {
    header: "Stato",
    meta: { label: "Stato" },
    filterFn: "arrIncludesSome",
    cell: ({ getValue }) => <OrderStatusBadge status={getValue()} />,
  }),
  helper.accessor("channel", { header: "Canale", meta: { label: "Canale", priority: 3 }, filterFn: "arrIncludesSome" }),
  helper.accessor("payment", { header: "Pagamento", meta: { label: "Pagamento", priority: 3 } }),
  helper.accessor("items", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Articoli" />,
    meta: { label: "Articoli", priority: 2, align: "end" },
  }),
  helper.accessor("total", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Totale" />,
    meta: { label: "Totale", align: "end" },
    cell: ({ getValue }) => <span className="font-medium">{euro.format(getValue())}</span>,
  }),
  helper.display({
    id: "actions",
    header: () => <span className="sr-only">Azioni</span>,
    enableHiding: false,
    meta: { card: "actions" },
    cell: ({ row }) => <OrderActions order={row.original} />,
  }),
]);
