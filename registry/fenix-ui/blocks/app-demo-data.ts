type Person = { id: string; name: string; email: string; role: string; hue: number };

type CustomerStatus = "active" | "trial" | "overdue" | "canceled";

type Customer = {
  id: string;
  name: string;
  company: string;
  email: string;
  plan: "Free" | "Pro" | "Business";
  status: CustomerStatus;
  mrr: number;
  seats: number;
  country: string;
  createdAt: string;
  owner: string;
};

const firstNames = ["Emma", "Mark", "Sarah", "Luke", "Elena", "Thomas", "Claire", "Andrew", "Frances", "Matthew", "Alexis", "David", "Martina", "Simon", "Valentina", "Richard"];
const lastNames = ["Carter", "Bennett", "Collins", "Foster", "Martin", "Green", "Robinson", "Cole", "Gale", "Fisher", "Morgan", "Barber", "Lambert", "Reed", "Mason", "Brooks"];
const companies = ["Lumen", "Orbitly", "Quanta", "Vela", "Nimbus", "Kairo", "Fieldnote", "Halcyon", "Pellucid", "Tessera", "Cobalt", "Breeze", "Dahlia", "Ember", "Fjord", "Gemma"];
const companySuffixes = ["", " Lab", " Studio", " Group"];
const countries = ["Italy", "Spain", "France", "Germany", "Portugal", "Switzerland"];

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function pick<T>(list: ReadonlyArray<T>, random: () => number): T {
  return list[Math.floor(random() * list.length)] as T;
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function hueOf(text: string): number {
  return Array.from(text).reduce((total, char) => total + char.charCodeAt(0) * 17, 0) % 360;
}

const team: ReadonlyArray<Person> = [
  { id: "u1", name: "Emma Carter", email: "emma@fenix.example", role: "Owner", hue: 262 },
  { id: "u2", name: "Mark Bennett", email: "mark@fenix.example", role: "Admin", hue: 200 },
  { id: "u3", name: "Sarah Collins", email: "sarah@fenix.example", role: "Member", hue: 320 },
  { id: "u4", name: "Luke Foster", email: "luke@fenix.example", role: "Member", hue: 30 },
  { id: "u5", name: "Elena Martin", email: "elena@fenix.example", role: "Member", hue: 160 },
  { id: "u6", name: "Thomas Green", email: "thomas@fenix.example", role: "Guest", hue: 80 },
];

function generateCustomers(count = 64): Array<Customer> {
  const random = seeded(42);
  const statuses: ReadonlyArray<CustomerStatus> = ["active", "active", "active", "trial", "overdue", "canceled"];
  return Array.from({ length: count }, (_, index) => {
    const name = `${pick(firstNames, random)} ${pick(lastNames, random)}`;
    const company = `${companies[index % companies.length]}${companySuffixes[Math.floor(index / companies.length) % companySuffixes.length]}`;
    const plan = pick(["Free", "Pro", "Pro", "Business"] as const, random);
    const seats = plan === "Free" ? 1 + Math.floor(random() * 3) : 2 + Math.floor(random() * 40);
    const status = plan === "Free" ? "active" : pick(statuses, random);
    const month = 1 + Math.floor(random() * 11);
    const day = 1 + Math.floor(random() * 27);
    return {
      id: `cus_${(1000 + index).toString(36)}`,
      name,
      company,
      email: `${name.split(" ")[0]?.toLowerCase()}@${company.toLowerCase().replace(/[^a-z]/g, "")}.example`,
      plan,
      status,
      mrr: plan === "Free" ? 0 : seats * (plan === "Pro" ? 19 : 39),
      seats,
      country: pick(countries, random),
      createdAt: `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      owner: pick(team, random).name,
    };
  });
}

type ActivityItem = { id: string; actor: string; action: string; target: string; time: string; kind: "comment" | "update" | "payment" | "create" };

const activity: ReadonlyArray<ActivityItem> = [
  { id: "a1", actor: "Mark Bennett", action: "updated the plan for", target: "Lumen", time: "3 min ago", kind: "update" },
  { id: "a2", actor: "System", action: "recorded a payment of $1,240 from", target: "Foster Studio", time: "18 min ago", kind: "payment" },
  { id: "a3", actor: "Sarah Collins", action: "commented on", target: "Orbitly renewal", time: "1h ago", kind: "comment" },
  { id: "a4", actor: "Luke Foster", action: "created the customer", target: "Pellucid", time: "2h ago", kind: "create" },
  { id: "a5", actor: "Elena Martin", action: "closed the ticket for", target: "Halcyon", time: "yesterday", kind: "update" },
];

type Notification = { id: string; actor: string; text: string; time: string; unread: boolean; mention: boolean };

const notifications: ReadonlyArray<Notification> = [
  { id: "n1", actor: "Mark Bennett", text: "mentioned you in Orbitly renewal", time: "2 min ago", unread: true, mention: true },
  { id: "n2", actor: "System", text: "The payment from Foster Studio went through", time: "18 min ago", unread: true, mention: false },
  { id: "n3", actor: "Sarah Collins", text: "assigned the customer Lumen to you", time: "1h ago", unread: true, mention: false },
  { id: "n4", actor: "Elena Martin", text: "replied to your comment", time: "yesterday", unread: false, mention: true },
  { id: "n5", actor: "System", text: "The October report is ready", time: "2 days ago", unread: false, mention: false },
];

const money = (value: number, digits = 0) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: digits, minimumFractionDigits: digits, useGrouping: "always" });

const shortDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });

export { activity, money, generateCustomers, hueOf, initials, notifications, seeded, shortDate, team };
export type { ActivityItem, Customer, CustomerStatus, Notification, Person };
