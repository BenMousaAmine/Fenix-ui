import { DocsShell } from "@/components/docs/docs-shell";
import { Bullets, DocSection, DocTitle, Facts, Inline, TextLink } from "@/components/docs/prose";
import { CodeBlock } from "@/components/site/copy";
import { commands } from "@/lib/library";

const sections = [
  { id: "install", title: "Install the skill" },
  { id: "ask", title: "Ask in your own words" },
  { id: "depends", title: "What happens next" },
  { id: "included", title: "What you never have to ask" },
  { id: "keeps", title: "What it leaves in your project" },
];

export function ClaudeCode() {
  return (
    <DocsShell route="docs-claude-code" sections={sections}>
      <DocTitle title="With Claude Code">The Fenix skill teaches Claude Code to work like a product designer: first the person, then the direction, and only then the components.</DocTitle>
      <DocSection id="install" title="Install the skill">
        <p>Run this in your project. It adds the method and the full list of pieces, so Claude knows what exists.</p>
        <CodeBlock code={commands.skill} label="Terminal" />
        <p>
          It goes in <Inline>.claude/skills/fenix-design</Inline>. A skill runs with the permissions of your agent, so read it first. It is plain text.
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
            ["A small fix", "Makes the change, following the rules your project already has."],
            ["A new screen", "Works out who it is for, picks the layout that fits the job, and builds it in your existing look."],
            ["A new product or a redesign", "Shows you a small working preview first. You choose, it draws the whole design, and it writes code only after you agree to a plan."],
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
            [<Inline key="design">DESIGN.md</Inline>, "The decisions you made together: colors, type, layout, tone. The next session reads it and does not ask again."],
            [<Inline key="rules">.claude/rules/fenix.md</Inline>, "The interface rules, active even when the skill is not."],
          ]}
        />
        <p>
          The pieces still need the library in place. If you have not done it yet, start from the <TextLink href="#docs-installation">installation</TextLink>.
        </p>
      </DocSection>
    </DocsShell>
  );
}
