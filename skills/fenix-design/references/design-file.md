# DESIGN.md: decisions that stay

Save the chosen direction at the project root as `DESIGN.md`, so no session asks the same question twice. The format follows the open DESIGN.md specification (alpha), so other tools can read it too. The last three sections are Fenix additions: the specification allows unknown headings.

Write only what was decided. Keep the sections in this order and leave out the empty ones.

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
What each color means, and where color is not used.

## Typography
Families, scale, how numbers and dates are set.

## Layout
The main pattern, density, widths, what changes on a phone.

## Elevation & Depth
The one way surfaces are separated.

## Shapes
Radius and how nested corners relate.

## Motion & Micro-interaction
Which Fenix springs are used for what, and what never moves.

## Voice & Content Strategy
Language, tone, words to use and to avoid.

## Components
Patterns used at least twice, with the piece and the props.

## Do's and Don'ts
Short rules specific to this product.

## People and Jobs
The briefs from the thinking step, one per main screen.

## Feedback
Which actions are confirmed, which can be undone, where toasts appear.

## Loading
The loader idea for this product and when it appears.
```

## Keeping it true

- Read it before every new screen. Change it when the user changes a decision, in the same turn.
- Add a component pattern the second time it appears, not the first.
- Do not replace a decision the user made without asking.
- If the code and the file disagree, say so and ask which one is right.
