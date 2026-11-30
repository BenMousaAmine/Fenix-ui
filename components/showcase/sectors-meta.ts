export const sectors = [
  { slug: "e-commerce", title: "E-commerce", eyebrow: "From catalog to returns", description: "Product pages, a shared cart, three-step checkout, customer account, returns and a store locator.", count: 29, hue: 30 },
  { slug: "fintech", title: "Fintech", eyebrow: "Accounts, cards and investments", description: "Balance and transactions, budgets, card controls, transfers, currency exchange, portfolio and invoices.", count: 13, hue: 150 },
  { slug: "ai", title: "AI", eyebrow: "Chat, voice and agents", description: "Chat with streaming answers, reasoning, tools and sources, voice mode, images, agents and a side-by-side preview.", count: 14, hue: 262 },
  { slug: "social", title: "Social and media", eyebrow: "Feeds, stories and content", description: "A feed with animated likes, profiles, comments, stories, a gallery, podcasts, a video player and creator analytics.", count: 13, hue: 330 },
  { slug: "saas", title: "SaaS", eyebrow: "Workspaces, plans and developers", description: "Workspaces, plans and limits, upgrades, free trials, webhooks, live logs, audit log, feature flags, integrations and status.", count: 11, hue: 210 },
] as const;

export type SectorSlug = (typeof sectors)[number]["slug"];
