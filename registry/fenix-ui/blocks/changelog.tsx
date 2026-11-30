import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { Badge } from "@/registry/fenix-ui/ui/badge";

type ChangeKind = "new" | "improved" | "fixed";

type Release = { version: string; date: string; dateTime: string; title: string; text: string; changes: ReadonlyArray<{ kind: ChangeKind; text: string }>; hue?: number };

type ChangelogProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  releases?: ReadonlyArray<Release>;
  className?: string;
};

const kindBadge: Record<ChangeKind, { label: string; variant: "success" | "soft" | "warning" }> = {
  new: { label: "New", variant: "success" },
  improved: { label: "Improved", variant: "soft" },
  fixed: { label: "Fixed", variant: "warning" },
};

function Changelog({
  eyebrow = "Changelog",
  title = "What's changed",
  description = "We ship every week. Here's everything, in order.",
  releases = [
    {
      version: "2.4",
      date: "November 20, 2026",
      dateTime: "2026-11-20",
      title: "AI assistant in beta",
      text: "Ask questions about your data in plain language and get charts ready to share.",
      hue: 262,
      changes: [
        { kind: "new", text: "Plain-language questions about orders and customers" },
        { kind: "improved", text: "Charts load up to 3 times faster" },
        { kind: "fixed", text: "CSV export with accented characters" },
      ],
    },
    {
      version: "2.3",
      date: "November 6, 2026",
      dateTime: "2026-11-06",
      title: "Offline mode for iOS and Android",
      text: "The mobile app saves your changes without a connection and syncs them as soon as you're back online.",
      changes: [
        { kind: "new", text: "Offline edits with conflict resolution" },
        { kind: "improved", text: "App launches in under a second" },
      ],
    },
    {
      version: "2.2",
      date: "October 23, 2026",
      dateTime: "2026-10-23",
      title: "Scheduled reports",
      text: "Pick a day and time: reports land in the inbox of anyone you choose, already as PDFs.",
      changes: [
        { kind: "new", text: "Scheduled report delivery" },
        { kind: "fixed", text: "Time zone in weekly reports" },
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
                    aria-label={`Preview of ${release.title}`}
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
