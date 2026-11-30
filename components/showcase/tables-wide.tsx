"use client";

import { useMemo, useState } from "react";
import type { Column } from "@tanstack/react-table";
import { MoreHorizontal, RotateCcw, Star } from "lucide-react";
import { currencyRound, generateEmployees, shortDate, type Employee, type EmployeeStatus } from "@/components/showcase/tables-demo-data";
import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, selectColumn, type DataTableFeatures } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { toast } from "@/registry/fenix-ui/ui/toast";
import type { TableDensity } from "@/registry/fenix-ui/ui/table";

const statusStyle: Record<EmployeeStatus, { variant: "success" | "soft" | "warning" | "danger"; label: string }> = {
  active: { variant: "success", label: "In office" },
  remote: { variant: "soft", label: "Remote" },
  "on leave": { variant: "warning", label: "On leave" },
  leaving: { variant: "danger", label: "Leaving" },
};

const teamOptions = ["Design", "Product", "Platform", "Data", "Sales", "Support", "Marketing", "People"].map((value) => ({ value, label: value }));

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
    header: ({ column }) => <DataTableColumnHeader column={column} title="Person" />,
    meta: { label: "Person", card: "title" },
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
  helper.accessor("role", { header: "Role", meta: { label: "Role" }, size: 180 }),
  helper.accessor("team", { header: "Team", meta: { label: "Team" }, size: 130, filterFn: "arrIncludesSome" }),
  helper.accessor("office", { header: "Office", meta: { label: "Office" }, size: 120 }),
  helper.accessor("status", {
    header: "Status",
    meta: { label: "Status" },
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
  helper.accessor("contract", { header: "Contract", meta: { label: "Contract" }, size: 150 }),
  helper.accessor("level", { header: sortable("Level"), meta: { label: "Level" }, size: 100 }),
  helper.accessor("manager", { header: "Manager", meta: { label: "Manager" }, size: 170 }),
  helper.accessor("hired", { header: sortable("Hired"), meta: { label: "Hired" }, size: 140, cell: ({ getValue }) => date(getValue()) }),
  helper.accessor("years", { header: sortable("Tenure"), meta: { label: "Tenure", align: "end" }, size: 120, cell: ({ getValue }) => `${getValue()} ${getValue() === 1 ? "year" : "years"}` }),
  helper.accessor("salary", { header: sortable("Salary"), meta: { label: "Salary", align: "end" }, size: 130, cell: ({ getValue }) => currencyRound.format(getValue()) }),
  helper.accessor("bonus", { header: sortable("Bonus"), meta: { label: "Bonus", align: "end" }, size: 100, cell: ({ getValue }) => `${getValue()}%` }),
  helper.accessor("hours", { header: sortable("Monthly hours"), meta: { label: "Monthly hours", align: "end" }, size: 120 }),
  helper.accessor("overtime", { header: sortable("Overtime"), meta: { label: "Overtime", align: "end" }, size: 140, cell: ({ getValue }) => `${getValue()} h` }),
  helper.accessor("vacation", { header: sortable("Vacation left"), meta: { label: "Vacation left", align: "end" }, size: 150, cell: ({ getValue }) => `${getValue()} d` }),
  helper.accessor("rating", {
    header: sortable("Rating"),
    meta: { label: "Rating" },
    size: 140,
    cell: ({ getValue }) => (
      <span className="inline-flex items-center gap-1">
        <Star className="size-3.5 fill-fenix-amber-9 text-fenix-amber-9" aria-hidden="true" />
        {getValue().toLocaleString("en-US", { minimumFractionDigits: 1 })}
      </span>
    ),
  }),
  helper.accessor("projects", { header: sortable("Projects"), meta: { label: "Projects", align: "end" }, size: 110 }),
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
  helper.accessor("lastReview", { header: sortable("Last review"), meta: { label: "Last review" }, size: 160, cell: ({ getValue }) => date(getValue()) }),
  helper.accessor("nextReview", { header: sortable("Next review"), meta: { label: "Next review" }, size: 170, cell: ({ getValue }) => date(getValue()) }),
  helper.accessor("extension", { header: "Extension", meta: { label: "Extension" }, size: 100 }),
  helper.accessor("language", { header: "Languages", meta: { label: "Languages" }, size: 170 }),
  helper.accessor("laptop", { header: "Computer", meta: { label: "Computer" }, size: 150 }),
  helper.accessor("costCenter", { header: "Cost center", meta: { label: "Cost center" }, size: 160, cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.accessor("badge", { header: "Badge", meta: { label: "Badge" }, size: 110, cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.accessor("id", { header: "Employee ID", meta: { label: "Employee ID" }, size: 120, cell: ({ getValue }) => <span className="font-mono text-footnote">{getValue()}</span> }),
  helper.display({
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableHiding: false,
    enableResizing: false,
    size: 56,
    meta: { card: "actions" },
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.original.name}`} />}>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => toast(`${row.original.name}'s profile opened`)}>Open profile</DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast(`Review with ${row.original.name} scheduled`)}>Schedule review</DropdownMenuItem>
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
        <span>28 columns · 86 people</span>
        <span>First and last columns pinned</span>
        <span>Sticky header</span>
        <span>Drag the column edges or use the arrow keys on an edge</span>
      </div>
      <DataTable
        columns={columns}
        data={data}
        getRowId={(row) => row.id}
        label="Company people"
        pinned={{ start: ["select", "name"], end: ["actions"] }}
        resizable
        maxHeight={560}
        density={density}
        pagination="numbers"
        pageSize={20}
        searchPlaceholder="Search person, role or office…"
        toolbar={(table) => (
          <>
            <DataTableFacetFilter column={table.getColumn("team")} title="Team" options={teamOptions} />
            <SegmentedControl aria-label="Density" size="sm" value={density} onValueChange={setDensity}>
              <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
              <SegmentedControlItem value="normal">Normal</SegmentedControlItem>
            </SegmentedControl>
            <Button variant="ghost" size="sm" onClick={() => table.resetColumnSizing()}>
              <RotateCcw />
              Reset widths
            </Button>
          </>
        )}
        bulkActions={(rows, clear) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              toast.success(`${rows.length} people exported`);
              clear();
            }}
          >
            Export
          </Button>
        )}
      />
    </div>
  );
}
