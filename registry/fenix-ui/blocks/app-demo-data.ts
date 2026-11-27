type Person = { id: string; name: string; email: string; role: string; hue: number };

type CustomerStatus = "attivo" | "prova" | "scaduto" | "disdetto";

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

const firstNames = ["Giulia", "Marco", "Sara", "Luca", "Elena", "Tommaso", "Chiara", "Andrea", "Francesca", "Matteo", "Alessia", "Davide", "Martina", "Simone", "Valentina", "Riccardo"];
const lastNames = ["Rinaldi", "Bellini", "Conti", "Ferri", "Marino", "Greco", "Romano", "Costa", "Gallo", "Fontana", "Moretti", "Barbieri", "Lombardi", "Ricci", "Mancini", "Bruno"];
const companies = ["Lumen", "Orbitly", "Quanta", "Vela", "Nimbus", "Kairo", "Fieldnote", "Halcyon", "Pellucid", "Tessera", "Cobalto", "Brezza", "Dalia", "Ermes", "Fiordo", "Gemma"];
const companySuffixes = ["", " Lab", " Studio", " Group"];
const countries = ["Italia", "Spagna", "Francia", "Germania", "Portogallo", "Svizzera"];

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
  { id: "u1", name: "Giulia Rinaldi", email: "giulia@fenix.example", role: "Proprietario", hue: 262 },
  { id: "u2", name: "Marco Bellini", email: "marco@fenix.example", role: "Admin", hue: 200 },
  { id: "u3", name: "Sara Conti", email: "sara@fenix.example", role: "Membro", hue: 320 },
  { id: "u4", name: "Luca Ferri", email: "luca@fenix.example", role: "Membro", hue: 30 },
  { id: "u5", name: "Elena Marino", email: "elena@fenix.example", role: "Membro", hue: 160 },
  { id: "u6", name: "Tommaso Greco", email: "tommaso@fenix.example", role: "Ospite", hue: 80 },
];

function generateCustomers(count = 64): Array<Customer> {
  const random = seeded(42);
  const statuses: ReadonlyArray<CustomerStatus> = ["attivo", "attivo", "attivo", "prova", "scaduto", "disdetto"];
  return Array.from({ length: count }, (_, index) => {
    const name = `${pick(firstNames, random)} ${pick(lastNames, random)}`;
    const company = `${companies[index % companies.length]}${companySuffixes[Math.floor(index / companies.length) % companySuffixes.length]}`;
    const plan = pick(["Free", "Pro", "Pro", "Business"] as const, random);
    const seats = plan === "Free" ? 1 + Math.floor(random() * 3) : 2 + Math.floor(random() * 40);
    const status = plan === "Free" ? "attivo" : pick(statuses, random);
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
  { id: "a1", actor: "Marco Bellini", action: "ha aggiornato il piano di", target: "Lumen", time: "3 min fa", kind: "update" },
  { id: "a2", actor: "Sistema", action: "ha registrato un pagamento di € 1.240 da", target: "Studio Ferri", time: "18 min fa", kind: "payment" },
  { id: "a3", actor: "Sara Conti", action: "ha commentato su", target: "Rinnovo Orbitly", time: "1 h fa", kind: "comment" },
  { id: "a4", actor: "Luca Ferri", action: "ha creato il cliente", target: "Pellucid", time: "2 h fa", kind: "create" },
  { id: "a5", actor: "Elena Marino", action: "ha chiuso il ticket di", target: "Halcyon", time: "ieri", kind: "update" },
];

type Notification = { id: string; actor: string; text: string; time: string; unread: boolean; mention: boolean };

const notifications: ReadonlyArray<Notification> = [
  { id: "n1", actor: "Marco Bellini", text: "ti ha menzionato in Rinnovo Orbitly", time: "2 min fa", unread: true, mention: true },
  { id: "n2", actor: "Sistema", text: "Il pagamento di Studio Ferri è andato a buon fine", time: "18 min fa", unread: true, mention: false },
  { id: "n3", actor: "Sara Conti", text: "ha assegnato a te il cliente Lumen", time: "1 h fa", unread: true, mention: false },
  { id: "n4", actor: "Elena Marino", text: "ha risposto al tuo commento", time: "ieri", unread: false, mention: true },
  { id: "n5", actor: "Sistema", text: "Il report di ottobre è pronto", time: "2 giorni fa", unread: false, mention: false },
];

const euro = (value: number, digits = 0) => value.toLocaleString("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: digits, minimumFractionDigits: digits, useGrouping: "always" });

const shortDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" });

export { activity, euro, generateCustomers, hueOf, initials, notifications, seeded, shortDate, team };
export type { ActivityItem, Customer, CustomerStatus, Notification, Person };
