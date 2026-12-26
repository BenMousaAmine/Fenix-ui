---
name: fenix-design
description: Design and build web interfaces with the Fenix UI library the way a senior product designer works. Reason about the person and the task first, propose a distinctive look, the way the product moves (animated logo and loader, 3D scenes where they serve), material and light or dark modes second, pick components third, then build with React and Next.js performance, feedback and state rules applied. Use whenever a page, screen, section, form, dashboard, flow or component is created, redesigned or reviewed in a React or Next.js project, including one-line requests such as "make the bookings page" that mention none of this.
---

# Fenix Design

The order is fixed: **think, direct, choose, build, check**. Do not pick components before the brief: a page that starts from them ends up looking like a list of components. The direction, though, must know what the library can do, so step 2 reads part of the catalog as material.

The person using this skill should not have to ask for performance, small functions, toasts, confirmations, loading states, type and spacing details, motion or clear wording. They are part of every result.

Instructions from the user and the project's own CLAUDE.md win over everything here.

## Size the job first

| Job | What to do |
|---|---|
| Small change: a fix, a label, one more field | Follow `rules/fenix.md` and the existing `DESIGN.md`. Skip steps 1 to 3. |
| New screen, `DESIGN.md` exists | Step 1 in short form, then only the layout, signature and motion of this screen in step 2, with research only when the pattern is new to the project. Ask nothing that `DESIGN.md` already answers. Then steps 3 to 5. |
| New project or full redesign | Every step, in this order: business and brief, the sentence of the motion character, research with the look pass, key moments, library pass, the character's six lines with the mark and its family, the look with depth and scenes, choices board with the motion map, the user's answer, `DESIGN.md`, full design with the motion map, critique with filmstrips, rounds until the user says yes, plan, code. Ask the questions once, on the board, then save the answers. |

## Setup, once per project

