import type { LucideIcon } from "lucide-react";
import { Compass, HeartHandshake, Leaf, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoLogo, demoBrands } from "@/registry/fenix-ui/blocks/demo-logos";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";

type Value = { icon: LucideIcon; title: string; text: string };

type AboutProps = {
  mission?: string;
  stats?: ReadonlyArray<{ value: string; label: string }>;
  values?: ReadonlyArray<Value>;
  investorsTitle?: string;
  className?: string;
};

const photos = [
  { label: "Ufficio di Milano", hue: 262, span: "row-span-2" },
  { label: "Offsite in Portogallo", hue: 30, span: "" },
  { label: "Hackathon di primavera", hue: 160, span: "" },
  { label: "Team prodotto", hue: 320, span: "col-span-2" },
];

function About({
  mission = "Vogliamo che ogni piccola azienda abbia gli strumenti delle grandi, senza la loro complessità.",
  stats = [
    { value: "2019", label: "anno di fondazione" },
    { value: "48", label: "persone in 3 città" },
    { value: "4.200", label: "aziende clienti" },
    { value: "€ 18 mln", label: "raccolti" },
  ],
  values = [
    { icon: Compass, title: "Chiarezza prima di tutto", text: "Se una schermata va spiegata, va ridisegnata." },
    { icon: HeartHandshake, title: "Vicini ai clienti", text: "Ogni persona del team fa supporto almeno un giorno al mese." },
    { icon: Sparkles, title: "Cura nei dettagli", text: "Le animazioni, i testi e i tempi di risposta contano." },
    { icon: Leaf, title: "Crescita sostenibile", text: "Assumiamo con calma e lavoriamo quattro giorni su cinque d'estate." },
  ],
  investorsTitle = "Con il supporto di",
  className,
}: AboutProps) {
  return (
    <section data-slot="about" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <p className="max-w-4xl text-balance text-display-sm tracking-tight">{mission}</p>
        <dl className="mt-14 grid grid-cols-2 gap-8 border-y border-border py-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="order-2 text-body-sm text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 text-title-lg tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="grid auto-rows-[10rem] grid-cols-2 gap-3">
            {photos.map((photo) => (
              <div
                key={photo.label}
                role="img"
                aria-label={photo.label}
                className={cn("flex items-end rounded-3xl p-4 text-footnote font-medium text-white", photo.span)}
                style={{ background: `linear-gradient(160deg, oklch(0.72 0.14 ${photo.hue}), oklch(0.42 0.16 ${photo.hue + 30}))` }}
              >
                {photo.label}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-title-lg">I nostri valori</h2>
            <RevealGroup className="grid gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <RevealItem key={value.title} className="flex flex-col gap-2">
                  <value.icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="text-body font-medium">{value.title}</h3>
                  <p className="text-body-sm text-muted-foreground">{value.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
        <div className="mt-20 flex flex-col items-center gap-6">
          <p className="text-footnote text-muted-foreground">{investorsTitle}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-muted-foreground">
            {demoBrands.slice(5, 9).map((brand) => (
              <li key={brand.name}>
                <DemoLogo brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </BlockContainer>
    </section>
  );
}

export { About };
