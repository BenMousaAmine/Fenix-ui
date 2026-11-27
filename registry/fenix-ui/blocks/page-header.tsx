import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Pattern } from "@/registry/fenix-ui/effects/pattern";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/fenix-ui/ui/breadcrumb";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  breadcrumbs?: ReadonlyArray<Crumb>;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  align?: "start" | "center";
  className?: string;
};

function PageHeader({
  breadcrumbs = [{ label: "Home", href: "#" }, { label: "Azienda", href: "#" }, { label: "Chi siamo" }],
  eyebrow = "Chi siamo",
  title = "Costruiamo strumenti per chi lavora davvero",
  description = "Siamo 48 persone tra Milano, Lisbona e Berlino. Dal 2019 aiutiamo i piccoli team a lavorare come quelli grandi.",
  meta,
  actions,
  align = "start",
  className,
}: PageHeaderProps) {
  return (
    <header data-slot="page-header" className={cn("relative isolate overflow-hidden border-b border-border py-16 sm:py-20", className)}>
      <Pattern variant="dots" size={20} fade="radial" className="-z-10 opacity-50" />
      <BlockContainer className={cn("flex flex-col gap-5", align === "center" && "items-center text-center")}>
        {breadcrumbs.length > 0 && (
          <Breadcrumb>
            <BreadcrumbList>
              {breadcrumbs.map((crumb, index) => (
                <Fragment key={crumb.label}>
                  <BreadcrumbItem>{crumb.href ? <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink> : <BreadcrumbPage>{crumb.label}</BreadcrumbPage>}</BreadcrumbItem>
                  {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                </Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        )}
        {eyebrow && <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>}
        <h1 className="max-w-3xl text-balance text-display tracking-tight">{title}</h1>
        {description && <p className="max-w-2xl text-pretty text-body-lg text-muted-foreground">{description}</p>}
        {meta && <div className="flex flex-wrap items-center gap-4 text-footnote text-muted-foreground">{meta}</div>}
        {actions && <div className="mt-2 flex flex-wrap gap-3">{actions}</div>}
      </BlockContainer>
    </header>
  );
}

export { PageHeader };
