---
name: fenix-design
description: Design and build web interfaces with the Fenix UI library the way a senior product designer works. Reason about the person and the task first, choose a distinctive visual direction second, pick components third, then build with React and Next.js performance, feedback and state rules applied. Use whenever a page, screen, section, form, dashboard, flow or component is created, redesigned or reviewed in a React or Next.js project, including one-line requests such as "make the bookings page" that mention none of this.
---

# Fenix Design

The order is fixed: **think, direct, choose, build, check**. Do not open the catalog before step 3. A page that starts from components ends up looking like a list of components.

The person using this skill should not have to ask for performance, small functions, toasts, confirmations or loading states. They are part of every result.

Instructions from the user and the project's own CLAUDE.md win over everything here.

## Size the job first

| Job | What to do |
|---|---|
| Small change: a fix, a label, one more field | Follow `rules/fenix.md` and the existing `DESIGN.md`. Skip steps 1 to 3. |
| New screen, `DESIGN.md` exists | Step 1 in short form, then only the layout and signature parts of step 2. Ask nothing that `DESIGN.md` already answers. |
| New project or full redesign | Every step, starting with the preview in step 2. Ask the questions once, then save the answers. |

## Setup, once per project

1. Read `DESIGN.md` at the project root if it exists.
2. If `.claude/rules/fenix.md` is missing, copy [rules/fenix.md](rules/fenix.md) there and tell the user in one line. It keeps the rules active in sessions where this skill does not load. If writing there is not allowed, do not retry: continue with the rules from this skill and mention the missing copy in the report.
3. Check which Fenix pieces are already in the project (`components/ui`, `components/blocks`, `components/effects`).

## 1. Think

Read [references/ux.md](references/ux.md). Write the brief it describes: person, moment, job, first answer, worst mistake, pattern. Five or six lines.

For a redesign, also list what the product does today, as that file explains. A function missing from the new design is a defect, even when the design looks better.

## 2. Direct

Read [references/direction.md](references/direction.md).

- New project or redesign: follow [references/preview.md](references/preview.md). First a small working preview of the direction you recommend, with the Fenix pieces it uses and the choices the user can change. Wait for the answer, then write `DESIGN.md` with [references/design-file.md](references/design-file.md) and follow the six steps after the answer, up to the plan for the code.
- The user asks for alternatives: present 2 or 3 directions that differ in structure, not only in color, and recommend one.
- The user asked not to be interrupted, or nobody can answer: choose the recommended one, build it, and say in one line which direction it is and why.
- `DESIGN.md` exists: stay inside it and decide only this screen's layout and where the signature appears.

## 3. Choose

Open only the catalog file you need:

- [catalog/components.md](catalog/components.md): single controls and data display
- [catalog/blocks.md](catalog/blocks.md): sections and whole features, by product category
- [catalog/effects.md](catalog/effects.md): motion, backgrounds, text and pointer effects
- [catalog/loaders.md](catalog/loaders.md): loaders by kind of product
- [catalog/foundations.md](catalog/foundations.md): base, theming, glass, hooks, full templates

Reuse in this order: a piece already in the project, a Fenix piece, a native element, new code. A block is a starting point: cut what the brief does not need and rearrange it to fit the layout from step 2. Before using a piece, open its file and read its props. Do not guess them. A button in a block appears only when you pass its `on…` prop, so connect the ones the brief needs and leave out the rest.

## 4. Build

Follow [rules/fenix.md](rules/fenix.md). Read [references/code.md](references/code.md) before writing a page or anything that loads or changes data, and [references/feedback.md](references/feedback.md) before writing an action or a waiting state.

## 5. Check

Run the project's typecheck. If the page can be opened in a browser, look at it at 390 px and at desktop width, in light and dark.

Then use it. Follow every flow to its end, with real clicks, drags and keys, including cancel, undo and the way back. A screenshot does not show a button that does nothing, or a message that covers what the person is looking at. Without a browser tool, drive a headless one from a script. Say which flows you did not try.

Then answer each question and fix every "no":

1. Can the person get the first answer from the brief without scrolling or clicking?
2. Rename the product to a competitor's. Does something now feel wrong? If nothing does, the direction is generic.
3. Does every action follow the table in `rules/fenix.md`: confirmed, undoable or announced?
4. Do loading, empty, filtered-empty and error states exist, and can you reach each one?
5. Follow the imports of each `"use client"` file. Is everything they pull into the browser really needed there?
6. Does every function and component do one thing?
7. Does it work with the keyboard alone and with reduced motion?

## Report

Say what the page helps the person do, the one design decision worth knowing, and anything that is still fake, such as sample data or an action without a backend. Do not narrate the steps.
