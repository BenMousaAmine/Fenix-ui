import type { Metadata } from "next";
import { DocHeader, DocsShell, DocSection, InlineCode, NextLinks } from "@/components/showcase/docs";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Accessibility · Docs · Fenix UI",
};

export default function DocsAccessibilityPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="accessibility">
          <DocHeader eyebrow="Docs · Guides" title="Accessibility" lead="Fenix UI follows the settings people already chose on their device: less motion, less transparency, more contrast. Nothing to turn on." />
          <DocSection id="motion" title="Motion">
            <p>
              Interface motion uses springs. With <InlineCode>prefers-reduced-motion</InlineCode> the spring curve becomes a short ease out and durations drop to 150 to 200 ms, so things still change state without travelling across the screen. Motion components follow the same setting through <InlineCode>MotionConfig reducedMotion=&quot;user&quot;</InlineCode>.
            </p>
            <p>Effects that loop, such as backgrounds and marquees, stop when motion is reduced and pause when they leave the screen.</p>
          </DocSection>
          <DocSection id="transparency" title="Transparency">
            <p>
              Every material has a solid fallback. It applies with <InlineCode>prefers-reduced-transparency</InlineCode>, or when you set <InlineCode>data-transparency=&quot;reduced&quot;</InlineCode> on the html element. The <strong>Reduce transparency</strong> toggle in the base does exactly that, and remembers the choice.
            </p>
          </DocSection>
          <DocSection id="contrast" title="Contrast and color">
            <p>
              Text colors are picked from the scales so that body text stays at 4.5:1 or more on its background. The theme panel shows the contrast of your primary button and of colored text as you change the theme.
            </p>
            <p>
              With <InlineCode>prefers-contrast: more</InlineCode> materials turn solid and get a visible border, and with forced colors they use the system colors.
            </p>
          </DocSection>
          <DocSection id="keyboard" title="Keyboard and focus">
            <p>
              Menus, dialogs, selects, popovers and the other primitives come from Base UI, with focus management, typeahead and arrow keys. Custom pieces such as the dock, the tab bar, the toolbar, Spotlight search, the bottom sheet and the kanban board support the arrow keys too.
            </p>
            <p>Every interactive element has a visible focus ring, and nothing is reachable only with a mouse.</p>
          </DocSection>
          <DocSection id="next" title="Next steps">
            <NextLinks
              links={[
                { href: "/docs/foundations", title: "Foundations", text: "Materials and springs, with their fallbacks." },
                { href: "/components", title: "Components", text: "Every component and its variants." },
              ]}
            />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
