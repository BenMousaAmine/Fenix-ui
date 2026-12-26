# Motion: what moves, how, and what stays still

Decide in this order: whether it moves, which token, how it leaves. Most elements stop at the first question, but every main screen at `alive` or `showpiece` has something that passes it. Loaders are in [feedback.md](feedback.md).

This file governs interface motion: what answers the person, and what the Fenix pieces do. Its limits are the same for every product. Two other files stand beside it:

- [identity.md](identity.md) has the **motion character**, which says how this product moves: how things enter, in which directions, with or without overshoot, and what it never does. Read it from `## Expression` in `DESIGN.md` before choosing a token.
- [scenes.md](scenes.md) has the **scenes**: motion authored for this product beyond the catalog, such as 3D, a shader, a drawing, a sequence tied to the scroll. The limit of three moving things in section 5 and the rule of `transform` and `opacity` do not apply inside a scene, and the mark or the loader may also draw a line or use a mask. They still apply to the interface around it. Reduced motion and text that stays still while it is read apply to both.

## 1. Should it move at all

Finish this sentence first: "It moves so the person can see that…". On a page that sells, the end can be about the subject: "…the chain runs without a sound". If the end is "the page is modern", look for a motion with a better end. If there is none, it stays still.

Then take the expression level from `## Expression` in `DESIGN.md`, or decide it with [direction.md](direction.md). The level says how much there must be, not only how much there may be.

| What | `quiet` | `alive` | `showpiece` |
|---|---|---|---|
| State changes: tabs, filters, a saved row | Only the part that changed, `snappy` or faster | The same. What opens in place may use `smooth` | The same as `alive` |
| Key moments | The change itself, and the signature | Each has its own motion. At least one on every main screen. `delight` for a success | Each has its own motion, and one of them is the first view |
| Entrances | None. The page is there | First run and empty states, once. `page-transition` between pages | One in the first view, then two to four scroll scenes, each different |
| Effect pieces | None | Where the person is not working against the clock: home, empty, first run, success | One strong one in the first view, then what the scenes need |
| Pointer life | Color and press | On what opens or can be picked up | On the things for sale |

A motion moment explains a change or rewards an action. The press of a button or the opening of a menu does not count: every Fenix product has them. An effect piece is one people look at. A piece from "Micro-interactions" in the catalog that carries a state change, such as `swipe-row` or `stateful-button`, counts as a state change at every level.

These limits hold at every level:

- Never animate text while it is being read, table cells, numbers that did not change, results that update with each letter, or focus travelling between controls. A chart moves from the old value to the new one, not from zero at every refresh.
- Keyboard actions answer at once: shortcuts, arrows, Escape. Fenix menus, popovers and tooltips already do. Dialogs do not: see the last table.
- Reduced motion keeps the change and drops the travel. Movement animates `transform` and `opacity`. Section 7 has the switches and the few exceptions inside Fenix.
- A Fenix component that animates itself gets no second animation around it.

## 2. Which Fenix spring for what

Motion code uses `spring` from `@/lib/motion`. CSS uses `duration-[var(--fenix-duration-snappy)] ease-spring`. The CSS numbers are longer because they include the invisible end of the spring: `spring.snappy` looks finished at about 210 ms, its CSS version ends at 367 ms. Do not "correct" one with the other.

The numbers here are Fenix's defaults. A product's character may retune them, in `lib/motion.ts` and in the CSS variables together, as [identity.md](identity.md) explains. The jobs in the table stay the same: a menu is still `snappy`, whatever `snappy` is worth. In `DESIGN.md`, a ban such as "no overshoot" wins over the bounce written here.

| Element | Token | What Fenix already does |
|---|---|---|
| Press, checkbox, switch | `micro`, 220 ms in CSS | Built in. Class `fenix-press` on `button`, `toggle` and `select`, scale 0.97 |
| Hover | none, 150 ms on color | Built in. An interactive `card` also rises 2 px with `snappy` |
| Tooltip, menu, select, popover, hover card | `snappy`, 367 ms in CSS | Class `fenix-pop`, from the trigger, scale 0.95 |
| Dialog, alert dialog | `smooth`, 514 ms in CSS | Class `fenix-dialog`, from the center. The scrim fades in 150 ms |
| Drawer | `sheet`, 734 ms with `ease-drawer` | Slides from its edge and follows the finger |
| Toast | none | Sonner moves it, 400 ms |
| Tab or segment indicator | `snappy` | `tabs` and `segmented-control` slide it |
| Accordion, collapsible | `smooth`, chevron `snappy` | Height and opacity |
| Row entering or leaving | `snappy`, or `smooth` when it opens height | `file-upload` and many blocks. Your own list: section 5 |
| Floating bar, consent banner | `sheet`, or `snappy` for a small bar | `cookie-banner`, bulk bar of `data-table` |
| Release after a drag | `release`, bounce 0.2 | `draggable-card`, `swipe-deck`, `slide-to-confirm` |
| Success, once | `delight`, bounce 0.3 | The check mark in `checkout` and `verify-code` |
| Page change | `snappy` for fade, `smooth` for slide and scale | `page-transition` |

