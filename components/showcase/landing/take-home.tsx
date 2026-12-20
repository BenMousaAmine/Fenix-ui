"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/showcase/copy";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { addCommand, commands } from "@/components/showcase/site-links";

export function TakeHome() {
  return (
    <section aria-labelledby="take-home" className="bg-primary px-[var(--fenix-gutter)] py-16 text-primary-foreground lg:py-20">
      <h2 id="take-home" className="max-w-[18ch] text-balance text-[clamp(2.25rem,5cqw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
        Put it in your project today.
      </h2>
      <div className="mt-10 grid gap-10 @4xl:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className="text-title">By hand</h3>
          <p className="text-body">Connect the library once, then add what you need by name.</p>
          <CodeBlock code={commands.registry} />
          <CodeBlock code={addCommand("calendar")} />
          <Link href="/docs/installation" className={buttonVariants({ variant: "outline", size: "lg", className: "mt-1 w-fit text-foreground" })}>
            Full installation guide
          </Link>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className="text-title">With Claude Code</h3>
          <p className="text-body">Give it the designer&rsquo;s method, then ask for a page in your own words.</p>
          <CodeBlock code={commands.skill} />
          <CodeBlock code="Make the page where I pack today's orders" />
          <Link href="/docs/claude-code" className={buttonVariants({ variant: "outline", size: "lg", className: "mt-1 w-fit text-foreground" })}>
            What it does for you
          </Link>
        </div>
      </div>
    </section>
  );
}
