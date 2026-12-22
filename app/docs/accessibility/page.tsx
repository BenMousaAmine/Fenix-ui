import type { Metadata } from "next";
import { DocsShell } from "@/components/showcase/docs";
import { DocSection, DocTitle, InlineCode, TextLink } from "@/components/showcase/docs-prose";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Accessibility · Docs · Fenix UI",
  description: "How Fenix UI components handle reduced motion, less transparency, more contrast and the keyboard.",
};

const sections = [
  { id: "motion", title: "Motion" },
  { id: "transparency", title: "Transparency" },
  { id: "contrast", title: "Contrast" },
  { id: "keyboard", title: "Keyboard" },
];

export default function DocsAccessibilityPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="accessibility" sections={sections}>
          <DocTitle title="Accessibility">Fenix follows what people already chose on their device. There is nothing to turn on.</DocTitle>
          <DocSection id="motion" title="Motion">
            <p>For people who ask for less motion, springs become short fades of 150 to 200 ms. Things still change, they just stop travelling across the screen. Backgrounds and effects that loop stop too. For everyone, loops drawn on a canvas or with a shader, such as the starfield and the globe, also pause when they leave the screen. The others, such as the marquee and the aurora, keep running.</p>
            <p>
              Pieces built with Motion follow the same setting when <InlineCode>MotionProvider</InlineCode> wraps the app. It comes with the base, and the <TextLink href="/docs/installation">installation steps</TextLink> show where it goes.
            </p>
          </DocSection>
          <DocSection id="transparency" title="Transparency">
            <p>
              Every glass surface has a solid version. It appears when the device asks for less transparency, or when you set <InlineCode>data-transparency=&quot;reduced&quot;</InlineCode> on the html element. The base includes a toggle that does it and remembers. This site has it at the bottom of every page.
            </p>
          </DocSection>
          <DocSection id="contrast" title="Contrast">
            <p>Body text stays at 4.5:1 or more on its background. Whatever color you pick, Fenix puts black or white text on your buttons, whichever reads better. When the device asks for more contrast, surfaces turn solid and get a border, and with forced colors they use the system ones.</p>
          </DocSection>
          <DocSection id="keyboard" title="Keyboard">
            <p>Menus, dialogs, selects and popovers are built on Base UI, which takes care of focus, arrow keys and typing to find an item. The pieces made for Fenix, such as the dock, the tab bar, the toolbar, the bottom sheet and the board, follow the arrow keys too.</p>
            <p>Focus is always visible, and nothing needs a mouse.</p>
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
