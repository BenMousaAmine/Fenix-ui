import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Grain } from "@/registry/fenix-ui/effects/grain";
import { Pattern } from "@/registry/fenix-ui/effects/pattern";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type CtaProps = {
  title?: ReactNode;
  description?: ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  note?: string;
  className?: string;
};

function Cta({
  title = "Pronto a lavorare meglio da lunedì?",
  description = "Crea il tuo spazio in due minuti. Ti aiutiamo noi a importare i dati.",
  primary = { label: "Inizia gratis", href: "#" },
  secondary = { label: "Prenota una demo", href: "#" },
  note = "Nessuna carta di credito richiesta · Disdici quando vuoi",
  className,
}: CtaProps) {
  return (
    <section data-slot="cta" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-fenix-black px-6 py-20 text-center text-fenix-white sm:px-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_120%,oklch(0.6_0.22_262/0.9),transparent),radial-gradient(40%_60%_at_10%_0%,oklch(0.65_0.2_300/0.5),transparent),radial-gradient(40%_60%_at_90%_0%,oklch(0.7_0.15_200/0.45),transparent)]" />
          <Pattern variant="grid" size={40} color="rgb(255 255 255 / 0.08)" fade="radial" />
          <Grain opacity={0.15} className="-z-10" />
          <h2 className="mx-auto max-w-3xl text-balance text-display tracking-tight">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-body-lg text-white/75">{description}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={primary.href} className={cn(buttonVariants({ size: "lg" }), "bg-white text-black hover:bg-white/90")}>
              {primary.label}
              <ArrowRight />
            </a>
            <a href={secondary.href} className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "text-white hover:bg-white/10")}>
              {secondary.label}
            </a>
          </div>
          {note && <p className="mt-6 text-footnote text-white/55">{note}</p>}
        </div>
      </BlockContainer>
    </section>
  );
}

export { Cta };
