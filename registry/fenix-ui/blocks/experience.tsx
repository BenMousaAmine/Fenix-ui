import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";
import { Badge } from "@/registry/fenix-ui/ui/badge";

type Role = { period: string; title: string; company: string; text: string; tags: ReadonlyArray<string>; current?: boolean };

type SkillGroup = { title: string; skills: ReadonlyArray<string> };

type ExperienceProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  roles?: ReadonlyArray<Role>;
  skills?: ReadonlyArray<SkillGroup>;
  className?: string;
};

function Experience({
  eyebrow = "Experience",
  title = "Ten years designing digital products",
  description = "I've worked with startups and public companies, always between design and code.",
  roles = [
    { period: "2023 — present", title: "Head of Design", company: "Lumen", text: "I lead a team of 9 on the design system and the mobile app.", tags: ["Design system", "Leadership", "iOS"], current: true },
    { period: "2020 — 2023", title: "Senior Product Designer", company: "Orbitly", text: "Redesigned the checkout flow, +18% conversions.", tags: ["Fintech", "User research"] },
    { period: "2017 — 2020", title: "Designer and front-end developer", company: "Vela Studio", text: "Websites and products for retail and fashion clients.", tags: ["React", "Brand"] },
  ],
  skills = [
    { title: "Design", skills: ["Interaction design", "Prototyping", "Motion", "Research"] },
    { title: "Development", skills: ["React", "TypeScript", "CSS", "SwiftUI"] },
    { title: "Tools", skills: ["Figma", "Framer", "Linear", "Notion"] },
  ],
  className,
}: ExperienceProps) {
  return (
    <section data-slot="experience" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" />
          <RevealGroup className="relative mt-12 flex flex-col gap-10 border-l border-border pl-8">
            {roles.map((role) => (
              <RevealItem key={`${role.company}-${role.period}`} className="relative">
                <span aria-hidden="true" className={cn("absolute -left-[2.3rem] top-1.5 size-3 rounded-full border-2 border-background", role.current ? "bg-primary ring-4 ring-fenix-blue-4" : "bg-fenix-gray-7")} />
                <p className="font-mono text-caption text-muted-foreground">{role.period}</p>
                <h3 className="mt-1 text-title-sm">
                  {role.title} <span className="text-muted-foreground">· {role.company}</span>
                </h3>
                <p className="mt-2 text-body-sm text-muted-foreground">{role.text}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {role.tags.map((tag) => (
                    <Badge key={tag} variant="outline" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <div className="flex flex-col gap-6 lg:pt-32">
          {skills.map((group) => (
            <div key={group.title} className="rounded-3xl border border-border bg-card p-6">
              <h3 className="text-body font-medium">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-full bg-muted px-3 py-1 text-body-sm">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </BlockContainer>
    </section>
  );
}

export { Experience };
