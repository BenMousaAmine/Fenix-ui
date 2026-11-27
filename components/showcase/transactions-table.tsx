"use client";

import { CircleCheck, CircleDashed, CircleX, MoreHorizontal, RotateCcw } from "lucide-react";
import { formatEuro, formatShortDate, type Transaction, type TransactionStatus } from "@/components/showcase/demo-data";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, selectColumn } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { toast } from "@/registry/fenix-ui/ui/toast";

const statusStyle: Record<TransactionStatus, { variant: "success" | "warning" | "secondary" | "danger"; label: string }> = {
  pagato: { variant: "success", label: "Pagato" },
  "in attesa": { variant: "warning", label: "In attesa" },
  rimborsato: { variant: "secondary", label: "Rimborsato" },
  fallito: { variant: "danger", label: "Fallito" },
};

const statusOptions = [
  { value: "pagato", label: "Pagato", icon: CircleCheck },
  { value: "in attesa", label: "In attesa", icon: CircleDashed },
  { value: "rimborsato", label: "Rimborsato", icon: RotateCcw },
  { value: "fallito", label: "Fallito", icon: CircleX },
];

const methodOptions = [
  { value: "Carta", label: "Carta" },
  { value: "Bonifico", label: "Bonifico" },
  { value: "PayPal", label: "PayPal" },
];

const helper = createDataTableColumns<Transaction>();

const columns = helper.columns([
  selectColumn<Transaction>(),
  helper.accessor("cliente", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.original.cliente}</span>
        <span className="text-caption text-muted-foreground">{row.original.email}</span>
      </div>
    ),
  }),
  helper.accessor("stato", {
    header: "Stato",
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
  helper.accessor("metodo", { header: "Metodo", filterFn: "arrIncludesSome" }),
  helper.accessor("data", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Data" />,
    cell: ({ getValue }) => <span className="text-muted-foreground">{formatShortDate(getValue())}</span>,
  }),
  helper.accessor("importo", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Importo" />,
    cell: ({ getValue }) => <span className="font-mono">{formatEuro(getValue())}</span>,
  }),
  helper.display({
    id: "azioni",
    header: () => <span className="sr-only">Azioni</span>,
    enableHiding: false,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Azioni per ${row.original.id}`} />}>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => toast(`Ricevuta di ${row.original.id} inviata`)}>Invia ricevuta</DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast(`ID ${row.original.id} copiato`)}>Copia ID</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => toast.success(`${row.original.id} rimborsato`)}>
            Rimborsa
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
      searchPlaceholder="Cerca cliente, email o ID…"
      emptyMessage="Nessuna transazione con questi filtri."
      virtual={virtual}
      toolbar={(table) => (
        <>
          <DataTableFacetFilter column={table.getColumn("stato")} title="Stato" options={statusOptions} />
          <DataTableFacetFilter column={table.getColumn("metodo")} title="Metodo" options={methodOptions} />
        </>
      )}
      bulkActions={(rows, clear) => (
        <>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              toast.success(`${rows.length} transazioni esportate in CSV`);
              clear();
            }}
          >
            Esporta
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              toast(`${rows.length} ricevute inviate`);
              clear();
            }}
          >
            Invia ricevute
          </Button>
        </>
      )}
    />
  );
}
