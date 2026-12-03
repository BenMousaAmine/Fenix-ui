import BreadcrumbDemo from "@/components/docs/examples/breadcrumb-demo";
import BreadcrumbCustomSeparator from "@/components/docs/examples/breadcrumb-separator";
import MenubarCheckboxes from "@/components/docs/examples/menubar-checkboxes";
import MenubarDemo from "@/components/docs/examples/menubar-demo";
import NavbarDemo from "@/components/docs/examples/navbar-demo";
import NavbarLiquid from "@/components/docs/examples/navbar-liquid";
import NavigationMenuDemo from "@/components/docs/examples/navigation-menu-demo";
import PaginationDemo from "@/components/docs/examples/pagination-demo";
import PaginationPagesDemo from "@/components/docs/examples/pagination-pages";
import PaginationVariants from "@/components/docs/examples/pagination-variants";
import SidebarDemo from "@/components/docs/examples/sidebar-demo";
import SidebarFloating from "@/components/docs/examples/sidebar-floating";
import ToolbarDemo from "@/components/docs/examples/toolbar-demo";
import ToolbarLiquid from "@/components/docs/examples/toolbar-liquid";
import ToolbarVertical from "@/components/docs/examples/toolbar-vertical";
import type { ComponentDoc } from "@/components/docs/types";

const baseUi = (slug: string) => `https://base-ui.com/react/components/${slug}`;

const useRenderRest = { label: "the <a> element", href: baseUi("use-render"), source: "@base-ui/react/use-render", keys: ["render"] };

