type Category = "spesa" | "ristoranti" | "trasporti" | "casa" | "svago" | "salute" | "abbonamenti" | "stipendio" | "trasferimento";

type Account = { id: string; name: string; kind: "conto" | "risparmio" | "carta" | "investimenti"; iban?: string; balance: number; currency: "EUR" | "USD" | "GBP"; hue: number };

type Transaction = { id: string; date: string; merchant: string; category: Category; amount: number; accountId: string; status: "completata" | "in sospeso" | "rifiutata"; method: "carta" | "bonifico" | "addebito" | "apple pay"; note?: string };

type Contact = { id: string; name: string; iban: string; hue: number; recent?: boolean };

type Holding = { symbol: string; name: string; kind: "azione" | "etf" | "crypto" | "obbligazione"; quantity: number; price: number; cost: number; change: number; hue: number };

const categories: Record<Category, { label: string; hue: number }> = {
  spesa: { label: "Spesa", hue: 145 },
  ristoranti: { label: "Ristoranti", hue: 40 },
  trasporti: { label: "Trasporti", hue: 230 },
  casa: { label: "Casa e bollette", hue: 280 },
  svago: { label: "Svago", hue: 330 },
  salute: { label: "Salute", hue: 175 },
  abbonamenti: { label: "Abbonamenti", hue: 262 },
  stipendio: { label: "Stipendio", hue: 150 },
  trasferimento: { label: "Trasferimenti", hue: 210 },
};

const accounts: ReadonlyArray<Account> = [
  { id: "a1", name: "Conto principale", kind: "conto", iban: "IT60 X054 2811 1010 0000 0123 456", balance: 8432.17, currency: "EUR", hue: 262 },
  { id: "a2", name: "Salvadanaio vacanze", kind: "risparmio", balance: 2150, currency: "EUR", hue: 175 },
  { id: "a3", name: "Carta di credito", kind: "carta", balance: -612.4, currency: "EUR", hue: 30 },
  { id: "a4", name: "Portafoglio", kind: "investimenti", balance: 24870.55, currency: "EUR", hue: 145 },
  { id: "a5", name: "Conto in dollari", kind: "conto", balance: 1320.8, currency: "USD", hue: 210 },
];

const transactions: ReadonlyArray<Transaction> = [
  { id: "t1", date: "2026-11-27T08:14:00", merchant: "Bar Centrale", category: "ristoranti", amount: -3.6, accountId: "a1", status: "completata", method: "apple pay" },
  { id: "t2", date: "2026-11-26T19:42:00", merchant: "Esselunga", category: "spesa", amount: -68.35, accountId: "a1", status: "completata", method: "carta" },
  { id: "t3", date: "2026-11-26T12:05:00", merchant: "Trenitalia", category: "trasporti", amount: -42.9, accountId: "a3", status: "in sospeso", method: "carta" },
  { id: "t4", date: "2026-11-25T09:00:00", merchant: "Fenix Studio Srl", category: "stipendio", amount: 2480, accountId: "a1", status: "completata", method: "bonifico", note: "Stipendio novembre" },
  { id: "t5", date: "2026-11-24T21:30:00", merchant: "Streamly", category: "abbonamenti", amount: -12.99, accountId: "a3", status: "completata", method: "addebito" },
  { id: "t6", date: "2026-11-24T13:10:00", merchant: "Farmacia San Marco", category: "salute", amount: -18.4, accountId: "a1", status: "completata", method: "carta" },
  { id: "t7", date: "2026-11-23T20:15:00", merchant: "Osteria del Ponte", category: "ristoranti", amount: -74, accountId: "a3", status: "completata", method: "carta" },
  { id: "t8", date: "2026-11-22T10:00:00", merchant: "Luca Ferri", category: "trasferimento", amount: -35, accountId: "a1", status: "completata", method: "bonifico", note: "Cena di venerdì" },
  { id: "t9", date: "2026-11-21T08:30:00", merchant: "Energia Pulita SpA", category: "casa", amount: -96.2, accountId: "a1", status: "completata", method: "addebito", note: "Bolletta luce" },
  { id: "t10", date: "2026-11-20T17:45:00", merchant: "Cinema Odeon", category: "svago", amount: -19, accountId: "a3", status: "completata", method: "apple pay" },
  { id: "t11", date: "2026-11-19T11:20:00", merchant: "Negozio Online", category: "svago", amount: -129, accountId: "a3", status: "rifiutata", method: "carta" },
  { id: "t12", date: "2026-11-18T07:55:00", merchant: "Metro Milano", category: "trasporti", amount: -2.2, accountId: "a1", status: "completata", method: "apple pay" },
  { id: "t13", date: "2026-11-17T18:30:00", merchant: "Carrefour", category: "spesa", amount: -41.7, accountId: "a1", status: "completata", method: "carta" },
  { id: "t14", date: "2026-11-15T09:10:00", merchant: "Giulia Rinaldi", category: "trasferimento", amount: 120, accountId: "a1", status: "completata", method: "bonifico", note: "Regalo per Marco" },
  { id: "t15", date: "2026-11-14T22:00:00", merchant: "Palestra Forma", category: "salute", amount: -45, accountId: "a1", status: "completata", method: "addebito" },
  { id: "t16", date: "2026-11-12T16:40:00", merchant: "Libreria Pagina", category: "svago", amount: -27.5, accountId: "a3", status: "completata", method: "carta" },
];

