"use client";

import { useState, type ReactNode } from "react";
import { ArrowDownLeft, ArrowUpRight, Plus } from "lucide-react";
import { demoAction } from "@/components/showcase/demo-action";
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
      <BlockFrame name="ticker" title="Price ticker">
        <div className="py-10">
          <Ticker />
        </div>
      </BlockFrame>
      <BlockFrame name="account-switcher" title="Account switcher">
        <Pad width="max-w-sm">
          <AccountSwitcher value={accountId} onValueChange={setAccountId} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="balance-card" title="Balance">
        <Pad width="max-w-md">
          <BalanceCard
            key={account.id}
            account={account}
            actions={[
              { label: "Send", icon: ArrowUpRight, onClick: demoAction("Send") },
              { label: "Request", icon: ArrowDownLeft, onClick: demoAction("Request") },
              { label: "Top up", icon: Plus, onClick: demoAction("Top up") },
            ]}
          />
        </Pad>
      </BlockFrame>
      <BlockFrame name="transaction-list" title="Transactions">
        <Pad width="max-w-2xl">
          <TransactionList onSplit={demoAction("Split expense")} onReport={demoAction("Report a problem")} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="spending-categories" title="Spending by category">
        <Pad width="max-w-3xl">
          <SpendingCategories />
        </Pad>
      </BlockFrame>
      <Resettable name="budget" title="Budget" render={(key) => <Pad width="max-w-2xl"><Budget key={key} /></Pad>} />
      <Resettable name="card-controls" title="Card controls" render={(key) => <Pad><CardControls key={key} onShowPin={demoAction("Show PIN")} /></Pad>} />
      <Resettable name="send-money" title="Send money" render={(key) => <Pad><SendMoney key={key} onAddContact={demoAction("Add a contact")} /></Pad>} />
      <BlockFrame name="currency-converter" title="Currency exchange">
        <Pad width="max-w-md">
          <CurrencyConverter onExchange={demoAction("Exchange currency")} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="portfolio" title="Portfolio">
        <Pad>
          <Portfolio />
        </Pad>
      </BlockFrame>
      <Resettable name="invoice-editor" title="Invoice editor" render={(key) => <Pad><InvoiceEditor key={key} onDownload={demoAction("Download PDF")} onSend={() => new Promise((resolve) => setTimeout(resolve, 700))} /></Pad>} />
    </div>
  );
}
