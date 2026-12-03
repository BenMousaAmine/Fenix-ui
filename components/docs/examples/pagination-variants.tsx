"use client";

import { useState } from "react";
import { PaginationPages } from "@/registry/fenix-ui/ui/pagination";

export default function PaginationVariants() {
  const [page, setPage] = useState(3);
  return (
    <div className="flex w-full flex-col gap-6">
      <PaginationPages variant="simple" page={page} pageCount={12} onPageChange={setPage} />
      <PaginationPages variant="compact" size="sm" page={page} pageCount={12} onPageChange={setPage} />
    </div>
  );
}
