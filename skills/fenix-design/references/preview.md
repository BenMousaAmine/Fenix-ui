# Preview: agree on the look before designing the product

For a redesign or a new product, the first thing the user sees is a small working preview, not the whole design. It settles the look in one round. The full design starts only after the user has answered.

## What it contains

1. **One real piece of one screen.** Take the screen people use most and build the part that shows the direction best. Use the product's own content: its images, names, numbers and videos. Never lorem ipsum, never a drawing of the interface.
2. **The look, laid out.** Color roles with what each one means, the type scale with real sentences, buttons in every state, a field, the statuses.
3. **The pieces.** Every Fenix component on the screen, where it is used, and what could take its place. List apart what Fenix does not have and must be built. Let the user light up a piece on the screen from its name.
4. **The choices.** Four to six settings that change the piece live: accent, light or dark, typeface, corners, density, and one that swaps a component. Start from your recommendation. Keep them in view while the piece is in view.
5. **The answer.** A field for anything else, and one button that copies the choice as a sentence to paste back.

## How to build it

- Mount the real Fenix components. A hand-drawn imitation says nothing about the library and looks generic.
- Build it outside the user's project and deliver it as an artifact when the session can create one. Otherwise ask where it should go.
- The piece must work where it matters: the video plays, the list selects, the timeline moves. Say on the page which controls only show the look.
- The piece, with its choices, fits one desktop window without scrolling. Check it at 390 px too.
- If you test the choices in the user's browser, put them back as they were. A saved test looks like the user's decision.

## After the answer

1. Repeat the choice in one line and write `DESIGN.md`.
2. Design every screen in scope with that look, in a second artifact that can be clicked through. The preview fixed the surface. Structure, signature and flow are still the designer's work, so return to [direction.md](direction.md) and do not just repeat the preview's layout.
3. Answer the hard moments in [ux.md](ux.md) and go through the list of today's functions.
4. Use the whole design as step 5 of the skill describes, and fix what breaks. Then show it, and say what is simulated.
5. When the user accepts it, ask where to keep the design's sources. A temporary folder does not survive.
6. Write the plan for the code. Each step leaves the product working and shows something new. Put first what only changes the interface. Mark what needs new data or new server work, the risks, and whether the project can go back, for example with git. Change the project's code only after a yes to the plan.
