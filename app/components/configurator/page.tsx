import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Configurator } from "@/components/showcase/configurator";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Configurator · Fenix UI",
  description: "Pick a React component, change its options, see the result live in your theme and copy the code.",
};

export default function ConfiguratorPage() {
  return (
    <>
      <SiteHeader current="components" sections={[{ id: "configurator", label: "Configurator" }]} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-10 pt-20">
          <Link href="/components" className="inline-flex items-center gap-1.5 text-footnote text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Components
          </Link>
          <p className="mt-6 text-body-sm text-muted-foreground">Fenix UI · configurator</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Try every variant, copy the code.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Pick a component, change its options and see the result live, with your theme. The code updates as you choose.
          </p>
        </div>
        <section id="configurator" className="border-t border-border py-12">
          <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
            <Configurator />
          </div>
        </section>
      </main>
      <SiteFooter />
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · configurator</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
