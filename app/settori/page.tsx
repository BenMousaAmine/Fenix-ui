import type { Metadata } from "next";
import { SectorCommerce } from "@/components/showcase/sector-commerce";
import { SectorFintech } from "@/components/showcase/sector-fintech";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Settori · Fenix UI",
};

const sections = [
  { id: "e-commerce", label: "E-commerce" },
  { id: "fintech", label: "Fintech" },
] as const;

function GroupTitle({ id, eyebrow, title, description }: { id: string; eyebrow: string; title: string; description: string }) {
  return (
    <div id={id} className="scroll-mt-16 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-14">
        <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 className="mt-2 text-title-lg">{title}</h2>
        <p className="mt-2 max-w-prose text-body text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export default function SectorsPage() {
  return (
    <>
      <SiteHeader current="settori" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-14 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · ondata 5a · e-commerce e fintech</p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Blocchi pensati per un settore preciso.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Negozio completo, dal catalogo al reso, e app finanziaria, dal saldo alla fattura. Tutti i dati sono finti e ogni blocco li riceve da props.
          </p>
        </div>
        <GroupTitle id="e-commerce" eyebrow="01 · E-commerce" title="Dal catalogo al reso" description="Schede prodotto, carrello condiviso, checkout in tre passi, area cliente e pagine complete." />
        <SectorCommerce />
        <GroupTitle id="fintech" eyebrow="02 · Fintech" title="Conti, carte e investimenti" description="Saldo e movimenti, budget, controllo della carta, bonifici, cambio valuta, portafoglio e fatture." />
        <SectorFintech />
      </main>
      <Toaster position="bottom-right" />
    </>
  );
}
