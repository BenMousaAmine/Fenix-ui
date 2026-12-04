import type { Metadata } from "next";
import Link from "next/link";
import { Code, DocHeader, DocsShell, DocSection, InlineCode, libraryCounts, NextLinks } from "@/components/showcase/docs";
import { screens } from "@/components/showcase/screens-meta";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { templates } from "@/components/showcase/templates-meta";

export const metadata: Metadata = {
  title: "Introduction · Docs · Fenix UI",
};

export default function DocsIntroductionPage() {
  const counts = libraryCounts();
  const areas = [
    { name: "Components", href: "/components", what: `${counts.components} single pieces`, when: "A button, a field, a menu, a table: anything you drop into a screen." },
    { name: "Blocks", href: "/blocks", what: `${counts.blocks} ready sections`, when: "A pricing table, a hero, a settings page, a checkout: a whole section with copy and layout." },
    { name: "Templates", href: "/templates", what: `${templates.length} sites, ${screens.length} app screens, 1 dashboard`, when: "A complete site or app you open full screen, switch around and install in one go." },
    { name: "Effects", href: "/effects", what: `${counts.effects} effects`, when: "Motion, backgrounds, text and pointer effects that sit on top of anything else." },
    { name: "Liquid Glass", href: "/liquid-glass", what: "A material and a mode", when: "Real refraction on bars, menus and controls, or the whole library in glass." },
  ];
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="introduction">
          <DocHeader
            eyebrow="Docs · Getting started"
            title="Introduction"
            lead="Fenix UI is one library for your whole React interface, to build by hand or with AI: tokens, components, blocks, templates, effects and liquid glass, compatible with Tailwind CSS and shadcn. Its style takes after iOS and macOS, with calm surfaces, springs instead of easing curves and solid fallbacks for everyone who needs them."
          />
          <DocSection id="inside" title="What's inside">
            <p>
              Everything is a <strong>shadcn registry item</strong>: you copy the source into your project and own it from there. Tokens come first, so every piece follows your theme, in light and dark.
            </p>
          </DocSection>
          <DocSection id="organization" title="How the library is organized">
            <p>
              One rule tells you where to look: <strong>a single piece</strong> lives in Components, <strong>a section</strong> in Blocks, <strong>a whole site or app</strong> in Templates, and <strong>how to do something</strong> here in the docs.
            </p>
            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full text-left text-body-sm">
                <thead className="bg-muted text-caption uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Area</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">What</th>
                    <th scope="col" className="hidden px-4 py-2.5 font-medium sm:table-cell">Use it for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {areas.map((area) => (
                    <tr key={area.name}>
                      <th scope="row" className="px-4 py-3 font-medium text-foreground">
                        <Link href={area.href} className="hover:underline">
                          {area.name}
                        </Link>
                      </th>
                      <td className="px-4 py-3 tabular-nums">{area.what}</td>
                      <td className="hidden px-4 py-3 sm:table-cell">{area.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DocSection>
          <DocSection id="quick-start" title="Quick start">
            <p>
              Install the base once: it brings the tokens, the utilities and the theme toggle. Then add any item by name, for example <InlineCode>button</InlineCode> or <InlineCode>pricing</InlineCode>.
            </p>
            <Code label="Terminal">{`npx shadcn add @fenix-ui/base
npx shadcn add @fenix-ui/button @fenix-ui/pricing`}</Code>
            <p>
              The full setup, with the registry address, the fonts and the layout, is on the <Link href="/docs/installation" className="font-medium text-foreground underline-offset-4 hover:underline">installation</Link> page.
            </p>
          </DocSection>
          <DocSection id="principles" title="Principles">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong>Tokens first.</strong> Colors, type, spacing, radius, shadows, materials and motion are CSS variables, so a theme changes everything at once.
              </li>
              <li>
                <strong>One way to move.</strong> Interface motion uses a few springs without bounce. With reduced motion they become short fades.
              </li>
              <li>
                <strong>Materials with fallbacks.</strong> Every translucent surface turns solid when people ask for less transparency or more contrast.
              </li>
              <li>
                <strong>Accessible by default.</strong> Focus rings, keyboard support and readable contrast are part of every component, not an option.
              </li>
            </ul>
          </DocSection>
          <DocSection id="next" title="Next steps">
            <NextLinks
              links={[
                { href: "/docs/installation", title: "Installation", text: "Registry, base, fonts and layout." },
                { href: "/docs/theming", title: "Theming", text: "Make it yours with your color, grays, corners and font." },
                { href: "/docs/liquid-glass", title: "Liquid Glass", text: "Turn it on in your app, with fallbacks." },
                { href: "/docs/foundations", title: "Foundations", text: "Every token, live." },
              ]}
            />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
