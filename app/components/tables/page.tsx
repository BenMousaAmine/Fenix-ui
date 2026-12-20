import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/showcase/section";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { TablesDetails } from "@/components/showcase/tables-details";
import { TablesResponsive } from "@/components/showcase/tables-responsive";
import { TablesServer } from "@/components/showcase/tables-server";
import { TablesPagination, TablesStyles } from "@/components/showcase/tables-styles";
import { TablesWide } from "@/components/showcase/tables-wide";
import { UiBigTable } from "@/components/showcase/tables-big";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Tables · Fenix UI",
  description: "React data tables with sorting, filters, pagination, server-side data and cards on mobile, for Tailwind CSS 4 and shadcn.",
};

const sections = [
  { id: "styles", label: "Styles" },
  { id: "pagination", label: "Pagination" },
  { id: "server", label: "Server side" },
  { id: "wide", label: "Extra wide" },
  { id: "responsive", label: "Responsive" },
  { id: "details", label: "Details and totals" },
  { id: "virtual", label: "10,000 rows" },
] as const;

export default function TablesPage() {
  return (
    <>
      <SiteHeader current="components" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <Link href="/components" className="inline-flex items-center gap-1.5 text-footnote text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Components
          </Link>
          <p className="mt-6 text-body-sm text-muted-foreground">Fenix UI · tables</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Tables for any amount of data.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            From a simple table to one with 28 columns, all the way to cards on mobile. All with{" "}
            <code className="font-mono text-body">npx shadcn@latest add @fenix-ui/data-table</code>.
          </p>
        </div>
        <Section id="styles" eyebrow="Styles" title="Lines, striped, grid or borderless" description="Four styles and three densities on the same Table component. The default stays the same as always.">
          <TablesStyles />
        </Section>
        <Section id="pagination" eyebrow="Pagination" title="Four ways to page through" description="Numbers with ellipses, simple, compact with jump to page, and load more. Picked with a single prop.">
          <TablesPagination />
        </Section>
        <Section id="server" eyebrow="Server side" title="Paging, search and sorting on the server" description="The table only asks for the page it needs and shows skeleton rows while it waits. The server here is simulated, with 1,284 orders.">
          <TablesServer />
        </Section>
        <Section id="wide" eyebrow="Extra wide" title="28 columns without getting lost" description="Name and actions stay pinned while you scroll, the header stays on top, and columns resize by dragging their edge. A shadow tells you there is more.">
          <TablesWide />
        </Section>
        <Section id="responsive" eyebrow="Responsive" title="From desktop to cards" description="Every column has a priority: as space shrinks the least important ones go first, then each row becomes a card. The table's width is what counts, not the screen's.">
          <TablesResponsive />
        </Section>
        <Section id="details" eyebrow="Details and totals" title="Expandable rows and totals at the bottom" description="Details open below the row without leaving the page. Totals follow the filters.">
          <TablesDetails />
        </Section>
        <Section id="virtual" eyebrow="10,000 rows" title="Virtualized" description="The browser only draws the visible rows. Search, filters and sorting work on all of them.">
          <UiBigTable />
        </Section>
      </main>
      <SiteFooter />
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · tables</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
