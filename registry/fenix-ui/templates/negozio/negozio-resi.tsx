"use client";

import { Faq } from "@/registry/fenix-ui/blocks/faq";
import { Returns } from "@/registry/fenix-ui/blocks/returns";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { StoreLocator } from "@/registry/fenix-ui/blocks/store-locator";

export default function NegozioResi() {
  return (
    <>
      <div className="px-[var(--fenix-gutter)] py-12">
        <Returns />
      </div>
      <section className="border-t border-border py-16">
        <BlockContainer className="flex flex-col gap-6">
          <div>
            <h2 className="text-title">Preferisci un negozio?</h2>
            <p className="text-body text-muted-foreground">Puoi restituire gli acquisti online in qualsiasi negozio Bottega.</p>
          </div>
          <StoreLocator />
        </BlockContainer>
      </section>
      <Faq
        eyebrow="Resi"
        title="Domande frequenti sui resi"
        items={[
          { question: "Quanto tempo ho per restituire un prodotto?", answer: "Hai 30 giorni dalla consegna. I capi devono essere integri e con l'etichetta." },
          { question: "Il reso è gratuito?", answer: "Sì, sia nei punti di ritiro sia nei negozi. Ti mandiamo l'etichetta prepagata." },
          { question: "Quando ricevo il rimborso?", answer: "Entro 5–7 giorni lavorativi da quando riceviamo il pacco, sul metodo di pagamento originale." },
          { question: "Posso cambiare la taglia?", answer: "Certo: scegli il cambio al posto del rimborso e ti spediamo subito la nuova taglia." },
        ]}
      />
    </>
  );
}
