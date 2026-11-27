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
  eyebrow = "Il team",
  title = "Le persone dietro Fenix",
  description = "Designer, sviluppatori e persone di supporto che hanno lavorato in negozi, agenzie e banche.",
  people = [
    { name: "Giulia Rinaldi", role: "CEO e cofondatrice", bio: "Prima a capo delle operazioni di un e-commerce da 40 milioni.", email: "#", link: "#" },
    { name: "Marco Bellini", role: "CTO e cofondatore", bio: "Quindici anni di sistemi distribuiti, due startup alle spalle.", email: "#", link: "#" },
    { name: "Sara Conti", role: "Head of Design", bio: "Ha disegnato app usate ogni giorno da milioni di persone.", email: "#", link: "#" },
    { name: "Luca Ferri", role: "Head of Customer", bio: "Risponde ancora personalmente a una chat al giorno.", email: "#", link: "#" },
    { name: "Elena Marino", role: "Product manager", bio: "Trasforma le richieste dei clienti in roadmap.", email: "#" },
    { name: "Tommaso Greco", role: "Ingegnere", bio: "Si occupa di sincronizzazione in tempo reale.", link: "#" },
    { name: "Chiara Romano", role: "Ingegnera", bio: "Rende veloci le tabelle con milioni di righe.", link: "#" },
    { name: "Andrea Costa", role: "Customer success", bio: "Segue le migrazioni dei clienti più grandi.", email: "#" },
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
                  aria-label={`Foto di ${person.name}`}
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
                      <a href={person.email} aria-label={`Scrivi a ${person.name}`} className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                        <AtSign className="size-4" />
                      </a>
                    )}
                    {person.link && (
                      <a href={person.link} aria-label={`Profilo di ${person.name}`} className="flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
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
