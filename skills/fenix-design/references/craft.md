# Craft: the details that make it look designed

The direction says what the page is. This file sets the small values that people feel and rarely name. Values in `DESIGN.md` win. What Fenix already sets is named so that you do not write it again.

## 1. Typography

**Choose the ratio from the density, then use four or five steps and no more.** All of them exist as tokens:

| Screen | Ratio | Steps |
|---|---|---|
| Tool used all day | about 1.15 | `text-caption` 12, `text-body-sm` 14, `text-body` 16, `text-body-lg` 18 |
| Normal app page | about 1.25 | `text-footnote` 13, `text-body` 16, `text-title-sm` 20, `text-title` 24, `text-title-lg` 30 |
| Landing page, long reading | 1.5 and more | `text-body` 16, `text-title` 24, `text-display-sm` 36 to 48, `text-display` 44 to 72 |

If the typeface needs other sizes, set `--text-title` and its `--text-title--line-height` on `:root` after the Fenix import. Do not write `text-[22px]` in a component.

**Weight and color before size.** Use 400 for reading, 500 for names and controls, 600 for titles. Fenix titles are already 600 and its buttons 500. A fourth weight means the order is not decided, and nothing under 18 px goes below 400. Two lines can share 14 px and still have a clear order:

```tsx
<p className="text-body-sm font-medium">Duvet, king size</p>
<p className="text-body-sm text-muted-foreground">Ready Thursday after 16:00</p>
```

- **Letter spacing.** Each token brings its own: +0.01em at 12 px, 0 for body, down to -0.04em on `text-display-lg`. The display values suit Geist. With a serif or a condensed face, start again from -0.015em and look. A short uppercase code needs `tracking-[0.06em]`.
- **Line height.** Also in the tokens: 1.5 for body, 1.2 to 1.4 for titles, 1 to 1.1 for display. Change it in two cases: `text-body-sm` that runs past three lines takes `leading-normal`, and `text-display-lg` that wraps takes `leading-[1.1]`, or the accent of "È" touches the line above.
- **Line length.** 60 to 75 characters. In Geist, `max-w-prose` gives about 94, because it counts the width of a wide zero. Use `max-w-[33em]` on the paragraph itself, about 72.
- **Breaks.** `text-balance` on titles and on centered text up to three lines, `text-pretty` on paragraphs. `Empty` and `AlertDescription` have theirs. `CardTitle` and `DialogTitle` do not.
- **Numbers.** In Geist a 1 is 42% narrower than a 0, so totals, timers and prices in a column need `tabular-nums`. `TableCell`, `DataTable`, `NumberInput` and `number-ticker` have it. Amounts also align right: `text-right` on `TableHead` and `TableCell`, `meta: { align: "end" }` in `DataTable`. Numbers inside a sentence stay normal.
- **Cut or wrap.** Wrap what the person must read to decide: an address, an allergy, a reason. Cut what they only need to recognize. If the end is the part that differs, as in "Boiler inspection, flat 12", a cut hides the answer: put the flat first. `TableCell` never wraps, so a notes column needs `min-w-60 whitespace-normal`.
- **Real characters.** Curly quotes and apostrophes, `…`, an en dash in "9:00–13:00", `×` in "60 × 90 cm", `−` before a negative amount. A non-breaking space keeps "12 kg" on one line.

## 2. Color

**Ask what the color does, then take the token with that job.** A border color used as text breaks the day the borders get lighter.

| Job | Token |
|---|---|
| Page, surface, quiet area, hover | `bg-background`, `bg-card`, `bg-muted`, `bg-accent` (a gray, not the brand) |
| Reading, supporting text | `text-foreground`, `text-muted-foreground` |
| The main action, the current choice | `bg-primary` with `text-primary-foreground` |
| Brand color as text, such as a link | `text-fenix-blue-11` |
| Status | `bg-success-soft` with `text-success-text`, the same for `warning`, `danger`, `info` |