1. Read `DESIGN.md` at the project root if it exists.
2. If `.claude/rules/fenix.md` is missing, copy [rules/fenix.md](rules/fenix.md) there and tell the user in one line. It keeps the rules active in sessions where this skill does not load. If writing there is not allowed, do not retry: continue with the rules from this skill and mention the missing copy in the report.
3. Check which Fenix pieces are already in the project (`components/ui`, `components/blocks`, `components/effects`).
4. If `components.json` has no `@fenix-ui` registry, connect it once with `npx shadcn@latest registry add "@fenix-ui=https://raw.githubusercontent.com/BenMousaAmine/Fenix-ui/main/public/r/{name}.json"`. Without `styles/fenix`, add the base first with `npx shadcn@latest add @fenix-ui/base`, then set up the theme in `globals.css` and the layout as in [Get started](https://github.com/BenMousaAmine/Fenix-ui#get-started). The library needs Next.js 16, React 19, Tailwind CSS 4 and TypeScript: if the project differs, tell the user before installing.
5. Add every piece with `npx shadcn@latest add @fenix-ui/<name>`, using the names in the catalog. When a file already exists, such as a shadcn `button.tsx`, the command stops and needs `--overwrite`, which replaces that file: ask before using it.
6. Look for the product's logo in the project. If there is none, ask for it once, on the choices board and never before it, and use a marked stand-in until it comes.
7. Install three.js and React Three Fiber only for a scene decided in `DESIGN.md`.

## 1. Think

Read [references/ux.md](references/ux.md). For a new project or redesign, start with its business lines: how the business works decides which screens matter. Then write the brief: person, moment, job, first answer, worst mistake, pattern. Five or six lines.

The same file describes the **key moments**, the three to five that decide how the product feels: the first open, the core action, success, the important wait, coming back. For a new project or redesign, write them after the research in step 2.

For a redesign, also list what the product does today, as that file explains, and take pictures of its main screens if it can run: the critique compares the new ones with them. A function missing from the new design is a defect, even when the design looks better.

## 2. Direct

Read [references/direction.md](references/direction.md). For a new product, a redesign, or a pattern not yet built in this project, also read [references/research.md](references/research.md) and look at how existing products solve the job, after collecting from the subject's world and before naming the defaults. Do the same when the user says "like X" or sends a screenshot. Skip it for small changes and when `DESIGN.md` already decides.

For a new project or redesign, do the **library pass** once the key moments are written: read [effects](catalog/effects.md), [foundations](catalog/foundations.md), [loaders](catalog/loaders.md) and this product's category in [blocks](catalog/blocks.md). For each key moment name one to three candidate pieces and why, and list what must be built new. Then read:

- [references/identity.md](references/identity.md): always for a new project or redesign, and before touching the logo, a loader, a success mark or the page change. It holds the **motion character**, the mark and its family.
- [references/scenes.md](references/scenes.md): before deciding depth, and before proposing, refusing or building a scene, such as 3D, a shader, a drawing or a scroll sequence.

Every direction carries these decisions, each with a one-line reason from the brief or the research:

| Decision | Values |
|---|---|
| Motion character | One sentence and six lines: how this product moves, and what it never does |
| Structure | The layout of the main view, and what it bets on |
| Expression level, for each area | `quiet` for tools used all day, `alive` for personal and consumer apps and the calmer parts of a tool, `showpiece` for sites that sell |
| Material | `solid`, or Liquid Glass and where it goes |
| Depth, for each area | `flat`, `layered` or `3D`, with the sentence of each scene |
| Mode | `light`, `dark` or `both`. Recommend `both` unless the brief gives a reason for one |

State all of them every time, also when the answer is "no glass", "no 3D" or "light only". A silent no looks like it was never considered. [references/choices.md](references/choices.md) says how to recommend each one.

- New project or redesign: the first thing the user sees is the **choices board**, a small working preview with every decision laid out. [references/choices.md](references/choices.md) says what it decides, [references/preview.md](references/preview.md) how to build and deliver it. It shows the direction you recommend, one or two others as switchable versions of the same piece, and the alternative to each choice live, with motion that can be played. Wait for the answer, then write `DESIGN.md` with [references/design-file.md](references/design-file.md) and follow the steps after the answer in `preview.md`, up to the plan for the code.
- The user asks for more alternatives: add them as versions on the same board, different in structure, not only in color.
- The user asked not to be interrupted, or nobody can answer: make the same decisions without the board and build the recommended direction. Write level, motion character, the mark and its family, depth, material and mode with their reasons under `## Expression` in `DESIGN.md`, before building. In the report say which direction it is and why, then the same decisions, each with the alternative the user can ask for, and ask for the logo if it is a stand-in. If the critique then finds a refusal by habit, build that alternative as a second version of the one screen it changes and report both.
- `DESIGN.md` exists: stay inside it and decide only this screen's layout, where the signature appears and what moves at the level of its area. If `## Expression` is missing or incomplete, derive what is missing from the brief and what the product does today, add it and tell the user.

## 3. Choose

Start from the candidates of the library pass, if there was one. Open only the catalog file you need:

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
- [references/motion.md](references/motion.md): before adding or changing any animation, transition or gesture. The character in `DESIGN.md` decides how it moves.
- [references/writing.md](references/writing.md): before writing or changing any text people see.

### Splitting the work among agents

When several agents build, each one knows only what it receives. In one real redesign the builders got the rules, feedback and writing files and nothing else, and every screen came back static.

- **Every builder receives** the brief, `DESIGN.md`, the key moments, [direction](references/direction.md), [motion](references/motion.md), [identity](references/identity.md), [scenes](references/scenes.md), [craft](references/craft.md), the [effects catalog](catalog/effects.md), the family sheet and the shared kit, on top of the rules, feedback and writing files. The kit is the tokens, frame and components all screens share. Build the kit and the family first.
- **Name the job.** Say which screens are theirs, at which expression level, and which key moments they carry.
- **One agent that built nothing does the critique** in step 5, on all the screens together. It starts from the pictures, the filmstrips and the brief, before anyone tells it the reasons.

## 5. Check

Run the project's typecheck. Then read [references/check.md](references/check.md) and try the screen with its passes: the worst real data, every state, every width from 320 to 1920 px, a phone, and nothing that jumps. Look in the mode that was decided, and in light and dark when it is `both`. For a small change, do only the passes it can affect. Remove the temporary route before finishing.

Then use it. Follow every flow to its end, with real clicks, drags and keys, including cancel, undo and the way back. A screenshot does not show a button that does nothing, or a message that covers what the person is looking at. Without a browser tool, drive a headless one from a script. Say which flows, states and widths you did not try.

For anything larger than a small change, continue with [references/critique.md](references/critique.md): look at pictures of every main screen, watch the motion as filmstrips, and fix what is mediocre. On a new project or redesign it runs on the full design before the user sees it, and again on the built screens.

Then answer each question the change can affect and fix every "no":

1. Can the person get the first answer from the brief without scrolling or clicking?
2. Rename the product to a competitor's. Does something now feel wrong? If nothing does, the direction is generic.
3. Does every action follow the table in `rules/fenix.md`: confirmed, undoable or announced?
4. Do loading, empty, filtered-empty and error states exist, and can you reach each one?
5. Follow the imports of each `"use client"` file. Is everything they pull into the browser really needed there?
6. Does every function and component do one thing?
7. Does it work with the keyboard alone and with reduced motion?
8. If research was done: measure each win it promised against the best number recorded. Is every one on the screen?
9. Does every main screen meet the budget of its level, neither under nor over, and are all the decisions of step 2 stated with a reason and visible, in light and dark when the mode is `both`?
10. Was every key moment, family member and scene watched as a filmstrip, in the motion character, and does each have its reason?
11. Does the product pass the yardstick in `critique.md` for its kind?

## Report

Say what the page helps the person do, the one design decision worth knowing, and anything that is still fake, such as sample data or an action without a backend. For a new project, a redesign or a new screen, add the level, motion character, depth, material and mode, each with its reason in a few words, what is a stand-in, what the critique changed, and what is still weaker than the best product compared. Do not narrate the steps.

If the user corrected something during the task, propose the rules worth keeping, as "Learning from corrections" in [references/design-file.md](references/design-file.md) explains, and write only the ones they approve.
