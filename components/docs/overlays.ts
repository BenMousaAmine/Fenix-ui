import AlertDialogAsync from "@/components/docs/examples/alert-dialog-async";
import AlertDialogDemo from "@/components/docs/examples/alert-dialog-demo";
import DialogControlled from "@/components/docs/examples/dialog-controlled";
import DialogDemo from "@/components/docs/examples/dialog-demo";
import DrawerDemo from "@/components/docs/examples/drawer-demo";
import DrawerSide from "@/components/docs/examples/drawer-side";
import DropdownMenuCheckboxes from "@/components/docs/examples/dropdown-menu-checkboxes";
import DropdownMenuDemo from "@/components/docs/examples/dropdown-menu-demo";
import KbdDemo from "@/components/docs/examples/kbd-demo";
import KbdGlass from "@/components/docs/examples/kbd-glass";
import PopoverDemo from "@/components/docs/examples/popover-demo";
import PopoverHover from "@/components/docs/examples/popover-hover";
import TooltipDemo from "@/components/docs/examples/tooltip-demo";
import TooltipGlass from "@/components/docs/examples/tooltip-glass";
import TooltipSides from "@/components/docs/examples/tooltip-sides";
import type { ComponentDoc, DocProp } from "@/components/docs/types";

const baseUi = (slug: string) => `https://base-ui.com/react/components/${slug}`;

const side = `"top" | "right" | "bottom" | "left"`;
const align = `"start" | "center" | "end"`;

function placement(defaults: { side: string; sideOffset: string; align: string; alignOffset: string }): ReadonlyArray<DocProp> {
  return [
    { name: "side", type: side, default: defaults.side, description: "Which side of the trigger it opens on. It flips when there is no room." },
    { name: "sideOffset", type: "number", default: defaults.sideOffset, description: "Distance from the trigger, in pixels." },
    { name: "align", type: align, default: defaults.align, description: "How it lines up with the trigger along that side." },
    { name: "alignOffset", type: "number", default: defaults.alignOffset, description: "Extra shift along the alignment axis, in pixels." },
  ];
}

