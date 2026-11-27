function plansFor(signupHref: string, salesHref: string) {
  return [
    { id: "starter", name: "Starter", description: "Per chi inizia e vuole ordine subito.", monthly: 0, yearly: 0, cta: { label: "Inizia gratis", href: signupHref }, features: ["Fino a 3 persone", "1.000 ordini al mese", "Report di base", "Supporto via email"] },
    { id: "pro", name: "Pro", description: "Per team che crescono e automatizzano.", monthly: 24, yearly: 19, cta: { label: "Prova Pro per 14 giorni", href: signupHref }, features: ["Persone illimitate", "Ordini illimitati", "Automazioni avanzate", "Integrazioni premium", "Supporto in chat in italiano"], featured: true },
    { id: "enterprise", name: "Enterprise", description: "Per aziende con requisiti specifici.", monthly: null, yearly: null, priceLabel: "Su misura", cta: { label: "Parla con le vendite", href: salesHref }, features: ["SSO e SCIM", "Contratto e SLA dedicati", "Dati in regione a scelta", "Account manager"] },
  ];
}

export { plansFor };
