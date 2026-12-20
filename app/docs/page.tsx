import type { Metadata } from "next";
import { DocsShell, libraryCounts } from "@/components/showcase/docs";
import { Bullets, DocSection, DocTitle, Facts, TextLink } from "@/components/showcase/docs-prose";
import { screens } from "@/components/showcase/screens-meta";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { templates } from "@/components/showcase/templates-meta";

export const metadata: Metadata = {
  title: "Introduction · Docs · Fenix UI",
  description: "What Fenix UI is: React components, blocks and effects you copy into your project with shadcn, by hand or with Claude Code.",
};

const sections = [
  { id: "what", title: "What it is" },
  { id: "where", title: "Where to look" },
  { id: "promises", title: "What every piece does" },
];

export default function DocsIntroductionPage() {
  const { components, blocks, effects } = libraryCounts();
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="introduction" sections={sections}>
          <DocTitle title="Introduction">Fenix UI is a library of React interfaces you copy into your project. You build with it by hand, or you let Claude Code build with it for you.</DocTitle>
          <DocSection id="what" title="What it is">
            <p>Every piece is a file. You add it with the shadcn command, it lands in your project, and from then on it is your code. It works with Tailwind CSS 4 and next to the shadcn components you already have.</p>
            <p>
              Colors, corners, type and motion come from one set of variables. Change those and all the pieces follow, as the <strong className="font-semibold">Look</strong> button at the top of this page shows.
            </p>
          </DocSection>
          <DocSection id="where" title="Where to look">
            <Facts
              head={["You need", "Look in"]}
              rows={[
                { id: "components", name: "A button, a field, a menu, a table", text: <><TextLink href="/components">Components</TextLink>. {components} single pieces.</> },
                { id: "blocks", name: "A pricing table, a checkout, a settings page", text: <><TextLink href="/blocks">Blocks</TextLink>. {blocks} whole sections.</> },
                { id: "templates", name: "A complete site or app to start from", text: <><TextLink href="/templates">Templates</TextLink>. {templates.length} products with every page, and {screens.length} app screens.</> },
                { id: "effects", name: "Motion, backgrounds, text that reacts", text: <><TextLink href="/effects">Effects</TextLink>. {effects} of them.</> },
                { id: "glass", name: "Bars and menus that bend light", text: <><TextLink href="/liquid-glass">Liquid Glass</TextLink>. A material and a mode for the whole app.</> },
              ]}
            />
          </DocSection>
          <DocSection id="promises" title="What every piece does">
            <Bullets
              items={[
                "Follows your theme, in light and dark.",
                "Works with the keyboard, with a focus you can see.",
                "Moves with a few shared springs, and slows down for people who ask for less motion.",
                "Turns solid for people who ask for less transparency or more contrast.",
                "Shows a button only when you give it something to do.",
              ]}
            />
            <p>
              Ready? <TextLink href="/docs/installation">Install it</TextLink>, or <TextLink href="/docs/claude-code">hand it to Claude Code</TextLink>.
            </p>
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
