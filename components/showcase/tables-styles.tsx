"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { orderColumns, orderStatusOptions } from "@/components/showcase/tables-orders";
import { euro, generateOrders, integer } from "@/components/showcase/tables-demo-data";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { DataTable, DataTableFacetFilter } from "@/registry/fenix-ui/ui/data-table";
import { PaginationPages } from "@/registry/fenix-ui/ui/pagination";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, type TableDensity, type TableVariant } from "@/registry/fenix-ui/ui/table";

const inventory = [
  { sku: "GI-149", name: "Giacca impermeabile", category: "Capispalla", stock: 42, price: 149, state: "Disponibile" },
  { sku: "MA-089", name: "Maglione in lana merino", category: "Maglieria", stock: 8, price: 89, state: "Ultimi pezzi" },
  { sku: "SN-129", name: "Sneaker in pelle", category: "Scarpe", stock: 0, price: 129, state: "Esaurito" },
  { sku: "ZA-079", name: "Zaino da città", category: "Accessori", stock: 115, price: 79, state: "Disponibile" },
  { sku: "BO-024", name: "Borraccia termica", category: "Accessori", stock: 260, price: 24, state: "Disponibile" },
  { sku: "PA-069", name: "Pantaloni chino", category: "Pantaloni", stock: 14, price: 69, state: "Ultimi pezzi" },
] as const;

const stateTone = { Disponibile: "success", "Ultimi pezzi": "warning", Esaurito: "danger" } as const;

const variants: Array<{ value: TableVariant; label: string }> = [
  { value: "lines", label: "Righe" },
  { value: "striped", label: "Alterne" },
  { value: "grid", label: "Griglia" },
  { value: "plain", label: "Senza bordi" },
];

const densities: Array<{ value: TableDensity; label: string }> = [
  { value: "compact", label: "Compatta" },
  { value: "normal", label: "Normale" },
  { value: "comfortable", label: "Ariosa" },
];

function Control({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

function Snippet({ children }: { children: ReactNode }) {
  return <code className="block overflow-x-auto whitespace-nowrap rounded-xl bg-muted/60 px-3 py-2 font-mono text-caption text-muted-foreground">{children}</code>;
}

export function TablesStyles() {
  const [variant, setVariant] = useState<TableVariant>("lines");
  const [density, setDensity] = useState<TableDensity>("normal");
  const props = [variant !== "lines" && `variant="${variant}"`, density !== "normal" && `density="${density}"`].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-4">
        <Control label="variant">
          <SegmentedControl aria-label="Stile della tabella" size="sm" value={variant} onValueChange={setVariant}>
            {variants.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Control>
        <Control label="density">
          <SegmentedControl aria-label="Densità della tabella" size="sm" value={density} onValueChange={setDensity}>
            {densities.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Control>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <Table variant={variant} density={density} aria-label="Magazzino">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Prodotto</TableHead>
              <TableHead>Codice</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Stato</TableHead>
              <TableHead className="text-right">Scorte</TableHead>
              <TableHead className="text-right">Prezzo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.sku}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="font-mono text-footnote text-muted-foreground">{item.sku}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>
                  <Badge variant={stateTone[item.state]} size="sm" dot>
                    {item.state}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{integer.format(item.stock)}</TableCell>
                <TableCell className="text-right">{euro.format(item.price)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Snippet>{`<Table${props ? ` ${props}` : ""}>`}</Snippet>
    </div>
  );
}

const paginationStyles = [
  { value: "classic", label: "Classica" },
  { value: "numbers", label: "Numeri" },
  { value: "simple", label: "Semplice" },
  { value: "load-more", label: "Carica altri" },
] as const;

type PaginationStyle = (typeof paginationStyles)[number]["value"];

export function TablesPagination() {
  const data = useMemo(() => generateOrders(124, 3), []);
  const [numbers, setNumbers] = useState(6);
  const [simple, setSimple] = useState(2);
  const [compact, setCompact] = useState(14);
  const [style, setStyle] = useState<PaginationStyle>("numbers");

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 lg:grid-cols-2">
        {[
          { label: 'variant="numbers"', note: "Con i puntini quando le pagine sono tante. Sotto i 384 px diventa 6 / 20.", node: <PaginationPages page={numbers} pageCount={20} onPageChange={setNumbers} /> },
          { label: 'variant="simple"', note: "Per elenchi brevi o quando il totale non conta.", node: <PaginationPages variant="simple" page={simple} pageCount={8} onPageChange={setSimple} /> },
          { label: 'variant="compact"', note: "Scrivi il numero e premi Invio per saltare.", node: <PaginationPages variant="compact" page={compact} pageCount={48} onPageChange={setCompact} /> },
        ].map((item) => (
          <div key={item.label} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 first:lg:col-span-2">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-caption text-primary">{item.label}</span>
              <span className="text-footnote text-muted-foreground">{item.note}</span>
            </div>
            {item.node}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <Control label="pagination">
          <SegmentedControl aria-label="Paginazione della tabella" size="sm" value={style} onValueChange={setStyle}>
            {paginationStyles.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Control>
        <DataTable
          key={style}
          columns={orderColumns}
          data={data}
          getRowId={(row) => row.id}
          pagination={style}
          pageSize={style === "load-more" ? 6 : 8}
          searchPlaceholder="Cerca cliente o ordine…"
          toolbar={(table) => <DataTableFacetFilter column={table.getColumn("status")} title="Stato" options={orderStatusOptions} />}
        />
      </div>
    </div>
  );
}

const overview = [
  { id: "stili", title: "Stili", text: "Righe, alterne, griglia, senza bordi e tre densità" },
  { id: "paginazione", title: "Paginazione", text: "Numeri, semplice, compatta e carica altri" },
  { id: "server", title: "Lato server", text: "Pagine, ricerca e ordinamento con righe scheletro" },
  { id: "larga", title: "Super larga", text: "28 colonne, colonne fisse e larghezze trascinabili" },
  { id: "responsive", title: "Responsive", text: "Colonne per priorità, poi card su mobile" },
  { id: "dettagli", title: "Dettagli e totali", text: "Righe espandibili e riga dei totali" },
  { id: "virtuale", title: "10.000 righe", text: "Virtualizzata, filtri su tutte le righe" },
];

export function TablesOverview() {
  const data = useMemo(() => generateOrders(64, 7), []);
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {overview.map((item) => (
          <li key={item.id}>
            <Link
              href={`/componenti/tabelle#${item.id}`}
              className="group flex h-full flex-col gap-1 rounded-2xl border border-border bg-card p-4 outline-none transition-colors duration-150 hover:border-fenix-blue-7 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="flex items-center justify-between gap-2 text-body-sm font-medium">
                {item.title}
                <ArrowRight className="size-4 text-muted-foreground transition-transform duration-[var(--fenix-duration-snappy)] ease-spring group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none" aria-hidden="true" />
              </span>
              <span className="text-footnote text-muted-foreground">{item.text}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/componenti/tabelle"
            className="flex h-full items-center justify-center gap-2 rounded-2xl bg-primary p-4 text-body-sm font-medium text-primary-foreground outline-none transition-colors duration-150 hover:bg-fenix-blue-10 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Tutte le tabelle
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </li>
      </ul>
      <DataTable
        columns={orderColumns}
        data={data}
        getRowId={(row) => row.id}
        pagination="numbers"
        pageSize={6}
        mobile="cards"
        searchPlaceholder="Cerca cliente o ordine…"
        toolbar={(table) => <DataTableFacetFilter column={table.getColumn("status")} title="Stato" options={orderStatusOptions} />}
      />
    </div>
  );
}
