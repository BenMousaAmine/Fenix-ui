# Identity: how this product moves, and nobody else's

Fenix gives every product the same springs. Left alone, a clinic and a skate shop move the same way, as they would look the same in the default blue. This file gives a product its own motion character, and a family of small pieces that carry it.

## 1. The motion character

Write it before the look: motion added to a finished design looks added. Start with one sentence taken from a gesture of the subject, or from the shape of the supplied logo, written with the collection from the subject's world. Then, after the key moments, fix six things. A letterpress print shop, then a kite school:

```
Sentence    It moves like the press: straight down, a short hold, a clean lift
Enters      pressed in: scale 1.03 to 1, opaque almost at once
Directions  down to arrive, up to leave. Never sideways
Overshoot   none, metal does not bounce
Order       the paper first, then everything printed on it at once
Speed       quick: snappy 0.2, smooth 0.28. A hold of 120 ms before a success
Never       drifts, tilts, fades slowly, loops for decoration

Sentence    It moves like a kite on its line: climbs at a slant, catches, settles
Enters      slid up and to the right, 12 px, along one diagonal
Directions  up and downwind, to the right. Never straight down
Overshoot   one small one, when something is released or succeeds
Order       the first item leads, the others follow like a tail, 40 ms apart
Speed       at the slow end: smooth 0.36, delight 0.6
Never       cuts, stops dead, moves two things in opposite directions
```

- **New numbers are not a character.** If only `Speed` differs from another product, go back to how things enter, which directions exist and what is banned.
- **Bans count as much as curves.** "Never sideways" is noticed on every screen. Write at least two that rule out something Fenix does by default.
- **The limits are not part of it.** Fast frequent actions, interruption, instant keyboard actions, short distances and reduced motion come from [motion.md](motion.md) and are the same for every product. A slow character is slow in rare moments, not in a menu.
- **The level still decides how much.** The character says how something moves when it moves. In a `quiet` area it shows in state changes and in the family, nowhere else.

## 2. From the character to tokens

Name tokens by intent, so a screen asks for "confirm" and not for a number. Export them from a file of the project, such as `lib/motion-character.ts`: `enter` is `spring.smooth`, or `spring.snappy` for small things. `leave` is the same one times `exitFactor`, as [motion.md](motion.md) writes it. `confirm` is `spring.delight`, for the success mark. `wait` has no Fenix token: it is the loop of the loader, in its CSS.

Motion code and CSS read two separate sources. Change both together, or two pieces on the same screen will disagree.

**Motion code.** Change the numbers of `springSpecs` in the project's own `lib/motion.ts`. `spring` and every piece that imports it follow. For the print shop: `snappy` 0.2, `smooth` 0.28, `delight` 0.4, and `bounce: 0` on `delight` and `release`.

**CSS.** The same values, in the global CSS after the Fenix import:

```css
@media (prefers-reduced-motion: no-preference) {
  :root {
    --fenix-duration-snappy: 293ms;
    --fenix-duration-smooth: 411ms;
    --fenix-duration-delight: 587ms;
    --fenix-ease-spring-delight: var(--fenix-ease-spring);
  }
}
```

- **Keep the media query.** A plain `:root` here also beats Fenix's reduced-motion values, and people who asked for less motion get all of it.
- **With bounce 0**, the CSS time in milliseconds is `duration` × 1467 and the curve stays `--fenix-ease-spring`. Never put a bounce in that curve: presses, menus, dialogs and colors share it.
- **With a bounce on `delight`**, print its time and curve for the two `delight` variables. Divide the `duration` by 1.2: `node --input-type=module -e 'import { spring } from "motion"; console.log(String(spring(0.6 / 1.2, 0.2)))'`.
- **The others:** `--fenix-duration-micro`, `--fenix-duration-sheet`, and `--fenix-exit-factor` and `--fenix-stagger`, which pair with `exitFactor` and `stagger` in `lib/motion.ts` (0.04 s there, 40 ms here). `release` has no CSS version. Drawers have a curve of their own, `--fenix-ease-drawer`.
- **Limit.** What is opened all day looks finished within 300 ms: a `duration` of 0.36 at most for `snappy` and `smooth`.
- **After every `add --overwrite`**, look at `lib/motion.ts`: each Fenix piece brings `base` with it and can put the default file back. `buildThemeCss` makes colors, radius and font, not motion.

CSS after the import can also change two entrances: the starting scale of `.fenix-pop` and `.fenix-dialog`, inside `@layer components` and the same media query, and the direction of `page-transition`, by writing `@keyframes fenix-vt-slide-in` and `fenix-vt-slide-out` again.

**The rest needs an edit in the project's copy of the piece:** the springs typed inside `number-ticker`, `dynamic-island`, `morphing-popover`, `expandable-toolbar`, `animated-list`, `card-stack` and `liquid-reveal`; the success mark of `checkout` and `verify-code`, which starts from scale 0 and a turn of 20°; the label of `stateful-button`, which slides 10 px with a blur; the cycle of the ready loaders, 2.4 to 3 s. Toasts keep the 400 ms of Sonner. Edit only the pieces this product uses and list them in `DESIGN.md`, or choose a piece that breaks no ban.

