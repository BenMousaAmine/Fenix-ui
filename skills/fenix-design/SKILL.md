---
name: fenix-design
description: Design and build web interfaces with the Fenix UI library the way a senior product designer works. Reason about the person and the task first, choose a distinctive visual direction second, pick components third, then build with React and Next.js performance, feedback and state rules applied. Use whenever a page, screen, section, form, dashboard, flow or component is created, redesigned or reviewed in a React or Next.js project, including one-line requests such as "make the bookings page" that mention none of this.
---

# Fenix Design

The order is fixed: **think, direct, choose, build, check**. Do not open the catalog before step 3. A page that starts from components ends up looking like a list of components.

The person using this skill should not have to ask for performance, small functions, toasts, confirmations, loading states, type and spacing details, motion or clear wording. They are part of every result.

Instructions from the user and the project's own CLAUDE.md win over everything here.

## Size the job first

| Job | What to do |
|---|---|
| Small change: a fix, a label, one more field | Follow `rules/fenix.md` and the existing `DESIGN.md`. Skip steps 1 to 3. |
| New screen, `DESIGN.md` exists | Step 1 in short form, then only the layout and signature parts of step 2, with research only when the pattern is new to the project. Ask nothing that `DESIGN.md` already answers. |
| New project or full redesign | Every step, starting with the preview in step 2. Ask the questions once, then save the answers. |

## Setup, once per project

1. Read `DESIGN.md` at the project root if it exists.
2. If `.claude/rules/fenix.md` is missing, copy [rules/fenix.md](rules/fenix.md) there and tell the user in one line. It keeps the rules active in sessions where this skill does not load. If writing there is not allowed, do not retry: continue with the rules from this skill and mention the missing copy in the report.
3. Check which Fenix pieces are already in the project (`components/ui`, `components/blocks`, `components/effects`).
4. If `components.json` has no `@fenix-ui` registry, connect it once with `npx shadcn@latest registry add "@fenix-ui=https://raw.githubusercontent.com/BenMousaAmine/Fenix-ui/main/public/r/{name}.json"`. Without `styles/fenix`, add the base first with `npx shadcn@latest add @fenix-ui/base`, then set up the theme in `globals.css` and the layout as in [Get started](https://github.com/BenMousaAmine/Fenix-ui#get-started). The library needs Next.js 16, React 19, Tailwind CSS 4 and TypeScript: if the project differs, tell the user before installing.
5. Add every piece with `npx shadcn@latest add @fenix-ui/<name>`, using the names in the catalog. When a file already exists, such as the `utils.ts` from shadcn init or a shadcn `button.tsx`, the command stops and needs `--overwrite`, which replaces that file: ask before using it.

## 1. Think

Read [references/ux.md](references/ux.md). Write the brief it describes: person, moment, job, first answer, worst mistake, pattern. Five or six lines.

For a redesign, also list what the product does today, as that file explains. A function missing from the new design is a defect, even when the design looks better.

## 2. Direct

Read [references/direction.md](references/direction.md). For a new product, a redesign, or a pattern not yet built in this project, also read [references/research.md](references/research.md) and look at how existing products solve the job, after collecting from the subject's world and before naming the defaults. Do the same when the user says "like X" or sends a screenshot. Skip it for small changes and when `DESIGN.md` already decides.

- New project or redesign: follow [references/preview.md](references/preview.md). First a small working preview: the direction you recommend, one or two others as switchable versions of the same piece, the Fenix pieces they use and the choices the user can change. Wait for the answer, then write `DESIGN.md` with [references/design-file.md](references/design-file.md) and follow the six steps after the answer, up to the plan for the code.
- The user asks for more alternatives: add them as versions in the same preview, different in structure, not only in color.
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

Read each file when its moment comes:

- [rules/fenix.md](rules/fenix.md): always.
- [references/code.md](references/code.md): before a page or anything that loads or changes data.
- [references/feedback.md](references/feedback.md): before an action or a waiting state.
- [references/craft.md](references/craft.md): before writing the markup of a new screen or restyling one. Go through its last table before showing the result.
- [references/motion.md](references/motion.md): before adding or changing any animation, transition or gesture.
- [references/writing.md](references/writing.md): before writing or changing any text people see.

## 5. Check

Run the project's typecheck. Then read [references/check.md](references/check.md) and try the screen with its passes: the worst real data, every state, every width from 320 to 1920 px, a phone, and nothing that jumps. Look in light and dark. For a small change, do only the passes it can affect. Remove the temporary route before finishing.

Then use it. Follow every flow to its end, with real clicks, drags and keys, including cancel, undo and the way back. A screenshot does not show a button that does nothing, or a message that covers what the person is looking at. Without a browser tool, drive a headless one from a script. Say which flows, states and widths you did not try.

Then answer each question and fix every "no":

1. Can the person get the first answer from the brief without scrolling or clicking?
2. Rename the product to a competitor's. Does something now feel wrong? If nothing does, the direction is generic.
3. Does every action follow the table in `rules/fenix.md`: confirmed, undoable or announced?
4. Do loading, empty, filtered-empty and error states exist, and can you reach each one?
5. Follow the imports of each `"use client"` file. Is everything they pull into the browser really needed there?
6. Does every function and component do one thing?
7. Does it work with the keyboard alone and with reduced motion, and does everything that moves have a reason from [references/motion.md](references/motion.md)?
8. If research was done: measure each win it promised against the best number recorded. Is every one on the screen?

## Report

Say what the page helps the person do, the one design decision worth knowing, and anything that is still fake, such as sample data or an action without a backend. Do not narrate the steps.

If the user corrected something during the task, propose the rules worth keeping, as "Learning from corrections" in [references/design-file.md](references/design-file.md) explains, and write only the ones they approve.
