import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";

export const metadata: Metadata = {
  title: "Page not found · Fenix UI",
};

const destinations = [
  { href: "/components", title: "Components", text: "Every piece by category, with live examples and props." },
  { href: "/blocks", title: "Blocks", text: "Whole sections, from heroes to checkouts." },
  { href: "/templates", title: "Templates", text: "Sites, app screens and a dashboard." },
  { href: "/docs", title: "Docs", text: "Installation, theming and Liquid Glass." },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader current="home" sections={[]} />
      <main className="mx-auto flex max-w-content flex-col gap-12 px-[var(--fenix-gutter)] pb-24 pt-16">
        <div className="flex flex-col gap-5">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">404 · Not found</p>
          <h1 className="max-w-[20ch] text-display text-balance">This page is not here.</h1>
          <p className="max-w-prose text-body-lg text-muted-foreground">
            It may have moved when the site was reorganized. Search with <Kbd>⌘K</Kbd> or pick a place to start.
          </p>
          <Link href="/" className={buttonVariants({ variant: "outline", shape: "pill", className: "self-start" })}>
            Back to the home page
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {destinations.map((destination) => (
            <li key={destination.href}>
              <Link
                href={destination.href}
                className="group flex h-full flex-col gap-2 rounded-3xl border border-border bg-card p-6 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex items-center justify-between gap-3 text-title-sm">
                  {destination.title}
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                <span className="text-body-sm text-muted-foreground">{destination.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
