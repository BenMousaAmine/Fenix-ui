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
  eyebrow = "FAQ",
  title = "Everything you want to know",
  description = "If the answer isn't here, message us: we reply in 6 minutes on average.",
  items = [
    { question: "Can I try it without a credit card?", answer: "Yes. The 14-day trial doesn't ask for payment details, and at the end you move to the free plan unless you choose otherwise." },
    { question: "How do I import the data I already have?", answer: "You can upload Excel or CSV files, or connect Shopify, WooCommerce and the most popular ERPs. The guided setup shows you a preview before importing." },
    { question: "Where is my data stored?", answer: "On servers in the US, in Virginia and Oregon. We back up every day and keep backups for 30 days." },
    { question: "Can I cancel anytime?", answer: "Yes, in two clicks from Settings. You can export all your data at any time, including for 30 days after you cancel." },
    { question: "Do you send invoices?", answer: "Yes, you get an invoice by email every month, ready for your accountant." },
  ],
  contact = { label: "Contact support", href: "#" },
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
