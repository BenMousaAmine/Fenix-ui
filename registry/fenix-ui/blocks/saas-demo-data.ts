type Workspace = { id: string; name: string; plan: "Free" | "Pro" | "Business"; members: number; hue: number; role: "Owner" | "Admin" | "Member" };

type Plan = { id: "free" | "pro" | "business"; name: string; monthly: number; yearly: number; description: string; limits: Record<UsageKey, number>; features: ReadonlyArray<string>; popular?: boolean };

type UsageKey = "members" | "projects" | "storage" | "api";

type WebhookEndpoint = { id: string; url: string; description: string; events: ReadonlyArray<string>; enabled: boolean; secret: string; successRate: number };

type Delivery = { id: string; endpointId: string; event: string; status: number; duration: number; time: string; attempt: number };

type LogLevel = "info" | "warning" | "error" | "debug";

type LogEvent = { id: string; time: string; level: LogLevel; service: string; message: string; requestId: string; payload: Record<string, string | number | boolean> };

type AuditEntry = { id: string; actor: string; actorHue: number; action: string; target: string; time: string; day: string; ip: string; category: "access" | "members" | "billing" | "settings" | "data" };

type Flag = { key: string; name: string; description: string; environments: Record<"development" | "staging" | "production", boolean>; rollout: number; updated: string };

type Integration = { id: string; name: string; description: string; hue: number; connected: boolean; account?: string; scopes: ReadonlyArray<string> };

type ServiceStatus = "operational" | "degraded" | "outage";

type Service = { id: string; name: string; status: ServiceStatus; uptime: ReadonlyArray<number> };

const workspaces: ReadonlyArray<Workspace> = [
  { id: "w1", name: "Fenix Studio", plan: "Pro", members: 12, hue: 262, role: "Owner" },
  { id: "w2", name: "North Agency", plan: "Business", members: 48, hue: 150, role: "Admin" },
  { id: "w3", name: "Personal projects", plan: "Free", members: 1, hue: 30, role: "Owner" },
];

const usageLabels: Record<UsageKey, { label: string; unit: string }> = {
  members: { label: "Members", unit: "" },
  projects: { label: "Projects", unit: "" },
  storage: { label: "Storage", unit: "GB" },
  api: { label: "API calls", unit: "" },
};

const plans: ReadonlyArray<Plan> = [
  { id: "free", name: "Free", monthly: 0, yearly: 0, description: "For getting started on your own", limits: { members: 3, projects: 3, storage: 2, api: 10000 }, features: ["3 projects", "2 GB of storage", "Community support"] },
  { id: "pro", name: "Pro", monthly: 18, yearly: 15, description: "For small teams that are growing", limits: { members: 15, projects: 50, storage: 100, api: 250000 }, features: ["50 projects", "100 GB of storage", "Webhooks and API", "Email support"], popular: true },
  { id: "business", name: "Business", monthly: 42, yearly: 35, description: "For companies with security needs", limits: { members: 500, projects: 1000, storage: 2000, api: 5000000 }, features: ["Unlimited projects", "2 TB of storage", "SSO and audit log", "99.95% SLA and dedicated support"] },
];

const usage: Record<UsageKey, number> = { members: 12, projects: 41, storage: 87.4, api: 231800 };

const webhookEvents: ReadonlyArray<{ value: string; group: string }> = [
  { value: "order.created", group: "Orders" },
  { value: "order.paid", group: "Orders" },
  { value: "order.refunded", group: "Orders" },
  { value: "customer.created", group: "Customers" },
  { value: "customer.updated", group: "Customers" },
  { value: "subscription.renewed", group: "Subscriptions" },
  { value: "subscription.canceled", group: "Subscriptions" },
  { value: "invoice.issued", group: "Invoices" },
];

const endpoints: ReadonlyArray<WebhookEndpoint> = [
  { id: "we1", url: "https://api.shop.example/webhooks/fenix", description: "Order sync", events: ["order.created", "order.paid", "order.refunded"], enabled: true, secret: "whsec_8f3k2Lq9xVb7Rt4mNz1Ye6Ws", successRate: 99.2 },
  { id: "we2", url: "https://hooks.crm.example/in/7d1c", description: "Sales CRM", events: ["customer.created", "customer.updated"], enabled: true, secret: "whsec_2Pn5Hs8Qw1Jd4Kx7Lc3Vb9Rm", successRate: 86.5 },
  { id: "we3", url: "https://accounting.example/fenix", description: "Accounting", events: ["invoice.issued"], enabled: false, secret: "whsec_6Tg1Mz4Ny8Bq2Wr5Ks9Hd3Lp", successRate: 100 },
];

