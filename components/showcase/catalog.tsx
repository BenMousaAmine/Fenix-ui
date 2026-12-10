import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { componentHref, documentedCategories } from "@/components/docs/coverage";
import { blockItems, componentItems, type BlockCategory, type ComponentCategory } from "@/components/showcase/catalog-meta";
import { CopyCommand } from "@/components/showcase/copy-command";
import registry from "@/registry.json";

export const componentCategories: ReadonlyArray<{ slug: ComponentCategory; title: string; description: string }> = [
  { slug: "actions", title: "Actions", description: "Buttons, toggles, toggle groups and segmented controls." },
  { slug: "forms", title: "Forms", description: "Fields, checkboxes, switches, sliders and selects, plus dates, numbers and codes." },
  { slug: "overlays", title: "Overlays and menus", description: "Dialogs, drawers, popovers, tooltips and dropdown menus." },
  { slug: "feedback", title: "Feedback", description: "Toasts, alerts, progress, skeletons and spinners." },
  { slug: "data", title: "Data and tables", description: "Badges, avatars, cards, tabs, accordions, charts and complete tables." },
  { slug: "navigation", title: "Navigation", description: "Navbars, mega menus, breadcrumbs, menubars, toolbars, pagination and sidebars." },
  { slug: "content", title: "Content", description: "Context menus, previews, scroll areas, empty states, ratings, steppers, timelines and file trees." },
  { slug: "media", title: "Media", description: "Carousels and file uploads." },
];

export const blockCategories: ReadonlyArray<{ slug: BlockCategory; title: string; description: string; hue: number }> = [
  { slug: "marketing", title: "Marketing", description: "Announcements, navbars, heroes, features, pricing, testimonials, FAQs, calls to action and footers: a whole landing page.", hue: 262 },
  { slug: "app", title: "App", description: "The app shell, dashboards, lists, details, settings, sign in, onboarding, inbox, chat and files, as used in the app screens.", hue: 210 },
  { slug: "commerce", title: "Commerce", description: "Product pages, a shared cart, checkout, customer account, returns and a store locator.", hue: 30 },
  { slug: "fintech", title: "Fintech", description: "Balances, transactions, budgets, cards, transfers, currency exchange, portfolio and invoices.", hue: 150 },
  { slug: "ai", title: "AI", description: "Chat with streaming answers, reasoning, tools and sources, voice mode, images and agents.", hue: 290 },
  { slug: "social", title: "Social and media", description: "Feeds, profiles, comments, stories, galleries, podcasts, video and creator analytics.", hue: 330 },
  { slug: "saas", title: "SaaS", description: "Workspaces, plans and limits, upgrades, trials, webhooks, logs, feature flags, integrations and status.", hue: 190 },
  { slug: "glass", title: "Glass", description: "Tab bar, sidebar, Spotlight search, widgets, notifications, toolbar, bottom sheet, photo card and the glass desktop.", hue: 240 },
  { slug: "interactive", title: "Interactive", description: "Kanban, calendar, maps, terminal, comparisons and device mockups.", hue: 60 },
  { slug: "pages", title: "Pages", description: "Five complete pages: article, help center, integrations, legal and coming soon.", hue: 0 },
];

type Area = "components" | "blocks";

const extras: Record<Area, ReadonlyArray<{ href: string; label: string }>> = {
  components: [
    { href: "/components/tables", label: "All tables" },
    { href: "/components/configurator", label: "Configurator" },
  ],
  blocks: [],
};

function categoriesOf(area: Area) {
  return area === "components"
    ? componentCategories.map((category) => ({ ...category, count: componentItems[category.slug].length }))
    : blockCategories.map((category) => ({ ...category, count: blockItems[category.slug].length }));
}

const registryItems = new Map(registry.items.map((item) => [item.name, item]));

export function itemInfo(name: string) {
  const item = registryItems.get(name);
  return { title: item?.title ?? name, description: item?.description ?? "" };
}

