"use client";

import { useState, type ReactNode } from "react";
import { AccountSwitcher } from "@/registry/fenix-ui/blocks/account-switcher";
import { BalanceCard } from "@/registry/fenix-ui/blocks/balance-card";
import { Budget } from "@/registry/fenix-ui/blocks/budget";
import { CardControls } from "@/registry/fenix-ui/blocks/card-controls";
import { CurrencyConverter } from "@/registry/fenix-ui/blocks/currency-converter";
import { accounts, type Account } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { InvoiceEditor } from "@/registry/fenix-ui/blocks/invoice-editor";
import { Portfolio } from "@/registry/fenix-ui/blocks/portfolio";
import { SendMoney } from "@/registry/fenix-ui/blocks/send-money";
import { SpendingCategories } from "@/registry/fenix-ui/blocks/spending-categories";
import { Ticker } from "@/registry/fenix-ui/blocks/ticker";
import { TransactionList } from "@/registry/fenix-ui/blocks/transaction-list";
import { BlockFrame } from "@/components/showcase/blocks-frame";

function Pad({ children, width = "max-w-content" }: { children: ReactNode; width?: string }) {
  return <div className={`mx-auto ${width} px-[var(--fenix-gutter)] py-10`}>{children}</div>;
}

function Resettable({ name, title, render }: { name: string; title: string; render: (key: number) => ReactNode }) {
  const [key, setKey] = useState(0);
  return (
    <BlockFrame name={name} title={title} onReset={() => setKey((value) => value + 1)}>
      {render(key)}
    </BlockFrame>
  );
}

export function SectorFintech() {
  const [accountId, setAccountId] = useState("a1");
  const account = accounts.find((item) => item.id === accountId) ?? (accounts[0] as Account);

  return (
    <div>
      <BlockFrame name="ticker" title="Ticker quotazioni">
        <div className="py-10">
          <Ticker />
        </div>
      </BlockFrame>
      <BlockFrame name="account-switcher" title="Cambio conto">
        <Pad width="max-w-sm">
          <AccountSwitcher value={accountId} onValueChange={setAccountId} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="balance-card" title="Saldo">
        <Pad width="max-w-md">
          <BalanceCard key={account.id} account={account} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="transaction-list" title="Movimenti">
        <Pad width="max-w-2xl">
          <TransactionList />
        </Pad>
      </BlockFrame>
      <BlockFrame name="spending-categories" title="Spese per categoria">
        <Pad width="max-w-3xl">
          <SpendingCategories />
        </Pad>
      </BlockFrame>
      <Resettable name="budget" title="Budget" render={(key) => <Pad width="max-w-2xl"><Budget key={key} /></Pad>} />
      <Resettable name="card-controls" title="Gestione carta" render={(key) => <Pad><CardControls key={key} /></Pad>} />
      <Resettable name="send-money" title="Invia denaro" render={(key) => <Pad><SendMoney key={key} /></Pad>} />
      <BlockFrame name="currency-converter" title="Cambio valuta">
        <Pad width="max-w-md">
          <CurrencyConverter />
        </Pad>
      </BlockFrame>
      <BlockFrame name="portfolio" title="Portafoglio">
        <Pad>
          <Portfolio />
        </Pad>
      </BlockFrame>
      <Resettable name="invoice-editor" title="Editor fattura" render={(key) => <Pad><InvoiceEditor key={key} /></Pad>} />
    </div>
  );
}
