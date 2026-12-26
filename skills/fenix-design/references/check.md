# Check: try it the way it will be used

The screen was built with kind data, in one state, at one width. Go through these passes before answering the questions in the skill. A small change needs only the passes it can affect.

Try the passes in the mode `DESIGN.md` decides: `light`, `dark`, or each of them when it says `both`. This file finds what is broken. [critique.md](critique.md) comes after it and finds what is mediocre.

## 1. Feed it the worst real data

Make a second data set with the same type as the demo one. Every value must be something a customer could type, or the limit in the schema. Random characters prove nothing. Pass it where the demo data goes in: the prop, the fixture, the mock. Never edit the markup to force a problem. Spread the difficult values over different rows, so ordinary and extreme sit side by side. Whatever ends up cut must be readable in full somewhere else: `title` does not help on a phone or with a keyboard.

| Feed | What typically breaks | Usual fix |
|---|---|---|
| "Maximiliane von Hohenberg-Lindenau", then "Y" | The row pushes its menu out. The short name is too small to click | `min-w-0` on the text, `shrink-0` on avatar and actions, the whole row as the target |
| `annalisa.quattrocchi+fatture2026@studio-marchesi.example` | No space to break at, so the page scrolls sideways | `truncate` with `title` in a list, `wrap-anywhere` on the detail page |
| No photo, no phone, no job title | A broken image, a separator with nothing after it, "undefined" | `AvatarFallback`, and the separator rendered together with its value |
| 0, 1 and 12,480 results | "1 results", an empty pager, a badge that grows over its neighbor | `Intl.PluralRules`, `Intl.NumberFormat`, a sentence for zero |
| −€18,240.00 beside €4,306,715.50 | Columns out of line, a minus sign alone on its line | `tabular-nums`, right alignment, `whitespace-nowrap`. Shrink another column, never cut an amount |
| "Awaiting second signature" as a status, "Zahlungserinnerung senden" for "Send reminder" | The badge takes the room of the name, the button overflows its fixed width | Width from the content, one line for the badge, and a decision about what gives way |
| "Γεωργία Παπαδοπούλου", "สุภาพร ศรีสุวรรณ", "ليلى حداد" | Marks cut off by a tight line, wrong initials, punctuation on the wrong side | A looser line height, initials that accept any script, `dir="auto"` on text people wrote |
| A renewal in 2041, a payment from 1998 | "in 5,479 days", a year that is missing | Relative time only when near, then a date with its year |

## 2. Put every state on screen

Build a temporary route that mounts the real component and takes the state from the URL. Each state then has a link, survives a reload and can be opened at any width. `page.tsx` stays on the server: it awaits `searchParams`, which is a promise, and passes `state` as a string to this client file beside it.

```tsx
"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { BookingRows } from "@/components/bookings/booking-rows";
import { BookingListSkeleton } from "@/components/bookings/booking-list-skeleton";
import { difficult, typical } from "./fixtures";

const states: Record<string, ReactNode> = {
  typical: <BookingRows bookings={typical} />,
  loading: <BookingListSkeleton />,
  empty: <BookingRows bookings={[]} />,
  one: <BookingRows bookings={typical.slice(0, 1)} />,
  difficult: <BookingRows bookings={difficult} />,
};

export function BookingStates({ state }: { state: string }) {
  return (
    <>
      <nav aria-label="States" className="flex flex-wrap gap-3 p-3">
        {Object.keys(states).map((name) => <Link key={name} href={`?state=${name}`}>{name}</Link>)}
      </nav>
      <div key={state}>{states[state] ?? states.typical}</div>
    </>
  );
}
```

- Read the component for its branches: error, empty because of a filter, no permission, saving, view only. Add one entry for each, and one with as many items as a busy customer has. A state the design needs and the code cannot show is a missing state: do not fake it here. Build it in the component when it is in scope, and report it when it is not.
- Mount the part that shows the data, not the server component that reads it. Fixtures with callbacks stay in the client file, because functions cannot cross from the server.
- Keep the `key`. Many Fenix blocks copy their data into state when they mount, so without it the old state stays on screen. Many also show demo data when the prop is missing, so pass `[]` for empty, never `undefined`.
- Loading must hold still. Show the skeleton itself. Blocks with a loading version in the catalog have it ready. Compare it with `typical`: same height, same columns.
- Everything lives in one folder, such as `app/try-bookings/`. A name that starts with `_` gets no route. Delete the folder before finishing, search for its name, and say in the report that it is gone.

