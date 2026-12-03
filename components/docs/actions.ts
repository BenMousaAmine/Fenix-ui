import ButtonDemo from "@/components/docs/examples/button-demo";
import ButtonGlass from "@/components/docs/examples/button-glass";
import ButtonIcons from "@/components/docs/examples/button-icons";
import ButtonLoading from "@/components/docs/examples/button-loading";
import ButtonSizes from "@/components/docs/examples/button-sizes";
import InputGroupWithButton from "@/components/docs/examples/input-group-button";
import InputGroupDemo from "@/components/docs/examples/input-group-demo";
import InputGroupGlass from "@/components/docs/examples/input-group-glass";
import InputGroupText from "@/components/docs/examples/input-group-text";
import SegmentedControlDemo from "@/components/docs/examples/segmented-control-demo";
import SegmentedControlIcons from "@/components/docs/examples/segmented-control-icons";
import SegmentedControlLiquid from "@/components/docs/examples/segmented-control-liquid";
import ToggleDemo from "@/components/docs/examples/toggle-demo";
import ToggleGroupDemo from "@/components/docs/examples/toggle-group-demo";
import ToggleGroupMultiple from "@/components/docs/examples/toggle-group-multiple";
import ToggleOutline from "@/components/docs/examples/toggle-outline";
import type { ComponentDoc } from "@/components/docs/types";

const baseUi = (slug: string) => `https://base-ui.com/react/components/${slug}`;

