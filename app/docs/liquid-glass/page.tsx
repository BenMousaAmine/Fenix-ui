import type { Metadata } from "next";
import Link from "next/link";
import { Callout, DocHeader, DocsShell, DocSection, InlineCode, NextLinks } from "@/components/showcase/docs";
import { GlassRules } from "@/components/showcase/glass-components";
import { GlassSetup } from "@/components/showcase/glass-setup";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Liquid Glass · Docs · Fenix UI",
};

const reference = [
  { name: "data-liquid-glass", values: "water · crystal · ice · prism", effect: "Turns the mode on with a style." },
  { name: "data-glass-wallpaper", values: "dunes · waves · dusk · aurora · mesh · mono", effect: "The wallpaper behind the page. It follows the theme color." },
  { name: "data-glass-lens", values: "off · soft · strong", effect: "Refraction on bars, menus, dialogs and controls." },
  { name: "data-glass-scope", values: "everything", effect: "Cards and panels turn into glass too. Without it they stay calm." },
  { name: "data-glass-controls", values: "on when present", effect: "Buttons, switches, sliders, segmented controls and fields in glass." },
  { name: "data-glass-floating", values: "on when present", effect: "The header and the sidebars float over the page." },
  { name: "data-glass-light", values: "on when present", effect: "A soft highlight follows the pointer." },
  { name: "--lg-tint · --lg-blur · --lg-specular", values: "18% · 12px · 0.65", effect: "Tint, blur and highlights of the glass layer." },
];

export default function DocsLiquidGlassPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="liquid-glass">
          <DocHeader
            eyebrow="Docs · Customize"
            title="Liquid Glass"
            lead={
              <>
                A material and a mode. Use glass on a single component, or turn the whole app into glass in the style of iOS and macOS. See it live on the{" "}
                <Link href="/liquid-glass" className="font-medium text-foreground underline-offset-4 hover:underline">
                  Liquid Glass page
                </Link>
                .
              </>
            }
          />
          <DocSection id="layers" title="Two layers">
            <p>
              Like on iOS and macOS, the mode has <strong>a content layer</strong> that stays calm and readable, and <strong>a glass layer</strong> that floats on top: the header, sidebars, menus, popovers, dialogs and controls. Each element of the glass layer gets its own refraction map, sized to its shape.
            </p>
            <p>
              With <InlineCode>data-glass-scope=&quot;everything&quot;</InlineCode> cards and panels become glass too. It looks spectacular, but use it where there is little text.
            </p>
          </DocSection>
          <DocSection id="setup" title="Setup">
            <GlassSetup className="lg:grid-cols-1" />
          </DocSection>
          <DocSection id="reference" title="Reference">
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[36rem] text-left text-body-sm">
                <thead className="bg-muted text-caption uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Attribute or variable</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Values</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Effect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {reference.map((row) => (
                    <tr key={row.name}>
                      <th scope="row" className="px-4 py-3 font-mono text-caption font-medium text-foreground">
                        {row.name}
                      </th>
                      <td className="px-4 py-3 font-mono text-caption">{row.values}</td>
                      <td className="px-4 py-3">{row.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DocSection>
          <DocSection id="support" title="Browser support and fallbacks">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong>Refraction</strong> uses SVG filters inside <InlineCode>backdrop-filter</InlineCode>, so it runs in Chrome, Edge and other Chromium browsers. Safari and Firefox get the same glass with blur only.
              </li>
              <li>
                <strong>Less transparency</strong>, from the system setting or the <InlineCode>data-transparency=&quot;reduced&quot;</InlineCode> attribute, turns every surface solid.
              </li>
              <li>
                <strong>More contrast and forced colors</strong> make surfaces solid and hide the wallpaper.
              </li>
            </ul>
            <Callout title="Keep text readable">Text on glass is checked at 4.5:1 or more on the darkest and brightest parts of every wallpaper. If you change the tint, check it again on your own backgrounds.</Callout>
          </DocSection>
          <DocSection id="rules" title="Rules">
            <GlassRules />
          </DocSection>
          <DocSection id="next" title="Next steps">
            <NextLinks
              links={[
                { href: "/liquid-glass", title: "Liquid Glass page", text: "Lab, blocks, desktop and mockups." },
                { href: "/docs/accessibility", title: "Accessibility", text: "Motion, transparency and contrast." },
              ]}
            />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
