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

const firstNames = ["Giulia", "Marco", "Sofia", "Luca", "Chiara", "Matteo", "Elena", "Andrea", "Sara", "Davide", "Francesca", "Paolo", "Martina", "Simone", "Alice", "Lorenzo", "Beatrice", "Tommaso", "Irene", "Riccardo"];
const lastNames = ["Rossi", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco", "Bruno", "Gallo", "Conti", "Costa", "Giordano", "Mancini", "Rizzo", "Lombardi", "Moretti", "Barbieri", "Fontana"];
const today = Date.UTC(2026, 10, 27);
const day = 86_400_000;

export const euro = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });
export const euroRound = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
export const integer = new Intl.NumberFormat("it-IT");
export const shortDate = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export type OrderStatus = "consegnato" | "spedito" | "in preparazione" | "annullato" | "reso";

export type OrderLine = { name: string; quantity: number; price: number };

export type Order = {
  id: string;
  customer: string;
  email: string;
  date: string;
  status: OrderStatus;
  channel: "Sito" | "App" | "Negozio" | "Marketplace";
  payment: "Carta" | "PayPal" | "Bonifico" | "Contrassegno";
  country: string;
  lines: Array<OrderLine>;
  items: number;
  total: number;
};

const orderStatuses: ReadonlyArray<OrderStatus> = ["consegnato", "consegnato", "consegnato", "spedito", "spedito", "in preparazione", "annullato", "reso"];
const channels: ReadonlyArray<Order["channel"]> = ["Sito", "Sito", "App", "Negozio", "Marketplace"];
const payments: ReadonlyArray<Order["payment"]> = ["Carta", "Carta", "PayPal", "Bonifico", "Contrassegno"];
const countries = ["Italia", "Italia", "Italia", "Svizzera", "Francia", "Germania", "Spagna"];
const products = [
  { name: "Giacca impermeabile", price: 149 },
  { name: "Maglione in lana merino", price: 89 },
  { name: "Sneaker in pelle", price: 129 },
  { name: "Zaino da città", price: 79 },
  { name: "Borraccia termica", price: 24 },
  { name: "Cappello in cotone", price: 29 },
  { name: "Pantaloni chino", price: 69 },
  { name: "Calzini tecnici, tris", price: 19 },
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
      email: `${first}.${last}@esempio.it`.toLowerCase(),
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

export type EmployeeStatus = "attivo" | "remoto" | "ferie" | "in uscita";

export type Employee = {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
  office: string;
  status: EmployeeStatus;
  contract: "Indeterminato" | "Determinato" | "Consulente" | "Apprendistato";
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
  { role: "Frontend engineer", team: "Prodotto" },
  { role: "Backend engineer", team: "Piattaforma" },
  { role: "Data analyst", team: "Dati" },
  { role: "Account manager", team: "Vendite" },
  { role: "Customer success", team: "Supporto" },
  { role: "Marketing manager", team: "Marketing" },
  { role: "Product manager", team: "Prodotto" },
  { role: "DevOps engineer", team: "Piattaforma" },
  { role: "HR specialist", team: "Persone" },
];
const offices = ["Milano", "Roma", "Torino", "Bologna", "Napoli", "Remoto"];
const employeeStatuses: ReadonlyArray<EmployeeStatus> = ["attivo", "attivo", "attivo", "attivo", "remoto", "remoto", "ferie", "in uscita"];
const contracts: ReadonlyArray<Employee["contract"]> = ["Indeterminato", "Indeterminato", "Indeterminato", "Determinato", "Consulente", "Apprendistato"];
const languages = ["Italiano, inglese", "Italiano", "Italiano, spagnolo", "Italiano, tedesco", "Italiano, francese"];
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
  consegnato: "success",
  spedito: "soft",
  "in preparazione": "warning",
  annullato: "danger",
  reso: "secondary",
};
