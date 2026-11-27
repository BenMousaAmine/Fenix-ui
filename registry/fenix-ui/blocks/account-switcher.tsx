"use client";

import { Check, ChevronsUpDown, CreditCard, Landmark, LineChart, PiggyBank, Plus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { accounts as demo, money, type Account } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";

const kindIcon: Record<Account["kind"], LucideIcon> = { conto: Landmark, risparmio: PiggyBank, carta: CreditCard, investimenti: LineChart };

function AccountMark({ account, className }: { account: Account; className?: string }) {
  const Icon = kindIcon[account.kind];
  return (
    <span aria-hidden="true" className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl text-white", className)} style={{ background: `linear-gradient(135deg, oklch(0.62 0.17 ${account.hue}), oklch(0.48 0.17 ${account.hue + 30}))` }}>
      <Icon className="size-[50%]" />
    </span>
  );
}

type AccountSwitcherProps = {
  accounts?: ReadonlyArray<Account>;
  value: string;
  onValueChange: (id: string) => void;
  onAdd?: () => void;
  className?: string;
};

function AccountSwitcher({ accounts = demo, value, onValueChange, onAdd, className }: AccountSwitcherProps) {
  const current = accounts.find((account) => account.id === value) ?? accounts[0];
  if (!current) return null;
  const total = accounts.filter((account) => account.currency === "EUR").reduce((sum, account) => sum + account.balance, 0);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger data-slot="account-switcher" className={cn("flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-2 pr-3 text-left outline-none transition-colors hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50 data-[popup-open]:bg-accent/50", className)}>
        <AccountMark account={current} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-body-sm font-medium">{current.name}</span>
          <span className="truncate text-caption tabular-nums text-muted-foreground">{money(current.balance, current.currency)}</span>
        </span>
        <ChevronsUpDown className="size-4 text-muted-foreground" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-(--anchor-width) min-w-72">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex justify-between">
            <span>I tuoi conti</span>
            <span className="tabular-nums">{money(total)}</span>
          </DropdownMenuLabel>
          {accounts.map((account) => (
            <DropdownMenuItem key={account.id} onClick={() => onValueChange(account.id)} className="gap-3 py-2">
              <AccountMark account={account} className="size-8 rounded-lg" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate">{account.name}</span>
                <span className="text-caption tabular-nums text-muted-foreground">{money(account.balance, account.currency)}</span>
              </span>
              {account.id === current.id && <Check className="size-4 text-primary" aria-label="Selezionato" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onAdd} className="gap-3">
          <Plus className="size-4" aria-hidden="true" />
          Apri un nuovo conto
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { AccountMark, AccountSwitcher };
