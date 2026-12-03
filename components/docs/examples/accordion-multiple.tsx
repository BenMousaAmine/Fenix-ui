import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/fenix-ui/ui/accordion";

const steps = [
  { value: "account", title: "Create the account", text: "Name, email and a password, or sign in with Google." },
  { value: "team", title: "Invite the team", text: "Add people by email. They join with the role you pick." },
  { value: "data", title: "Import your data", text: "Upload a CSV or connect one of 80 apps." },
];

export default function AccordionMultiple() {
  return (
    <Accordion multiple defaultValue={["account", "team"]} className="max-w-md">
      {steps.map((step) => (
        <AccordionItem key={step.value} value={step.value}>
          <AccordionTrigger>{step.title}</AccordionTrigger>
          <AccordionContent>{step.text}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
