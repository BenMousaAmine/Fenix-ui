import type { Metadata } from "next";
import { CodeBlock } from "@/components/showcase/copy";
import { DocsShell } from "@/components/showcase/docs";
import { Bullets, DocSection, DocTitle, Facts, InlineCode, TextLink } from "@/components/showcase/docs-prose";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { commands } from "@/components/showcase/site-links";

export const metadata: Metadata = {
  title: "With Claude Code · Docs · Fenix UI",
  description: "Install the Fenix design skill and ask Claude Code for a page in your own words. It thinks about who the page is for before it picks components.",
};

const sections = [
  { id: "install", title: "Install the skill" },
  { id: "ask", title: "Ask in your own words" },
  { id: "depends", title: "What happens next" },
  { id: "included", title: "What you never have to ask" },
  { id: "keeps", title: "What it leaves in your project" },
];

export default function DocsClaudeCodePage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="claude-code" sections={sections}>
          <DocTitle title="With Claude Code">The Fenix skill teaches Claude Code to work like a product designer: first the person, then the direction, and only then the components.</DocTitle>
          <DocSection id="install" title="Install the skill">
            <p>Run this in your project. It adds the method and the full list of pieces, so Claude knows what exists.</p>
            <CodeBlock code={commands.skill} label="Terminal" />
            <p>
              It goes in <InlineCode>.claude/skills/fenix-design</InlineCode>. A skill runs with the permissions of your agent, so read it first. It is plain text.
            </p>
          </DocSection>
          <DocSection id="ask" title="Ask in your own words">
            <p>Say who will use the page and when. You do not need to name components.</p>
            <div className="flex flex-col gap-2">
              <CodeBlock code="Make the page where I pack today's orders" />
              <CodeBlock code="Redesign the settings, people cannot find the invoices" />
              <CodeBlock code="Let customers cancel a booking until the day before" />
            </div>
          </DocSection>
          <DocSection id="depends" title="What happens next">
            <p>The size of the request decides how much it thinks and how much it asks.</p>
            <Facts
              head={["You ask for", "It does this"]}
              rows={[
                { id: "row-1", name: "A small fix", text: "Makes the change, following the rules your project already has." },
                { id: "row-2", name: "A new screen", text: "Works out who it is for, picks the layout that fits the job, and builds it in your existing look." },
                { id: "row-3", name: "A new product or a redesign", text: "Shows you a small working preview first. You choose, it draws the whole design, and it writes code only after you agree to a plan." },
              ]}
            />
          </DocSection>
          <DocSection id="included" title="What you never have to ask">
            <Bullets
              items={[
                "Loading, empty and error versions of every view.",
                "A confirmation before anything that costs money, reaches other people or cannot be undone.",
                "Undo for everything else, with the item back where it was.",
                "Small files and functions, and as little code as possible in the browser.",
                "Keyboard, focus, contrast and reduced motion.",
              ]}
            />
          </DocSection>
          <DocSection id="keeps" title="What it leaves in your project">
            <Facts
              head={["File", "Why it is there"]}
              rows={[
                { id: "row-4", name: <InlineCode>DESIGN.md</InlineCode>, text: "The decisions you made together: colors, type, layout, tone. The next session reads it and does not ask again." },
                { id: "row-5", name: <InlineCode>.claude/rules/fenix.md</InlineCode>, text: "The interface rules, active even when the skill is not." },
              ]}
            />
            <p>
              The pieces still need the library in place. If you have not done it yet, start from the <TextLink href="/docs/installation">installation</TextLink>.
            </p>
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
