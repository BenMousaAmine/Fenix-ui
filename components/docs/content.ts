import CollapsibleDemo from "@/components/docs/examples/collapsible-demo";
import ContextMenuDemo from "@/components/docs/examples/context-menu-demo";
import EmptyDemo from "@/components/docs/examples/empty-demo";
import EmptySearch from "@/components/docs/examples/empty-search";
import FileTreeDemo from "@/components/docs/examples/file-tree-demo";
import HoverCardDemo from "@/components/docs/examples/hover-card-demo";
import MeterDemo from "@/components/docs/examples/meter-demo";
import MeterThresholds from "@/components/docs/examples/meter-thresholds";
import RatingDemo from "@/components/docs/examples/rating-demo";
import RatingReadOnly from "@/components/docs/examples/rating-readonly";
import ResizableCollapsible from "@/components/docs/examples/resizable-collapsible";
import ResizableDemo from "@/components/docs/examples/resizable-demo";
import ScrollAreaDemo from "@/components/docs/examples/scroll-area-demo";
import ScrollAreaHorizontal from "@/components/docs/examples/scroll-area-horizontal";
import StepperDemo from "@/components/docs/examples/stepper-demo";
import StepperVertical from "@/components/docs/examples/stepper-vertical";
import TimelineDemo from "@/components/docs/examples/timeline-demo";
import type { ComponentDoc } from "@/components/docs/types";

const baseUi = (slug: string) => `https://base-ui.com/react/components/${slug}`;
const panels = "https://react-resizable-panels.vercel.app";

