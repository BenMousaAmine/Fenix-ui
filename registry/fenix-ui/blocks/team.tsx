import { AtSign, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";

type Person = { name: string; role: string; bio: string; email?: string; link?: string };

type TeamProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  people?: ReadonlyArray<Person>;
  className?: string;
};

function hueOf(name: string): number {
  return Array.from(name).reduce((total, char) => total + char.charCodeAt(0) * 11, 0) % 360;
}

function Team({
  eyebrow = "The team",
  title = "The people behind Fenix",
  description = "Designers, engineers and support people who have worked in retail, agencies and banks.",
  people = [
    { name: "Emma Carter", role: "CEO and co-founder", bio: "Previously ran operations at a $40M e-commerce business.", email: "#", link: "#" },
    { name: "Mark Bennett", role: "CTO and co-founder", bio: "Fifteen years of distributed systems, two startups behind him.", email: "#", link: "#" },
    { name: "Sarah Collins", role: "Head of Design", bio: "Has designed apps used every day by millions of people.", email: "#", link: "#" },
    { name: "Luke Foster", role: "Head of Customer", bio: "Still answers one support chat a day himself.", email: "#", link: "#" },
    { name: "Elena Martin", role: "Product manager", bio: "Turns customer requests into a roadmap.", email: "#" },
    { name: "Thomas Green", role: "Engineer", bio: "Works on real-time sync.", link: "#" },
    { name: "Claire Robinson", role: "Engineer", bio: "Makes tables with millions of rows feel fast.", link: "#" },
    { name: "Andrew Cole", role: "Customer success", bio: "Leads migrations for our largest customers.", email: "#" },
  ],
  className,
}: TeamProps) {
  return (
    <section data-slot="team" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <RevealGroup stagger={0.05} className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((person) => {
            const hue = hueOf(person.name);
            const initials = person.name
              .split(" ")
              .map((part) => part.charAt(0))
              .join("");
            return (
              <RevealItem key={person.name} className="group/person flex flex-col gap-4">
                <div
                  role="img"
                  aria-label={`Photo of ${person.name}`}
                  className="flex aspect-[4/5] items-end overflow-hidden rounded-3xl p-5 text-display-sm font-semibold text-white/90 transition-transform duration-[var(--fenix-duration-smooth)] ease-spring group-hover/person:scale-[1.02] motion-reduce:transform-none"
                  style={{ background: `radial-gradient(90% 70% at 50% 30%, oklch(0.8 0.1 ${hue}), oklch(0.45 0.14 ${hue + 30}))` }}
                >
                  {initials}
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-body font-medium">{person.name}</h3>
                    <p className="text-body-sm text-primary">{person.role}</p>
                  </div>
                  <div className="flex gap-1">
                    {person.email && (
                      <a href={person.email} aria-label={`Email ${person.name}`} className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                        <AtSign className="size-4" />
                      </a>
                    )}
                    {person.link && (
                      <a href={person.link} aria-label={`${person.name}'s profile`} className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                        <Link2 className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="-mt-2 text-body-sm text-muted-foreground">{person.bio}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </BlockContainer>
    </section>
  );
}

export { Team };
