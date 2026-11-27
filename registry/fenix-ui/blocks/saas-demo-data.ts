type Workspace = { id: string; name: string; plan: "Free" | "Pro" | "Business"; members: number; hue: number; role: "Proprietario" | "Admin" | "Membro" };

type Plan = { id: "free" | "pro" | "business"; name: string; monthly: number; yearly: number; description: string; limits: Record<UsageKey, number>; features: ReadonlyArray<string>; popular?: boolean };

type UsageKey = "members" | "projects" | "storage" | "api";

type WebhookEndpoint = { id: string; url: string; description: string; events: ReadonlyArray<string>; enabled: boolean; secret: string; successRate: number };

type Delivery = { id: string; endpointId: string; event: string; status: number; duration: number; time: string; attempt: number };

type LogLevel = "info" | "warning" | "error" | "debug";

type LogEvent = { id: string; time: string; level: LogLevel; service: string; message: string; requestId: string; payload: Record<string, string | number | boolean> };

type AuditEntry = { id: string; actor: string; actorHue: number; action: string; target: string; time: string; day: string; ip: string; category: "accesso" | "membri" | "fatturazione" | "impostazioni" | "dati" };

type Flag = { key: string; name: string; description: string; environments: Record<"sviluppo" | "staging" | "produzione", boolean>; rollout: number; updated: string };

type Integration = { id: string; name: string; description: string; hue: number; connected: boolean; account?: string; scopes: ReadonlyArray<string> };

type ServiceStatus = "operativo" | "degradato" | "interrotto";

type Service = { id: string; name: string; status: ServiceStatus; uptime: ReadonlyArray<number> };

const workspaces: ReadonlyArray<Workspace> = [
  { id: "w1", name: "Fenix Studio", plan: "Pro", members: 12, hue: 262, role: "Proprietario" },
  { id: "w2", name: "Agenzia Nord", plan: "Business", members: 48, hue: 150, role: "Admin" },
  { id: "w3", name: "Progetti personali", plan: "Free", members: 1, hue: 30, role: "Proprietario" },
];

const usageLabels: Record<UsageKey, { label: string; unit: string }> = {
  members: { label: "Membri", unit: "" },
  projects: { label: "Progetti", unit: "" },
  storage: { label: "Spazio", unit: "GB" },
  api: { label: "Chiamate API", unit: "" },
};

const plans: ReadonlyArray<Plan> = [
  { id: "free", name: "Free", monthly: 0, yearly: 0, description: "Per iniziare da soli", limits: { members: 3, projects: 3, storage: 2, api: 10000 }, features: ["3 progetti", "2 GB di spazio", "Supporto della community"] },
  { id: "pro", name: "Pro", monthly: 18, yearly: 15, description: "Per team piccoli che crescono", limits: { members: 15, projects: 50, storage: 100, api: 250000 }, features: ["50 progetti", "100 GB di spazio", "Webhook e API", "Supporto via email"], popular: true },
  { id: "business", name: "Business", monthly: 42, yearly: 35, description: "Per aziende con esigenze di sicurezza", limits: { members: 500, projects: 1000, storage: 2000, api: 5000000 }, features: ["Progetti illimitati", "2 TB di spazio", "SSO e registro attività", "SLA 99,95% e supporto dedicato"] },
];

const usage: Record<UsageKey, number> = { members: 12, projects: 41, storage: 87.4, api: 231800 };

const webhookEvents: ReadonlyArray<{ value: string; group: string }> = [
  { value: "ordine.creato", group: "Ordini" },
  { value: "ordine.pagato", group: "Ordini" },
  { value: "ordine.rimborsato", group: "Ordini" },
  { value: "cliente.creato", group: "Clienti" },
  { value: "cliente.aggiornato", group: "Clienti" },
  { value: "abbonamento.rinnovato", group: "Abbonamenti" },
  { value: "abbonamento.annullato", group: "Abbonamenti" },
  { value: "fattura.emessa", group: "Fatture" },
];

