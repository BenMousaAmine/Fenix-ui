type Category = "groceries" | "dining" | "transport" | "home" | "entertainment" | "health" | "subscriptions" | "salary" | "transfer";

type Account = { id: string; name: string; kind: "checking" | "savings" | "card" | "investments"; iban?: string; balance: number; currency: "USD" | "EUR" | "GBP"; hue: number };

type Transaction = { id: string; date: string; merchant: string; category: Category; amount: number; accountId: string; status: "completed" | "pending" | "declined"; method: "card" | "transfer" | "direct debit" | "apple pay"; note?: string };

type Contact = { id: string; name: string; iban: string; hue: number; recent?: boolean };

type Holding = { symbol: string; name: string; kind: "stock" | "etf" | "crypto" | "bond"; quantity: number; price: number; cost: number; change: number; hue: number };

const categories: Record<Category, { label: string; hue: number }> = {
  groceries: { label: "Groceries", hue: 145 },
  dining: { label: "Dining", hue: 40 },
  transport: { label: "Transport", hue: 230 },
  home: { label: "Home and utilities", hue: 280 },
  entertainment: { label: "Entertainment", hue: 330 },
  health: { label: "Health", hue: 175 },
  subscriptions: { label: "Subscriptions", hue: 262 },
  salary: { label: "Salary", hue: 150 },
  transfer: { label: "Transfers", hue: 210 },
};

const accounts: ReadonlyArray<Account> = [
  { id: "a1", name: "Main account", kind: "checking", iban: "GB82 WEST 1234 5698 7654 32", balance: 8432.17, currency: "USD", hue: 262 },
  { id: "a2", name: "Vacation fund", kind: "savings", balance: 2150, currency: "USD", hue: 175 },
  { id: "a3", name: "Credit card", kind: "card", balance: -612.4, currency: "USD", hue: 30 },
  { id: "a4", name: "Portfolio", kind: "investments", balance: 24870.55, currency: "USD", hue: 145 },
  { id: "a5", name: "Euro account", kind: "checking", balance: 1320.8, currency: "EUR", hue: 210 },
];

const transactions: ReadonlyArray<Transaction> = [
  { id: "t1", date: "2026-11-27T08:14:00", merchant: "Central Café", category: "dining", amount: -3.6, accountId: "a1", status: "completed", method: "apple pay" },
  { id: "t2", date: "2026-11-26T19:42:00", merchant: "Whole Foods", category: "groceries", amount: -68.35, accountId: "a1", status: "completed", method: "card" },
  { id: "t3", date: "2026-11-26T12:05:00", merchant: "Amtrak", category: "transport", amount: -42.9, accountId: "a3", status: "pending", method: "card" },
  { id: "t4", date: "2026-11-25T09:00:00", merchant: "Fenix Studio Inc.", category: "salary", amount: 2480, accountId: "a1", status: "completed", method: "transfer", note: "November salary" },
  { id: "t5", date: "2026-11-24T21:30:00", merchant: "Streamly", category: "subscriptions", amount: -12.99, accountId: "a3", status: "completed", method: "direct debit" },
  { id: "t6", date: "2026-11-24T13:10:00", merchant: "Market Street Pharmacy", category: "health", amount: -18.4, accountId: "a1", status: "completed", method: "card" },
  { id: "t7", date: "2026-11-23T20:15:00", merchant: "Bridge Street Bistro", category: "dining", amount: -74, accountId: "a3", status: "completed", method: "card" },
  { id: "t8", date: "2026-11-22T10:00:00", merchant: "Luke Foster", category: "transfer", amount: -35, accountId: "a1", status: "completed", method: "transfer", note: "Friday dinner" },
  { id: "t9", date: "2026-11-21T08:30:00", merchant: "Clean Energy Co.", category: "home", amount: -96.2, accountId: "a1", status: "completed", method: "direct debit", note: "Electricity bill" },
  { id: "t10", date: "2026-11-20T17:45:00", merchant: "Odeon Cinema", category: "entertainment", amount: -19, accountId: "a3", status: "completed", method: "apple pay" },
  { id: "t11", date: "2026-11-19T11:20:00", merchant: "Online Store", category: "entertainment", amount: -129, accountId: "a3", status: "declined", method: "card" },
  { id: "t12", date: "2026-11-18T07:55:00", merchant: "NYC Subway", category: "transport", amount: -2.2, accountId: "a1", status: "completed", method: "apple pay" },
  { id: "t13", date: "2026-11-17T18:30:00", merchant: "Target", category: "groceries", amount: -41.7, accountId: "a1", status: "completed", method: "card" },
  { id: "t14", date: "2026-11-15T09:10:00", merchant: "Emma Carter", category: "transfer", amount: 120, accountId: "a1", status: "completed", method: "transfer", note: "Gift for Mark" },
  { id: "t15", date: "2026-11-14T22:00:00", merchant: "Form Gym", category: "health", amount: -45, accountId: "a1", status: "completed", method: "direct debit" },
  { id: "t16", date: "2026-11-12T16:40:00", merchant: "Paper Bookstore", category: "entertainment", amount: -27.5, accountId: "a3", status: "completed", method: "card" },
];

