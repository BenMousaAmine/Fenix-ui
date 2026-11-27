import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/fenix-ui/ui/accordion";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type FaqItem = { question: string; answer: string };

type FaqProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: ReadonlyArray<FaqItem>;
  contact?: { label: string; href: string };
  className?: string;
};

function Faq({
  eyebrow = "Domande frequenti",
  title = "Tutto quello che vuoi sapere",
  description = "Se la risposta non è qui, scrivici: rispondiamo in media in 6 minuti.",
  items = [
    { question: "Posso provarlo senza carta di credito?", answer: "Sì. La prova di 14 giorni non chiede dati di pagamento e alla fine passi al piano gratuito se non scegli altro." },
    { question: "Come importo i dati che ho già?", answer: "Puoi caricare file Excel o CSV, oppure collegare Shopify, WooCommerce e i gestionali più diffusi. La procedura guidata ti mostra un'anteprima prima di importare." },
    { question: "Dove sono conservati i miei dati?", answer: "Su server in Europa, a Francoforte e Milano. Facciamo backup ogni giorno e li conserviamo per 30 giorni." },
    { question: "Posso disdire quando voglio?", answer: "Sì, dalle impostazioni in due clic. Puoi esportare tutti i dati in qualsiasi momento, anche dopo la disdetta per 30 giorni." },
    { question: "Emettete fattura elettronica?", answer: "Sì, ricevi ogni mese la fattura elettronica direttamente nel tuo cassetto fiscale." },
  ],
  contact = { label: "Scrivi al supporto", href: "#" },
  className,
}: FaqProps) {
  return (
    <section data-slot="faq" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" className="lg:sticky lg:top-24 lg:self-start">
          <a href={contact.href} className={buttonVariants({ variant: "outline" })}>
            <MessageCircle />
            {contact.label}
          </a>
        </SectionHeading>
        <Accordion>
          {items.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger className="text-body">{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </BlockContainer>
    </section>
  );
}

export { Faq };