## 3. Try every width

Drag slowly from 320 to 1920 px with the difficult data in place. Stop wherever something changes: a label wraps, a bar touches its neighbor, one card is left alone, the page scrolls sideways. Then look 1 px before and after each breakpoint, where layouts are tightest and loosest.

The Chrome window does not go below 500 px. For narrower widths put the page in a same-origin iframe and change the iframe's width, from 390 down to 320, or use a headless browser. Compare `scrollWidth` with `clientWidth` on the root, then look anyway: clipped content does not show up in that number. Hiding the overflow of the page is not a fix, it only cuts off what was too wide.

| Culprit | Fix |
|---|---|
| A child with a fixed width, or one that refuses to shrink | `w-full` with a `max-w-*`, `min-w-0`, or `minmax(0, 1fr)` for the grid track |
| Title and actions on one line | `flex-wrap` with a gap, or the actions below the title |
| A table on a phone | Its own horizontal scroll, or fewer columns with the rest in the detail |
| A last card alone in its row | Another column count at that width, or a card that spans the row |
| Text or fields stretched across 1920 px | A maximum width for reading, and a use for the space left over |

## 4. Hold it in a hand

A narrow window is not a phone. Set these in the code, then ask for a look on a real one, with the keyboard open.

| Sign of a web page | CSS |
|---|---|
| The bottom button hides under the browser bar | `.shell { height: 100dvh; }` and `.first-view { min-height: 100svh; }`, never `100vh` |
| iOS zooms in when a field gets focus | `@media (pointer: coarse) { :is(input, select, textarea) { font-size: max(1rem, 16px); } }` |
| Content under the notch or the home bar | `.bottom-bar { padding-bottom: env(safe-area-inset-bottom, 0px); }` |
| A hover style stays after the tap | `@media (hover: hover) { .row:hover { background: var(--accent); } }` |
| A gray flash on every tap | `html { -webkit-tap-highlight-color: transparent; }`, with an `:active` style in its place |
| The page moves behind a list that reached its end | `.panel { overflow-y: auto; overscroll-behavior: contain; }` |
| A long press selects the label of a control | `.control { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }`, never on content |
| A 36 px icon button is hard to hit | `.icon-button { position: relative; }` and `.icon-button::after { content: ""; position: absolute; inset: -4px; }`, with 8 px between neighbors |

- Fenix field components grow to 16 px on touch by themselves. The second row is for a raw `<input>` or `<textarea>`, yours or inside a block such as `inbox` or `chat`: give it `pointer-coarse:text-body`, or write the row outside any `@layer`. `fenix-press` removes the gray flash and shrinks the control instead. The fifth row is for tappable elements without it.
- `DrawerFooter`, the bulk bar of `DataTable` and the bottom bars in blocks and templates already leave room for the home bar. The third row is for bars of your own. The insets stay at zero until the root layout exports `viewport` with `viewportFit: "cover"`. Never block zoom there.
- Tailwind 4 already limits `hover:` to devices that can hover. An action that appears only on hover still needs another way in on touch.

## 5. Make sure nothing jumps

Load the page with the cache off and a slow connection, then use it. Movement is fine when the person caused it. It is a defect when it arrives by itself.

| Cause | Fix |
|---|---|
| The font arrives and lines break elsewhere | `next/font`, which adjusts the fallback |
| An image without dimensions | `width` and `height`, or `fill` inside a box with an aspect ratio |
| Data arrives late | A fallback of the final height. Keep old rows visible while filtering |
| A number changes width | `tabular-nums`, and room for the longest likely value |
| An error appears under a field | Keep the line there from the start: a hint the error replaces, or a wrapper with `min-h-[1lh]` |
| A button label changes length | Fenix `loading` keeps the width. For "Copy" and "Copied", put both in one grid cell and hide one with `invisible` |
| The scrollbar comes and goes | `scrollbar-gutter: stable` on `html` |

The field case is worse than it looks. Pressing Save takes focus from the field, the error appears, Save moves down before the mouse is released, and the click is lost.

## 6. Report

In a few lines: what was tried (data, states, widths, devices), what broke, what was fixed, and what was not tried. Never let "not tried" read as "works". Give choices with two good answers to the user, with a recommendation: "Long company names are cut after one line. Wrapping shows them whole but makes rows uneven. I would keep the cut."
