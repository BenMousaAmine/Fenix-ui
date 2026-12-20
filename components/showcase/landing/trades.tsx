"use client";

import { useState } from "react";
import Link from "next/link";
import { TradeScreen } from "@/components/showcase/landing/trades/trade-screen";
import { TradeWord } from "@/components/showcase/landing/trades/trade-word";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { worldById, type World, type WorldId } from "@/components/showcase/landing/trades/worlds";

function Reasoning({ world }: { world: World }) {
  const rows = [
    { label: "Who opens it", text: world.brief.who },
    { label: "What they need first", text: world.brief.first },
    { label: "What must never happen", text: world.brief.worst },
    { label: "So the page is", text: world.brief.layout },
  ];
  return (
    <dl aria-live="polite" className="flex flex-col gap-3">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="text-footnote text-muted-foreground">{row.label}</dt>
          <dd className="text-body font-medium leading-snug">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Trades() {
  const [worldId, setWorldId] = useState<WorldId>("roastery");
  const world = worldById(worldId);
  return (
    <section aria-labelledby="trades" className="border-b border-border bg-background px-[var(--fenix-gutter)] py-16 lg:py-20">
      <h2 id="trades" className="text-[clamp(1.75rem,3.8cqw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.025em]">
        &ldquo;Make me the page I open every morning.
        <br />I run <TradeWord world={world} onWorld={setWorldId} />.&rdquo;
      </h2>
      <p className="mt-4 max-w-[66ch] text-pretty text-body-lg text-muted-foreground">The same request, three different pages. With the Fenix skill, Claude Code works out who the page is for before it picks a single component.</p>
      <div className="mt-10 grid gap-8 @4xl:grid-cols-[16rem_minmax(0,1fr)]">
        <div className="flex flex-col justify-between gap-6">
          <Reasoning world={world} />
          <Link href="/docs/claude-code" className={buttonVariants({ variant: "outline", className: "w-fit" })}>
            Use it with Claude Code
          </Link>
        </div>
        <TradeScreen key={world.id} world={world} />
      </div>
    </section>
  );
}
