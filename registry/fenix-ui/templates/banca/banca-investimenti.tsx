"use client";

import { Portfolio } from "@/registry/fenix-ui/blocks/portfolio";
import { Ticker } from "@/registry/fenix-ui/blocks/ticker";

export default function BancaInvestimenti() {
  return (
    <div className="flex flex-col gap-6">
      <Ticker className="-mx-4 md:-mx-8" />
      <Portfolio />
    </div>
  );
}
