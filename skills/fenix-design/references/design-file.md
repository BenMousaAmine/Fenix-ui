# DESIGN.md: decisions that stay

Save the chosen direction at the project root as `DESIGN.md`, so no session asks the same question twice. The format follows the open DESIGN.md specification (alpha), so other tools can read it too. The last four sections are Fenix additions: the specification allows unknown headings.

Write only what was decided. Keep the sections in this order and leave out the empty ones. `Expression` is never empty: "no glass", "light only", "flat" and "no scenes" are decisions, and they need their reason too.

```markdown
---
name: Product name
description: One sentence with the idea of the direction
colors:
  primary: "#7a4a1e"
  background: "#fbfaf8"
  foreground: "#231d17"
typography:
  body:
    fontFamily: Family name
    fontSize: 15px
    lineHeight: 1.5
rounded:
  md: 8px
spacing:
  unit: 4px
---

## Overview
The idea, the signature and where it appears. The defaults that were refused.

## Colors
What each color means, and where color is not used. The dark values when the mode is `both`.

## Typography
Families, scale, how numbers and dates are set.

## Layout
The main pattern, density, widths, what changes on a phone.

## Elevation & Depth
How surfaces are separated, given the material in Expression.

## Shapes
Radius and how nested corners relate.

## Motion & Micro-interaction
Which Fenix springs are used for what at the level in Expression, the values changed from Fenix's defaults, the pieces edited to follow the character, and what never moves.

## Voice & Content Strategy
Language, tone, words to use and to avoid.

## Components
Patterns used at least twice, with the piece and the props.

## Do's and Don'ts
Short rules specific to this product.

## Expression
Level: `quiet`, `alive` or `showpiece` for each area, with the reason.
Material: solid, or which glass and where, with the reason.
Mode: `light`, `dark` or `both`, with the reason.
Depth: `flat`, `layered` or `3D`, with the reason.
Motion character: the sentence, then one line each for Enters, Directions, Overshoot, Order, Speed, Never.
Mark: the path of the supplied file, or "stand-in, waits for your logo".
Family, one line each: mark, loader, success mark, page change, empty state, app icon. A refused one with its reason.
Scenes, one line each: the sentence it makes people understand, the technique, the weight, the still for reduced motion.
Key moments, one line each: what the person must know or feel, what moves, the Fenix pieces.

## People and Jobs
The briefs from the thinking step, one per main screen.

## Feedback
Which actions are confirmed, which can be undone, where toasts appear.

## Loading
When the family's loader appears, and what the other waits show.
```

## Keeping it true

- Read it before every new screen. Change it when the user changes a decision, in the same turn.
- Add a component pattern the second time it appears, not the first.
- Do not replace a decision the user made without asking.
- If the code and the file disagree, say so and ask which one is right.

## Learning from corrections

A correction that stays in the conversation has to be made again next week. At the end of a task, read the conversation from the start and collect:

- what the user corrected in words
- the same nudge repeated, such as "tighter" and then "tighter still": note where it stopped, not the steps
- what they undid, refused, or changed by hand in a file
- an unusual choice they confirmed

Keep only what a new session would get wrong again on a different screen. Leave out bugs, and texts or data that belong to one page. Then write each one as a rule:

- **For the kind of thing, not the one instance.** With the exact value or token.
- **With the reason, in the user's words.** If they gave none, ask. Do not supply one.
- **Once.** If `DESIGN.md` already has the rule and it was broken, rewrite that line so it leaves no room, with an exact value or a "never". If the new correction contradicts it, show both and ask.
- **Checked by a tool when code can reveal it.** Propose a lint rule or a restricted token as well.

```
Said      "the rows still breathe too much, I need to see the whole morning"
Too small The appointments table has 36 px rows
Rule      Lists used all day have 36 px rows (`h-9`). "I need to see the whole morning"
```

Show the proposed rules and write only the approved ones, under "Do's and Don'ts". Never add a rule the user did not express, even a good one. With nothing to learn, say nothing.
