function seeded(seed: number): () => number {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let index = 0; index < 8; index += 1) next();
  return next;
}

function pick<T>(list: ReadonlyArray<T>, random: () => number): T {
  return list[Math.floor(random() * list.length)] as T;
}

const firstNames = ["Emma", "Mark", "Sofia", "Luke", "Claire", "Matthew", "Elena", "Andrew", "Sarah", "David", "Frances", "Paul", "Megan", "Simon", "Alice", "Lawrence", "Beatrice", "Thomas", "Irene", "Richard"];
const lastNames = ["Ross", "Brown", "Robinson", "Coleman", "Richards", "Martin", "Green", "Bennett", "Gale", "Collins", "Cole", "Gordon", "Mitchell", "Reed", "Lambert", "Morgan", "Barnes", "Fisher"];
const today = Date.UTC(2026, 10, 27);
const day = 86_400_000;

export const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const currencyRound = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const integer = new Intl.NumberFormat("en-US");
export const shortDate = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export type OrderStatus = "delivered" | "shipped" | "processing" | "canceled" | "returned";

export type OrderLine = { name: string; quantity: number; price: number };

export type Order = {
  id: string;
  customer: string;
  email: string;
  date: string;
  status: OrderStatus;
  channel: "Web" | "App" | "Store" | "Marketplace";
  payment: "Card" | "PayPal" | "Transfer" | "Cash on delivery";
  country: string;
  lines: Array<OrderLine>;
  items: number;
  total: number;
};

const orderStatuses: ReadonlyArray<OrderStatus> = ["delivered", "delivered", "delivered", "shipped", "shipped", "processing", "canceled", "returned"];
const channels: ReadonlyArray<Order["channel"]> = ["Web", "Web", "App", "Store", "Marketplace"];
const payments: ReadonlyArray<Order["payment"]> = ["Card", "Card", "PayPal", "Transfer", "Cash on delivery"];
const countries = ["United States", "United States", "United States", "Canada", "United Kingdom", "Germany", "France"];
const products = [
  { name: "Waterproof jacket", price: 149 },
  { name: "Merino wool sweater", price: 89 },
  { name: "Leather sneakers", price: 129 },
  { name: "City backpack", price: 79 },
  { name: "Insulated bottle", price: 24 },
  { name: "Cotton cap", price: 29 },
  { name: "Chino pants", price: 69 },
  { name: "Performance socks, 3-pack", price: 19 },
];

export function generateOrders(count: number, seed = 11): Array<Order> {
  const random = seeded(seed);
  return Array.from({ length: count }, (_, index) => {
    const first = pick(firstNames, random);
    const last = pick(lastNames, random);
    const lineCount = 1 + Math.floor(random() * 3);
    const lines = Array.from({ length: lineCount }, () => {
      const product = pick(products, random);
      return { name: product.name, price: product.price, quantity: 1 + Math.floor(random() * 2) };
    });
    return {
      id: `#${String(48210 + count - index)}`,
      customer: `${first} ${last}`,
      email: `${first}.${last}@example.com`.toLowerCase(),
      date: new Date(today - Math.floor(index * 0.7 + random() * 2) * day).toISOString(),
      status: pick(orderStatuses, random),
      channel: pick(channels, random),
      payment: pick(payments, random),
      country: pick(countries, random),
      lines,
      items: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.price, 0),
    };
  });
}

export type EmployeeStatus = "active" | "remote" | "on leave" | "leaving";

export type Employee = {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
  office: string;
  status: EmployeeStatus;
  contract: "Permanent" | "Fixed term" | "Contractor" | "Apprentice";
  level: string;
  manager: string;
  hired: string;
  years: number;
  salary: number;
  bonus: number;
  hours: number;
  overtime: number;
  vacation: number;
  rating: number;
  projects: number;
  onboarding: number;
  lastReview: string;
  nextReview: string;
  extension: string;
  language: string;
  laptop: string;
  costCenter: string;
  badge: string;
};

const roles = [
  { role: "Product designer", team: "Design" },
  { role: "Frontend engineer", team: "Product" },
  { role: "Backend engineer", team: "Platform" },
  { role: "Data analyst", team: "Data" },
  { role: "Account manager", team: "Sales" },
  { role: "Customer success", team: "Support" },
  { role: "Marketing manager", team: "Marketing" },
  { role: "Product manager", team: "Product" },
  { role: "DevOps engineer", team: "Platform" },
  { role: "HR specialist", team: "People" },
];
const offices = ["New York", "San Francisco", "Chicago", "Austin", "Miami", "Remote"];
const employeeStatuses: ReadonlyArray<EmployeeStatus> = ["active", "active", "active", "active", "remote", "remote", "on leave", "leaving"];
const contracts: ReadonlyArray<Employee["contract"]> = ["Permanent", "Permanent", "Permanent", "Fixed term", "Contractor", "Apprentice"];
const languages = ["English, Spanish", "English", "English, French", "English, German", "English, Italian"];
const laptops = ["MacBook Pro 14", "MacBook Air 13", "ThinkPad X1", "Dell XPS 13"];

export function generateEmployees(count: number, seed = 23): Array<Employee> {
  const random = seeded(seed);
  const people = Array.from({ length: count }, () => `${pick(firstNames, random)} ${pick(lastNames, random)}`);
  return people.map((name, index) => {
    const [first = "", last = ""] = name.split(" ");
    const position = pick(roles, random);
    const years = Math.floor(random() * 12);
    const hired = today - (years * 365 + Math.floor(random() * 300)) * day;
    const lastReview = today - Math.floor(30 + random() * 300) * day;
    const level = 1 + Math.min(5, Math.floor(years / 2 + random() * 2));
    return {
      id: `D-${String(1040 + index)}`,
      name,
      email: `${first}.${last}@fenix.example`.toLowerCase(),
      role: position.role,
      team: position.team,
      office: pick(offices, random),
      status: pick(employeeStatuses, random),
      contract: pick(contracts, random),
      level: `L${level}`,
      manager: people[(index * 7 + 3) % count] ?? name,
      hired: new Date(hired).toISOString(),
      years,
      salary: Math.round((28 + level * 7 + random() * 12) * 1000),
      bonus: Math.round(random() * 15),
      hours: Math.round(140 + random() * 36),
      overtime: Math.round(random() * 14),
      vacation: Math.round(random() * 22),
      rating: Math.round((2.8 + random() * 2.2) * 10) / 10,
      projects: 1 + Math.floor(random() * 6),
      onboarding: years > 0 ? 100 : Math.round(30 + random() * 70),
      lastReview: new Date(lastReview).toISOString(),
      nextReview: new Date(lastReview + 365 * day).toISOString(),
      extension: String(200 + index),
      language: pick(languages, random),
      laptop: pick(laptops, random),
      costCenter: `CC-${position.team.slice(0, 3).toUpperCase()}-${String(10 + (index % 9))}`,
      badge: `B${String(70412 + index * 13)}`,
    };
  });
}

export const statusTone: Record<OrderStatus, "success" | "soft" | "warning" | "danger" | "secondary"> = {
  delivered: "success",
  shipped: "soft",
  processing: "warning",
  canceled: "danger",
  returned: "secondary",
};
