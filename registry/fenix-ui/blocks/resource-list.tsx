"use client";

import { useMemo, useState } from "react";
import { CircleCheck, CircleDashed, CircleSlash, Clock, Download, MoreHorizontal, Plus, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { money, generateCustomers, hueOf, initials, shortDate, type Customer, type CustomerStatus } from "@/registry/fenix-ui/blocks/app-demo-data";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { createDataTableColumns, DataTable, DataTableColumnHeader, DataTableFacetFilter, selectColumn } from "@/registry/fenix-ui/ui/data-table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { toast } from "@/registry/fenix-ui/ui/toast";

const statusStyle: Record<CustomerStatus, { label: string; variant: "success" | "soft" | "warning" | "secondary" }> = {
  active: { label: "Active", variant: "success" },
  trial: { label: "Trial", variant: "soft" },
  overdue: { label: "Past due", variant: "warning" },
  canceled: { label: "Canceled", variant: "secondary" },
};

const statusOptions = [
  { value: "active", label: "Active", icon: CircleCheck },
  { value: "trial", label: "Trial", icon: CircleDashed },
  { value: "overdue", label: "Past due", icon: Clock },
  { value: "canceled", label: "Canceled", icon: CircleSlash },
];

const planOptions = [
  { value: "Free", label: "Free" },
  { value: "Pro", label: "Pro" },
  { value: "Business", label: "Business" },
];

const helper = createDataTableColumns<Customer>();

type CustomerActions = {
  onOpen?: (customer: Customer) => void;
  onArchive?: (customer: Customer) => void;
};

async function copyEmail(email: string) {
  try {
    await navigator.clipboard.writeText(email);
    toast.success("Email copied");
  } catch {
    toast.error("Email not copied");
  }
}

function CustomerMenu({ customer, onOpen, onArchive }: CustomerActions & { customer: Customer }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${customer.company}`} />}>
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {onOpen && <DropdownMenuItem onClick={() => onOpen(customer)}>Open details</DropdownMenuItem>}
        <DropdownMenuItem onClick={() => void copyEmail(customer.email)}>Copy email</DropdownMenuItem>
        {onArchive && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => onArchive(customer)}>
              Archive
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const dataColumns = helper.columns([
  helper.accessor("company", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" />,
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
  helper.accessor("plan", { header: "Plan", filterFn: "arrIncludesSome" }),
  helper.accessor("mrr", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Monthly revenue" />,
    cell: ({ getValue }) => <span className="tabular-nums">{money(getValue())}</span>,
  }),
  helper.accessor("seats", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Seats" />,
    cell: ({ getValue }) => <span className="tabular-nums">{getValue()}</span>,
  }),
  helper.accessor("createdAt", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Customer since" />,
    cell: ({ getValue }) => <span className="text-muted-foreground">{shortDate(getValue())}</span>,
  }),
]);

function createColumns(selectable: boolean, actions: CustomerActions) {
  const menu = helper.display({
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableHiding: false,
    cell: ({ row }) => <CustomerMenu customer={row.original} {...actions} />,
  });
  return selectable ? [selectColumn<Customer>(), ...dataColumns, menu] : [...dataColumns, menu];
}

type View = { id: string; label: string; filter: (customer: Customer) => boolean };

const views: ReadonlyArray<View> = [
  { id: "all", label: "All", filter: () => true },
  { id: "active", label: "Active", filter: (customer) => customer.status === "active" },
  { id: "trial", label: "Trial", filter: (customer) => customer.status === "trial" },
  { id: "at-risk", label: "At risk", filter: (customer) => customer.status === "overdue" || customer.status === "canceled" },
];

type ResourceListProps = {
  title?: string;
  description?: string;
  data?: ReadonlyArray<Customer>;
  onImport?: () => void;
  onCreate?: () => void;
  onExport?: (customers: ReadonlyArray<Customer>) => void;
  onAssign?: (customers: ReadonlyArray<Customer>) => void;
  className?: string;
} & CustomerActions;

function ResourceList({ title = "Customers", description = "Every customer in the workspace, with plan and revenue.", data, onImport, onCreate, onOpen, onArchive, onExport, onAssign, className }: ResourceListProps) {
  const rows = useMemo(() => [...(data ?? generateCustomers(64))], [data]);
  const [view, setView] = useState("all");
  const selectable = Boolean(onExport || onAssign);
  const columns = useMemo(() => createColumns(selectable, { onOpen, onArchive }), [selectable, onOpen, onArchive]);
  const active = views.find((item) => item.id === view) ?? views[0];
  const visible = useMemo(() => rows.filter(active?.filter ?? (() => true)), [rows, active]);

  return (
    <div data-slot="resource-list" className={cn("flex flex-col", className)}>
      <AppPageHeader
        title={title}
        description={description}
        actions={
          <>
            {onImport && (
              <Button variant="outline" onClick={onImport}>
                <Upload />
                Import
              </Button>
            )}
            {onCreate && (
              <Button onClick={onCreate}>
                <Plus />
                New customer
              </Button>
            )}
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
          searchPlaceholder="Search by name, company or email…"
          emptyMessage="No customers in this view."
          toolbar={(table) => (
            <>
              <DataTableFacetFilter column={table.getColumn("status")} title="Status" options={statusOptions} />
              <DataTableFacetFilter column={table.getColumn("plan")} title="Plan" options={planOptions} />
            </>
          )}
          bulkActions={(selected, clear) => (
            <>
              {onExport && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onExport(selected);
                    clear();
                  }}
                >
                  <Download />
                  Export
                </Button>
              )}
              {onAssign && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onAssign(selected);
                    clear();
                  }}
                >
                  Assign to me
                </Button>
              )}
            </>
          )}
        />
      </div>
    </div>
  );
}

export { ResourceList };