- **Two text colors.** For a third level use a smaller size or a better position, not a lighter gray. `text-muted-foreground` is 7:1 on a light card. At `/70` it falls to 3.4:1.
- **One accent.** On a product screen it marks one filled button, the current item and the links. It does not color headings, decorative icons, dividers or every number. Three Fenix defaults use it, so quiet them where they mean nothing: `Badge` needs `variant="secondary"` for a plain tag, `AvatarFallback` and `EmptyMedia` need `bg-muted text-muted-foreground`.
- **Status.** Always with a word, and an icon if there is room: "Overdue, 6 days", not a red dot. Keep the soft pair for small text. Solid `success` and `warning` take a dark label: use `text-success-foreground`, 5.7:1 or more, not `text-white`, which gives 3.3:1 in light and 2.9:1 in dark.
- **When the brand looks like a status.** The brand and a status less than 20° of hue apart get confused. Fenix uses red 25, amber 75 to 80 and green 152. A fire safety company with a red brand gets a dark neutral `--primary` and keeps its red for the logo.
- **Contrast.** Aim for 4.5:1 on text, 3:1 on text from 24 px and on icons, field edges and anything else needed to use the page. Measure on the real background, in both modes. `contrast` in `lib/palette.ts` takes two OKLCH colors.

**What `buildThemeCss` does and does not do:**

- It replaces the values behind `fenix-blue-*` and `fenix-gray-*`. The names stay, so `text-fenix-blue-11` is the brown of a leather shop. Status scales do not change, and `info` becomes the brand color: do not use both on one screen.
- It picks a white or black label and shifts the button color slightly, 0.02 of OKLCH lightness at most, until that label passes 4.5:1 in both modes. Give it the real brand color. On hover the button gets darker under a white label. Under a black one it gets darker in light mode when the label can take it, and lighter otherwise and in dark mode. The label stays above 4.5:1 there too.
- Step 11 stays above 4.5:1 as text on a page or a card. `text-primary` does too: the theme darkens it in light mode and lightens it in dark, only as much as needed. On `bg-muted` or `bg-accent` use step 11, because `text-primary` can fall to about 4:1 there. `Button variant="link"` passes in both modes without extra classes.
- Grays: `cool` and `warm` are barely tinted, chroma 0.016 and 0.012. `tinted` takes the brand's hue at 0.024. Use `neutral` around photos and wherever people judge color, such as paint, fabric or skin. Shadows follow the gray you choose, and are black in dark mode.

## 3. Layout and spacing

**One unit of 4 px.** Tailwind steps are already multiples of it. Choose few distances and give each one a meaning:

| Distance | Between |
|---|---|
| 4 to 8 px | Parts of one thing: a name and its detail. `Field` uses 6 |
| 12 to 16 px | Siblings: rows, chips, two buttons |
| 20 to 24 px | Blocks in one surface: fields of a form. `Card` uses 20 for padding and gap |
| 40 to 64 px | Groups on an app page |
| `py-section`, 64 to 128 px | Sections of a marketing page |

- **Near means related.** The space around a group is at least twice the space inside it. A title sits closer to its own text than to the block above: 32 px over it, 8 under it. If a line seems necessary, double the gap first.
- **Few edges.** Draw a vertical line down every left edge on the screen. More than three in one column is noise. The page title, the toolbar and the first table column share one. `TableCell` starts 12 px in and `CardContent` 20, so a table in a card needs one of the two removed.
- **Uneven on purpose.** Equal gaps everywhere say that everything matters the same. Give the first answer the most room, about twice the page's normal gap, and pack the reference data. For a boat rental, the free boats breathe and the price list is tight.
- **Frame.** `mx-auto max-w-content px-gutter`: 72rem wide, with a side margin that goes from 16 to 32 px by itself.
- **Longer words.** Allow 35% more length, and twice as much for labels of one word. A Fenix button never wraps or shrinks: give rows of buttons `flex-wrap`, and never a fixed width. [check.md](check.md) has the texts to try.
- **On a phone** the order changes, not only the width. The first answer comes first, the main action goes at the bottom within reach, side columns move below or into a `drawer`. Use `size="lg"` for buttons and fields, 44 px. `DataTable` has `mobile="cards"`. Display text, gutter and section space shrink alone: do not add breakpoints for them.

**Optical alignment.** The eye measures weight, not boxes.

- **Button with an icon at one end:** Lucide icons have empty space around them, so that side looks looser. Take 2 px off it: `pr-3` for an arrow on the right of a default `Button`, whose padding is 14.
- **Play triangle in a circle:** move it towards its point, `translate-x-px` at 24 px, 2 px at 40.
- **Icon beside text of several lines:** center it on the first line, not on the block. Wrap it in `flex h-[1lh] items-center` with the same text class. `Alert` does it.
- **Ghost button at the edge of a column:** its text looks indented. Pull it out by its padding: `-ml-3.5` for the default size.

