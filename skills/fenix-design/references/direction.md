# Direct: a point of view, not a theme

A direction decides structure, type, color, motion and one memorable element. It comes from the subject, not from a list of styles.

## 1. Collect from the subject's world

Write down, from the real trade behind the product:

- five objects, tools, documents or places (for a bakery: proofing baskets, chalk prices, the order spike, flour sacks, the oven window)
- five colors that exist there, with the object each one comes from
- five words its people use and outsiders do not

Use at least one object for structure and one color for the palette. Decoration with those objects as icons does not count.

Then see how existing products solve the same job, with [research.md](research.md). Keep this order: the subject first, so the competitors do not decide what you see in it.

## 2. Name the defaults and refuse them

List the three choices you would make for any page of this kind, then replace each one:

```
Default   four metric cards in a row
Instead   one sentence with the number that needs action, the others in a quiet line under it
```

Defaults that make a page look generated:

- a centered hero with a pill above the title, two buttons and a gradient word
- equal cards with icon, title and two lines, in rows of three
- cards inside cards, the same radius and the same shadow everywhere
- purple to blue gradients, glow, or glass used as decoration
- cream background with a serif title and a terracotta accent
- near-black background with one neon accent
- small uppercase labels above every heading, and 01 / 02 / 03 where nothing is in sequence
- every section fading and sliding up on scroll
- emoji as icons, monospace text to look technical
- stock numbers such as "10k+ users" and "99.9%"

Each can be right for a brief that calls for it. None is right by habit.

## 3. Propose directions that differ in structure

For a new project write two or three. Show them as versions the user can switch in one [preview](preview.md), the recommended one first. Two palettes on the same layout are one direction. Each one fits in this form:

```
Name        two or three words
Idea        one sentence that links it to the subject
Layout      a small ASCII sketch of the main view
Type        families, the size contrast, how numbers look
Color       4 to 6 roles with values, and where color is not used
Motion      what moves, when, and what never does
Signature   the one element people will remember
Risk        what could go wrong with it
```

Recommend one and say why it fits the brief better. Make one of them braver than the user probably expects.

## 4. The signature

One element that would make no sense in another product. It should carry information, not decorate:

- a tide app where the page background is the current water level
- a payroll page where the month is a ruler and payday is the mark everything aligns to
- a train app where the line of the journey is also the navigation

Spend the boldness there and keep the rest quiet. If it needs new code, write it. The library covers the quiet part so that time goes here.

## 5. Make Fenix belong to the product

With the default blue, gray, radius and Geist, every product built with Fenix looks like the Fenix site. For a new project change at least three of these on purpose:

- **Primary and grays.** Install `palette` and generate the full light and dark scales from one color:

  ```bash
  node --input-type=module -e 'const p=await import(process.cwd()+"/lib/palette.ts");console.log(p.buildThemeCss({primary:p.hexToOklch("#7a4a1e"),neutral:"warm",radius:0.5,font:"geist"}))'
  ```

  `neutral` is `cool`, `neutral`, `warm` or `tinted`. `radius` is in rem. `font` is `geist`, `system`, `rounded` or `serif`. Paste the result after the Fenix import in the global CSS. It needs Node 22.18 or newer. With `src/`, the path is `/src/lib/palette.ts`. If the command cannot run, apply the lightness and chroma steps written in `palette.ts` and check the contrast of text, muted text and primary buttons in both modes.
- **Typeface.** Load one with `next/font` that fits the subject and set `--fenix-font-sans` on `:root, body`.
- **Radius.** Near zero for precision, large for softness. Not the middle by habit.
- **Density.** From the frequency in the brief.
- **Surface.** Choose one way to separate things: lines, tone or shadow. Not all three.

**Liquid Glass** (`liquid-glass`) suits media, creative tools, personal apps and anything that lives over images. Avoid it for dense data, long reading and forms. Real refraction works only in Chromium, so the page must also look right without it.

**Effects** are expensive to look at. A marketing page gets one strong effect in the first view. A product screen gets none, except motion that explains a change.

## 6. Test before building

- **Name test.** Put a competitor's name on it. If nothing feels wrong, return to step 1.
- **Squint test.** Blur it in your mind. One thing should still stand out, and it should be the first answer from the brief.
- **Gray test.** Remove the color. If the hierarchy falls apart, fix size, weight and space first.
- **Remove one.** Take away the least useful element. Usually the page gets better.
