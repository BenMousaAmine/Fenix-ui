import type { LucideIcon } from "lucide-react";
import { ArrowRight, FileLock2, Fingerprint, History, KeyRound, MapPin, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { BorderBeam } from "@/registry/fenix-ui/effects/border-beam";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type SecurityFeature = { icon: LucideIcon; title: string; text: string };

type SecurityProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  certifications?: ReadonlyArray<{ name: string; detail: string }>;
  features?: ReadonlyArray<SecurityFeature>;
  cta?: { label: string; href: string };
  className?: string;
};

function Security({
  eyebrow = "Sicurezza",
  title = "I tuoi dati, protetti come in banca",
  description = "Controlli verificati ogni anno da enti indipendenti e infrastruttura ospitata in Europa.",
  certifications = [
    { name: "SOC 2 Type II", detail: "Verifica annuale" },
    { name: "ISO 27001", detail: "Certificato" },
    { name: "GDPR", detail: "Conforme" },
    { name: "PCI DSS", detail: "Livello 1" },
  ],
  features = [
    { icon: FileLock2, title: "Cifratura ovunque", text: "AES-256 a riposo e TLS 1.3 in transito." },
    { icon: KeyRound, title: "SSO e SCIM", text: "Accesso con il provider aziendale e utenti sincronizzati." },
    { icon: History, title: "Registro attività", text: "Ogni azione tracciata e conservata per 7 anni." },
    { icon: MapPin, title: "Dati in Europa", text: "Server a Francoforte e Milano, nessun trasferimento extra UE." },
    { icon: Fingerprint, title: "Accesso a due fattori", text: "Obbligatorio per ruoli amministrativi." },
    { icon: ShieldCheck, title: "Test di intrusione", text: "Ogni trimestre da una società indipendente." },
  ],
  cta = { label: "Visita il trust center", href: "#" },
  className,
}: SecurityProps) {
  return (
    <section data-slot="security" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start">
            <a href={cta.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
              {cta.label}
              <ArrowRight />
            </a>
          </SectionHeading>
          <ul className="grid grid-cols-2 gap-3">
            {certifications.map((certification) => (
              <li key={certification.name} className="relative flex flex-col items-center gap-1 overflow-hidden rounded-2xl border border-border bg-card p-5 text-center">
                <ShieldCheck className="size-7 text-success-text" aria-hidden="true" />
                <span className="mt-1 text-body-sm font-semibold">{certification.name}</span>
                <span className="text-caption text-muted-foreground">{certification.detail}</span>
                <BorderBeam duration={8} color="var(--fenix-green-9)" />
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid content-start gap-x-8 gap-y-10 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature.title} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                <feature.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-body font-medium">{feature.title}</span>
                <span className="text-body-sm text-muted-foreground">{feature.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </BlockContainer>
    </section>
  );
}

export { Security };
