import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/fenix-ui/ui/accordion";

const faqs = [
  { question: "Can I change plans later?", answer: "Yes. Upgrades apply right away and downgrades at the end of the billing period." },
  { question: "Do you offer refunds?", answer: "Within 30 days of a payment, for any reason." },
  { question: "Is there a free trial?", answer: "Every paid plan starts with 14 days free, no card needed." },
];

export default function AccordionDemo() {
  return (
    <Accordion className="max-w-md">
      {faqs.map((faq) => (
        <AccordionItem key={faq.question} value={faq.question}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
