type ComponentInfo = { name: string; title: string; text: string };

const componentGroups: ReadonlyArray<{ title: string; text: string; items: ReadonlyArray<ComponentInfo> }> = [
  {
    "title": "Actions",
    "text": "Things people press",
    "items": [
      {
        "name": "button",
        "title": "Button",
        "text": "Button with 9 variants, 6 sizes, pill shape, full width, loading state and a liquid glass variant."
      },
      {
        "name": "toggle",
        "title": "Toggle",
        "text": "Button that turns on or off."
      },
      {
        "name": "toggle-group",
        "title": "Toggle Group",
        "text": "Group of toggles with single or multiple selection."
      },
      {
        "name": "segmented-control",
        "title": "Segmented Control",
        "text": "Choice between a few options with a sliding indicator, also in liquid glass."
      },
      {
        "name": "input-group",
        "title": "Input Group",
        "text": "Field with icons, text and buttons before and after, a single border and a single focus ring, also in glass."
      }
    ]
  },
  {
    "title": "Forms",
    "text": "Things people fill in",
    "items": [
      {
        "name": "label",
        "title": "Label",
        "text": "Label for form controls."
      },
      {
        "name": "input",
        "title": "Input",
        "text": "Text field in 3 sizes, with filled and glass versions, connected to Field."
      },
      {
        "name": "textarea",
        "title": "Textarea",
        "text": "Text area that grows with its content."
      },
      {
        "name": "field",
        "title": "Field",
        "text": "Label, description and error connected to the control."
      },
      {
        "name": "checkbox",
        "title": "Checkbox",
        "text": "Checkbox with an indeterminate state and an animated check."
      },
      {
        "name": "radio-group",
        "title": "Radio Group",
        "text": "Single choice between options."
      },
      {
        "name": "choice-card",
        "title": "Choice Card",
        "text": "Selectable cards that work like radios or checkboxes, with icon, description and price."
      },
      {
        "name": "switch",
        "title": "Switch",
        "text": "Switch in 3 sizes, solid or glass."
      },
      {
        "name": "select",
        "title": "Select",
        "text": "Pick from a list in frosted glass."
      },
      {
        "name": "slider",
        "title": "Slider",
        "text": "Single or range slider, solid or glass."
      },
      {
        "name": "number-input",
        "title": "Number Input",
        "text": "Numeric field with plus and minus buttons."
      },
      {
        "name": "otp-input",
        "title": "OTP Input",
        "text": "Code in separate boxes with automatic paste."
      },
      {
        "name": "calendar",
        "title": "Calendar",
        "text": "Calendar with single or range selection, localizable."
      },
      {
        "name": "date-picker",
        "title": "Date Picker",
        "text": "Pick a date or a range in a popover."
      },
      {
        "name": "combobox",
        "title": "Combobox",
        "text": "Searchable select, single or multiple with chips."
      }
    ]
  },
  {
    "title": "Overlays",
    "text": "Things that open on top",
    "items": [
      {
        "name": "dialog",
        "title": "Dialog",
        "text": "Modal window in frosted glass with a smooth spring."
      },
      {
        "name": "alert-dialog",
        "title": "Alert Dialog",
        "text": "Confirmation for destructive actions."
      },
      {
        "name": "drawer",
        "title": "Drawer",
        "text": "Panel you drag from the bottom or the sides, with snap points."
      },
      {
        "name": "popover",
        "title": "Popover",
        "text": "Anchored panel that grows out of the button that opens it."
      },
      {
        "name": "tooltip",
        "title": "Tooltip",
        "text": "Hint with a delay only on the first one, solid or glass."
      },
      {
        "name": "dropdown-menu",
        "title": "Dropdown Menu",
        "text": "Menu with groups, shortcuts, checkboxes and submenus."
      },
      {
        "name": "kbd",
        "title": "Kbd",
        "text": "Shortcut keys, solid or glass."
      }
    ]
  },
  {
    "title": "Feedback",
    "text": "What is happening, and how it went",
    "items": [
      {
        "name": "spinner",
        "title": "Spinner",
        "text": "Loading indicator as a ring, dots, bars, orbit or pulse."
      },
      {
        "name": "progress",
        "title": "Progress",
        "text": "Progress bar in 3 sizes and 4 colors, also in glass and indeterminate, plus a circular ring."
      },
      {
        "name": "skeleton",
        "title": "Skeleton",
        "text": "Shimmering placeholder while content loads."
      },
      {
        "name": "alert",
        "title": "Alert",
        "text": "Alert in 5 tones, soft, outline or solid, with title, actions and dismiss."
      },
      {
        "name": "toast",
        "title": "Toast",
        "text": "Glass notifications with swipe, actions and promises."
      }
    ]
  },
  {
    "title": "Data",
    "text": "Things people read and compare",
    "items": [
      {
        "name": "badge",
        "title": "Badge",
        "text": "Label with 8 tones, soft, solid, outline or glass look, 3 sizes, 2 shapes and a dot."
      },
      {
        "name": "avatar",
        "title": "Avatar",
        "text": "Profile picture in 6 sizes, round or square, with status and a group with +N."
      },
      {
        "name": "card",
        "title": "Card",
        "text": "Card with 4 variants and 7 materials, also interactive."
      },
      {
        "name": "tabs",
        "title": "Tabs",
        "text": "Segment, line, pill or glass tabs, 3 sizes, horizontal or vertical."
      },
      {
        "name": "accordion",
        "title": "Accordion",
        "text": "Expandable sections with animated height."
      },
      {
        "name": "separator",
        "title": "Separator",
        "text": "Horizontal or vertical divider, also with a label."
      },
      {
        "name": "command",
        "title": "Command",
        "text": "Command palette with search, groups and shortcuts."
      },
      {
        "name": "table",
        "title": "Table",
        "text": "Table with 4 styles (lines, striped, grid, borderless) and 3 densities."
      },
      {
        "name": "data-table",
        "title": "Data Table",
        "text": "Full-featured table: sorting, filters, selection, pagination (4 styles), server side, pinned and resizable columns, expandable rows, totals, cards on mobile and virtualization."
      },
      {
        "name": "chart",
        "title": "Chart",
        "text": "Container, tooltip and legend for Recharts with Fenix colors."
      }
    ]
  },
  {
    "title": "Navigation",
    "text": "Ways around",
    "items": [
      {
        "name": "pagination",
        "title": "Pagination",
        "text": "Link or button pagination: numbers with ellipsis, simple, and compact with jump to page."
      },
      {
        "name": "breadcrumb",
        "title": "Breadcrumb",
        "text": "Page path with truncation."
      },
      {
        "name": "menubar",
        "title": "Menubar",
        "text": "Desktop app style menu bar."
      },
      {
        "name": "toolbar",
        "title": "Toolbar",
        "text": "Command bar, solid, frosted glass or liquid."
      },
      {
        "name": "navigation-menu",
        "title": "Navigation Menu",
        "text": "Mega menu that moves and resizes between items."
      },
      {
        "name": "navbar",
        "title": "Navbar",
        "text": "Navigation bar that turns to glass on scroll and hides when scrolling down."
      },
      {
        "name": "sidebar",
        "title": "Sidebar",
        "text": "Sidebar that collapses to icons and becomes a drawer on mobile."
      }
    ]
  },
  {
    "title": "Content",
    "text": "Ways to arrange and reveal",
    "items": [
      {
        "name": "empty",
        "title": "Empty",
        "text": "Empty state with icon, text and actions."
      },
      {
        "name": "meter",
        "title": "Meter",
        "text": "Usage indicator with warning thresholds."
      },
      {
        "name": "collapsible",
        "title": "Collapsible",
        "text": "Section that opens and closes with animated height."
      },
      {
        "name": "scroll-area",
        "title": "Scroll Area",
        "text": "Scrollable area with subtle scrollbars."
      },
      {
        "name": "hover-card",
        "title": "Hover Card",
        "text": "Glass preview on hover."
      },
      {
        "name": "context-menu",
        "title": "Context Menu",
        "text": "Menu on right click or long press."
      },
      {
        "name": "rating",
        "title": "Rating",
        "text": "Star rating, also with halves, by mouse and keyboard, or read only."
      },
      {
        "name": "stepper",
        "title": "Stepper",
        "text": "Horizontal or vertical steps with status, error and return to completed steps."
      },
      {
        "name": "timeline",
        "title": "Timeline",
        "text": "Vertical timeline with icons, tones and times."
      },
      {
        "name": "file-tree",
        "title": "File Tree",
        "text": "Keyboard-navigable tree of folders and files, with animated expand and selection."
      },
      {
        "name": "resizable",
        "title": "Resizable",
        "text": "Panels resizable by dragging or from the keyboard."
      }
    ]
  },
  {
    "title": "Media",
    "text": "Pictures and files",
    "items": [
      {
        "name": "carousel",
        "title": "Carousel",
        "text": "Snapping carousel with arrows, dots, keyboard, swipe, loop and autoplay that pauses on hover."
      },
      {
        "name": "file-upload",
        "title": "File Upload",
        "text": "Upload with drag and drop, format and size checks, previews, progress, errors and retry."
      }
    ]
  }
];

export { componentGroups };
export type { ComponentInfo };
