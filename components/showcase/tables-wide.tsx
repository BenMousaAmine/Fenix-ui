"use client";

import { useMemo, useState } from "react";
import type { Column } from "@tanstack/react-table";
import { MoreHorizontal, RotateCcw, Star } from "lucide-react";
import { euroRound, generateEmployees, shortDate, type Employee, type EmployeeStatus } from "@/components/showcase/tables-demo-data";
import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, selectColumn, type DataTableFeatures } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { toast } from "@/registry/fenix-ui/ui/toast";
import type { TableDensity } from "@/registry/fenix-ui/ui/table";

const statusStyle: Record<EmployeeStatus, { variant: "success" | "soft" | "warning" | "danger"; label: string }> = {
  attivo: { variant: "success", label: "In ufficio" },
  remoto: { variant: "soft", label: "Da remoto" },
  ferie: { variant: "warning", label: "In ferie" },
  "in uscita": { variant: "danger", label: "In uscita" },
};

const teamOptions = ["Design", "Prodotto", "Piattaforma", "Dati", "Vendite", "Supporto", "Marketing", "Persone"].map((value) => ({ value, label: value }));

const date = (iso: string) => shortDate.format(new Date(iso));

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

const helper = createDataTableColumns<Employee>();

function sortable(title: string) {
  return function SortableHeader<TValue>({ column }: { column: Column<DataTableFeatures, Employee, TValue> }) {
    return <DataTableColumnHeader column={column} title={title} />;
  };
}

