# Direct: a point of view, not a theme

A direction decides how the product moves, its structure, type, color, expression level, material, mode, depth and one memorable element. It comes from the subject, not from a list of styles.

## 1. Collect from the subject's world

Write down, from the real trade behind the product:

- five objects, tools, documents or places (for a bakery: proofing baskets, chalk prices, the order spike, flour sacks, the oven window)
- five colors that exist there, with the object each one comes from
- five words its people use and outsiders do not

Use at least one object for structure and one color for the palette. Decoration with those objects as icons does not count.

Then look at how those things move, and write the **motion character** in one sentence: "It moves like a tray going into the rack: straight in, a firm stop, no bounce." Do it now, before the look, because motion added after the visuals stays decoration. A logo the user supplied can give the sentence too. [identity.md](identity.md) turns it into entrances, directions, order, speed and bans, and builds the family from it.

After that, see how existing products solve the same job, with [research.md](research.md). Keep this order: the subject first, so the competitors do not decide what you see in it.

## 2. Name the defaults and refuse them

A default is a choice without a reason, not a forbidden element. Banning a look only creates the next one: refuse purple gradients and every page turns cream with a serif title. So list the three choices you would make for any page of this kind, and replace each one with something taken from section 1:

```
Default   four metric cards in a row
Instead   the order spike: today's orders on one line in pickup order, the late one sticking out
```

Defaults that make a page look generated:

- a centered hero with a pill above the title, two buttons and a gradient word
- equal cards with icon, title and two lines, in rows of three
- cards inside cards, the same radius and the same shadow everywhere
- purple to blue gradients, glow, or glass used as decoration
- cream background with a serif title and a terracotta accent
- near-black background with one neon accent
- small uppercase labels above every heading, and 01 / 02 / 03 where nothing is in sequence
- every section fading and sliding up on scroll, and the same spring on everything
- a floating blob, a particle field or a spinning shape that says nothing about the subject
- emoji as icons, monospace text to look technical
- stock numbers such as "10k+ users" and "99.9%"

Each can be right for a brief that calls for it, with the reason written.

## 3. Read the library as material

Now write the three to five key moments, as [ux.md](ux.md) explains, before choosing any look. Then read [effects.md](../catalog/effects.md), [foundations.md](../catalog/foundations.md), [loaders.md](../catalog/loaders.md) and the category of this product in [blocks.md](../catalog/blocks.md). A direction chosen without knowing what the library can do comes out poorer than it had to be.

For each moment name one to three pieces and why they fit, and list what must be built new:

```
Moment    the baker marks the last tray as sold
Pieces    `number-ticker` for the loaves left, `swipe-row` for the gesture
New       the oven window that goes dark when the shelf is empty
```

These are candidates. A piece that fits no moment stays in the catalog, however good it looks. What must be built new may be a scene, such as that window: read [scenes.md](scenes.md) before you rule it in or out.

## 4. Decide level, material, mode and depth

Write all four every time with a one-line reason, also when the answer is "no glass", "light only" or "flat", and also when the user asked not to be interrupted. A silent no looks as if nobody considered it, and a reason that would fit any product is a silent no with words. "It reads better flat", "3D would hide the content" and "there is nothing behind the bar" are true of almost anything: name what is specific to this one, or show the richer option.

**Expression level** is how much the product moves and shows off.

| Level | Fits | Budget |
|---|---|---|
| `quiet` | Tools used all day, dense data, work under pressure | Motion only for state changes, plus the signature. No effect pieces, no page or section entrance |
| `alive` | Personal and consumer apps, things opened a few times a week, the calmer parts of a tool: home, empty states, first run, success | At least one motion moment on every main screen, which explains a change or rewards an action. Page transitions. Key moments with their own motion. Effect pieces where the person is not working against the clock |
| `showpiece` | Marketing sites, landing pages, launches, portfolios, shops that sell by desire | A motion story through the page: one strong effect in the first view, two to four scroll scenes, life under the pointer on the things for sale. At least one of these is a scene authored for this product |

- **Per area.** A clinic can have a `showpiece` site, an `alive` patient app and a `quiet` reception desk. Say which area has which level.
- **From frequency.** Recommend from how often the person in the brief comes back, then show the level one step above as an alternative the user can switch to and see, as [choices.md](choices.md) describes. Above `showpiece` there is none, so show `alive`. People can judge a movement only by seeing it.
- **Under budget is a defect**, the same as over it. A hotel site where nothing moves has failed its level.
- The limits that hold at every level, and what each level gets, are in [motion.md](motion.md).

**Material** is what surfaces are made of.

| Material | In Fenix | Choose it when |
|---|---|---|
| `solid` | The default | Reading, forms and tables fill the screen, or the subject is matter that light does not cross: paper, wood, dough. In both cases, no images pass under the bars. Then separate things with lines, tone or shadow. One of them, not all three |
| Liquid Glass, bars and controls | `liquid-glass` with its default scope, `bars` | The default when images lie behind what floats (photos, covers, maps, video) or rich content, such as color or a canvas, scrolls under the bars. Look at the screen scrolled halfway, not at the top. Cards and pages stay almost solid, so dense content is not a reason against it |
| Liquid Glass, everything | `liquid-glass` with `data-glass-scope="everything"` | Little text over a wallpaper or images: a player, a control panel, a personal home. Not under long text or table cells |
| One glass piece | `glass-surface` on live content, `glass-scene` for a first view | The rest is solid and one object deserves it, such as the caption over a photo |