## 4. Surfaces and shapes

**Corners share a center.** Outer radius = inner radius + the padding between them. With the default `--radius` of 10 px:

| Outer | Padding | Inner |
|---|---|---|
| `rounded-xl` 14 | `p-1` | `rounded-lg` 10 |
| `rounded-2xl` 18 | `p-2` | `rounded-lg` 10 |
| `rounded-3xl` 22 | `p-3` | `rounded-lg` 10 |

The steps are fixed distances from `--radius`, so the pairs hold when the theme changes it. From 20 px of padding the eye stops comparing: use the normal radius of the inner piece. An image that touches the edges of a card has no radius of its own: `<Card className="overflow-hidden pt-0">`.

- **Depth.** A default `Card` has a border and a faint shadow. To follow one strategy, choose on purpose: `variant="outline"` for lines, `variant="outline"` with `border-transparent bg-muted` for tone, `border-transparent shadow-sm` for shadow. In dark mode a card is only 1.04:1 against the page and shadows almost vanish, so keep a line or use `bg-muted`.
- **Shadows** from `shadow-xs` to `shadow-xl` are ready in both modes, and from `sm` up they are layered. Do not write your own. Size follows height: `xs` resting, `md` menus and popovers, `lg` dialogs, drawers and toasts. A card at `lg`, such as `variant="elevated"`, looks higher than the menu it opens, so keep it for a card with no menu.
- **Hairlines.** `border-border` is a solid gray for plain surfaces. Over a photo or a colored area use `border-foreground/10`, which adapts to what is below. Photos get a thin inner edge, or a white plate on a white card has no shape: `outline -outline-offset-1 outline-foreground/10`. Not on logos or cut-outs.
- **Focus.** Fenix controls have their ring. On elements of your own, write `outline-none focus-visible:ring-3 focus-visible:ring-ring/50`. The ring is 3 px wide, so a parent with `overflow-hidden` cuts it: leave `p-1` inside. It is about 3:1 on a page or a card in both modes, so do not lower its opacity.

## 5. Icons

- **One family, one visible stroke.** Fenix uses Lucide. A second set shows in its corners and line ends, even at 16 px. Only brand logos are an exception. Lucide draws 2 px on a grid of 24, so the line shrinks with the icon: 1.3 px at 16. Keep it near that weight: `strokeWidth={2}` up to 18 px, `1.75` at 20, `1.5` at 24, `1.25` from 32.
- **Size and color from the text.** 14 px beside 12, 16 beside 13 to 16, 20 beside 18. `Button` and `Badge` set it: do not add a size there. Larger than 24 px, an icon needs a reason beyond filling the space. Lucide draws with `currentColor`. Beside a label the icon can be `text-muted-foreground`. It is never brighter than the words.
- **On and off.** Same icon, same box, outline for off and filled for on: `<Bookmark className="in-data-pressed:fill-current" />` inside `Toggle`. The `aria-label` stays "Save recipe" in both, because the pressed state is announced. Movement is in [motion.md](motion.md).
- **Label or not.** Search, close, back, play and "more" can stand alone. Everything else gets a word: nobody knows which icon means "reassign the driver". A `tooltip` helps with a mouse and does nothing on a phone, so on touch the word is on the screen or in the menu.

## 6. Before you show it

| If you find | Do this |
|---|---|
| More than five text sizes on one screen | Merge the closest two, separate them with weight or color |
| `text-[…px]`, or `text-sm` beside `text-body-sm` | One Fenix step |
| `text-muted-foreground/60`, or `opacity-60` on text | `text-muted-foreground`, and a smaller size if it must recede |
| `max-w-prose` or no limit on a paragraph | `max-w-[33em]` |
| The same `gap-4` or `space-y-4` from top to bottom | Two distances: one inside groups, one at least double between them |
| `bg-primary` on two buttons in one view | The second becomes `outline` or `ghost` |
| A row of `Badge` in the brand color that are only categories | `variant="secondary"` |
| A `rounded-2xl` tile sitting 8 px inside a `rounded-2xl` panel | `rounded-lg` on the tile, as in section 4 |
| Border, shadow and tinted background on one box | Keep one |
| A colored square with an icon above every title | Remove it, or replace it with the thing itself: a photo, a number, a map |
