# Components

Single pieces. Installed in `components/ui`, imported from `@/components/ui/<name>`.

Generated from registry.json by scripts/build-catalog.mjs. Do not edit by hand.

## Actions

- `button`: Button with 9 variants, 6 sizes, pill shape, full width, loading state and a liquid glass variant.
- `toggle`: Button that turns on or off.
- `toggle-group`: Group of toggles with single or multiple selection.
- `segmented-control`: Choice between a few options with a sliding indicator, also in liquid glass.
- `input-group`: Field with icons, text and buttons before and after, a single border and a single focus ring, also in glass.

## Forms

- `label`: Label for form controls.
- `input`: Text field in 3 sizes, with filled and glass versions, connected to Field.
- `textarea`: Text area that grows with its content.
- `field`: Label, description and error connected to the control.
- `checkbox`: Checkbox with an indeterminate state and an animated check.
- `radio-group`: Single choice between options.
- `choice-card`: Selectable cards that work like radios or checkboxes, with icon, description and price.
- `switch`: Switch in 3 sizes, solid or glass.
- `select`: Pick from a list in frosted glass.
- `slider`: Single or range slider, solid or glass.
- `number-input`: Numeric field with plus and minus buttons.
- `otp-input`: Code in separate boxes with automatic paste.
- `calendar`: Calendar with single or range selection, localizable. **Heavy:** react-day-picker.
- `date-picker`: Pick a date or a range in a popover. **Heavy:** react-day-picker.
- `combobox`: Searchable select, single or multiple with chips.

## Overlays

- `dialog`: Modal window in frosted glass with a smooth spring.
- `alert-dialog`: Confirmation for destructive actions.
- `drawer`: Panel you drag from the bottom or the sides, with snap points.
- `popover`: Anchored panel that grows out of the button that opens it.
- `tooltip`: Hint with a delay only on the first one, solid or glass.
- `dropdown-menu`: Menu with groups, shortcuts, checkboxes and submenus.
- `kbd`: Shortcut keys, solid or glass.

## Feedback

- `spinner`: Loading indicator as a ring, dots, bars, orbit or pulse.
- `progress`: Progress bar in 3 sizes and 4 colors, also in glass and indeterminate, plus a circular ring.
- `skeleton`: Shimmering placeholder while content loads.
- `alert`: Alert in 5 tones, soft, outline or solid, with title, actions and dismiss.
- `toast`: Glass notifications with swipe, actions and promises.

## Data

- `badge`: Label with 8 tones, soft, solid, outline or glass look, 3 sizes, 2 shapes and a dot.
- `avatar`: Profile picture in 6 sizes, round or square, with status and a group with +N.
- `card`: Card with 4 variants and 7 materials, also interactive.
- `tabs`: Segment, line, pill or glass tabs, 3 sizes, horizontal or vertical.
- `accordion`: Expandable sections with animated height.
- `separator`: Horizontal or vertical divider, also with a label.
- `command`: Command palette with search, groups and shortcuts.
- `table`: Table with 4 styles (lines, striped, grid, borderless) and 3 densities.
- `data-table`: Full-featured table: sorting, filters, selection, pagination (4 styles), server side, pinned and resizable columns, expandable rows, totals, cards on mobile and virtualization.
- `chart`: Container, tooltip and legend for Recharts with Fenix colors. **Heavy:** recharts.

## Navigation

- `pagination`: Link or button pagination: numbers with ellipsis, simple, and compact with jump to page.
- `breadcrumb`: Page path with truncation.
- `menubar`: Desktop app style menu bar.
- `toolbar`: Command bar, solid, frosted glass or liquid.
- `navigation-menu`: Mega menu that moves and resizes between items.
- `navbar`: Navigation bar that turns to glass on scroll and hides when scrolling down.
- `sidebar`: Sidebar that collapses to icons and becomes a drawer on mobile.

## Content

- `empty`: Empty state with icon, text and actions.
- `meter`: Usage indicator with warning thresholds.
- `collapsible`: Section that opens and closes with animated height.
- `scroll-area`: Scrollable area with subtle scrollbars.
- `hover-card`: Glass preview on hover.
- `context-menu`: Menu on right click or long press.
- `rating`: Star rating, also with halves, by mouse and keyboard, or read only.
- `stepper`: Horizontal or vertical steps with status, error and return to completed steps.
- `timeline`: Vertical timeline with icons, tones and times.
- `file-tree`: Keyboard-navigable tree of folders and files, with animated expand and selection.
- `resizable`: Panels resizable by dragging or from the keyboard.

## Media

- `carousel`: Snapping carousel with arrows, dots, keyboard, swipe, loop and autoplay that pauses on hover.
- `file-upload`: Upload with drag and drop, format and size checks, previews, progress, errors and retry.