const columns = helper.columns([
  selectColumn<Employee>(),
  helper.accessor("name", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Persona" />,
    meta: { label: "Persona", card: "title" },
    size: 240,
    minSize: 160,
    cell: ({ row }) => (
      <div className="flex min-w-0 items-center gap-2.5">
        <Avatar size="sm">
          <AvatarFallback>{initials(row.original.name)}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium">{row.original.name}</span>
          <span className="truncate text-caption text-muted-foreground">{row.original.email}</span>
        </div>
      </div>
    ),
  }),
  helper.accessor("role", { header: "Ruolo", meta: { label: "Ruolo" }, size: 180 }),
  helper.accessor("team", { header: "Team", meta: { label: "Team" }, size: 130, filterFn: "arrIncludesSome" }),
  helper.accessor("office", { header: "Sede", meta: { label: "Sede" }, size: 120 }),
  helper.accessor("status", {
    header: "Stato",
    meta: { label: "Stato" },
    size: 130,
    cell: ({ getValue }) => {
      const style = statusStyle[getValue()];
      return (
        <Badge variant={style.variant} size="sm" dot>
          {style.label}
        </Badge>
      );
    },
  }),
  helper.accessor("contract", { header: "Contratto", meta: { label: "Contratto" }, size: 150 }),
  helper.accessor("level", { header: sortable("Livello"), meta: { label: "Livello" }, size: 100 }),
  helper.accessor("manager", { header: "Responsabile", meta: { label: "Responsabile" }, size: 170 }),
  helper.accessor("hired", { header: sortable("Assunzione"), meta: { label: "Assunzione" }, size: 140, cell: ({ getValue }) => date(getValue()) }),
  helper.accessor("years", { header: sortable("Anzianità"), meta: { label: "Anzianità", align: "end" }, size: 120, cell: ({ getValue }) => `${getValue()} anni` }),
  helper.accessor("salary", { header: sortable("RAL"), meta: { label: "RAL", align: "end" }, size: 130, cell: ({ getValue }) => euroRound.format(getValue()) }),
  helper.accessor("bonus", { header: sortable("Bonus"), meta: { label: "Bonus", align: "end" }, size: 100, cell: ({ getValue }) => `${getValue()}%` }),
  helper.accessor("hours", { header: sortable("Ore mese"), meta: { label: "Ore mese", align: "end" }, size: 120 }),
  helper.accessor("overtime", { header: sortable("Straordinari"), meta: { label: "Straordinari", align: "end" }, size: 140, cell: ({ getValue }) => `${getValue()} h` }),
  helper.accessor("vacation", { header: sortable("Ferie residue"), meta: { label: "Ferie residue", align: "end" }, size: 150, cell: ({ getValue }) => `${getValue()} gg` }),
  helper.accessor("rating", {
    header: sortable("Valutazione"),
    meta: { label: "Valutazione" },
    size: 140,
    cell: ({ getValue }) => (
      <span className="inline-flex items-center gap-1">
        <Star className="size-3.5 fill-fenix-amber-9 text-fenix-amber-9" aria-hidden="true" />
        {getValue().toLocaleString("it-IT", { minimumFractionDigits: 1 })}
      </span>
    ),
  }),
  helper.accessor("projects", { header: sortable("Progetti"), meta: { label: "Progetti", align: "end" }, size: 110 }),
  helper.accessor("onboarding", {
    header: sortable("Onboarding"),
    meta: { label: "Onboarding" },
    size: 160,
    cell: ({ getValue }) => (
      <span className="flex items-center gap-2">
        <span className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
          <span className="block h-full rounded-full bg-primary" style={{ width: `${getValue()}%` }} />
        </span>
        <span className="text-caption text-muted-foreground">{getValue()}%</span>
      </span>
    ),
  }),
  helper.accessor("lastReview", { header: sortable("Ultima revisione"), meta: { label: "Ultima revisione" }, size: 160, cell: ({ getValue }) => date(getValue()) }),
  helper.accessor("nextReview", { header: sortable("Prossima revisione"), meta: { label: "Prossima revisione" }, size: 170, cell: ({ getValue }) => date(getValue()) }),
  helper.accessor("extension", { header: "Interno", meta: { label: "Interno" }, size: 100 }),
  helper.accessor("language", { header: "Lingue", meta: { label: "Lingue" }, size: 170 }),
  helper.accessor("laptop", { header: "Computer", meta: { label: "Computer" }, size: 150 }),
  helper.accessor("costCenter", { header: "Centro di costo", meta: { label: "Centro di costo" }, size: 160, cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.accessor("badge", { header: "Badge", meta: { label: "Badge" }, size: 110, cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.accessor("id", { header: "Matricola", meta: { label: "Matricola" }, size: 120, cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.display({
    id: "actions",
    header: () => <span className="sr-only">Azioni</span>,
    enableHiding: false,
    enableResizing: false,
    size: 56,
    meta: { card: "actions" },
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Azioni per ${row.original.name}`} />}>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => toast(`Profilo di ${row.original.name} aperto`)}>Apri il profilo</DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast(`Revisione con ${row.original.name} pianificata`)}>Pianifica revisione</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  }),
]);

export function TablesWide() {
  const data = useMemo(() => generateEmployees(86), []);
  const [density, setDensity] = useState<TableDensity>("normal");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-footnote text-muted-foreground">
        <span>28 colonne · 86 persone</span>
        <span>Prima e ultima colonna fisse</span>
        <span>Intestazione fissa</span>
        <span>Trascina i bordi delle colonne o usa le frecce sul bordo</span>
      </div>
      <DataTable
        columns={columns}
        data={data}
        getRowId={(row) => row.id}
        label="Persone dell'azienda"
        pinned={{ start: ["select", "name"], end: ["actions"] }}
        resizable
        maxHeight={560}
        density={density}
        pagination="numbers"
        pageSize={20}
        searchPlaceholder="Cerca persona, ruolo o sede…"
        toolbar={(table) => (
          <>
            <DataTableFacetFilter column={table.getColumn("team")} title="Team" options={teamOptions} />
            <SegmentedControl aria-label="Densità" size="sm" value={density} onValueChange={setDensity}>
              <SegmentedControlItem value="compact">Compatta</SegmentedControlItem>
              <SegmentedControlItem value="normal">Normale</SegmentedControlItem>
            </SegmentedControl>
            <Button variant="ghost" size="sm" onClick={() => table.resetColumnSizing()}>
              <RotateCcw />
              Larghezze originali
            </Button>
          </>
        )}
        bulkActions={(rows, clear) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              toast.success(`${rows.length} persone esportate`);
              clear();
            }}
          >
            Esporta
          </Button>
        )}
      />
    </div>
  );
}
