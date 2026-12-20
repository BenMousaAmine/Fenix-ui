"use client";

import { Section } from "@/components/sections/section";
import { pieceDemos } from "@/components/sections/piece-demos";
import { CodeBlock } from "@/components/site/copy";
import { buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { addCommand, counts } from "@/lib/library";

export function Pieces() {
  return (
    <Section id="pieces" title="Take one piece, keep the code" lead="Each piece lands in your project as a file you can read and change. Nothing to update behind your back, nothing to fight with.">
      <Tabs defaultValue="calendar" className="gap-4">
        <div className="-mx-[var(--fenix-gutter)] overflow-x-auto px-[var(--fenix-gutter)] py-1 [scrollbar-width:none]">
          <TabsList variant="pill">
            {pieceDemos.map((piece) => (
              <TabsTrigger key={piece.name} value={piece.name}>
                {piece.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {pieceDemos.map((piece) => (
          <TabsContent key={piece.name} value={piece.name} className="grid gap-4 @4xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="flex min-h-96 items-center justify-center rounded-2xl border border-border bg-card p-6">
              <piece.component />
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <CodeBlock label="Add it" code={addCommand(piece.name)} />
              <CodeBlock label="Use it" code={piece.code} className="flex-1" />
            </div>
          </TabsContent>
        ))}
      </Tabs>
      <a href="#components" className={buttonVariants({ variant: "outline", size: "lg", className: "mt-6" })}>
        See all {counts.components} components
      </a>
    </Section>
  );
}
