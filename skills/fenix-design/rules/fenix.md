---
paths:
  - "**/*.{tsx,jsx}"
---

# Interface rules

## Components and functions

- Server Component by default. `"use client"` goes on the smallest part that needs state, an effect or an event, never on a page or layout. Every file it imports runs in the browser too, with or without the directive.
- One component, one job. Separate reading data from showing it. Past about 150 lines, look for the second job and move it out.
- One function, one job. If describing it needs "and", split it. Handlers in JSX call a named function.
- Calculate during render whatever can be calculated. Effects only synchronize with something outside React.
- Never define a component inside another component.
- Strict types, no `any`.

## Performance

- Start independent requests together with `Promise.all`. Await a value only where it is used.
- Put each slow part in its own `Suspense`, with a fallback the size of the final content.
- Pass client components only the fields they show, not the whole record.
- Load charts, editors, maps, shaders and video with `next/dynamic` when they are not in the first view.
- Import from the file, not from an index that re-exports everything.
- `next/image` with real sizes, `next/font` for fonts.
- Paginate or virtualize lists that can pass 100 rows.
- In new code, interface movement animates only `transform` and `opacity`. For height, use `accordion` or `collapsible`. Only a scene or a family member written in `DESIGN.md` may do more.

## Every action answers

| The action | The answer |
|---|---|
| Cannot be undone, costs money or reaches other people | `alert-dialog` that names the object and the consequence |
| Can be undone | Do it at once, then a toast with Undo that really restores |
| Succeeds and the result is visible on screen | No toast. The change is the answer |
| Succeeds and the result is not visible | `toast.success` with the same verb as the button |
| Fails | Keep what the person typed, say what happened and offer Retry |
| Fails on one field | `FieldError` next to the field, no toast |
| Takes time | `loading` on the button that was pressed, not a spinner over the page |

Confirmation buttons name the outcome, such as "Delete invoice" and "Keep it", never "Yes", "OK" or "Are you sure?".

## Every view has its states

Loading, empty for the first time, empty because of a filter, error with Retry, no permission where roles exist, missing optional data, very long text, one item and many items. An empty view says what will appear there and offers the first step. The content around it does not jump when a state changes.

## Access

Everything works from the keyboard with a visible focus. Icon buttons have an `aria-label`. Color is never the only signal. Touch targets are at least 44 px. Reduced motion is respected.

## Words

- One word per thing and per act, everywhere. Reuse the product's existing terms, its form of address and its capitalization.
- Format numbers, dates and money with `Intl` and the market's locale. Write each plural form as a whole sentence, with its own text for zero.

## Fenix

- Use semantic tokens such as `bg-card` and `text-muted-foreground`. No hex values in components.
- Two text colors: `text-foreground` and `text-muted-foreground`. Never lighten them with opacity. Brand color as text is `text-fenix-blue-11`. `text-primary` is safe only on a page or a card.
- Space around a group is at least twice the space inside it. Nested corners: outer radius = inner radius + padding.
- `tabular-nums` on every number that changes or sits in a column. Paragraphs stop at `max-w-[33em]`.
- Take motion from `spring` in `lib/motion`: `micro`, `snappy`, `smooth`, `sheet`, `release`, `delight`, `effect`. In CSS use `duration-[var(--fenix-duration-snappy)] ease-spring`, and `duration-150` for color. Never `transition-all`.
- Fenix components already animate themselves: add no second animation. Put `<MotionProvider>` from `@/components/motion-provider` around the app in the root layout. In a project without that file, use `<MotionConfig reducedMotion="user">` from `motion/react`. On actions repeated all day, only the part that changed moves. From the keyboard, nothing does.
- One `<Toaster />`, in the root layout.
- Follow `DESIGN.md` when it exists. Its `Expression` section sets level, material, mode, depth, the motion character with its bans, and the family: reuse its loader, success mark and page change. `quiet`: motion only for state changes and the signature. `alive`: also a motion moment on every main screen, and page transitions. `showpiece`: a strong first view and two to four scroll scenes. Less than the level asks is a defect too.
- What it does not decide, do not add: no invented logo, no 3D or other scene. Without that section, treat a tool as `quiet`, keep the material, mode and motion the project has, and say so in one line.
