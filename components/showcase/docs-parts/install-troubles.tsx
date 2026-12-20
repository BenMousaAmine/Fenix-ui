"use client";

import { InlineCode, TextLink } from "@/components/showcase/docs-prose";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/fenix-ui/ui/accordion";

const troubles = [
  { question: "The command stops and asks to overwrite utils.ts", answer: <>Answer yes, or run it again with <InlineCode>--overwrite</InlineCode>. The shadcn setup writes its own <InlineCode>utils.ts</InlineCode> and <InlineCode>button.tsx</InlineCode>, and Fenix needs its versions.</> },
  { question: "Colors are still the gray ones from shadcn", answer: <>The <InlineCode>:root</InlineCode> and <InlineCode>.dark</InlineCode> blocks that shadcn wrote come after the Fenix import and win over it. Delete them from <InlineCode>globals.css</InlineCode>.</> },
  { question: "Text shows in the wrong font", answer: <>Fenix reads <InlineCode>--font-geist-sans</InlineCode>. Check that the layout sets it on the html element, or <TextLink href="/docs/theming">use your own font</TextLink>.</> },
  { question: "Glass looks blurred but does not bend what is behind it", answer: <>Real bending works in Chrome, Edge and other Chromium browsers. In those, check that <InlineCode>LensFilter</InlineCode> is in the layout. Safari and Firefox always show the blur.</> },
];

export function InstallTroubles() {
  return (
    <Accordion>
      {troubles.map((trouble) => (
        <AccordionItem key={trouble.question} value={trouble.question}>
          <AccordionTrigger className="min-h-11 text-body">{trouble.question}</AccordionTrigger>
          <AccordionContent className="max-w-[64ch] text-body">{trouble.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
