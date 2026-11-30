import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, Code2, Megaphone, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type Service = { icon: LucideIcon; title: string; text: string; price: string; duration: string; deliverables: ReadonlyArray<string>; featured?: boolean };

type ServicesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  services?: ReadonlyArray<Service>;
  cta?: { label: string; href: string };
  className?: string;
};

const defaultServices: ReadonlyArray<Service> = [
  { icon: PenTool, title: "Brand and identity", text: "Name, logo, palette and guidelines ready to hand off.", price: "from $4,800", duration: "3–4 weeks", deliverables: ["Logo and variants", "Palette and typography", "Brand guidelines"] },
  { icon: Code2, title: "Website and product", text: "Design and development of fast websites, landing pages and web apps.", price: "from $9,500", duration: "6–8 weeks", deliverables: ["Design in Figma", "Next.js development", "SEO and analytics"], featured: true },
  { icon: Megaphone, title: "Launch and growth", text: "Campaigns, content and experiments to land your first customers.", price: "from $2,400/month", duration: "3-month minimum", deliverables: ["Content plan", "Paid campaigns", "Monthly report"] },
];

function Services({
  eyebrow = "Services",
  title = "What we can do for you",
  description = "Three clear packages with set timelines and prices. We can also combine them.",
  services = defaultServices,
  cta = { label: "Request a quote", href: "#" },
  className,
}: ServicesProps) {
  return (
    <section data-slot="services" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className={cn("flex flex-col gap-5 rounded-3xl border bg-card p-7", service.featured ? "border-primary shadow-lg ring-4 ring-fenix-blue-3" : "border-border")}>
              <span className="flex size-11 items-center justify-center rounded-2xl bg-fenix-blue-3 text-fenix-blue-11">
                <service.icon className="size-5" />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-title">{service.title}</h3>
                <p className="text-body-sm text-muted-foreground">{service.text}</p>
              </div>
              <ul className="flex flex-col gap-2 border-t border-border pt-5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-body-sm">
                    <Check className="size-4 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-end justify-between gap-4 pt-4">
                <div>
                  <p className="text-title-sm">{service.price}</p>
                  <p className="text-footnote text-muted-foreground">{service.duration}</p>
                </div>
                <a href={cta.href} aria-label={`${cta.label}: ${service.title}`} className={buttonVariants({ variant: service.featured ? "primary" : "outline", size: "icon" })}>
                  <ArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </BlockContainer>
    </section>
  );
}

export { Services };