export function CatalogShell({ area, current, item, children }: { area: Area; current: string; item?: string; children: ReactNode }) {
  const categories = categoriesOf(area);
  const total = categories.reduce((sum, category) => sum + category.count, 0);
  const links = [{ href: `/${area}`, label: "Overview", count: total, slug: "overview" }, ...categories.map((category) => ({ href: `/${area}/${category.slug}`, label: category.title, count: category.count, slug: category.slug }))];
  const open = area === "components" ? documentedCategories.find((category) => category === current) : undefined;
  const state = (slug: string) => (slug === current ? (item ? "true" : "page") : undefined);
  return (
    <div className="xl:grid xl:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="hidden border-r border-border xl:block">
        <div data-glass-layer="" className="sticky top-28 [:root[data-liquid-glass]_&]:m-3 [:root[data-liquid-glass]_&]:overflow-hidden [:root[data-liquid-glass]_&]:rounded-[1.75rem]">
          <nav aria-label={area === "components" ? "Component categories" : "Block categories"} className="flex max-h-[calc(100dvh-8rem)] flex-col gap-0.5 overflow-y-auto px-4 py-8">
            <p className="px-3 pb-2 text-caption font-semibold uppercase tracking-wider text-muted-foreground">{area === "components" ? "Components" : "Blocks"}</p>
            {links.map((link) => (
              <Fragment key={link.href}>
                <Link href={link.href} aria-current={state(link.slug)} className="flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-body-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current]:font-medium aria-[current]:text-foreground aria-[current=page]:bg-accent">
                  {link.label}
                  <span className="text-caption tabular-nums text-muted-foreground">{link.count}</span>
                </Link>
                {open && link.slug === open && (
                  <ul className="mb-2 ml-4 mt-0.5 flex flex-col gap-0.5 border-l border-border pl-2">
                    {componentItems[open].map((name) => (
                      <li key={name}>
                        <Link href={componentHref(open, name)} aria-current={name === item ? "page" : undefined} className="block rounded-lg px-2.5 py-1 text-footnote text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground">
                          {itemInfo(name).title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Fragment>
            ))}
            {extras[area].length > 0 && (
              <>
                <p className="mt-6 px-3 pb-2 text-caption font-semibold uppercase tracking-wider text-muted-foreground">More</p>
                {extras[area].map((link) => (
                  <Link key={link.href} href={link.href} className="rounded-lg px-3 py-1.5 text-body-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                    {link.label}
                  </Link>
                ))}
              </>
            )}
          </nav>
        </div>
      </aside>
      <div className="min-w-0">
        <nav aria-label={area === "components" ? "Component categories" : "Block categories"} className="mx-auto flex max-w-content gap-1 overflow-x-auto px-[var(--fenix-gutter)] pt-6 [scrollbar-width:none] xl:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={state(link.slug)} className="whitespace-nowrap rounded-full border border-border px-3 py-1 text-footnote text-muted-foreground aria-[current]:border-transparent aria-[current]:bg-foreground aria-[current]:text-background">
              {link.label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}

export function CatalogHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-14">
      <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="mt-4 max-w-[20ch] text-display text-balance">{title}</h1>
      <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">{description}</p>
      {children}
    </div>
  );
}

export function CatalogGroup({ id, eyebrow, title, description }: { id: string; eyebrow: string; title: string; description: string }) {
  return (
    <div id={id} className="scroll-mt-28 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-14">
        <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 className="mt-2 text-title-lg">{title}</h2>
        <p className="mt-2 max-w-prose text-body text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export function CategoryGrid({ area }: { area: Area }) {
  const categories = categoriesOf(area);
  const names = (slug: string) => (area === "components" ? componentItems[slug as ComponentCategory] : blockItems[slug as BlockCategory]);
  return (
    <ul className="mx-auto grid max-w-content gap-4 px-[var(--fenix-gutter)] pb-24 sm:grid-cols-2 2xl:grid-cols-3">
      {categories.map((category) => (
        <li key={category.slug}>
          <Link href={`/${area}/${category.slug}`} className="group flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md">
            <span className="flex items-center justify-between gap-3">
              <span className="text-title-sm">{category.title}</span>
              <span className="flex items-center gap-2 text-caption tabular-nums text-muted-foreground">
                {category.count}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </span>
            <span className="text-body-sm text-muted-foreground">{category.description}</span>
            <span className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {names(category.slug)
                .slice(0, 6)
                .map((name) => (
                  <code key={name} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-caption text-muted-foreground">
                    {name}
                  </code>
                ))}
              {names(category.slug).length > 6 && <span className="px-1 text-caption text-muted-foreground">+{names(category.slug).length - 6}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BlockList({ names, links }: { names: ReadonlyArray<string>; links: (name: string) => ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <ul className="mx-auto grid max-w-content gap-4 px-[var(--fenix-gutter)] py-14 sm:grid-cols-2 2xl:grid-cols-3">
      {names.map((name) => {
        const info = itemInfo(name);
        return (
          <li key={name} id={name} className="flex scroll-mt-28 flex-col gap-3 rounded-3xl border border-border bg-card p-5">
            <div className="flex flex-col gap-1">
              <h3 className="text-body font-semibold">{info.title}</h3>
              <p className="text-body-sm text-muted-foreground">{info.description}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {links(name).map((link) => (
                <Link key={link.href} href={link.href} className={cn("inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-caption transition-colors hover:bg-accent")}>
                  {link.label}
                  <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <div className="mt-auto flex min-w-0">
              <CopyCommand command={`npx shadcn add @fenix-ui/${name}`} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