const deliveries: ReadonlyArray<Delivery> = [
  { id: "d1", endpointId: "we1", event: "order.paid", status: 200, duration: 142, time: "14:32:08", attempt: 1 },
  { id: "d2", endpointId: "we2", event: "customer.updated", status: 500, duration: 2031, time: "14:30:51", attempt: 3 },
  { id: "d3", endpointId: "we1", event: "order.created", status: 200, duration: 98, time: "14:29:12", attempt: 1 },
  { id: "d4", endpointId: "we2", event: "customer.created", status: 408, duration: 10000, time: "14:21:40", attempt: 2 },
  { id: "d5", endpointId: "we1", event: "order.refunded", status: 200, duration: 176, time: "13:58:03", attempt: 1 },
  { id: "d6", endpointId: "we2", event: "customer.created", status: 200, duration: 231, time: "13:44:19", attempt: 1 },
];

const services = ["api", "auth", "payments", "worker", "webhook"] as const;
const messages: Record<LogLevel, ReadonlyArray<string>> = {
  info: ["Request completed", "User authenticated", "Payment confirmed", "Job completed", "Webhook delivered"],
  warning: ["Slow response over 1 s", "Approaching rate limit", "Retry scheduled"],
  error: ["Database connection timed out", "Invalid webhook signature", "Payment declined by the bank"],
  debug: ["Cache refreshed", "Token renewed", "Queue drained"],
};

function seeded(seed: number) {
  let value = ((seed * 2654435761) % 2147483646) + 1;
  const next = () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
  next();
  next();
  return next;
}

function makeEvent(index: number, base = Date.UTC(2026, 10, 27, 14, 32, 10)): LogEvent {
  const next = seeded(index * 97 + 13);
  const roll = next();
  const level: LogLevel = roll < 0.08 ? "error" : roll < 0.2 ? "warning" : roll < 0.3 ? "debug" : "info";
  const service = services[Math.floor(next() * services.length)] ?? "api";
  const pool = messages[level];
  const message = pool[Math.floor(next() * pool.length)] ?? "";
  const time = new Date(base - index * 3700).toISOString().slice(11, 23);
  const requestId = `req_${Math.floor(next() * 1e10).toString(36)}`;
  return { id: `e${index}`, time, level, service, message, requestId, payload: { method: next() > 0.5 ? "POST" : "GET", path: `/v1/${service}/${Math.floor(next() * 900 + 100)}`, status: level === "error" ? 500 : level === "warning" ? 429 : 200, duration_ms: Math.floor(next() * (level === "warning" ? 1800 : 300)) + 12, region: next() > 0.5 ? "eu-south-1" : "eu-west-1" } };
}

const auditLog: ReadonlyArray<AuditEntry> = [
  { id: "a1", actor: "Emma Carter", actorHue: 330, action: "invited", target: "sarah@studio.example as Admin", time: "2:12 PM", day: "Today", ip: "93.41.12.8", category: "members" },
  { id: "a2", actor: "Marcus Brown", actorHue: 30, action: "created the API key", target: "Production · read-only", time: "11:47 AM", day: "Today", ip: "151.22.4.190", category: "settings" },
  { id: "a3", actor: "Emma Carter", actorHue: 330, action: "changed the plan to", target: "Pro yearly", time: "9:03 AM", day: "Today", ip: "93.41.12.8", category: "billing" },
  { id: "a4", actor: "System", actorHue: 220, action: "blocked a sign-in from", target: "an unusual country (Brazil)", time: "11:41 PM", day: "Yesterday", ip: "177.8.33.2", category: "access" },
  { id: "a5", actor: "Luke Foster", actorHue: 210, action: "exported", target: "Customers (2,418 rows)", time: "5:20 PM", day: "Yesterday", ip: "79.56.201.14", category: "data" },
  { id: "a6", actor: "Ellen Morgan", actorHue: 60, action: "enabled SSO sign-in for", target: "the studio.example domain", time: "10:05 AM", day: "Yesterday", ip: "2.36.140.77", category: "settings" },
  { id: "a7", actor: "Marcus Brown", actorHue: 30, action: "removed", target: "david@external.example", time: "4:52 PM", day: "November 24", ip: "151.22.4.190", category: "members" },
  { id: "a8", actor: "Emma Carter", actorHue: 330, action: "turned on two-step verification", target: "for all members", time: "12:30 PM", day: "November 24", ip: "93.41.12.8", category: "access" },
];