const endpoints: ReadonlyArray<WebhookEndpoint> = [
  { id: "we1", url: "https://api.negozio.example/webhooks/fenix", description: "Sincronizzazione ordini", events: ["ordine.creato", "ordine.pagato", "ordine.rimborsato"], enabled: true, secret: "whsec_8f3k2Lq9xVb7Rt4mNz1Ye6Ws", successRate: 99.2 },
  { id: "we2", url: "https://hooks.crm.example/in/7d1c", description: "CRM vendite", events: ["cliente.creato", "cliente.aggiornato"], enabled: true, secret: "whsec_2Pn5Hs8Qw1Jd4Kx7Lc3Vb9Rm", successRate: 86.5 },
  { id: "we3", url: "https://contabilita.example/fenix", description: "Contabilità", events: ["fattura.emessa"], enabled: false, secret: "whsec_6Tg1Mz4Ny8Bq2Wr5Ks9Hd3Lp", successRate: 100 },
];

const deliveries: ReadonlyArray<Delivery> = [
  { id: "d1", endpointId: "we1", event: "ordine.pagato", status: 200, duration: 142, time: "14:32:08", attempt: 1 },
  { id: "d2", endpointId: "we2", event: "cliente.aggiornato", status: 500, duration: 2031, time: "14:30:51", attempt: 3 },
  { id: "d3", endpointId: "we1", event: "ordine.creato", status: 200, duration: 98, time: "14:29:12", attempt: 1 },
  { id: "d4", endpointId: "we2", event: "cliente.creato", status: 408, duration: 10000, time: "14:21:40", attempt: 2 },
  { id: "d5", endpointId: "we1", event: "ordine.rimborsato", status: 200, duration: 176, time: "13:58:03", attempt: 1 },
  { id: "d6", endpointId: "we2", event: "cliente.creato", status: 200, duration: 231, time: "13:44:19", attempt: 1 },
];

const services = ["api", "auth", "pagamenti", "worker", "webhook"] as const;
const messages: Record<LogLevel, ReadonlyArray<string>> = {
  info: ["Richiesta completata", "Utente autenticato", "Pagamento confermato", "Job completato", "Webhook consegnato"],
  warning: ["Risposta lenta oltre 1 s", "Limite di richieste vicino", "Nuovo tentativo programmato"],
  error: ["Connessione al database scaduta", "Firma del webhook non valida", "Pagamento rifiutato dalla banca"],
  debug: ["Cache aggiornata", "Token rinnovato", "Coda svuotata"],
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
  return { id: `e${index}`, time, level, service, message, requestId, payload: { metodo: next() > 0.5 ? "POST" : "GET", percorso: `/v1/${service}/${Math.floor(next() * 900 + 100)}`, stato: level === "error" ? 500 : level === "warning" ? 429 : 200, durata_ms: Math.floor(next() * (level === "warning" ? 1800 : 300)) + 12, regione: next() > 0.5 ? "eu-south-1" : "eu-west-1" } };
}

const auditLog: ReadonlyArray<AuditEntry> = [
  { id: "a1", actor: "Giulia Rinaldi", actorHue: 330, action: "ha invitato", target: "sara@studio.example come Admin", time: "14:12", day: "Oggi", ip: "93.41.12.8", category: "membri" },
  { id: "a2", actor: "Marco Bianchi", actorHue: 30, action: "ha creato la chiave API", target: "Produzione · sola lettura", time: "11:47", day: "Oggi", ip: "151.22.4.190", category: "impostazioni" },
  { id: "a3", actor: "Giulia Rinaldi", actorHue: 330, action: "ha cambiato il piano in", target: "Pro annuale", time: "09:03", day: "Oggi", ip: "93.41.12.8", category: "fatturazione" },
  { id: "a4", actor: "Sistema", actorHue: 220, action: "ha bloccato un accesso da", target: "Paese insolito (Brasile)", time: "23:41", day: "Ieri", ip: "177.8.33.2", category: "accesso" },
  { id: "a5", actor: "Luca Ferri", actorHue: 210, action: "ha esportato", target: "Clienti (2.418 righe)", time: "17:20", day: "Ieri", ip: "79.56.201.14", category: "dati" },
  { id: "a6", actor: "Elena Moretti", actorHue: 60, action: "ha attivato l'accesso SSO per", target: "il dominio studio.example", time: "10:05", day: "Ieri", ip: "2.36.140.77", category: "impostazioni" },
  { id: "a7", actor: "Marco Bianchi", actorHue: 30, action: "ha rimosso", target: "davide@esterni.example", time: "16:52", day: "24 novembre", ip: "151.22.4.190", category: "membri" },
  { id: "a8", actor: "Giulia Rinaldi", actorHue: 330, action: "ha attivato la verifica in due passaggi", target: "per tutti i membri", time: "12:30", day: "24 novembre", ip: "93.41.12.8", category: "accesso" },
];

