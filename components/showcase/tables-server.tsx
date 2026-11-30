"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { orderColumns } from "@/components/showcase/tables-orders";
import { generateOrders, type Order } from "@/components/showcase/tables-demo-data";
import { DataTable, type DataTableQuery } from "@/registry/fenix-ui/ui/data-table";

type Result = { rows: Array<Order>; count: number; loading: boolean; request: string; time: number | null };

function toRequest(query: DataTableQuery): string {
  const params = new URLSearchParams({ page: String(query.pageIndex + 1), size: String(query.pageSize) });
  const sort = query.sorting[0];
  if (sort) params.set("sort", `${sort.desc ? "-" : ""}${sort.id}`);
  if (query.search) params.set("q", query.search);
  return `GET /api/orders?${params.toString()}`;
}

function runQuery(all: ReadonlyArray<Order>, query: DataTableQuery): { rows: Array<Order>; count: number } {
  const needle = query.search.trim().toLowerCase();
  const filtered = needle ? all.filter((order) => `${order.customer} ${order.email} ${order.id}`.toLowerCase().includes(needle)) : [...all];
  const sort = query.sorting[0];
  if (sort) {
    const key = sort.id as keyof Order;
    filtered.sort((a, b) => {
      const left = a[key];
      const right = b[key];
      const result = typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right), "en");
      return sort.desc ? -result : result;
    });
  }
  const start = query.pageIndex * query.pageSize;
  return { rows: filtered.slice(start, start + query.pageSize), count: filtered.length };
}

export function TablesServer() {
  const all = useMemo(() => generateOrders(1_284, 5), []);
  const [result, setResult] = useState<Result>({ rows: [], count: all.length, loading: true, request: "GET /api/orders?page=1&size=10", time: null });
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onQueryChange = useCallback(
    (query: DataTableQuery) => {
      const request = toRequest(query);
      const latency = 380 + ((query.pageIndex * 97 + query.search.length * 31) % 260);
      setResult((current) => ({ ...current, loading: true, request, time: null }));
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        const page = runQuery(all, query);
        setResult({ rows: page.rows, count: page.count, loading: false, request, time: latency });
      }, latency);
    },
    [all],
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        columns={orderColumns}
        data={result.rows}
        getRowId={(row) => row.id}
        pagination="numbers"
        searchPlaceholder="Search on the server…"
        server={{ rowCount: result.count, loading: result.loading, onQueryChange }}
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-fenix-gray-12 px-3 py-2 font-mono text-caption text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12" aria-live="polite">
        <span className="truncate">{result.request}</span>
        <span className="ml-auto shrink-0 text-white/60">{result.loading ? "waiting…" : `200 · ${result.time} ms · ${result.count} results`}</span>
      </div>
    </div>
  );
}