## 3. The mark

The mark is the logo the user supplied, or a stand-in. Look for a file in the project before saying there is none.

- **With an SVG**, the animation ends on the untouched file. Animate a copy, then show the original in its place. Take a screenshot of the end and one of the static logo, same size and background, and compare them. Any difference is a defect.
- **With a flat PNG**, use only a mask, a small scale or opacity, and ask for the SVG. An automatic trace is never shown as the real logo.
- **Never distort, recolor or rotate** a supplied logo unless its owner says so, not even in the middle of the animation. If the character asks for a turn, turn something beside the logo.
- **With no logo**, set the product's name in the product's typeface and mark it "stand-in, waits for your logo", on the board and in the report. Never draw a symbol and present it as the brand. The family then takes its gesture from the signature, or from an object of the subject's world.

`draw-text` can write the stand-in: with `duration={0.9}` it ends in about 1.5 s. It draws type, so it is not for a supplied logo. `liquid-reveal` uncovers any logo, with a bounce, so only where the character allows one.

## 4. The family

Six members, designed together on one sheet. Each takes one part or one gesture of the mark, never the whole logo, and each obeys the character. Put them side by side before building any: if one could belong to another product, it is not finished.

| Member | What it is for | Carried by | Too much |
|---|---|---|---|
| The mark | The first open, a rare return | Inline SVG with CSS or Motion | It plays on every page, or delays the first answer |
| The loader | The one important wait | Your own in `loader-frame`, see [feedback.md](feedback.md) | It is in every button. There, use `spinner` |
| The success mark | The end of the core action | The place of the check in `checkout`, or `stateful-button` for a short wait. Edit the copy: neither takes another icon | It appears on every save |
| The page change | Going from one place to another, from `alive` up | `page-transition`: `fade`, `slide` or `scale` | People wait for it, or it repeats the logo |
| The empty state | What will be here, and the first step | `Empty`, with the drawing in `EmptyMedia` | It loops beside text, or is larger than the action |
| The app icon | Being found among forty others | `app/icon.svg`, `app/apple-icon.png` and the icons in `app/manifest.ts` | The whole name in it, or details that vanish at 16 px |

The app icon stays still: it is the family's resting frame. With a supplied logo, use the icon its owner has, or one unchanged part of the logo with their yes. For Android add a `maskable` version, with everything important inside a centered circle of 80% of the width.

The print shop, whose supplied logo is a letter on a square block of type:

```
Mark        the block comes down, holds 120 ms, lifts: the letter is printed. 0.9 s
Loader      the ink roller crosses the block and comes back. 1.6 s
Success     the check is pressed in from 1.03, once, with no turn
Page        the old sheet lifts 12 px, the new one comes down 12 px
Empty       the block with no letter: "Your first proof will be here"
App icon    the block with its letter, printed
```

A member can be refused, such as the page change in a `quiet` area. Write it down with its reason.

## 5. Animate a supplied SVG

Open the file first: what it contains decides what is possible.

| Technique | What the file needs | How |
|---|---|---|
| Draw | Real strokes. For filled shapes, a centerline you draw by hand and use as a mask over them | `pathLength` from 0 to 1 in Motion, or `stroke-dashoffset` in CSS |
| Assemble | Separate paths or groups | `translate` and opacity on each part, in the character's order |
| Morph | Paths with the same number and type of commands, or a path mixer | Motion on the `d` attribute. The CSS property `d` has no effect in Safari |
| Mask or wipe | Nothing, a PNG works too | `clip-path` or `mask` on the whole |

- Design the last frame first. It is also what people see with reduced motion.
- A reveal ends within about 1.5 s, a loader cycle takes 1 to 2 s. The page never waits for the mark.
- Motion that starts by itself, lasts more than five seconds and sits beside other content needs a way to pause it. A mark that plays once needs none.
- SVG with CSS weighs nothing and Motion is already installed: they are the default. Add another runtime only to play a file the user supplied in its format, and say the cost: about 76 KB gzip for Lottie, from about 220 KB for Rive, about 520 KB for dotLottie.

## 6. The small moments

Expression goes in inverse proportion to frequency: a gesture for what happens once a year, a touch for what happens forty times a day.

- **Page not found:** one gesture that says "not here", such as a blank print. Search and the way back work at once. `error-page` has fixed icons and texts: edit the copy.
- **First run:** the mark may play in full, once, and not on the next visit.
- **Empty:** the part of the mark that waits, still or moved once. The first step stands out more.
- **Error:** motion stops. What happened and the way out come first, and nothing falls apart for show.
- **Success:** the success mark at the end of the core action, a larger version only for something rare. A daily save shows only the change itself.

Every moment follows the result, so it plays when the server has answered and not on the click. It matches the meaning: a refund or a goodbye does not bounce. It never covers, delays or takes the focus from the next action.
