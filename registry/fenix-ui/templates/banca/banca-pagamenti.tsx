"use client";

import { CurrencyConverter } from "@/registry/fenix-ui/blocks/currency-converter";
import { SendMoney } from "@/registry/fenix-ui/blocks/send-money";

export default function BancaPagamenti() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <SendMoney className="max-w-none" />
      <CurrencyConverter />
    </div>
  );
}
