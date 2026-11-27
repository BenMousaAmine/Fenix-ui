"use client";

import { useMemo, useState } from "react";
import { CircleCheck, CircleDashed, CircleSlash, Clock, Download, MoreHorizontal, Plus, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { euro, generateCustomers, hueOf, initials, shortDate, type Customer, type CustomerStatus } from "@/registry/fenix-ui/blocks/app-demo-data";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, selectColumn } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { toast } from "@/registry/fenix-ui/ui/toast";

const statusStyle: Record<CustomerStatus, { label: string; variant: "success" | "soft" | "warning" | "secondary" }> = {
  attivo: { label: "Attivo", variant: "success" },
  prova: { label: "In prova", variant: "soft" },
  scaduto: { label: "Pagamento scaduto", variant: "warning" },
  disdetto: { label: "Disdetto", variant: "secondary" },
};

const statusOptions = [
  { value: "attivo", label: "Attivo", icon: CircleCheck },
  { value: "prova", label: "In prova", icon: CircleDashed },
  { value: "scaduto", label: "Pagamento scaduto", icon: Clock },
  { value: "disdetto", label: "Disdetto", icon: CircleSlash },
];

const planOptions = [
  { value: "Free", label: "Free" },
  { value: "Pro", label: "Pro" },
  { value: "Business", label: "Business" },
];

const helper = createDataTableColumns<Customer>();

const columns = helper.columns([
  selectColumn<Customer>(),
  helper.accessor("company", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente" />,
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg text-caption font-medium text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(row.original.company)})` }}>
          {initials(row.original.company)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate font-medium">{row.original.company}</span>
          <span className="truncate text-caption text-muted-foreground">{row.original.email}</span>
        </span>
      </div>
    ),
  }),
  helper.accessor("status", {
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
  helper.accessor("plan", { header: "Piano", filterFn: "arrIncludesSome" }),
  helper.accessor("mrr", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Ricavo mensile" />,
    cell: ({ getValue }) => <span className="tabular-nums">{euro(getValue())}</span>,
  }),
  helper.accessor("seats", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Posti" />,
    cell: ({ getValue }) => <span className="tabular-nums">{getValue()}</span>,
  }),
  helper.accessor("createdAt", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente dal" />,
    cell: ({ getValue }) => <span className="text-muted-foreground">{shortDate(getValue())}</span>,
  }),
  helper.display({
    id: "azioni",
    header: () => <span className="sr-only">Azioni</span>,
    enableHiding: false,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Azioni per ${row.original.company}`} />}>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => toast(`Apro ${row.original.company}`)}>Apri scheda</DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast(`Email copiata: ${row.original.email}`)}>Copia email</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => toast.success(`${row.original.company} archiviato`)}>
            Archivia
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  }),
]);

type View = { id: string; label: string; filter: (customer: Customer) => boolean };

const views: ReadonlyArray<View> = [
  { id: "tutti", label: "Tutti", filter: () => true },
  { id: "attivi", label: "Attivi", filter: (customer) => customer.status === "attivo" },
  { id: "prova", label: "In prova", filter: (customer) => customer.status === "prova" },
  { id: "rischio", label: "A rischio", filter: (customer) => customer.status === "scaduto" || customer.status === "disdetto" },
];

type ResourceListProps = {
  title?: string;
  description?: string;
  data?: ReadonlyArray<Customer>;
  className?: string;
};

function ResourceList({ title = "Clienti", description = "Tutti i clienti del workspace, con piano e ricavo.", data, className }: ResourceListProps) {
  const rows = useMemo(() => [...(data ?? generateCustomers(64))], [data]);
  const [view, setView] = useState("tutti");
  const active = views.find((item) => item.id === view) ?? views[0];
  const visible = useMemo(() => rows.filter(active?.filter ?? (() => true)), [rows, active]);

  return (
    <div data-slot="resource-list" className={cn("flex flex-col", className)}>
      <AppPageHeader
        title={title}
        description={description}
        actions={
          <>
            <Button variant="outline">
              <Upload />
              Importa
            </Button>
            <Button>
              <Plus />
              Nuovo cliente
            </Button>
          </>
        }
        tabs={views.map((item) => ({ label: item.label, href: item.id, count: rows.filter(item.filter).length }))}
        activeTab={view}
        renderLink={(href, children, props) => (
          <button type="button" onClick={() => setView(href)} {...props}>
            {children}
          </button>
        )}
      />
      <div className="p-4 md:p-6">
        <DataTable
          key={view}
          columns={columns}
          data={visible}
          getRowId={(row) => row.id}
          searchPlaceholder="Cerca per nome, azienda o email…"
          emptyMessage="Nessun cliente in questa vista."
          toolbar={(table) => (
            <>
              <DataTableFacetFilter column={table.getColumn("status")} title="Stato" options={statusOptions} />
              <DataTableFacetFilter column={table.getColumn("plan")} title="Piano" options={planOptions} />
            </>
          )}
          bulkActions={(selected, clear) => (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  toast.success(`${selected.length} clienti esportati`);
                  clear();
                }}
              >
                <Download />
                Esporta
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  toast(`${selected.length} clienti assegnati a te`);
                  clear();
                }}
              >
                Assegna a me
              </Button>
            </>
          )}
        />
      </div>
    </div>
  );
}

export { ResourceList };
