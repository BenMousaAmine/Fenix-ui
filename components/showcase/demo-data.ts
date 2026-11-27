export type TransactionStatus = "pagato" | "in attesa" | "rimborsato" | "fallito";
export type PaymentMethod = "Carta" | "Bonifico" | "PayPal";

export type Transaction = {
  id: string;
  cliente: string;
  email: string;
  importo: number;
  stato: TransactionStatus;
  metodo: PaymentMethod;
  data: string;
};

function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const firstNames = ["Giulia", "Marco", "Sofia", "Luca", "Chiara", "Matteo", "Elena", "Andrea", "Sara", "Davide", "Francesca", "Paolo", "Martina", "Simone", "Alice", "Lorenzo"];
const lastNames = ["Rossi", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco", "Bruno", "Gallo", "Conti", "Costa", "Giordano", "Mancini", "Rizzo", "Lombardi", "Moretti"];
const statuses: TransactionStatus[] = ["pagato", "pagato", "pagato", "pagato", "in attesa", "in attesa", "rimborsato", "fallito"];
const methods: PaymentMethod[] = ["Carta", "Carta", "Carta", "Bonifico", "PayPal"];

function pick<T>(list: ReadonlyArray<T>, random: () => number): T {
  return list[Math.floor(random() * list.length)] as T;
}

export function generateTransactions(count: number, seed = 7): Transaction[] {
  const random = mulberry32(seed);
  const start = Date.UTC(2026, 10, 26);
  return Array.from({ length: count }, (_, index) => {
    const first = pick(firstNames, random);
    const last = pick(lastNames, random);
    const daysAgo = Math.floor(random() * 120);
    return {
      id: `TX-${String(10240 + index)}`,
      cliente: `${first} ${last}`,
      email: `${first}.${last}@esempio.it`.toLowerCase(),
      importo: Math.round((20 + random() * 1980) * 100) / 100,
      stato: pick(statuses, random),
      metodo: pick(methods, random),
      data: new Date(start - daysAgo * 86_400_000).toISOString(),
    };
  });
}

export const revenueByMonth = [
  { mese: "Dic", ricavi: 18200, costi: 11400 },
  { mese: "Gen", ricavi: 19800, costi: 11900 },
  { mese: "Feb", ricavi: 21400, costi: 12300 },
  { mese: "Mar", ricavi: 20900, costi: 12800 },
  { mese: "Apr", ricavi: 24600, costi: 13100 },
  { mese: "Mag", ricavi: 27300, costi: 13900 },
  { mese: "Giu", ricavi: 26100, costi: 14200 },
  { mese: "Lug", ricavi: 29800, costi: 14800 },
  { mese: "Ago", ricavi: 28400, costi: 14500 },
  { mese: "Set", ricavi: 32100, costi: 15400 },
  { mese: "Ott", ricavi: 35600, costi: 16100 },
  { mese: "Nov", ricavi: 38900, costi: 16800 },
];

export const customersByChannel = [
  { canale: "Organico", clienti: 412 },
  { canale: "Ads", clienti: 286 },
  { canale: "Referral", clienti: 198 },
  { canale: "Partner", clienti: 141 },
  { canale: "Email", clienti: 96 },
];

export const customersByPlan = [
  { piano: "free", clienti: 640, fill: "var(--color-free)" },
  { piano: "pro", clienti: 382, fill: "var(--color-pro)" },
  { piano: "business", clienti: 111, fill: "var(--color-business)" },
];

export function formatEuro(value: number): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(value);
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
}
