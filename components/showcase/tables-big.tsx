"use client";

import { useMemo } from "react";
import { generateTransactions } from "@/components/showcase/demo-data";
import { TransactionsTable } from "@/components/showcase/transactions-table";

export function UiBigTable() {
  const data = useMemo(() => generateTransactions(10_000, 42), []);
  return <TransactionsTable data={data} virtual={{ height: 440 }} />;
}
