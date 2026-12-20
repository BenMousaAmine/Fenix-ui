import { DocsShell } from "@/components/docs/docs-shell";
import { Bullets, DocSection, DocTitle, Facts, TextLink } from "@/components/docs/prose";
import { counts } from "@/lib/library";

const sections = [
  { id: "what", title: "What it is" },
  { id: "where", title: "Where to look" },
  { id: "promises", title: "What every piece does" },
];

export function Introduction() {
  return (
    <DocsShell route="docs" sections={sections}>
      <DocTitle title="Introduction">Fenix UI is a library of React interfaces you copy into your project. You build with it by hand, or you let Claude Code build with it for you.</DocTitle>
      <DocSection id="what" title="What it is">
        <p>Every piece is a file. You add it with the shadcn command, it lands in your project, and from then on it is your code. It works with Tailwind CSS 4 and next to the shadcn components you already have.</p>
        <p>
          Colors, corners, type and motion come from one set of variables. Change those and all the pieces follow, as the <strong>Look</strong> button at the top of this page shows.
        </p>
      </DocSection>
      <DocSection id="where" title="Where to look">
        <Facts
          head={["You need", "Look in"]}
          rows={[
            ["A button, a field, a menu, a table", <>Components. {counts.components} single pieces</>],
            ["A pricing table, a checkout, a settings page", <>Blocks. {counts.blocks} whole sections</>],
            ["A complete site or app to start from", <>Templates. {counts.templates} products, every page included</>],
            ["Motion, backgrounds, text that reacts", <>Effects. {counts.effects} of them</>],
          ]}
        />
      </DocSection>
      <DocSection id="promises" title="What every piece does">
        <Bullets
          items={[
            "Follows your theme, in light and dark.",
            "Works with the keyboard, with a focus you can see.",
            "Slows down for people who ask for less motion, and turns solid for people who ask for less transparency.",
            "Shows a button only when you give it something to do.",
          ]}
        />
        <p>
          Ready? <TextLink href="#docs-installation">Install it</TextLink>, or <TextLink href="#docs-claude-code">hand it to Claude Code</TextLink>.
        </p>
      </DocSection>
    </DocsShell>
  );
}
