"use client";

import { Cta } from "@/registry/fenix-ui/blocks/cta";
import { Faq } from "@/registry/fenix-ui/blocks/faq";
import { Pricing } from "@/registry/fenix-ui/blocks/pricing";
import { PricingCalculator } from "@/registry/fenix-ui/blocks/pricing-calculator";
import { PricingTable } from "@/registry/fenix-ui/blocks/pricing-table";
import { TrustStrip } from "@/registry/fenix-ui/blocks/trust-strip";
import { plansFor } from "@/registry/fenix-ui/templates/startup/startup-plans";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupPrezzi() {
  const to = useTemplateHref();
  return (
    <>
      <Pricing eyebrow="Prezzi" title="Un piano per ogni fase" description="Prova Pro gratis per 14 giorni. Nessuna carta richiesta." plans={plansFor(to("/accesso"), to("/contatti"))} />
      <TrustStrip />
      <PricingTable />
      <PricingCalculator />
      <Faq
        eyebrow="Fatturazione"
        title="Domande sui prezzi"
        items={[
          { question: "Posso cambiare piano quando voglio?", answer: "Sì. Passi a un piano superiore subito e paghi solo la differenza dei giorni rimasti." },
          { question: "Fate fattura elettronica?", answer: "Sì, emettiamo fattura elettronica tramite SDI per ogni pagamento." },
          { question: "Ci sono sconti per non profit e scuole?", answer: "Il 50% su tutti i piani. Scrivici dalla pagina contatti." },
          { question: "Cosa succede se supero i limiti?", answer: "Ti avvisiamo prima. Nessun blocco improvviso e nessun costo nascosto." },
        ]}
        contact={{ label: "Parla con le vendite", href: to("/contatti") }}
      />
      <Cta primary={{ label: "Inizia gratis", href: to("/accesso") }} secondary={{ label: "Prenota una demo", href: to("/contatti") }} />
    </>
  );
}