const contacts: ReadonlyArray<Contact> = [
  { id: "c1", name: "Luke Foster", iban: "GB29 NWBK 6016 1331 9268 19", hue: 210, recent: true },
  { id: "c2", name: "Emma Carter", iban: "GB33 BUKB 2020 1555 5555 55", hue: 330, recent: true },
  { id: "c3", name: "Marcus Brown", iban: "GB94 BARC 1020 1530 0934 11", hue: 30, recent: true },
  { id: "c4", name: "Sara Coleman", iban: "GB71 MIDL 4005 1522 3344 56", hue: 145 },
  { id: "c5", name: "Ellen Morgan", iban: "GB15 HBUK 4012 7612 3456 78", hue: 262 },
  { id: "c6", name: "Market Street HOA", iban: "GB47 LOYD 3096 1700 9901 23", hue: 60 },
];

const holdings: ReadonlyArray<Holding> = [
  { symbol: "VWCE", name: "FTSE All-World ETF", kind: "etf", quantity: 82, price: 128.42, cost: 104.1, change: 0.62, hue: 262 },
  { symbol: "EIMI", name: "Emerging Markets ETF", kind: "etf", quantity: 120, price: 33.18, cost: 30.9, change: -0.41, hue: 175 },
  { symbol: "UST27", name: "US Treasury 2027", kind: "bond", quantity: 40, price: 101.3, cost: 100, change: 0.05, hue: 210 },
  { symbol: "ASML", name: "ASML Holding", kind: "stock", quantity: 4, price: 712.6, cost: 640, change: 1.84, hue: 30 },
  { symbol: "KO", name: "Coca-Cola", kind: "stock", quantity: 36, price: 62.4, cost: 57.8, change: -0.27, hue: 145 },
  { symbol: "BTC", name: "Bitcoin", kind: "crypto", quantity: 0.045, price: 84250, cost: 61200, change: 3.12, hue: 40 },
];

const rates: Record<string, number> = { USD: 1, EUR: 0.9223, GBP: 0.7905, CHF: 0.8687, JPY: 150.56, SEK: 10.59 };

function money(value: number, currency = "USD", options?: { sign?: boolean; compact?: boolean }): string {
  const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency, notation: options?.compact ? "compact" : "standard", maximumFractionDigits: options?.compact ? 1 : 2, minimumFractionDigits: options?.compact ? 0 : 2, useGrouping: "always" }).format(Math.abs(value));
  if (value < 0) return `−${formatted}`;
  return options?.sign && value > 0 ? `+${formatted}` : formatted;
}

function dayLabel(iso: string, today = "2026-11-27"): string {
  const day = iso.slice(0, 10);
  if (day === today) return "Today";
  const yesterday = new Date(`${today}T12:00:00`);
  yesterday.setDate(yesterday.getDate() - 1);
  if (day === yesterday.toISOString().slice(0, 10)) return "Yesterday";
  return new Intl.DateTimeFormat("en-US", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${day}T12:00:00`));
}

function timeLabel(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(iso));
}

function maskIban(iban: string): string {
  const compact = iban.replace(/\s/g, "");
  return `${compact.slice(0, 4)} •••• ${compact.slice(-4)}`;
}

function convert(amount: number, from: string, to: string): number {
  return (amount / (rates[from] ?? 1)) * (rates[to] ?? 1);
}

export { accounts, categories, contacts, convert, dayLabel, holdings, maskIban, money, rates, timeLabel, transactions };
export type { Account, Category, Contact, Holding, Transaction };
