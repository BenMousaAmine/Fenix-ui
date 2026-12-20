import { DocsShell } from "@/components/docs/docs-shell";
import { DocSection, DocTitle, Inline } from "@/components/docs/prose";

const sections = [
  { id: "motion", title: "Motion" },
  { id: "transparency", title: "Transparency" },
  { id: "contrast", title: "Contrast" },
  { id: "keyboard", title: "Keyboard" },
];

export function Accessibility() {
  return (
    <DocsShell route="docs-accessibility" sections={sections}>
      <DocTitle title="Accessibility">Fenix follows what people already chose on their device. There is nothing to turn on.</DocTitle>
      <DocSection id="motion" title="Motion">
        <p>For people who ask for less motion, springs become short fades of 150 to 200 ms. Things still change, they just stop travelling across the screen. Backgrounds and effects that loop stop too, and everyone gets a pause when they leave the screen.</p>
      </DocSection>
      <DocSection id="transparency" title="Transparency">
        <p>
          Every glass surface has a solid version. It appears when the device asks for less transparency, or when you set <Inline>data-transparency=&quot;reduced&quot;</Inline> on the html element. The base includes a toggle that does it and remembers.
        </p>
      </DocSection>
      <DocSection id="contrast" title="Contrast">
        <p>Body text stays at 4.5:1 or more on its background. Whatever color you pick, Fenix puts black or white text on your buttons, whichever reads better. When the device asks for more contrast, surfaces turn solid and get a border.</p>
      </DocSection>
      <DocSection id="keyboard" title="Keyboard">
        <p>Menus, dialogs, selects and popovers are built on Base UI, which takes care of focus, arrow keys and typing to find an item. The pieces made for Fenix, such as the dock, the board and the file tree, follow the arrow keys too. Focus is always visible.</p>
      </DocSection>
    </DocsShell>
  );
}
