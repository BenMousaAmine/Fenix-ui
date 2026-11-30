function plansFor(signupHref: string, salesHref: string) {
  return [
    { id: "starter", name: "Starter", description: "For teams getting started that want order from day one.", monthly: 0, yearly: 0, cta: { label: "Get started for free", href: signupHref }, features: ["Up to 3 people", "1,000 orders per month", "Basic reports", "Email support"] },
    { id: "pro", name: "Pro", description: "For growing teams that automate.", monthly: 24, yearly: 19, cta: { label: "Try Pro for 14 days", href: signupHref }, features: ["Unlimited people", "Unlimited orders", "Advanced automations", "Premium integrations", "Live chat support"], featured: true },
    { id: "enterprise", name: "Enterprise", description: "For companies with specific requirements.", monthly: null, yearly: null, priceLabel: "Custom", cta: { label: "Talk to sales", href: salesHref }, features: ["SSO and SCIM", "Dedicated contract and SLA", "Data in the region of your choice", "Account manager"] },
  ];
}

export { plansFor };