export const overlaysDocs: Record<string, ComponentDoc> = {
  dialog: {
    usage: `import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Rename the project</DialogTitle>
      <DialogDescription>The new name appears in shared links.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button />}>Save</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    examples: [
      { id: "default", title: "Dialog", file: "dialog-demo", component: DialogDemo },
      { id: "controlled", title: "Controlled", description: "Hold the open state yourself to close the dialog after a form is saved.", file: "dialog-controlled", component: DialogControlled },
    ],
    parts: [
      { name: "Dialog", props: [], rest: { label: "Base UI Dialog", href: baseUi("dialog"), source: "@base-ui/react/dialog", keys: ["open", "defaultOpen", "onOpenChange", "modal", "disablePointerDismissal"] } },
      { name: "DialogTrigger", description: "Use render to open the dialog from your own button.", props: [], rest: { label: "Base UI Dialog.Trigger", href: baseUi("dialog"), source: "@base-ui/react/dialog", keys: ["render", "nativeButton"] } },
      {
        name: "DialogContent",
        description: "The panel, with its scrim and portal. Focus stays inside while it is open.",
        props: [
          { name: "showCloseButton", type: "boolean", default: "true", description: "Shows the close button in the top right corner." },
          { name: "closeLabel", type: "string", default: `"Close"`, description: "Accessible name of the close button." },
        ],
        rest: { label: "Base UI Dialog.Popup", href: baseUi("dialog"), source: "@base-ui/react/dialog", keys: ["initialFocus", "finalFocus"] },
      },
      { name: "DialogClose", props: [], rest: { label: "Base UI Dialog.Close", href: baseUi("dialog"), source: "@base-ui/react/dialog", keys: ["render"] } },
    ],
  },
  "alert-dialog": {
    usage: `import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive-soft" />}>Delete</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete the project?</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
      <AlertDialogClose render={<Button variant="destructive" />}>Delete</AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    examples: [
      { id: "default", title: "Alert dialog", file: "alert-dialog-demo", component: AlertDialogDemo },
      { id: "async", title: "Wait for the action", description: "Keep it open while the action runs: the button shows a spinner and the dialog ignores outside clicks.", file: "alert-dialog-async", component: AlertDialogAsync },
    ],
    parts: [
      { name: "AlertDialog", description: "Unlike a dialog, a click outside does not close it.", props: [], rest: { label: "Base UI Alert Dialog", href: baseUi("alert-dialog"), source: "@base-ui/react/alert-dialog", keys: ["open", "defaultOpen", "onOpenChange"] } },
      { name: "AlertDialogContent", props: [], rest: { label: "Base UI AlertDialog.Popup", href: baseUi("alert-dialog"), source: "@base-ui/react/alert-dialog", keys: ["initialFocus", "finalFocus"] } },
      { name: "AlertDialogClose", props: [], rest: { label: "Base UI AlertDialog.Close", href: baseUi("alert-dialog"), source: "@base-ui/react/alert-dialog", keys: ["render"] } },
    ],
  },
  drawer: {
    usage: `import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";

<Drawer>
  <DrawerTrigger render={<Button variant="outline" />}>Send money</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Send money</DrawerTitle>
      <DrawerDescription>Drag down to close.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button />}>Continue</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
    examples: [
      { id: "default", title: "Bottom drawer", file: "drawer-demo", component: DrawerDemo },
      { id: "side", title: "From the side", description: "swipeDirection sets the edge it comes from and the way you swipe it closed.", file: "drawer-side", component: DrawerSide },
    ],
    parts: [
      {
        name: "Drawer",
        props: [
          { name: "swipeDirection", type: `"down" | "up" | "left" | "right"`, default: `"down"`, description: "The edge the drawer leaves through, and so the one it comes from." },
          { name: "modal", type: `boolean | "trap-focus"`, default: "true", description: "With true the page behind is blocked and dimmed." },
          { name: "showSwipeHandle", type: "boolean", default: "true", description: "Shows the small handle you can grab." },
        ],
        rest: { label: "Base UI Drawer", href: baseUi("drawer"), source: "@base-ui/react/drawer", keys: ["open", "defaultOpen", "onOpenChange", "snapPoints", "disablePointerDismissal"] },
      },
      { name: "DrawerContent", description: "The panel, with its scrim, portal and handle.", props: [], rest: { label: "Base UI Drawer.Popup", href: baseUi("drawer"), source: "@base-ui/react/drawer", keys: ["initialFocus", "finalFocus"] } },
      { name: "DrawerClose", props: [], rest: { label: "Base UI Drawer.Close", href: baseUi("drawer"), source: "@base-ui/react/drawer", keys: ["render"] } },
    ],
  },
  popover: {
    usage: `import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";

<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Share the link</PopoverTitle>
      <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
    examples: [
      { id: "default", title: "Popover", file: "popover-demo", component: PopoverDemo },
      { id: "hover", title: "Open on hover", description: "openOnHover on the trigger opens it on hover as well, after the delay. It still opens with a click or the keyboard.", file: "popover-hover", component: PopoverHover },
    ],
    parts: [
      { name: "Popover", props: [], rest: { label: "Base UI Popover", href: baseUi("popover"), source: "@base-ui/react/popover", keys: ["open", "defaultOpen", "onOpenChange", "modal"] } },
      { name: "PopoverTrigger", props: [], rest: { label: "Base UI Popover.Trigger", href: baseUi("popover"), source: "@base-ui/react/popover", keys: ["openOnHover", "delay", "closeDelay", "render"] } },
      {
        name: "PopoverContent",
        description: "It grows out of the trigger, in frosted glass.",
        props: placement({ side: `"bottom"`, sideOffset: "8", align: `"center"`, alignOffset: "0" }),
        rest: { label: "Base UI Popover.Popup", href: baseUi("popover"), source: "@base-ui/react/popover", keys: ["initialFocus", "finalFocus"] },
      },
    ],
  },
  tooltip: {
    usage: `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Edit" />}>
      <Pencil />
    </TooltipTrigger>
    <TooltipContent>Edit</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    examples: [
      { id: "default", title: "Tooltips with shortcuts", description: "Inside one provider, the first tooltip waits and the ones next to it appear right away.", file: "tooltip-demo", component: TooltipDemo },
      { id: "sides", title: "Sides", file: "tooltip-sides", component: TooltipSides },
      { id: "glass", title: "Glass", description: "The glass material suits tooltips over photos and wallpapers.", file: "tooltip-glass", component: TooltipGlass, backdrop: "dusk" },
    ],
    parts: [
      {
        name: "TooltipProvider",
        description: "Put it once around a group of tooltips, or around the whole app.",
        props: [{ name: "delay", type: "number", default: "400", description: "Milliseconds before the first tooltip opens." }],
        rest: { label: "Base UI Tooltip.Provider", href: baseUi("tooltip"), source: "@base-ui/react/tooltip", keys: ["closeDelay", "timeout"] },
      },
      { name: "Tooltip", props: [], rest: { label: "Base UI Tooltip", href: baseUi("tooltip"), source: "@base-ui/react/tooltip", keys: ["open", "defaultOpen", "onOpenChange", "disabled"] } },
      { name: "TooltipTrigger", props: [], rest: { label: "Base UI Tooltip.Trigger", href: baseUi("tooltip"), source: "@base-ui/react/tooltip", keys: ["delay", "closeDelay", "closeOnClick", "render"] } },
      {
        name: "TooltipContent",
        props: [
          ...placement({ side: `"top"`, sideOffset: "6", align: `"center"`, alignOffset: "0" }),
          { name: "material", type: `"solid" | "glass"`, default: `"solid"`, description: "Solid is dark on light and light on dark. Glass is frosted." },
        ],
        rest: { label: "Base UI Tooltip.Popup", href: baseUi("tooltip"), source: "@base-ui/react/tooltip" },
      },
    ],
  },
  "dropdown-menu": {
    usage: `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>
      Edit
      <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    examples: [
      { id: "default", title: "Menu", description: "Groups with labels, icons, shortcuts, a submenu and a destructive item.", file: "dropdown-menu-demo", component: DropdownMenuDemo },
      { id: "checkboxes", title: "Checkboxes and radios", description: "Checkbox items toggle and radio items pick one value, without closing the menu.", file: "dropdown-menu-checkboxes", component: DropdownMenuCheckboxes },
    ],
    parts: [
      { name: "DropdownMenu", props: [], rest: { label: "Base UI Menu", href: baseUi("menu"), source: "@base-ui/react/menu", keys: ["open", "defaultOpen", "onOpenChange", "modal"] } },
      { name: "DropdownMenuTrigger", props: [], rest: { label: "Base UI Menu.Trigger", href: baseUi("menu"), source: "@base-ui/react/menu", keys: ["openOnHover", "delay", "disabled", "render"] } },
      { name: "DropdownMenuContent", props: placement({ side: `"bottom"`, sideOffset: "6", align: `"start"`, alignOffset: "0" }), rest: { label: "Base UI Menu.Popup", href: baseUi("menu"), source: "@base-ui/react/menu" } },
      {
        name: "DropdownMenuItem",
        props: [
          { name: "variant", type: `"default" | "destructive"`, default: `"default"`, description: "destructive colors the item and its icon red." },
          { name: "inset", type: "boolean", default: "false", description: "Adds left padding to line up with items that have an icon or a check." },
        ],
        rest: { label: "Base UI Menu.Item", href: baseUi("menu"), source: "@base-ui/react/menu", keys: ["onClick", "closeOnClick", "disabled", "label"] },
      },
      { name: "DropdownMenuCheckboxItem", props: [], rest: { label: "Base UI Menu.CheckboxItem", href: baseUi("menu"), source: "@base-ui/react/menu", keys: ["checked", "defaultChecked", "onCheckedChange", "closeOnClick"] } },
      { name: "DropdownMenuRadioGroup", props: [], rest: { label: "Base UI Menu.RadioGroup", href: baseUi("menu"), source: "@base-ui/react/menu", keys: ["value", "defaultValue", "onValueChange"] } },
      { name: "DropdownMenuSubContent", description: "Opens to the right of its trigger.", props: placement({ side: `"right"`, sideOffset: "2", align: `"start"`, alignOffset: "-5" }), rest: { label: "DropdownMenuContent" } },
    ],
  },
  kbd: {
    usage: `import { Kbd, KbdGroup } from "@/components/ui/kbd";

<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
    examples: [
      { id: "default", title: "Keys and shortcuts", file: "kbd-demo", component: KbdDemo },
      { id: "glass", title: "Glass", description: "A thin glass key for shortcuts shown over a wallpaper.", file: "kbd-glass", component: KbdGlass, backdrop: "aurora" },
    ],
    parts: [
      { name: "Kbd", props: [{ name: "material", type: `"solid" | "glass"`, default: `"solid"`, description: "glass uses the thin frosted material." }], rest: { label: "the <kbd> element" } },
      { name: "KbdGroup", description: "Keeps the keys of a shortcut together with a small gap.", props: [], rest: { label: "the <span> element" } },
    ],
  },
};