- **Do not animate a component that animates itself.** A `motion.div` around `DialogContent` or `PopoverContent` gives two entrances that end at different times.
- A `transition-*` utility on a `fenix-press` element replaces its list of properties, so the press jumps. To add a property, repeat `scale` in the list.
- Bounce needs a cause: a throw or a success. Everything opened with a click uses the tokens with bounce 0.
- `slide` in `page-transition` always moves the same way. Use `fade` where people also go back.

## 3. Enter and exit

These are the defaults. The character can replace the fade and scale with a drawing, a wipe or a cut, and can forbid a direction. The distances and the shorter exit hold for all.

- **From its cause.** A menu grows from its button, a drawer from its edge, a new row in its place in the list. Fenix popups read `--transform-origin` from Base UI. A dialog belongs to the whole screen and keeps the center.
- **Almost there already.** Start at opacity 0 and scale 0.95 to 0.98. Scale 0 is only for the small success mark, with `delight`.
- **Short distance.** 4 to 8 px inside a panel, 12 to 24 px for a floating bar or a page section. Only a drawer travels its full size.
- **Leaving is shorter.** `exitFactor` is 0.8, and the CSS classes already use it. In Motion, use `exit={{ opacity: 0, scale: 0.98, transition: leave }}`, with `leave` from below. Leave towards the side it came from, with less scale or distance.
- **No entrance on first render** for a state that was already true: `<AnimatePresence initial={false}>`.

```tsx
import { exitFactor, springSpecs, toTransition } from "@/lib/motion";

const leave = toTransition({ ...springSpecs.snappy, duration: springSpecs.snappy.duration * exitFactor });
```

## 4. CSS transitions without a spring

- **Color, border, field ring:** name the properties, with `duration-150`, the value the components write inline. `transition-colors duration-150` covers a row or a link.
- **Opacity alone:** `duration-[var(--fenix-duration-effect)] ease-fenix-out`, 150 ms.
- **Something already on screen that moves or turns:** `ease-spring` with `micro`, `snappy` or `smooth`. `ease-fenix-in-out` is for a staged move on a marketing page.
- **Endless loops and progress over time** are `linear`. Never `transition-all`, because the next property someone adds will move too. Never `ease-in` for a response: it is slowest at the moment of the click.
- For a surface of your own on Base UI, add `fenix-pop`, `fenix-dialog` or `fenix-fade`. Enter, exit and reduced motion come with the class.

## 5. Choreography

Write down everything that moves in the interface after one click. If the list is longer than three, cut it before choosing any timing.

- **One entrance per container.** When a drawer slides in, its rows are already inside. The header, the navigation and whatever the pointer is on stay still.
- **Together by default.** Use an order only when it says something: reading order, or cause then effect. After "Mark as paid", the row changes first and the total follows.
- **Stagger:** `stagger` is 0.04 s and `RevealGroup` uses it. Keep the whole delay under 0.3 s, so 8 steps at most: put the ninth and later in the eighth. A landing page section may use up to 0.12 s with three or four items. Never in menus, tables or anything opened every day.
- **Leaving a list:** the item gives up its space at once and the others close the gap while it fades. This needs `mode="popLayout"`, `layout` on each item and a positioned parent.
- **Swapping content:** a price, an icon or a label uses `popLayout`. The steps of a dialog or a form use `mode="wait"` with `smooth` and 8 px, as `upgrade-dialog` and `returns` do. `wait` adds the exit to every change, so keep it for steps seen now and then. If the container changes size, it uses the same token as its content.

## 6. Interruptible

- State changes on the click. The animation follows it and never decides it: no `isAnimating` flag, no button disabled until something stops moving, no save inside `onAnimationComplete`.
- Use transitions and springs for whatever can be reversed. They turn around from the current position. Keyframes start again from the first frame, so keep them for loops and one-time entrances.
- A scrim of your own stops catching clicks as soon as it closes: `data-ending-style:pointer-events-none`.
- During a drag the element is the finger: a motion value, no spring, no React state for each move. Anything linked to it, such as a scrim, is calculated from the same value with `useTransform`.
- On release, distance or speed decides. `swipe-deck` accepts 120 px or 500 px/s, `swipe-row` half the width or 400 px/s. `animate(x, target, spring.release)` on the dragged motion value continues at the speed of the finger. Past the limit it resists: `dragElastic={gesture.elastic}`, which is 0.2. Every gesture also has a button or a key. For a sheet, use `drawer` and do not write the drag.

## 7. Reduced motion and cost

Reduced motion keeps the change and removes the travel. Each kind of code has its own switch:

