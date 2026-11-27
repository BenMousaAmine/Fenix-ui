import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { Badge } from "@/registry/fenix-ui/ui/badge";

type ChangeKind = "nuovo" | "migliorato" | "corretto";

type Release = { version: string; date: string; dateTime: string; title: string; text: string; changes: ReadonlyArray<{ kind: ChangeKind; text: string }>; hue?: number };

type ChangelogProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  releases?: ReadonlyArray<Release>;
  className?: string;
};

const kindBadge: Record<ChangeKind, { label: string; variant: "success" | "soft" | "warning" }> = {
  nuovo: { label: "Nuovo", variant: "success" },
  migliorato: { label: "Migliorato", variant: "soft" },
  corretto: { label: "Corretto", variant: "warning" },
};

function Changelog({
  eyebrow = "Changelog",
  title = "Cosa è cambiato",
  description = "Rilasciamo ogni settimana. Qui trovi tutto, in ordine.",
  releases = [
    {
      version: "2.4",
      date: "20 novembre 2026",
      dateTime: "2026-11-20",
      title: "Assistente AI in beta",
      text: "Fai domande sui tuoi dati in linguaggio naturale e ricevi grafici pronti da condividere.",
      hue: 262,
      changes: [
        { kind: "nuovo", text: "Domande in linguaggio naturale su ordini e clienti" },
        { kind: "migliorato", text: "Grafici fino a 3 volte più veloci da caricare" },
        { kind: "corretto", text: "Esportazione CSV con caratteri accentati" },
      ],
    },
    {
      version: "2.3",
      date: "6 novembre 2026",
      dateTime: "2026-11-06",
      title: "Modalità offline per iOS e Android",
      text: "L'app mobile salva le modifiche senza rete e le sincronizza appena torni online.",
      changes: [
        { kind: "nuovo", text: "Modifiche offline con risoluzione dei conflitti" },
        { kind: "migliorato", text: "Avvio dell'app in meno di un secondo" },
      ],
    },
    {
      version: "2.2",
      date: "23 ottobre 2026",
      dateTime: "2026-10-23",
      title: "Report programmati",
      text: "Scegli giorno e ora: i report arrivano via email a chi vuoi, già in PDF.",
      changes: [
        { kind: "nuovo", text: "Invio programmato dei report" },
        { kind: "corretto", text: "Fuso orario nei report settimanali" },
      ],
    },
  ],
  className,
}: ChangelogProps) {
  return (
    <section data-slot="changelog" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" />
        <ol className="mt-14 flex flex-col">
          {releases.map((release) => (
            <li key={release.version} className="grid gap-4 border-t border-border py-10 md:grid-cols-[12rem_1fr] md:gap-10">
              <div className="md:sticky md:top-24 md:self-start">
                <Badge variant="outline" className="font-mono">
                  v{release.version}
                </Badge>
                <time dateTime={release.dateTime} className="mt-2 block text-footnote text-muted-foreground">
                  {release.date}
                </time>
              </div>
              <article className="flex max-w-2xl flex-col gap-4">
                <h3 className="text-title-lg">{release.title}</h3>
                {release.hue !== undefined && (
                  <div
                    role="img"
                    aria-label={`Anteprima di ${release.title}`}
                    className="aspect-[16/8] rounded-2xl border border-border"
                    style={{ background: `radial-gradient(70% 90% at 20% 0%, oklch(0.8 0.12 ${release.hue} / 0.8), transparent), radial-gradient(60% 80% at 90% 100%, oklch(0.6 0.16 ${release.hue + 60} / 0.7), transparent), var(--muted)` }}
                  />
                )}
                <p className="text-body text-muted-foreground">{release.text}</p>
                <ul className="flex flex-col gap-2.5">
                  {release.changes.map((change) => (
                    <li key={change.text} className="flex items-start gap-3 text-body-sm">
                      <Badge variant={kindBadge[change.kind].variant} size="sm" className="mt-px w-20 justify-center">
                        {kindBadge[change.kind].label}
                      </Badge>
                      {change.text}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </BlockContainer>
    </section>
  );
}

export { Changelog };
