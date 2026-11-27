"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDownLeft, ArrowUpRight, MoreHorizontal, Repeat } from "lucide-react";
import { AccountSwitcher } from "@/registry/fenix-ui/blocks/account-switcher";
import { BalanceCard } from "@/registry/fenix-ui/blocks/balance-card";
import { Budget } from "@/registry/fenix-ui/blocks/budget";
import { accounts, type Account } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { SpendingCategories } from "@/registry/fenix-ui/blocks/spending-categories";
import { TransactionList } from "@/registry/fenix-ui/blocks/transaction-list";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function BancaConto() {
  const [accountId, setAccountId] = useState("a1");
  const router = useRouter();
  const to = useTemplateHref();
  const account = accounts.find((item) => item.id === accountId) ?? (accounts[0] as Account);
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,24rem)_1fr]">
      <div className="flex flex-col gap-4">
        <AccountSwitcher value={accountId} onValueChange={setAccountId} />
        <BalanceCard
          key={account.id}
          account={account}
          actions={[
            { label: "Invia", icon: ArrowUpRight, onClick: () => router.push(to("/pagamenti")) },
            { label: "Ricevi", icon: ArrowDownLeft },
            { label: "Cambia", icon: Repeat, onClick: () => router.push(to("/pagamenti")) },
            { label: "Altro", icon: MoreHorizontal },
          ]}
        />
        <Budget />
      </div>
      <div className="flex min-w-0 flex-col gap-6">
        <SpendingCategories />
        <TransactionList />
      </div>
    </div>
  );
}