export const navigationDocs: Record<string, ComponentDoc> = {
  pagination: {
    usage: `import { PaginationPages } from "@/components/ui/pagination";

const [page, setPage] = useState(1);

<PaginationPages page={page} pageCount={24} onPageChange={setPage} />`,
    examples: [
      { id: "links", title: "Links", description: "Compose the pieces yourself when every page has its own URL.", file: "pagination-demo", component: PaginationDemo },
      { id: "pages", title: "Pages from state", description: "PaginationPages works out which numbers to show. On narrow containers it switches to 6 / 24.", file: "pagination-pages", component: PaginationPagesDemo },
      { id: "variants", title: "Simple and compact", description: "simple shows only the position. compact adds first and last and a field to jump to a page.", file: "pagination-variants", component: PaginationVariants },
    ],
    parts: [
      {
        name: "PaginationPages",
        description: "A complete pagination driven by a page number.",
        props: [
          { name: "page", type: "number", description: "The current page, starting from 1." },
          { name: "pageCount", type: "number", description: "How many pages there are." },
          { name: "onPageChange", type: "(page: number) => void", description: "Called with the page to go to." },
          { name: "variant", type: `"numbers" | "simple" | "compact"`, default: `"numbers"`, description: "numbers lists the pages, simple shows Page 3 of 12, compact adds a jump field." },
          { name: "siblings", type: "number", default: "1", description: "How many pages to show on each side of the current one." },
          { name: "align", type: `"start" | "center" | "end"`, default: `"center"`, description: "Where the controls sit in the container." },
          { name: "size", type: `"sm" | "md"`, default: `"md"`, description: "Height of the buttons." },
          { name: "label", type: "string", default: `"Pagination"`, description: "Accessible name of the navigation." },
        ],
      },
      {
        name: "PaginationLink",
        props: [
          { name: "isActive", type: "boolean", default: "false", description: "Marks the current page with an outline and aria-current." },
          { name: "size", type: `"icon" | "md"`, default: `"icon"`, description: "icon is a square for a number." },
        ],
        rest: { label: "the <a> element" },
      },
      { name: "PaginationPrevious", props: [{ name: "label", type: "string", default: `"Previous"`, description: "Text and accessible name. The text is hidden on small screens." }], rest: { label: "the <a> element" } },
      { name: "PaginationNext", props: [{ name: "label", type: "string", default: `"Next"`, description: "Text and accessible name. The text is hidden on small screens." }], rest: { label: "the <a> element" } },
    ],
  },
  breadcrumb: {
    usage: `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Fall launch</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    examples: [
      { id: "default", title: "With an ellipsis", file: "breadcrumb-demo", component: BreadcrumbDemo },
      { id: "separator", title: "Custom separator", description: "Pass any child to BreadcrumbSeparator. To use your router, give BreadcrumbLink a render prop, such as render={<Link href=\"/docs\" />}.", file: "breadcrumb-separator", component: BreadcrumbCustomSeparator },
    ],
    parts: [
      { name: "BreadcrumbLink", props: [], rest: useRenderRest },
      { name: "BreadcrumbPage", description: "The current page. It is marked with aria-current.", props: [], rest: { label: "the <span> element" } },
      { name: "BreadcrumbSeparator", props: [{ name: "children", type: "ReactNode", default: "a chevron", description: "What goes between two items." }], rest: { label: "the <li> element" } },
    ],
  },
  menubar: {
    usage: `import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarShortcut, MenubarTrigger } from "@/components/ui/menubar";

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New
        <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
    examples: [
      { id: "default", title: "Menubar", description: "Once a menu is open, hovering or pressing the arrows moves to the next one.", file: "menubar-demo", component: MenubarDemo },
      { id: "checkboxes", title: "Checkboxes and radios", file: "menubar-checkboxes", component: MenubarCheckboxes },
    ],
    parts: [
      { name: "Menubar", props: [], rest: { label: "Base UI Menubar", href: baseUi("menubar"), source: "@base-ui/react/menubar", keys: ["orientation", "loopFocus", "modal", "disabled"] } },
      { name: "MenubarTrigger", props: [], rest: { label: "Base UI Menu.Trigger", href: baseUi("menu"), source: "@base-ui/react/menu", keys: ["disabled"] } },
      { name: "MenubarMenu", description: "MenubarMenu, MenubarContent, MenubarItem and the other parts are the dropdown menu parts under another name.", props: [], rest: { label: "DropdownMenu", href: "/components/overlays/dropdown-menu" } },
    ],
  },
  toolbar: {
    usage: `import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/components/ui/toolbar";

<Toolbar aria-label="Formatting">
  <ToolbarGroup>
    <ToolbarButton aria-label="Bold">
      <Bold />
    </ToolbarButton>
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarButton>Link</ToolbarButton>
</Toolbar>`,
    examples: [
      { id: "default", title: "Toolbar", description: "One tab stop for the whole bar. The arrow keys move between buttons.", file: "toolbar-demo", component: ToolbarDemo },
      { id: "liquid", title: "Liquid Glass", file: "toolbar-liquid", component: ToolbarLiquid, backdrop: "aurora" },
      { id: "vertical", title: "Vertical", description: "With a vertical orientation the up and down arrows move between buttons.", file: "toolbar-vertical", component: ToolbarVertical },
    ],
    parts: [
      {
        name: "Toolbar",
        props: [{ name: "material", type: `"solid" | "frosted" | "liquid"`, default: `"solid"`, description: "solid is a card with a border. frosted and liquid are glass." }],
        rest: { label: "Base UI Toolbar", href: baseUi("toolbar"), source: "@base-ui/react/toolbar", keys: ["orientation", "loopFocus", "disabled"] },
      },
      { name: "ToolbarButton", props: [], rest: { label: "Base UI Toolbar.Button", href: baseUi("toolbar"), source: "@base-ui/react/toolbar", keys: ["disabled", "focusableWhenDisabled", "render"] } },
      { name: "ToolbarGroup", props: [], rest: { label: "Base UI Toolbar.Group", href: baseUi("toolbar"), source: "@base-ui/react/toolbar", keys: ["disabled"] } },
      { name: "ToolbarSeparator", props: [], rest: { label: "Base UI Toolbar.Separator", href: baseUi("toolbar"), source: "@base-ui/react/toolbar" } },
    ],
  },
  "navigation-menu": {
    usage: `import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    examples: [
      { id: "default", title: "Mega menu", description: "One panel moves and resizes between items. For a plain link next to the menus, give NavigationMenuLink the navigationMenuTriggerStyle classes.", file: "navigation-menu-demo", component: NavigationMenuDemo },
    ],
    parts: [
      {
        name: "NavigationMenu",
        props: [{ name: "align", type: `"start" | "center" | "end"`, default: `"start"`, description: "How the panel lines up with the open trigger." }],
        rest: { label: "Base UI Navigation Menu", href: baseUi("navigation-menu"), source: "@base-ui/react/navigation-menu", keys: ["value", "defaultValue", "onValueChange", "delay", "closeDelay", "orientation"] },
      },
      { name: "NavigationMenuTrigger", props: [], rest: { label: "Base UI NavigationMenu.Trigger", href: baseUi("navigation-menu"), source: "@base-ui/react/navigation-menu" } },
      { name: "NavigationMenuContent", props: [], rest: { label: "Base UI NavigationMenu.Content", href: baseUi("navigation-menu"), source: "@base-ui/react/navigation-menu" } },
      { name: "NavigationMenuLink", props: [], rest: { label: "Base UI NavigationMenu.Link", href: baseUi("navigation-menu"), source: "@base-ui/react/navigation-menu", keys: ["active", "closeOnClick", "render"] } },
      {
        name: "NavigationMenuPositioner",
        description: "NavigationMenu already renders one. Use it only to build the menu by hand.",
        props: [
          { name: "side", type: `"top" | "right" | "bottom" | "left"`, default: `"bottom"`, description: "Which side of the list the panel opens on." },
          { name: "sideOffset", type: "number", default: "10", description: "Distance from the list, in pixels." },
          { name: "align", type: `"start" | "center" | "end"`, default: `"start"`, description: "How the panel lines up with the open trigger." },
          { name: "alignOffset", type: "number", default: "0", description: "Extra shift along the alignment axis, in pixels." },
        ],
        rest: { label: "Base UI NavigationMenu.Positioner", href: baseUi("navigation-menu"), source: "@base-ui/react/navigation-menu" },
      },
    ],
  },
  navbar: {
    usage: `import { Navbar, NavbarActions, NavbarBrand, NavbarContent, NavbarLink, NavbarLinks, NavbarMobileMenu } from "@/components/ui/navbar";

<Navbar>
  <NavbarContent>
    <NavbarBrand href="/">Fenix</NavbarBrand>
    <NavbarLinks>
      <NavbarLink href="/pricing" isActive>Pricing</NavbarLink>
    </NavbarLinks>
    <NavbarActions>
      <NavbarMobileMenu>
        <a href="/pricing">Pricing</a>
      </NavbarMobileMenu>
    </NavbarActions>
  </NavbarContent>
</Navbar>`,
    examples: [
      { id: "default", title: "Navbar", description: "On a page it sticks to the top, turns to glass once you scroll and hides on the way down. Here it stays put. Below 768px the links move into a menu that drops down from the top.", file: "navbar-demo", component: NavbarDemo },
      { id: "liquid", title: "Liquid Glass", description: "Over a busy background, give the links a stronger color than the default muted one.", file: "navbar-liquid", component: NavbarLiquid, backdrop: "aurora" },
    ],
    parts: [
      {
        name: "Navbar",
        props: [
          { name: "hideOnScroll", type: "boolean", default: "true", description: "Hides the bar while scrolling down and brings it back on the way up." },
          { name: "material", type: `"frosted" | "liquid"`, default: `"frosted"`, description: "The glass it turns into." },
          { name: "alwaysMaterial", type: "boolean", default: "false", description: "Shows the glass from the start instead of only after scrolling." },
        ],
        rest: { label: "the <header> element" },
      },
      { name: "NavbarBrand", props: [], rest: useRenderRest },
      { name: "NavbarLink", props: [{ name: "isActive", type: "boolean", default: "false", description: "Marks the current page with aria-current." }], rest: useRenderRest },
      {
        name: "NavbarMobileMenu",
        description: "A menu button below 768px that opens the links in a drawer.",
        props: [
          { name: "children", type: "ReactNode", description: "The links to show." },
          { name: "label", type: "string", default: `"Open menu"`, description: "Accessible name of the menu button." },
        ],
      },
    ],
  },
  sidebar: {
    usage: `import { Sidebar, SidebarContent, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton isActive tooltip="Home">
            <Home />
            <span>Home</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>
    <SidebarTrigger />
  </SidebarInset>
</SidebarProvider>`,
    examples: [
      { id: "default", title: "Sidebar", description: "It collapses to icons with the button, the rail or ⌘B, and shows tooltips while collapsed. Below 768px it becomes a drawer. In an app it takes the full height; here a transform-gpu frame keeps it inside the preview.", file: "sidebar-demo", component: SidebarDemo },
      { id: "floating", title: "Floating", description: "The floating variant is a frosted panel with a margin around it.", file: "sidebar-floating", component: SidebarFloating, backdrop: "aurora" },
    ],
    parts: [
      {
        name: "SidebarProvider",
        description: "Holds the open state and the ⌘B shortcut. It saves the state in a cookie.",
        props: [
          { name: "defaultOpen", type: "boolean", default: "true", description: "Whether it starts expanded." },
          { name: "open", type: "boolean", description: "The expanded state, when you control it." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the sidebar expands or collapses." },
        ],
        rest: { label: "the wrapping <div> element" },
      },
      {
        name: "Sidebar",
        props: [
          { name: "side", type: `"left" | "right"`, default: `"left"`, description: "The edge it sits on." },
          { name: "variant", type: `"sidebar" | "floating" | "inset"`, default: `"sidebar"`, description: "sidebar is flush with a border, floating is a glass panel, inset frames the content as a card." },
          { name: "collapsible", type: `"offcanvas" | "icon" | "none"`, default: `"icon"`, description: "icon shrinks it to icons, offcanvas slides it away, none keeps it open." },
        ],
        rest: { label: "the sidebar container <div>" },
      },
      {
        name: "SidebarMenuButton",
        props: [
          { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Height and text size." },
          { name: "isActive", type: "boolean", default: "false", description: "Highlights the current page and sets aria-current." },
          { name: "tooltip", type: "string", description: "Shown on hover while the sidebar is collapsed to icons." },
        ],
        rest: { label: "the <button> element", href: baseUi("use-render"), source: "@base-ui/react/use-render", keys: ["render"] },
      },
      { name: "SidebarMenuSubButton", props: [{ name: "isActive", type: "boolean", default: "false", description: "Highlights the current page and sets aria-current." }], rest: useRenderRest },
      { name: "SidebarTrigger", props: [], rest: { label: "Button", href: "/components/actions/button" } },
      {
        name: "useSidebar",
        description: "Reads the sidebar state from any component inside SidebarProvider.",
        props: [
          { name: "state", type: `"expanded" | "collapsed"`, description: "The state on desktop." },
          { name: "open", type: "boolean", description: "Whether it is expanded on desktop." },
          { name: "setOpen", type: "(open: boolean) => void", description: "Expands or collapses it on desktop." },
          { name: "openMobile", type: "boolean", description: "Whether the drawer is open on mobile." },
          { name: "setOpenMobile", type: "(open: boolean) => void", description: "Opens or closes the drawer on mobile." },
          { name: "isMobile", type: "boolean", description: "True below 768px." },
          { name: "toggleSidebar", type: "() => void", description: "Toggles whichever applies." },
        ],
      },
    ],
  },
};
