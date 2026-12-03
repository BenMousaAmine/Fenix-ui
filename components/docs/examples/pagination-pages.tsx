"use client";

import { useState } from "react";
import { PaginationPages } from "@/registry/fenix-ui/ui/pagination";

export default function PaginationPagesDemo() {
  const [page, setPage] = useState(6);
  return <PaginationPages page={page} pageCount={24} onPageChange={setPage} />;
}