export const contentDocs: Record<string, ComponentDoc> = {
  empty: {
    usage: `import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

<Empty>
  <EmptyHeader>
    <EmptyMedia>
      <FolderPlus />
    </EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Create your first project.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>New project</Button>
  </EmptyContent>
</Empty>`,
    examples: [
      { id: "default", title: "Empty state", file: "empty-demo", component: EmptyDemo },
      { id: "search", title: "No results", description: "Without the border it sits inside a list or a table.", file: "empty-search", component: EmptySearch },
    ],
    parts: [
      { name: "Empty", description: "A dashed box that centers what it holds.", props: [], rest: { label: "the <div> element" } },
      { name: "EmptyMedia", description: "A tinted square for an icon.", props: [], rest: { label: "the <div> element" } },
    ],
  },
  meter: {
    usage: `import { Meter } from "@/components/ui/meter";

<Meter label="Storage used" value={81} />`,
    examples: [
      { id: "default", title: "Levels", description: "The bar turns amber from 75% and red from 90%.", file: "meter-demo", component: MeterDemo },
      { id: "thresholds", title: "Own limits and formats", file: "meter-thresholds", component: MeterThresholds },
    ],
    parts: [
      {
        name: "Meter",
        description: "For a measure within a known range, such as storage. For a task that moves forward, use Progress.",
        props: [
          { name: "label", type: "string", description: "Text above the bar, on the left." },
          { name: "max", type: "number", default: "100", description: "The value of a full bar." },
          { name: "warnAt", type: "number", default: "75", description: "Percentage from which the bar turns amber." },
          { name: "dangerAt", type: "number", default: "90", description: "Percentage from which the bar turns red." },
        ],
        rest: { label: "Base UI Meter", href: baseUi("meter"), source: "@base-ui/react/meter", keys: ["value", "min", "format"] },
      },
    ],
  },
  collapsible: {
    usage: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

<Collapsible>
  <CollapsibleTrigger>Show more</CollapsibleTrigger>
  <CollapsibleContent>…</CollapsibleContent>
</Collapsible>`,
    examples: [{ id: "default", title: "Show more", description: "The height animates to the real size of the content.", file: "collapsible-demo", component: CollapsibleDemo }],
    parts: [
      { name: "Collapsible", props: [], rest: { label: "Base UI Collapsible", href: baseUi("collapsible"), source: "@base-ui/react/collapsible", keys: ["open", "defaultOpen", "onOpenChange", "disabled"] } },
      { name: "CollapsibleTrigger", props: [], rest: { label: "Base UI Collapsible.Trigger", href: baseUi("collapsible"), source: "@base-ui/react/collapsible", keys: ["render"] } },
      { name: "CollapsibleContent", props: [], rest: { label: "Base UI Collapsible.Panel", href: baseUi("collapsible"), source: "@base-ui/react/collapsible", keys: ["keepMounted", "hiddenUntilFound"] } },
    ],
  },
  "scroll-area": {
    usage: `import { ScrollArea } from "@/components/ui/scroll-area";

<ScrollArea className="h-56 rounded-2xl border">
  …
</ScrollArea>`,
    examples: [
      { id: "default", title: "Vertical", description: "The thin scrollbar shows while you hover or scroll.", file: "scroll-area-demo", component: ScrollAreaDemo },
      { id: "horizontal", title: "Horizontal", file: "scroll-area-horizontal", component: ScrollAreaHorizontal },
    ],
    parts: [
      { name: "ScrollArea", description: "Give it a height or a width so the content can scroll.", props: [], rest: { label: "Base UI Scroll Area", href: baseUi("scroll-area"), source: "@base-ui/react/scroll-area" } },
      {
        name: "ScrollBar",
        description: "ScrollArea already renders both. Use it only to build the area by hand.",
        props: [{ name: "orientation", type: `"vertical" | "horizontal"`, default: `"vertical"`, description: "Which axis it scrolls." }],
        rest: { label: "Base UI ScrollArea.Scrollbar", href: baseUi("scroll-area"), source: "@base-ui/react/scroll-area" },
      },
    ],
  },
  "hover-card": {
    usage: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

<HoverCard>
  <HoverCardTrigger href="/fenix">@fenix</HoverCardTrigger>
  <HoverCardContent>…</HoverCardContent>
</HoverCard>`,
    examples: [{ id: "default", title: "Profile preview", description: "It opens on hover or focus, and the link still works on click.", file: "hover-card-demo", component: HoverCardDemo }],
    parts: [
      { name: "HoverCard", props: [], rest: { label: "Base UI Preview Card", href: baseUi("preview-card"), source: "@base-ui/react/preview-card", keys: ["open", "defaultOpen", "onOpenChange"] } },
      { name: "HoverCardTrigger", description: "A link.", props: [], rest: { label: "Base UI PreviewCard.Trigger", href: baseUi("preview-card"), source: "@base-ui/react/preview-card", keys: ["delay", "closeDelay"] } },
      {
        name: "HoverCardContent",
        props: [
          { name: "side", type: `"top" | "right" | "bottom" | "left"`, default: `"bottom"`, description: "Which side of the link it opens on." },
          { name: "sideOffset", type: "number", default: "8", description: "Distance from the link, in pixels." },
          { name: "align", type: `"start" | "center" | "end"`, default: `"center"`, description: "How it lines up with the link." },
          { name: "alignOffset", type: "number", default: "0", description: "Extra shift along the alignment axis, in pixels." },
        ],
        rest: { label: "Base UI PreviewCard.Popup", href: baseUi("preview-card"), source: "@base-ui/react/preview-card" },
      },
    ],
  },
  "context-menu": {
    usage: `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";

<ContextMenu>
  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Rename</ContextMenuItem>
    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    examples: [{ id: "default", title: "Context menu", description: "It opens where you click, or after a long press on touch screens.", file: "context-menu-demo", component: ContextMenuDemo }],
    parts: [
      { name: "ContextMenu", props: [], rest: { label: "Base UI Context Menu", href: baseUi("context-menu"), source: "@base-ui/react/context-menu", keys: ["onOpenChange"] } },
      { name: "ContextMenuTrigger", description: "The area that opens the menu.", props: [], rest: { label: "Base UI ContextMenu.Trigger", href: baseUi("context-menu"), source: "@base-ui/react/context-menu" } },
      {
        name: "ContextMenuItem",
        props: [{ name: "variant", type: `"default" | "destructive"`, default: `"default"`, description: "destructive colors the item red." }],
        rest: { label: "Base UI ContextMenu.Item", href: baseUi("context-menu"), source: "@base-ui/react/context-menu", keys: ["onClick", "closeOnClick", "disabled"] },
      },
      { name: "ContextMenuCheckboxItem", props: [], rest: { label: "Base UI ContextMenu.CheckboxItem", href: baseUi("context-menu"), source: "@base-ui/react/context-menu", keys: ["checked", "defaultChecked", "onCheckedChange"] } },
    ],
  },
  rating: {
    usage: `import { Rating } from "@/components/ui/rating";

<Rating defaultValue={4} />`,
    examples: [
      { id: "default", title: "Half stars", description: "Hover to preview. The arrow keys change the value, Home and End jump to 0 and 5.", file: "rating-demo", component: RatingDemo },
      { id: "readonly", title: "Read only", description: "A read-only rating is an image with the value in its name.", file: "rating-readonly", component: RatingReadOnly },
    ],
    parts: [
      {
        name: "Rating",
        props: [
          { name: "value", type: "number", description: "The rating, when you control it." },
          { name: "defaultValue", type: "number", default: "0", description: "The starting rating." },
          { name: "onValueChange", type: "(value: number) => void", description: "Called with the new rating." },
          { name: "max", type: "number", default: "5", description: "How many stars." },
          { name: "allowHalf", type: "boolean", default: "false", description: "Lets people pick half stars." },
          { name: "readOnly", type: "boolean", default: "false", description: "Shows the value without letting anyone change it." },
          { name: "disabled", type: "boolean", default: "false", description: "Dims it and ignores input." },
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Size of the stars." },
          { name: "label", type: "string", default: `"Rating"`, description: "Accessible name." },
        ],
      },
    ],
  },
  stepper: {
    usage: `import { Stepper } from "@/components/ui/stepper";

<Stepper steps={[{ title: "Account" }, { title: "Plan" }, { title: "Payment" }]} current={1} />`,
    examples: [
      { id: "default", title: "Steps", description: "With onStepClick, finished steps become buttons that go back. On small screens the titles give way to Step 2 of 4.", file: "stepper-demo", component: StepperDemo },
      { id: "vertical", title: "Vertical, with an error", file: "stepper-vertical", component: StepperVertical },
    ],
    parts: [
      {
        name: "Stepper",
        props: [
          { name: "steps", type: "ReadonlyArray<StepperStep>", description: "A title and an optional description for each step." },
          { name: "current", type: "number", description: "Index of the active step. Steps before it are done." },
          { name: "status", type: `"active" | "error"`, default: `"active"`, description: "error marks the active step in red." },
          { name: "orientation", type: `"horizontal" | "vertical"`, default: `"horizontal"`, description: "Direction of the steps." },
          { name: "onStepClick", type: "(index: number) => void", description: "Lets people go back to a finished step." },
          { name: "label", type: "string", default: `"Progress"`, description: "Accessible name of the navigation." },
        ],
      },
    ],
  },
  timeline: {
    usage: `import { Timeline, TimelineItem } from "@/components/ui/timeline";

<Timeline>
  <TimelineItem title="Delivered" time="Today" tone="success" />
  <TimelineItem title="Shipped" time="Yesterday" />
</Timeline>`,
    examples: [{ id: "default", title: "Order history", file: "timeline-demo", component: TimelineDemo }],
    parts: [
      { name: "Timeline", props: [], rest: { label: "the <ol> element" } },
      {
        name: "TimelineItem",
        description: "Children become the description under the title.",
        props: [
          { name: "title", type: "ReactNode", description: "What happened." },
          { name: "time", type: "ReactNode", description: "When, on the right." },
          { name: "icon", type: "ReactNode", default: "a dot", description: "Shown in the circle." },
          { name: "tone", type: `"neutral" | "primary" | "success" | "warning" | "danger"`, default: `"neutral"`, description: "Color of the circle." },
        ],
        rest: { label: "the <li> element" },
      },
    ],
  },
  "file-tree": {
    usage: `import { FileTree } from "@/components/ui/file-tree";

<FileTree items={[{ id: "app", name: "app", children: [{ id: "page", name: "page.tsx" }] }]} />`,
    examples: [{ id: "default", title: "File tree", description: "It works like an editor: the arrows move and open folders, Enter picks a file. Icons follow the file extension.", file: "file-tree-demo", component: FileTreeDemo }],
    parts: [
      {
        name: "FileTree",
        props: [
          { name: "items", type: "ReadonlyArray<FileTreeNode>", description: "Files, and folders with children." },
          { name: "defaultExpanded", type: "ReadonlyArray<string>", default: "[]", description: "Ids of the folders open at the start." },
          { name: "selected", type: "string", description: "Id of the selected file, when you control it." },
          { name: "onSelect", type: "(node: FileTreeNode) => void", description: "Called when a file is picked." },
          { name: "label", type: "string", default: `"File"`, description: "Accessible name of the tree." },
        ],
      },
      {
        name: "FileTreeNode",
        props: [
          { name: "id", type: "string", description: "Unique id." },
          { name: "name", type: "string", description: "The file or folder name." },
          { name: "children", type: "ReadonlyArray<FileTreeNode>", description: "Makes it a folder." },
          { name: "icon", type: "ReactNode", description: "Replaces the icon picked from the extension." },
        ],
      },
    ],
  },
  resizable: {
    usage: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize="30%">Files</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="70%">Editor</ResizablePanel>
</ResizablePanelGroup>`,
    examples: [
      { id: "default", title: "Panels", description: "Drag a handle, or focus it and use the arrow keys. Sizes in strings are percentages, numbers are pixels.", file: "resizable-demo", component: ResizableDemo },
      { id: "collapsible", title: "Collapsible panel", file: "resizable-collapsible", component: ResizableCollapsible },
    ],
    parts: [
      { name: "ResizablePanelGroup", props: [], rest: { label: "react-resizable-panels Group", href: panels, source: "react-resizable-panels", keys: ["orientation", "defaultLayout", "onLayoutChange"] } },
      { name: "ResizablePanel", props: [], rest: { label: "react-resizable-panels Panel", href: panels, source: "react-resizable-panels", keys: ["defaultSize", "minSize", "maxSize", "collapsible", "collapsedSize"] } },
      {
        name: "ResizableHandle",
        props: [{ name: "withHandle", type: "boolean", default: "false", description: "Adds a grip in the middle of the line." }],
        rest: { label: "react-resizable-panels Separator", href: panels, source: "react-resizable-panels", keys: ["disabled"] },
      },
    ],
  },
};