Glass bends light on live content only in Chromium. Safari and Firefox show blur and a bright edge, so the page must look right that way too. `glass-scene` bends in every browser with WebGL2. Never put glass on glass, and check text at 4.5:1 on your own images. Reduced transparency turns surfaces solid by itself.

**Mode** is `light`, `dark` or `both`. Recommend `both`, following the system with a switch: `theme-toggle` comes with the base. Choose one only when the brief gives the reason, such as a delivery app read in full sun or a media wall in a dark room. With `both`, every design and every check shows both.

**Depth** is `flat`, `layered` or `3D`, for each area. Recommend `3D` when turning, entering or lighting something tells what a photo cannot, `layered` when near and far help, `flat` when people read, compare or fill in and the object decides nothing there. When its shape, finish or parts decide the purchase, or a place's layout, slope or distance matters, a 3D scene is on the board, at least as the alternative. Only a `quiet` tool can go without. [scenes.md](scenes.md) has the patterns and the limits. A refusal gets its reason too: "Flat: the baker reads this list with floury hands at five in the morning."

## 5. Propose directions that differ in structure

For a new project write two or three. Show them as versions the user can switch in one [preview](preview.md), the recommended one first. Two palettes on the same layout are one direction. Each one fits in this form:

```
Name        two or three words
Idea        one sentence that links it to the subject
Character   the motion character sentence, and what this product never does
Family      the gesture shared by the mark, loader, success mark, page change, empty state and app icon
Layout      a small ASCII sketch of the main view
Type        families, the size contrast, how numbers look
Color       4 to 6 roles with values, and where color is not used
Level       `quiet`, `alive` or `showpiece` for each area, and why
Material    solid, or which glass and where, and why
Mode        `light`, `dark` or `both`, and why
Depth       `flat`, `layered` or `3D` for each area, and why
Scenes      each with its sentence, technique and weight. Or none, and why
Motion      one line per key moment: what moves, with which piece. Then what never moves
Signature   the one element people will remember
Risk        what could go wrong with it
```

Recommend one and say why it fits the brief better. Make one of them braver than the user probably expects.

## 6. The signature

One element that would make no sense in another product. It should carry information, not decorate:

- a tide app where the page background is the current water level
- a payroll page where the month is a ruler and payday is the mark everything aligns to
- a train app where the line of the journey is also the navigation

The signature may be a scene, when you can write the sentence of what the visitor understands because of it. The tide in the background is one: it needs a drawn water line and the tide table, not 3D.

Spend the most boldness there. Everything else supports it at the level you chose: one signature does not replace the motion the level asks for. If it needs new code, write it. The library covers the rest so that time goes here.

## 7. Make Fenix belong to the product

With the default blue, gray, radius, Geist and springs, every product built with Fenix looks like the Fenix site. For a new project change at least three of these on purpose, and write each one with its reason from the subject. A typeface or a radius you would also pick for a different product is a habit, not a choice. In a test, two unrelated products came out with the same typeface and the same 2 px radius.

- **Primary and grays.** Install `palette` and generate the full light and dark scales from one color:

  ```bash
  node --input-type=module -e 'const p=await import(process.cwd()+"/lib/palette.ts");console.log(p.buildThemeCss({primary:p.hexToOklch("#7a4a1e"),neutral:"warm",radius:0.5,font:"geist"}))'
  ```

  `neutral` is `cool`, `neutral`, `warm` or `tinted`. `radius` is in rem. `font` is `geist`, `system`, `rounded` or `serif`. Paste the result after the Fenix import in the global CSS. It needs Node 22.18 or newer. With `src/`, the path is `/src/lib/palette.ts`. If the command cannot run, apply the lightness and chroma steps written in `palette.ts` and check the contrast of text, muted text and primary buttons in both modes.
- **Typeface.** Load one with `next/font` that fits the subject and set `--fenix-font-sans` on `:root, body`.
- **Radius.** Near zero for precision, large for softness. Not the middle by habit.
- **Density.** From the frequency in the brief.
- **Surface.** The material from section 4.
- **Motion.** The character from section 1, as [identity.md](identity.md) sets it. New spring numbers alone do not count.

## 8. Test before building

- **Name test.** Put a competitor's name on it. If nothing feels wrong, return to step 1.
- **Squint test.** Blur it in your mind. One thing should still stand out, and it should be the first answer from the brief.
- **Gray test.** Remove the color. If the hierarchy falls apart, fix size, weight and space first.
- **Remove one.** Take away the least useful element. Usually the page gets better.
- **Budget test.** Count the motion moments on each main screen against its level. Too few is a defect, the same as too many.