| Code | Switch | Result |
|---|---|---|
| CSS with Fenix tokens | Automatic, in the base | 150 to 200 ms, no bounce. `fenix-pop`, `fenix-dialog` and `fenix-press` lose the scale. A drawer still slides, in 200 ms when it opens |
| Your own CSS loop | `data-fenix-motion` on the element or its parent | The animation is off, so the style without it must be the finished picture |
| Motion components | `<MotionProvider>` from `@/components/motion-provider` around the app, in the root layout. The base installs the file, you add it to the layout. An older base lacks it: use `<MotionConfig reducedMotion="user">` there | Position, scale, size and `layout` change at once, opacity still fades |

- `MotionProvider` does not stop blur, color or values you calculate from scroll or pointer. There, branch on `useReducedMotion()`, as `parallax` and `magnetic` do.
- Canvas goes through `useCanvasLoop`: one still frame with reduced motion, no drawing off screen or in a hidden tab. A CSS loop such as `marquee` or `aurora` has no off-screen pause.
- Height, width and position make the browser lay out the page again on each frame. Fenix accepts it for accordions, indicators and small rows. Do not add it to a page column, a long list or a large image.
- Blur is a short, one-time touch on small elements: 4 to 6 px for a price or a word, 10 px at most. Never animate the blur of a glass surface or of a full-width area.

## 8. Build a key moment from Fenix pieces

Start from what the person must know or feel, then take the piece that already does it. A piece brings its own motion, so add nothing around it. The mark, the loader, the success mark, the page change and the empty state are designed together as the family, in [identity.md](identity.md). When no piece can carry the moment, it may need a scene of its own: [scenes.md](scenes.md).

| Moment | Piece | When it fits |
|---|---|---|
| A number that changes | `number-ticker` | A total, a balance, a score. Only the digits that changed roll, and nothing rolls on load. Not for table cells |
| An action with a short wait | `stateful-button` | The result is worth seeing on the button itself. It shows loading, success or error, and returns to its label after 1.8 s |
| A success people wait for | The check mark in `checkout`, with `delight` | Once per task: payment, booking, course finished |
| A success worth a party | `fireConfetti` from `confetti` | Rare and personal, such as a first sale. Call it when the server has answered: `ConfettiTrigger` fires on the click. Pass the product's `colors` |
| A confirm by sliding | `slide-to-confirm` | A rare, deliberate act on a phone: open the gate, start the ride. Enter works too. Where [feedback.md](feedback.md) asks for an `alert-dialog`, it goes inside the dialog and does not replace it. Show the result after it: a second press slides the handle back without telling your code |
| A card that opens into its detail | `expandable-card` | The person must see that it is the same object. It opens a centered panel. From a button, `morphing-popover`. From the bottom edge, `drawer`, which is not a shared element |
| Something live in the background | `dynamic-island` | A ride, a timer, an upload with two or three states |
| A first open | `RevealGroup` from `reveal`, or `split-text` for one short title | `alive`: first run only, because it plays again each time it mounts. `showpiece`: the first view. The percentage in `intro-loader` is a timer, not real loading: do not present it as progress |
| Changing page | `page-transition` | From `alive` up |

**Scroll scenes from Fenix pieces**, for `showpiece`. Each one tells a different part of the story, so do not use the same piece twice:

- `scroll-story`: a process in steps beside a picture that changes. It prints 01, 02, 03, so the steps must be a real sequence.
- `horizontal-scroll`: something that is long by nature, such as a street, a day or a production line.
- `scroll-expand`: one photo that deserves the full width.
- `scroll-line`: a path that links the sections. Draw your own with `path`.
- `sticky-stack`: three to five things to compare in order. It keeps shrinking its cards with reduced motion, so show a plain list there.

**Under the pointer**: `tilt-card` for an object, `video-preview-card` for something that moves in real life, `spotlight-card` for a surface. A phone has no hover, so each card must say everything without them.

## Before you show it

Trigger each animation twice quickly, once from the keyboard, and once with reduced motion on.

| If you find | Do this |
|---|---|
| A main screen at `alive` or `showpiece` with no motion moment | Go back to its key moment and give it one from section 8. This is a defect, the same as `transition-all` |
| The same fade and rise on every section | Keep one at most. On a `showpiece` page give the others a scene of their own |
| `transition-all` | Name the two or three properties that change |
| Something that enters, moves or bounces in a way the character forbids | Change it, or use another piece |
| A duration or a curve typed by hand | The token from section 2, or `duration-150` for color |
| `motion.div` around a Fenix popup, dialog or drawer | Remove it |
| A command palette opened all day that still zooms in | `className="transition-none"` on `CommandDialog` |
| A gap that closes only after the row is gone | `mode="popLayout"` and `layout` on the items |
| Motion code and no `MotionProvider` around the app | Add it to the root layout |
