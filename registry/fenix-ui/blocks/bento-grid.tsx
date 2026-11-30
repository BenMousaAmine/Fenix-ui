"use client";

import type { ReactNode } from "react";
import { Bell, CheckCircle2, Command, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoLogo, demoBrands } from "@/registry/fenix-ui/blocks/demo-logos";
import { ProductMock } from "@/registry/fenix-ui/blocks/product-mock";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { BorderBeam } from "@/registry/fenix-ui/effects/border-beam";
import { Marquee } from "@/registry/fenix-ui/effects/marquee";
import { RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";
import { SpotlightCard } from "@/registry/fenix-ui/effects/spotlight-card";
import { Typewriter } from "@/registry/fenix-ui/effects/typewriter";

type BentoCellProps = {
  title: string;
  text: string;
  className?: string;
  children: ReactNode;
};

function BentoCell({ title, text, className, children }: BentoCellProps) {
  return (
    <RevealItem className={cn("min-h-72", className)}>
      <SpotlightCard className="flex size-full flex-col rounded-3xl">
        <div className="relative flex min-h-40 flex-1 items-center justify-center overflow-hidden">{children}</div>
        <div className="flex flex-col gap-1 p-6 pt-0">
          <h3 className="text-title-sm">{title}</h3>
          <p className="text-body-sm text-muted-foreground">{text}</p>
        </div>
      </SpotlightCard>
    </RevealItem>
  );
}

const notifications = [
  { title: "Payment received", text: "$1,240 from Foster Studio", tone: "bg-success-soft text-success-text" },
  { title: "New customer", text: "Lumen Inc. signed up", tone: "bg-info-soft text-info-text" },
  { title: "Running low on stock", text: "4 left of T-shirt M", tone: "bg-warning-soft text-warning-text" },
  { title: "Report ready", text: "October sales", tone: "bg-info-soft text-info-text" },
];

type BentoGridProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

function BentoGrid({
  eyebrow = "Platform",
  title = "One place to sell, track and grow",
  description = "Every piece works on its own, but together they save you hours every week.",
  className,
}: BentoGridProps) {
  return (
    <section data-slot="bento-grid" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <RevealGroup className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6">
          <BentoCell title="Real-time overview" text="KPIs, charts and recent activity on a single screen." className="md:col-span-4 md:min-h-96">
            <div className="absolute inset-x-6 bottom-0 top-6 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_45%,transparent_92%)]">
              <ProductMock className="shadow-lg" />
            </div>
          </BentoCell>
          <BentoCell title="Notifications that matter" text="Only the events that need action." className="md:col-span-2">
            <Marquee vertical duration={18} fade className="h-52 w-full px-6" label="Sample notifications">
              {notifications.map((item) => (
                <div key={item.title} className="flex w-full items-center gap-3 rounded-xl border border-border bg-background p-3 shadow-xs">
                  <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", item.tone)}>
                    <Bell className="size-4" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-footnote font-medium">{item.title}</span>
                    <span className="truncate text-caption text-muted-foreground">{item.text}</span>
                  </span>
                </div>
              ))}
            </Marquee>
          </BentoCell>
          <BentoCell title="Search everything with ⌘K" text="Customers, orders and documents, one shortcut away." className="md:col-span-2">
            <div className="mx-6 flex w-full items-center gap-2 rounded-xl border border-border bg-background px-3 py-3 shadow-sm">
              <Command className="size-4 text-muted-foreground" />
              <span className="text-body-sm">
                <Typewriter words={["invoice 2024-118", "customer Ross", "late orders"]} />
              </span>
            </div>
          </BentoCell>
          <BentoCell title="Bank-grade security" text="End-to-end encryption and SOC 2 controls." className="md:col-span-2">
            <div className="relative flex size-28 items-center justify-center rounded-3xl border border-border bg-background">
              <ShieldCheck className="size-12 text-primary" />
              <BorderBeam duration={5} />
            </div>
          </BentoCell>
          <BentoCell title="Ready in an afternoon" text="Import your existing data without losing anything." className="md:col-span-2">
            <ul className="flex w-full flex-col gap-2 px-6">
              {["Customers imported", "Products connected", "Team invited"].map((step, index) => (
                <li key={step} className="flex items-center gap-2 rounded-lg bg-background px-3 py-2 text-footnote shadow-xs">
                  <CheckCircle2 className={cn("size-4", index < 2 ? "text-success-text" : "text-muted-foreground")} />
                  {step}
                </li>
              ))}
            </ul>
          </BentoCell>
          <BentoCell title="Connects to everything" text="Over 80 ready-made integrations, plus API and webhooks." className="md:col-span-6 md:min-h-56">
            <div className="flex w-full flex-col gap-4">
              <Marquee duration={36} gap="3rem" fade label="Integrations">
                {demoBrands.slice(0, 5).map((brand) => (
                  <DemoLogo key={brand.name} brand={brand} className="text-muted-foreground" />
                ))}
              </Marquee>
              <Marquee duration={36} gap="3rem" reverse fade label="More integrations">
                {demoBrands.slice(5).map((brand) => (
                  <DemoLogo key={brand.name} brand={brand} className="text-muted-foreground" />
                ))}
              </Marquee>
            </div>
          </BentoCell>
        </RevealGroup>
      </BlockContainer>
    </section>
  );
}

export { BentoGrid };
