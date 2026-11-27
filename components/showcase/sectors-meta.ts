export const sectors = [
  { slug: "e-commerce", title: "E-commerce", eyebrow: "Dal catalogo al reso", description: "Schede prodotto, carrello condiviso, checkout in tre passi, area cliente, resi e trova negozio.", count: 29, hue: 30 },
  { slug: "fintech", title: "Fintech", eyebrow: "Conti, carte e investimenti", description: "Saldo e movimenti, budget, gestione della carta, bonifici, cambio valuta, portafoglio e fatture.", count: 13, hue: 150 },
  { slug: "ai", title: "AI", eyebrow: "Chat, voce e agenti", description: "Chat con risposte in diretta, ragionamento, strumenti e fonti, modalità voce, immagini, agenti e anteprima affiancata.", count: 14, hue: 262 },
  { slug: "social", title: "Social e media", eyebrow: "Feed, storie e contenuti", description: "Feed con like animati, profilo, commenti, storie, galleria, podcast, lettore video e statistiche per creator.", count: 13, hue: 330 },
  { slug: "saas", title: "SaaS", eyebrow: "Workspace, piani e sviluppatori", description: "Workspace, piani e limiti, upgrade, prova gratuita, webhook, log in diretta, registro attività, feature flag, integrazioni e stato.", count: 11, hue: 210 },
] as const;

export type SectorSlug = (typeof sectors)[number]["slug"];