export const actionsDocs: Record<string, ComponentDoc> = {
  button: {
    usage: `import { Button } from "@/components/ui/button";

<Button variant="outline">Export</Button>`,
    examples: [
      { id: "variants", title: "Variants", file: "button-demo", component: ButtonDemo },
      { id: "sizes", title: "Sizes", description: "Five heights for text and four square sizes for a single icon.", file: "button-sizes", component: ButtonSizes },
      { id: "icons", title: "Icons and shapes", description: "Icons go before or after the label and take the right size on their own. A pill rounds the ends.", file: "button-icons", component: ButtonIcons },
      { id: "loading", title: "Loading and disabled", description: "While loading, a spinner takes the label's place, the width stays the same and the button stays focusable.", file: "button-loading", component: ButtonLoading },
      { id: "glass", title: "Glass", description: "The glass variant is made of Liquid Glass and bends whatever is behind it.", file: "button-glass", component: ButtonGlass, backdrop: "dusk" },
    ],
    parts: [
      {
        name: "Button",
        props: [
          { name: "variant", type: `"primary" | "soft" | "secondary" | "outline" | "ghost" | "destructive" | "destructive-soft" | "glass" | "link"`, default: `"primary"`, description: "How much the button stands out. glass uses the Liquid Glass material." },
          { name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl" | "icon-xs" | "icon-sm" | "icon" | "icon-lg"`, default: `"md"`, description: "Height and padding. The icon sizes make a square button for a single icon." },
          { name: "shape", type: `"default" | "pill"`, default: `"default"`, description: "A pill rounds the ends fully." },
          { name: "block", type: "boolean", default: "false", description: "Stretches the button to the width of its container." },
          { name: "loading", type: "boolean", default: "false", description: "Shows a spinner in place of the label and ignores presses, while staying focusable." },
        ],
        rest: { label: "Base UI Button", href: baseUi("button"), source: "@base-ui/react/button", keys: ["disabled", "focusableWhenDisabled", "nativeButton", "render"] },
      },
    ],
  },
  toggle: {
    usage: `import { Toggle } from "@/components/ui/toggle";

<Toggle aria-label="Bold">
  <Bold />
</Toggle>`,
    examples: [
      { id: "default", title: "Icon toggles", file: "toggle-demo", component: ToggleDemo },
      { id: "outline", title: "Outline and sizes", description: "With a label next to the icon, the outline variant reads better on its own.", file: "toggle-outline", component: ToggleOutline },
    ],
    parts: [
      {
        name: "Toggle",
        props: [
          { name: "variant", type: `"default" | "outline"`, default: `"default"`, description: "outline adds a border and a card background." },
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Height and padding." },
        ],
        rest: { label: "Base UI Toggle", href: baseUi("toggle"), source: "@base-ui/react/toggle", keys: ["pressed", "defaultPressed", "onPressedChange", "disabled"] },
      },
    ],
  },
  "toggle-group": {
    usage: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

<ToggleGroup defaultValue={["left"]} aria-label="Text alignment">
  <ToggleGroupItem value="left" aria-label="Align left">
    <AlignLeft />
  </ToggleGroupItem>
</ToggleGroup>`,
    examples: [
      { id: "single", title: "One at a time", file: "toggle-group-demo", component: ToggleGroupDemo },
      { id: "multiple", title: "Several at once", description: "With multiple, any number of items can be pressed together.", file: "toggle-group-multiple", component: ToggleGroupMultiple },
    ],
    parts: [
      {
        name: "ToggleGroup",
        props: [
          { name: "variant", type: `"default" | "outline"`, default: `"default"`, description: "Passed to every item, which can set its own." },
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Passed to every item, which can set its own." },
        ],
        rest: { label: "Base UI Toggle Group", href: baseUi("toggle-group"), source: "@base-ui/react/toggle-group", keys: ["value", "defaultValue", "onValueChange", "multiple", "orientation", "disabled"] },
      },
      {
        name: "ToggleGroupItem",
        props: [
          { name: "variant", type: `"default" | "outline"`, description: "Overrides the group's variant." },
          { name: "size", type: `"sm" | "md" | "lg"`, description: "Overrides the group's size." },
        ],
        rest: { label: "Base UI Toggle", href: baseUi("toggle"), source: "@base-ui/react/toggle", keys: ["value", "disabled"] },
      },
    ],
  },
  "segmented-control": {
    usage: `import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";

<SegmentedControl aria-label="Period" value={period} onValueChange={setPeriod}>
  <SegmentedControlItem value="week">Week</SegmentedControlItem>
  <SegmentedControlItem value="month">Month</SegmentedControlItem>
</SegmentedControl>`,
    examples: [
      { id: "default", title: "Periods", file: "segmented-control-demo", component: SegmentedControlDemo },
      { id: "icons", title: "Icons and sizes", description: "The selection slides between items with the snappy spring.", file: "segmented-control-icons", component: SegmentedControlIcons },
      { id: "liquid", title: "Liquid", description: "The liquid material is for controls that sit over pictures and video.", file: "segmented-control-liquid", component: SegmentedControlLiquid, backdrop: "aurora" },
    ],
    parts: [
      {
        name: "SegmentedControl",
        props: [
          { name: "value", type: "Value", description: "The selected item. The control is always controlled." },
          { name: "onValueChange", type: "(value: Value) => void", description: "Called with the new value when an item is chosen." },
          { name: "material", type: `"solid" | "liquid"`, default: `"solid"`, description: "liquid uses the Liquid Glass material." },
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Height and text size of every item." },
        ],
        rest: { label: "Base UI Radio Group", href: baseUi("radio"), source: "@base-ui/react/radio-group", keys: ["disabled", "readOnly", "name"] },
      },
      {
        name: "SegmentedControlItem",
        props: [{ name: "children", type: "ReactNode", description: "The label, with an optional icon before it." }],
        rest: { label: "Base UI Radio", href: baseUi("radio"), source: "@base-ui/react/radio", keys: ["value", "disabled"] },
      },
    ],
  },
  "input-group": {
    usage: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

<InputGroup>
  <InputGroupAddon>
    <Search />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search projects" />
</InputGroup>`,
    examples: [
      { id: "icon", title: "With an icon", file: "input-group-demo", component: InputGroupDemo },
      { id: "text", title: "Prefixes and units", description: "Text addons get a tinted background and a divider.", file: "input-group-text", component: InputGroupText },
      { id: "button", title: "With a button", description: "A small ghost button inside the field, here to show the password.", file: "input-group-button", component: InputGroupWithButton },
      { id: "glass", title: "Glass", description: "The glass appearance is for fields over pictures, like a search bar on a photo library.", file: "input-group-glass", component: InputGroupGlass, backdrop: "lines" },
    ],
    parts: [
      {
        name: "InputGroup",
        description: "The field's frame: it takes the focus ring, the hover state and the size.",
        props: [
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Height and text size." },
          { name: "appearance", type: `"default" | "filled" | "glass"`, default: `"default"`, description: "filled has no border, glass is made of the frosted material." },
        ],
        rest: { label: "the <div> element" },
      },
      {
        name: "InputGroupInput",
        props: [],
        rest: { label: "Base UI Input", href: baseUi("input"), source: "@base-ui/react/input", keys: ["value", "defaultValue", "onValueChange"] },
      },
      {
        name: "InputGroupAddon",
        props: [
          { name: "align", type: `"start" | "end"`, default: `"start"`, description: "Which side the addon sits on, wherever it is in the markup." },
          { name: "variant", type: `"icon" | "text"`, default: `"icon"`, description: "text gives it a tinted background and a divider, for prefixes and units." },
        ],
        rest: { label: "the <div> element" },
      },
      {
        name: "InputGroupButton",
        props: [
          { name: "variant", type: "ButtonProps[\"variant\"]", default: `"ghost"`, description: "Same as Button, with a default that fits inside the field." },
          { name: "size", type: "ButtonProps[\"size\"]", default: `"icon-xs"`, description: "Same as Button, with a default that fits inside the field." },
        ],
        rest: { label: "Button", href: "/components/actions/button" },
      },
    ],
  },
};