const contacts: ReadonlyArray<Contact> = [
  { id: "c1", name: "Luca Ferri", iban: "IT02 A030 6909 6061 0000 0012 345", hue: 210, recent: true },
  { id: "c2", name: "Giulia Rinaldi", iban: "IT45 R030 6909 6061 0000 0067 890", hue: 330, recent: true },
  { id: "c3", name: "Marco Bianchi", iban: "IT87 B030 6909 6061 0000 0011 223", hue: 30, recent: true },
  { id: "c4", name: "Sara Colombo", iban: "IT10 C030 6909 6061 0000 0044 556", hue: 145 },
  { id: "c5", name: "Elena Moretti", iban: "IT33 D030 6909 6061 0000 0077 889", hue: 262 },
  { id: "c6", name: "Condominio Via Roma", iban: "IT56 E030 6909 6061 0000 0099 001", hue: 60 },
];

const holdings: ReadonlyArray<Holding> = [
  { symbol: "VWCE", name: "FTSE All-World ETF", kind: "etf", quantity: 82, price: 128.42, cost: 104.1, change: 0.62, hue: 262 },
  { symbol: "EIMI", name: "Mercati emergenti ETF", kind: "etf", quantity: 120, price: 33.18, cost: 30.9, change: -0.41, hue: 175 },
  { symbol: "BTP27", name: "BTP Valore 2027", kind: "obbligazione", quantity: 40, price: 101.3, cost: 100, change: 0.05, hue: 210 },
  { symbol: "ASML", name: "ASML Holding", kind: "azione", quantity: 4, price: 712.6, cost: 640, change: 1.84, hue: 30 },
  { symbol: "ENEL", name: "Enel", kind: "azione", quantity: 300, price: 7.42, cost: 6.8, change: -0.27, hue: 145 },
  { symbol: "BTC", name: "Bitcoin", kind: "crypto", quantity: 0.045, price: 84250, cost: 61200, change: 3.12, hue: 40 },
];

const rates: Record<string, number> = { EUR: 1, USD: 1.0842, GBP: 0.8571, CHF: 0.9418, JPY: 163.24, SEK: 11.482 };

function money(value: number, currency = "EUR", options?: { sign?: boolean; compact?: boolean }): string {
  const formatted = new Intl.NumberFormat("it-IT", { style: "currency", currency, notation: options?.compact ? "compact" : "standard", maximumFractionDigits: options?.compact ? 1 : 2, minimumFractionDigits: options?.compact ? 0 : 2, useGrouping: "always" }).format(Math.abs(value));
  if (value < 0) return `−${formatted}`;
  return options?.sign && value > 0 ? `+${formatted}` : formatted;
}

function dayLabel(iso: string, today = "2026-11-27"): string {
  const day = iso.slice(0, 10);
  if (day === today) return "Oggi";
  const yesterday = new Date(`${today}T12:00:00`);
  yesterday.setDate(yesterday.getDate() - 1);
  if (day === yesterday.toISOString().slice(0, 10)) return "Ieri";
  return new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${day}T12:00:00`));
}

function timeLabel(iso: string): string {
  return iso.slice(11, 16);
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
