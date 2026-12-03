import AccordionDemo from "@/components/docs/examples/accordion-demo";
import AccordionMultiple from "@/components/docs/examples/accordion-multiple";
import AvatarDemo from "@/components/docs/examples/avatar-demo";
import AvatarGroupDemo from "@/components/docs/examples/avatar-group";
import AvatarSizes from "@/components/docs/examples/avatar-sizes";
import BadgeAppearances from "@/components/docs/examples/badge-appearances";
import BadgeDemo from "@/components/docs/examples/badge-demo";
import BadgeGlass from "@/components/docs/examples/badge-glass";
import BadgeSizes from "@/components/docs/examples/badge-sizes";
import CardDemo from "@/components/docs/examples/card-demo";
import CardGlass from "@/components/docs/examples/card-glass";
import CardVariants from "@/components/docs/examples/card-variants";
import ChartArea from "@/components/docs/examples/chart-area";
import ChartBar from "@/components/docs/examples/chart-bar";
import CommandDemo from "@/components/docs/examples/command-demo";
import CommandDialogDemo from "@/components/docs/examples/command-dialog";
import DataTableDemo from "@/components/docs/examples/data-table-demo";
import DataTableDetails from "@/components/docs/examples/data-table-details";
import SeparatorDemo from "@/components/docs/examples/separator-demo";
import SeparatorLabel from "@/components/docs/examples/separator-label";
import TableDemo from "@/components/docs/examples/table-demo";
import TableVariants from "@/components/docs/examples/table-variants";
import TabsDemo from "@/components/docs/examples/tabs-demo";
import TabsGlass from "@/components/docs/examples/tabs-glass";
import TabsVariants from "@/components/docs/examples/tabs-variants";
import TabsVertical from "@/components/docs/examples/tabs-vertical";
import type { ComponentDoc } from "@/components/docs/types";

const baseUi = (slug: string) => `https://base-ui.com/react/components/${slug}`;
const cmdk = "https://github.com/pacocoursey/cmdk";