const flags: ReadonlyArray<Flag> = [
  { key: "new-checkout", name: "New checkout", description: "Three-step checkout with express payment", environments: { development: true, staging: true, production: true }, rollout: 25, updated: "2h ago" },
  { key: "ai-search", name: "AI search", description: "Generated answers in the search bar", environments: { development: true, staging: true, production: false }, rollout: 0, updated: "yesterday" },
  { key: "glass-theme", name: "Liquid Glass theme", description: "New translucent materials across the interface", environments: { development: true, staging: false, production: false }, rollout: 0, updated: "3 days ago" },
  { key: "export-pdf", name: "Export to PDF", description: "Downloadable reports from every dashboard", environments: { development: true, staging: true, production: true }, rollout: 100, updated: "1 week ago" },
];

const integrations: ReadonlyArray<Integration> = [
  { id: "i1", name: "Team chat", description: "Notifications and commands in your team channels", hue: 300, connected: true, account: "fenix-studio", scopes: ["Read channels", "Send messages"] },
  { id: "i2", name: "Calendar", description: "Deadlines and meetings, kept in sync", hue: 210, connected: true, account: "emma@studio.example", scopes: ["Read events", "Create events"] },
  { id: "i3", name: "Code repository", description: "Link commits and pull requests to tasks", hue: 260, connected: false, scopes: ["Read repositories", "Read pull requests"] },
  { id: "i4", name: "File storage", description: "Attach documents from the cloud", hue: 45, connected: false, scopes: ["Read selected files"] },
  { id: "i5", name: "Accounting", description: "Send invoices and payments automatically", hue: 150, connected: true, account: "Fenix Studio Inc.", scopes: ["Create invoices", "Read payments"] },
];

function uptimeFor(seed: number, incidents: ReadonlyArray<[number, number]>): Array<number> {
  const next = seeded(seed);
  return Array.from({ length: 90 }, (_, day) => {
    const incident = incidents.find(([at]) => at === day);
    if (incident) return incident[1];
    return next() > 0.985 ? 99.5 + Math.round(next() * 40) / 100 : 100;
  });
}

const statusServices: ReadonlyArray<Service> = [
  { id: "app", name: "Web app", status: "operational", uptime: uptimeFor(3, [[61, 97.8]]) },
  { id: "api", name: "API", status: "operational", uptime: uptimeFor(5, [[61, 96.2], [74, 99.1]]) },
  { id: "webhook", name: "Webhooks", status: "degraded", uptime: uptimeFor(7, [[89, 98.4]]) },
  { id: "auth", name: "Sign-in and SSO", status: "operational", uptime: uptimeFor(11, []) },
  { id: "payments", name: "Payments", status: "operational", uptime: uptimeFor(13, [[33, 99.3]]) },
];

const incidents = [
  { id: "inc1", title: "Webhook delivery delays", status: "Monitoring", day: "November 27", updates: [{ time: "2:05 PM", text: "We applied a fix. Deliveries are returning to normal times." }, { time: "1:20 PM", text: "We are investigating delays of up to 5 minutes for some endpoints." }] },
  { id: "inc2", title: "Intermittent API errors", status: "Resolved", day: "October 29", updates: [{ time: "10:42 AM", text: "The issue is resolved. It was caused by a load balancer update." }] },
];

export { auditLog, deliveries, endpoints, flags, incidents, integrations, makeEvent, plans, seeded, statusServices, usage, usageLabels, webhookEvents, workspaces };
export type { AuditEntry, Delivery, Flag, Integration, LogEvent, LogLevel, Plan, Service, ServiceStatus, UsageKey, WebhookEndpoint, Workspace };
