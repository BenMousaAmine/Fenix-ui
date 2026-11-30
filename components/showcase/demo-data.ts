export type TransactionStatus = "paid" | "pending" | "refunded" | "failed";
export type PaymentMethod = "Card" | "Transfer" | "PayPal";

export type Transaction = {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: TransactionStatus;
  method: PaymentMethod;
  date: string;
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

const firstNames = ["Emma", "Mark", "Sofia", "Luke", "Claire", "Matthew", "Elena", "Andrew", "Sarah", "David", "Frances", "Paul", "Megan", "Simon", "Alice", "Lawrence"];
const lastNames = ["Ross", "Brown", "Robinson", "Coleman", "Richards", "Martin", "Green", "Bennett", "Gale", "Collins", "Cole", "Gordon", "Mitchell", "Reed", "Lambert", "Morgan"];
const statuses: TransactionStatus[] = ["paid", "paid", "paid", "paid", "pending", "pending", "refunded", "failed"];
const methods: PaymentMethod[] = ["Card", "Card", "Card", "Transfer", "PayPal"];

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
      customer: `${first} ${last}`,
      email: `${first}.${last}@example.com`.toLowerCase(),
      amount: Math.round((20 + random() * 1980) * 100) / 100,
      status: pick(statuses, random),
      method: pick(methods, random),
      date: new Date(start - daysAgo * 86_400_000).toISOString(),
    };
  });
}

export const revenueByMonth = [
  { month: "Dec", revenue: 18200, costs: 11400 },
  { month: "Jan", revenue: 19800, costs: 11900 },
  { month: "Feb", revenue: 21400, costs: 12300 },
  { month: "Mar", revenue: 20900, costs: 12800 },
  { month: "Apr", revenue: 24600, costs: 13100 },
  { month: "May", revenue: 27300, costs: 13900 },
  { month: "Jun", revenue: 26100, costs: 14200 },
  { month: "Jul", revenue: 29800, costs: 14800 },
  { month: "Aug", revenue: 28400, costs: 14500 },
  { month: "Sep", revenue: 32100, costs: 15400 },
  { month: "Oct", revenue: 35600, costs: 16100 },
  { month: "Nov", revenue: 38900, costs: 16800 },
];

export const customersByChannel = [
  { channel: "Organic", customers: 412 },
  { channel: "Ads", customers: 286 },
  { channel: "Referral", customers: 198 },
  { channel: "Partner", customers: 141 },
  { channel: "Email", customers: 96 },
];

export const customersByPlan = [
  { plan: "free", customers: 640, fill: "var(--color-free)" },
  { plan: "pro", customers: 382, fill: "var(--color-pro)" },
  { plan: "business", customers: 111, fill: "var(--color-business)" },
];

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
}