export const dataDocs: Record<string, ComponentDoc> = {
  badge: {
    usage: `import { Badge } from "@/components/ui/badge";

<Badge variant="success" dot>Paid</Badge>`,
    examples: [
      { id: "variants", title: "Variants", file: "badge-demo", component: BadgeDemo },
      { id: "appearances", title: "Appearances", description: "Each status color comes soft, solid or as an outline.", file: "badge-appearances", component: BadgeAppearances },
      { id: "sizes", title: "Sizes, dot and icons", file: "badge-sizes", component: BadgeSizes },
      { id: "glass", title: "Glass", description: "A thin frosted badge for photos and wallpapers.", file: "badge-glass", component: BadgeGlass, backdrop: "aurora" },
    ],
    parts: [
      {
        name: "Badge",
        props: [
          { name: "variant", type: `"soft" | "info" | "primary" | "secondary" | "outline" | "success" | "warning" | "danger"`, default: `"soft"`, description: "The color. soft and info are the same blue." },
          { name: "appearance", type: `"soft" | "solid" | "outline" | "glass"`, default: `"soft"`, description: "How strong the color is. glass uses the thin frosted material." },
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Height and text size." },
          { name: "shape", type: `"pill" | "square"`, default: `"pill"`, description: "square rounds the corners less." },
          { name: "dot", type: "boolean", default: "false", description: "Adds a dot in the current color before the text." },
        ],
        rest: { label: "the <span> element" },
      },
    ],
  },
  avatar: {
    usage: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

<Avatar>
  <AvatarImage src="/ada.jpg" alt="Ada Park" />
  <AvatarFallback>AP</AvatarFallback>
</Avatar>`,
    examples: [
      { id: "default", title: "With a status", description: "The fallback shows until the image loads, or for good when there is none.", file: "avatar-demo", component: AvatarDemo },
      { id: "sizes", title: "Sizes and shapes", file: "avatar-sizes", component: AvatarSizes },
      { id: "group", title: "Group", description: "max keeps the first avatars and counts the rest.", file: "avatar-group", component: AvatarGroupDemo },
    ],
    parts: [
      {
        name: "Avatar",
        props: [
          { name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl" | "2xl"`, default: `"md"`, description: "From 24 to 80 pixels." },
          { name: "shape", type: `"circle" | "square"`, default: `"circle"`, description: "square uses rounded corners that grow with the size." },
        ],
        rest: { label: "Base UI Avatar", href: baseUi("avatar"), source: "@base-ui/react/avatar" },
      },
      { name: "AvatarImage", props: [], rest: { label: "Base UI Avatar.Image", href: baseUi("avatar"), source: "@base-ui/react/avatar", keys: ["onLoadingStatusChange"] } },
      { name: "AvatarFallback", props: [], rest: { label: "Base UI Avatar.Fallback", href: baseUi("avatar"), source: "@base-ui/react/avatar", keys: ["delay"] } },
      {
        name: "AvatarGroup",
        props: [
          { name: "max", type: "number", description: "How many avatars to show before the +N count." },
          { name: "size", type: `"xs" | "sm" | "md" | "lg" | "xl" | "2xl"`, default: `"md"`, description: "Size of the +N count. Match it to the avatars." },
        ],
        rest: { label: "the <div> element" },
      },
      {
        name: "AvatarStatus",
        description: "Put it inside an Avatar with overflow-visible so the dot is not cut off.",
        props: [{ name: "status", type: `"online" | "busy" | "away"`, default: `"online"`, description: "Green, red or amber." }],
        rest: { label: "the <span> element" },
      },
    ],
  },
  card: {
    usage: `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Pro plan</CardTitle>
    <CardDescription>Renews on March 1</CardDescription>
  </CardHeader>
  <CardContent>$24 per seat</CardContent>
</Card>`,
    examples: [
      { id: "default", title: "Card", description: "CardAction sits in the top right corner of the header.", file: "card-demo", component: CardDemo },
      { id: "variants", title: "Variants", description: "interactive lifts the card on hover, as on the elevated one.", file: "card-variants", component: CardVariants },
      { id: "glass", title: "Glass", file: "card-glass", component: CardGlass, backdrop: "dusk" },
    ],
    parts: [
      {
        name: "Card",
        props: [
          { name: "material", type: `"solid" | "tinted" | "frosted-thin" | "frosted-regular" | "frosted-thick" | "liquid-regular" | "liquid-clear"`, default: `"solid"`, description: "The surface. Frosted blurs, liquid also bends the light at the edges." },
          { name: "variant", type: `"default" | "outline" | "elevated" | "dashed"`, default: `"default"`, description: "Border and shadow." },
          { name: "interactive", type: "boolean", default: "false", description: "Lifts the card on hover. Use it when the whole card is a link." },
        ],
        rest: { label: "the <div> element" },
      },
      { name: "CardAction", description: "A button or badge in the top right corner of CardHeader.", props: [], rest: { label: "the <div> element" } },
    ],
  },
  tabs: {
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="activity">…</TabsContent>
</Tabs>`,
    examples: [
      { id: "default", title: "Tabs", description: "The indicator slides to the active tab.", file: "tabs-demo", component: TabsDemo },
      { id: "variants", title: "Line and pill", file: "tabs-variants", component: TabsVariants },
      { id: "glass", title: "Glass", file: "tabs-glass", component: TabsGlass, backdrop: "aurora" },
      { id: "vertical", title: "Vertical", file: "tabs-vertical", component: TabsVertical },
    ],
    parts: [
      { name: "Tabs", props: [], rest: { label: "Base UI Tabs", href: baseUi("tabs"), source: "@base-ui/react/tabs", keys: ["value", "defaultValue", "onValueChange", "orientation"] } },
      {
        name: "TabsList",
        props: [
          { name: "variant", type: `"segment" | "line" | "pill" | "glass"`, default: `"segment"`, description: "segment is a track, line an underline, pill a filled button, glass is Liquid Glass." },
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Height and text size." },
        ],
        rest: { label: "Base UI Tabs.List", href: baseUi("tabs"), source: "@base-ui/react/tabs", keys: ["activateOnFocus", "loopFocus"] },
      },
      { name: "TabsTrigger", props: [], rest: { label: "Base UI Tabs.Tab", href: baseUi("tabs"), source: "@base-ui/react/tabs", keys: ["value", "disabled"] } },
      { name: "TabsContent", props: [], rest: { label: "Base UI Tabs.Panel", href: baseUi("tabs"), source: "@base-ui/react/tabs", keys: ["value", "keepMounted"] } },
    ],
  },
  accordion: {
    usage: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

<Accordion>
  <AccordionItem value="refunds">
    <AccordionTrigger>Do you offer refunds?</AccordionTrigger>
    <AccordionContent>Within 30 days, for any reason.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    examples: [
      { id: "default", title: "One at a time", description: "Opening an item closes the others. The height animates to the real size of the content.", file: "accordion-demo", component: AccordionDemo },
      { id: "multiple", title: "Several open", file: "accordion-multiple", component: AccordionMultiple },
    ],
    parts: [
      { name: "Accordion", props: [], rest: { label: "Base UI Accordion", href: baseUi("accordion"), source: "@base-ui/react/accordion", keys: ["value", "defaultValue", "onValueChange", "multiple", "disabled", "keepMounted"] } },
      { name: "AccordionItem", props: [], rest: { label: "Base UI Accordion.Item", href: baseUi("accordion"), source: "@base-ui/react/accordion", keys: ["value", "disabled"] } },
      { name: "AccordionTrigger", description: "Wrapped in the heading Base UI expects, with a chevron that turns.", props: [], rest: { label: "Base UI Accordion.Trigger", href: baseUi("accordion"), source: "@base-ui/react/accordion" } },
      { name: "AccordionContent", props: [], rest: { label: "Base UI Accordion.Panel", href: baseUi("accordion"), source: "@base-ui/react/accordion" } },
    ],
  },
  separator: {
    usage: `import { Separator } from "@/components/ui/separator";

<Separator />
<Separator orientation="vertical" />
<Separator label="or" />`,
    examples: [
      { id: "default", title: "Horizontal and vertical", description: "A vertical separator stretches to the height of its row.", file: "separator-demo", component: SeparatorDemo },
      { id: "label", title: "With a label", file: "separator-label", component: SeparatorLabel },
    ],
    parts: [
      {
        name: "Separator",
        props: [
          { name: "orientation", type: `"horizontal" | "vertical"`, default: `"horizontal"`, description: "Direction of the line." },
          { name: "label", type: "ReactNode", description: "Text in the middle of a horizontal line." },
        ],
        rest: { label: "Base UI Separator", href: baseUi("separator"), source: "@base-ui/react/separator" },
      },
    ],
  },
  command: {
    usage: `import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

<Command>
  <CommandInput placeholder="Search…" />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem onSelect={() => {}}>Calendar</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    examples: [
      { id: "default", title: "Inline", description: "Type to filter. The arrows move the selection and Enter picks it.", file: "command-demo", component: CommandDemo },
      { id: "dialog", title: "In a dialog", description: "CommandDialog puts the palette in a dialog. Here ⌘J opens it.", file: "command-dialog", component: CommandDialogDemo },
    ],
    parts: [
      { name: "Command", props: [], rest: { label: "cmdk Command", href: cmdk, source: "cmdk", keys: ["value", "onValueChange", "filter", "shouldFilter", "loop"] } },
      {
        name: "CommandDialog",
        description: "Takes the dialog props. The Command inside uses its defaults.",
        props: [
          { name: "title", type: "string", default: `"Commands"`, description: "Accessible title of the dialog." },
          { name: "description", type: "string", default: `"Search for a command or a page"`, description: "Accessible description of the dialog." },
        ],
        rest: { label: "Dialog", href: "/components/overlays/dialog" },
      },
      { name: "CommandInput", props: [], rest: { label: "cmdk Command.Input", href: cmdk, source: "cmdk", keys: ["value", "onValueChange"] } },
      { name: "CommandGroup", props: [], rest: { label: "cmdk Command.Group", href: cmdk, source: "cmdk", keys: ["heading"] } },
      { name: "CommandItem", props: [], rest: { label: "cmdk Command.Item", href: cmdk, source: "cmdk", keys: ["onSelect", "value", "keywords", "disabled"] } },
    ],
  },
  table: {
    usage: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-1042</TableCell>
      <TableCell className="text-right">$1,250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    examples: [
      { id: "default", title: "Table", description: "Plain table elements with a caption and a footer. It scrolls sideways when it does not fit.", file: "table-demo", component: TableDemo },
      { id: "variants", title: "Variants and density", file: "table-variants", component: TableVariants },
    ],
    parts: [
      {
        name: "Table",
        props: [
          { name: "variant", type: `"lines" | "striped" | "grid" | "plain"`, default: `"lines"`, description: "Lines between rows, striped rows, a full grid or nothing." },
          { name: "density", type: `"compact" | "normal" | "comfortable"`, default: `"normal"`, description: "Row height." },
        ],
        rest: { label: "the <table> element" },
      },
    ],
  },
  "data-table": {
    usage: `import { createDataTableColumns, DataTable, DataTableColumnHeader } from "@/components/ui/data-table";

const helper = createDataTableColumns<Payment>();

const columns = helper.columns([
  helper.accessor("customer", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" />,
  }),
  helper.accessor("amount", { header: "Amount" }),
]);

<DataTable columns={columns} data={payments} getRowId={(row) => row.id} />`,
    examples: [
      { id: "default", title: "Search, filter, sort and select", description: "Select rows to see the bulk action bar. The settings button shows and hides columns.", file: "data-table-demo", component: DataTableDemo },
      { id: "details", title: "Expandable rows", description: "expandColumn and renderDetail open a row in place. On narrow containers, mobile=\"cards\" turns rows into cards.", file: "data-table-details", component: DataTableDetails },
    ],
    parts: [
      {
        name: "DataTable",
        description: "Built on TanStack Table. Add selectColumn() or expandColumn() at the start of the columns for checkboxes or details.",
        props: [
          { name: "columns", type: "Array<DataTableColumnDef<TData>>", description: "The columns, made with createDataTableColumns." },
          { name: "data", type: "Array<TData>", description: "The rows." },
          { name: "getRowId", type: "(row: TData) => string", description: "A stable id, so selection survives sorting and paging." },
          { name: "label", type: "string", description: "Accessible name of the table." },
          { name: "toolbar", type: "(table) => ReactNode", description: "Filters next to the search, such as DataTableFacetFilter." },
          { name: "bulkActions", type: "(rows: Array<TData>, clear: () => void) => ReactNode", description: "Buttons in the bar that appears when rows are selected." },
          { name: "searchPlaceholder", type: "string", default: `"Search…"`, description: "Placeholder of the search field." },
          { name: "emptyMessage", type: "ReactNode", default: `"No results."`, description: "Shown when nothing matches." },
          { name: "pageSize", type: "number", default: "10", description: "Rows per page." },
          { name: "pageSizes", type: "ReadonlyArray<number>", default: "[10, 20, 50, 100]", description: "Choices in the rows per page menu." },
          { name: "pagination", type: `"classic" | "numbers" | "simple" | "load-more"`, default: `"classic"`, description: "How to move between pages." },
          { name: "variant", type: `"lines" | "striped" | "grid" | "plain"`, description: "Same as Table." },
          { name: "density", type: `"compact" | "normal" | "comfortable"`, description: "Same as Table." },
          { name: "pinned", type: "{ start?: Array<string>; end?: Array<string> }", description: "Column ids that stay put while the table scrolls sideways." },
          { name: "resizable", type: "boolean", default: "false", description: "Lets people drag column edges, or use the arrow keys on them." },
          { name: "maxHeight", type: "number", description: "Scrolls the rows inside this height, with a sticky header." },
          { name: "virtual", type: "{ height: number; rowHeight?: number }", description: "Renders only the visible rows, for thousands of them." },
          { name: "mobile", type: `"scroll" | "cards"`, default: `"scroll"`, description: "On a narrow container, scroll sideways or show one card per row." },
          { name: "renderDetail", type: "(row: TData) => ReactNode", description: "Content of an expanded row." },
          { name: "server", type: "DataTableServer", description: "Hand paging, sorting and search to your server." },
        ],
      },
      {
        name: "DataTableServer",
        description: "With server set, the table calls onQueryChange and shows the rows you pass back.",
        props: [
          { name: "rowCount", type: "number", description: "Total rows on the server." },
          { name: "loading", type: "boolean", description: "Shows skeleton rows." },
          { name: "onQueryChange", type: "(query: DataTableQuery) => void", description: "Called with the page, sorting, search and filters." },
        ],
      },
      {
        name: "DataTableColumnHeader",
        description: "A header that sorts the column on click.",
        props: [
          { name: "column", type: "Column", description: "The column from the header function." },
          { name: "title", type: "string", description: "The header text." },
        ],
      },
      {
        name: "DataTableFacetFilter",
        description: "A filter with checkboxes. Give the column filterFn: \"arrIncludesSome\".",
        props: [
          { name: "column", type: "Column", description: "From table.getColumn(id)." },
          { name: "title", type: "string", description: "The button text." },
          { name: "options", type: "ReadonlyArray<FacetOption>", description: "The values to filter by." },
        ],
      },
      {
        name: "FacetOption",
        props: [
          { name: "value", type: "string", description: "The cell value it matches." },
          { name: "label", type: "string", description: "The text shown." },
          { name: "icon", type: "ComponentType", description: "An optional icon before the text." },
        ],
      },
    ],
  },
  chart: {
    usage: `import { Bar, BarChart, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const config = { desktop: { label: "Desktop", color: "var(--chart-1)" } } satisfies ChartConfig;

<ChartContainer config={config} className="h-64 w-full">
  <BarChart data={data}>
    <XAxis dataKey="month" />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Bar dataKey="desktop" fill="var(--color-desktop)" />
  </BarChart>
</ChartContainer>`,
    examples: [
      { id: "area", title: "Area", description: "Each key in the config becomes a --color-key variable for the chart, in light and dark.", file: "chart-area", component: ChartArea },
      { id: "bar", title: "Bars with a legend", file: "chart-bar", component: ChartBar },
    ],
    parts: [
      {
        name: "ChartContainer",
        description: "Sizes the chart to its container and sets the colors from the config.",
        props: [
          { name: "config", type: "ChartConfig", description: "A label and a color, or a light and dark theme, for each data key." },
          { name: "initialDimension", type: "{ width: number; height: number }", default: "{ width: 320, height: 200 }", description: "Size used before the container is measured." },
        ],
        rest: { label: "the <div> element" },
      },
      {
        name: "ChartTooltipContent",
        description: "Pass it to the content of ChartTooltip, the Recharts Tooltip.",
        props: [
          { name: "indicator", type: `"dot" | "line" | "dashed"`, default: `"dot"`, description: "The mark next to each value." },
          { name: "hideLabel", type: "boolean", default: "false", description: "Hides the label at the top." },
          { name: "hideIndicator", type: "boolean", default: "false", description: "Hides the marks." },
          { name: "nameKey", type: "string", description: "The data field to read the series name from." },
          { name: "labelKey", type: "string", description: "The data field to read the label from." },
          { name: "valueFormatter", type: "(value: number) => string", description: "Formats each value, for example as money." },
        ],
      },
      {
        name: "ChartLegendContent",
        description: "Pass it to the content of ChartLegend, the Recharts Legend.",
        props: [
          { name: "hideIcon", type: "boolean", default: "false", description: "Shows a color square even when the config has an icon." },
          { name: "nameKey", type: "string", description: "The data field to read the series name from." },
          { name: "verticalAlign", type: `"top" | "bottom"`, default: `"bottom"`, description: "Adds space on the side facing the chart." },
        ],
      },
    ],
  },
};
