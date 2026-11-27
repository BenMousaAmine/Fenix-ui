import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";

type ContentSectionProps = {
  eyebrow?: string;
  title?: string;
  lead?: ReactNode;
  children?: ReactNode;
  media?: ReactNode;
  className?: string;
};

function DefaultBody() {
  return (
    <>
      <p>
        Nel 2019 gestivamo un negozio online con tre persone e undici strumenti diversi. Ogni lunedì passavamo la mattina a copiare numeri da un foglio all'altro, e il martedì scoprivamo che erano già vecchi.
      </p>
      <p>Fenix è nato per risolvere quel problema: un posto solo dove ordini, clienti e magazzino parlano la stessa lingua.</p>
      <ul>
        {["Un'unica fonte di verità per tutto il team", "Numeri aggiornati mentre succedono", "Automazioni che chiunque può costruire"].map((item) => (
          <li key={item}>
            <Check aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <blockquote>
        <p>&ldquo;Il miglior software è quello che non ti accorgi di usare. Ti accorgi solo del tempo che ti restituisce.&rdquo;</p>
        <cite>Giulia Rinaldi, cofondatrice</cite>
      </blockquote>
      <h3>Cosa abbiamo imparato</h3>
      <p>Ogni funzione nuova parte da una conversazione con un cliente. Se non riusciamo a spiegarla in una frase, non la costruiamo.</p>
    </>
  );
}

function ContentSection({
  eyebrow = "La nostra storia",
  title = "Da un problema di lunedì mattina a 4.000 aziende",
  lead = "Come tre persone stanche di copiare numeri hanno costruito lo strumento che volevano usare.",
  children,
  media,
  className,
}: ContentSectionProps) {
  return (
    <section data-slot="content-section" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
          <h2 className="mt-4 text-balance text-display-sm tracking-tight">{title}</h2>
          <p className="mt-6 text-pretty text-body-lg text-muted-foreground">{lead}</p>
          <div className="mt-8 overflow-hidden rounded-3xl border border-border">
            {media ?? <div role="img" aria-label="Il team al lavoro" className="aspect-[4/3] [background:radial-gradient(80%_80%_at_20%_20%,oklch(0.78_0.12_262/0.6),transparent),radial-gradient(70%_70%_at_90%_80%,oklch(0.78_0.14_30/0.5),transparent),var(--muted)]" />}
          </div>
        </div>
        <div className="flex max-w-prose flex-col gap-5 text-body-lg text-muted-foreground [&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-6 [&_blockquote_p]:text-title-sm [&_blockquote_p]:text-foreground [&_cite]:mt-3 [&_cite]:block [&_cite]:text-body-sm [&_cite]:not-italic [&_h3]:mt-6 [&_h3]:text-title [&_h3]:text-foreground [&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li]:text-foreground [&_li_svg]:mt-1.5 [&_li_svg]:size-4 [&_li_svg]:shrink-0 [&_li_svg]:text-primary [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-3">
          {children ?? <DefaultBody />}
        </div>
      </BlockContainer>
    </section>
  );
}

export { ContentSection };