const flags: ReadonlyArray<Flag> = [
  { key: "nuovo-checkout", name: "Nuovo checkout", description: "Checkout in tre passi con pagamento rapido", environments: { sviluppo: true, staging: true, produzione: true }, rollout: 25, updated: "2 h fa" },
  { key: "ricerca-ai", name: "Ricerca con AI", description: "Risposte generate nella barra di ricerca", environments: { sviluppo: true, staging: true, produzione: false }, rollout: 0, updated: "ieri" },
  { key: "tema-vetro", name: "Tema vetro liquido", description: "Nuovi materiali trasparenti nell'interfaccia", environments: { sviluppo: true, staging: false, produzione: false }, rollout: 0, updated: "3 giorni fa" },
  { key: "export-pdf", name: "Esporta in PDF", description: "Report scaricabili da ogni dashboard", environments: { sviluppo: true, staging: true, produzione: true }, rollout: 100, updated: "1 settimana fa" },
];

const integrations: ReadonlyArray<Integration> = [
  { id: "i1", name: "Chat aziendale", description: "Notifiche e comandi nei canali del team", hue: 300, connected: true, account: "fenix-studio", scopes: ["Leggere i canali", "Scrivere messaggi"] },
  { id: "i2", name: "Calendario", description: "Scadenze e riunioni sincronizzate", hue: 210, connected: true, account: "giulia@studio.example", scopes: ["Leggere gli eventi", "Creare eventi"] },
  { id: "i3", name: "Repository di codice", description: "Collega commit e pull request alle attività", hue: 260, connected: false, scopes: ["Leggere i repository", "Leggere le pull request"] },
  { id: "i4", name: "Archivio file", description: "Allega documenti dal cloud", hue: 45, connected: false, scopes: ["Leggere i file selezionati"] },
  { id: "i5", name: "Contabilità", description: "Invia fatture e incassi automaticamente", hue: 150, connected: true, account: "Studio Fenix Srl", scopes: ["Creare fatture", "Leggere i pagamenti"] },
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
  { id: "app", name: "Applicazione web", status: "operativo", uptime: uptimeFor(3, [[61, 97.8]]) },
  { id: "api", name: "API", status: "operativo", uptime: uptimeFor(5, [[61, 96.2], [74, 99.1]]) },
  { id: "webhook", name: "Webhook", status: "degradato", uptime: uptimeFor(7, [[89, 98.4]]) },
  { id: "auth", name: "Accesso e SSO", status: "operativo", uptime: uptimeFor(11, []) },
  { id: "pagamenti", name: "Pagamenti", status: "operativo", uptime: uptimeFor(13, [[33, 99.3]]) },
];

const incidents = [
  { id: "inc1", title: "Ritardi nella consegna dei webhook", status: "In monitoraggio", day: "27 novembre", updates: [{ time: "14:05", text: "Abbiamo applicato una correzione. Le consegne stanno tornando nei tempi normali." }, { time: "13:20", text: "Stiamo indagando su ritardi fino a 5 minuti per alcuni endpoint." }] },
  { id: "inc2", title: "Errori intermittenti delle API", status: "Risolto", day: "29 ottobre", updates: [{ time: "10:42", text: "Il problema è risolto. Era dovuto a un aggiornamento del bilanciatore." }] },
];

export { auditLog, deliveries, endpoints, flags, incidents, integrations, makeEvent, plans, seeded, statusServices, usage, usageLabels, webhookEvents, workspaces };
export type { AuditEntry, Delivery, Flag, Integration, LogEvent, LogLevel, Plan, Service, ServiceStatus, UsageKey, WebhookEndpoint, Workspace };
