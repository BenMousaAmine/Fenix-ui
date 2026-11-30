import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Configurator } from "@/components/showcase/configurator";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Configuratore · Fenix UI",
};

export default function ConfiguratorPage() {
  return (
    <>
      <SiteHeader current="componenti" sections={[{ id: "configuratore", label: "Configuratore" }]} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-10 pt-20">
          <Link href="/componenti" className="inline-flex items-center gap-1.5 text-footnote text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Componenti
          </Link>
          <p className="mt-6 font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · configuratore</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Prova ogni variante, copia il codice.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Scegli il componente, cambia le opzioni e guarda il risultato dal vivo, con il tuo tema. Il codice si aggiorna mentre scegli.
          </p>
        </div>
        <section id="configuratore" className="border-t border-border py-12">
          <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
            <Configurator />
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · configuratore</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
