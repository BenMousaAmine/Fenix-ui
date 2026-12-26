# Preview: agree on the look before designing the product

For a redesign or a new product, the first thing the user sees is the choices board: a small working preview with every design decision beside it, not the whole design. It settles the look in one round. The full design starts only after the user has answered. [choices.md](choices.md) says what the board decides and how to recommend. This file says how to build it, how to deliver it and what follows.

## What it contains

1. **One real piece of one screen.** Take the screen people use most and build the part that shows the direction best, with at least one key moment in it that can be played. Use the product's own content: its images, names, numbers and videos. An image that is still missing gets a stand-in, marked as one. Never lorem ipsum, never a drawing of the interface.
2. **The look, laid out.** Color roles with what each one means, the type scale with real sentences, buttons in every state, a field, the statuses.
3. **The pieces.** Every Fenix component on the screen, where it is used, and what could take its place. With several versions, say which version uses it. List apart what Fenix does not have and must be built. Let the user light up a piece on the screen from its name.
4. **The board.** Every axis of [choices.md](choices.md), each with the recommendation, the reason and an alternative that changes the piece live. Start from your recommendation. The controls stay in view with the piece: version, expression level, motion character, depth, material and mode first, the others after them, and the "Show motion" switch of the motion map always in reach. The reasons can sit under the piece. At most three assumptions to confirm close the board.
5. **The answer.** A field for anything else, and one button that copies the choice as a sentence to paste back. The sentence names the version, or the mix if there is one, and always the level, the character, the mark, the depth, the material and the mode, as [choices.md](choices.md) shows.

## Versions of the piece

Show the direction you recommend first, and one or two others from [direction.md](direction.md) in the same place. Only the piece changes. The rest of the preview exists once.

- **Different in structure.** For a bike workshop: "Bench order", one repair open and the queue beside it, against "Wall board", every bike in a column by the day it is due. The same layout in another color is a setting, not a version.
- **Same content, real pieces.** Every version shows the same repairs, names and prices, uses real Fenix components and works. Otherwise the user compares the content, or the finish.
- **A name and a bet.** Two or three words, and one line with what it bets on: "Bench order: the mechanic only needs the next job". Mark the recommended one.
- **One control, always in view.** A `segmented-control` above the other controls, and the keys 1, 2 and 3, written next to the names. The keys do nothing while the user types in a field. The change is immediate and keeps the selected item.
- **Parts can be mixed.** Each version brings its own typeface, density and motion character as starting values of the board, listed there under its name. So the user can look at A's layout with B's type. A choice the user has touched stays when the version changes.

Finish the recommended version first. If another one makes the preview late, reduce it or leave it out.

One version is enough when `DESIGN.md` exists, when the scope is small, or when the user has already chosen.

## How to build it

- Mount the real Fenix components. A hand-drawn imitation says nothing about the library and looks generic.
- Build it outside the user's project. When the session can publish an artifact, publish it and give the link. Otherwise save one local file that opens by itself in a browser and give its full path. The same goes for the full design.
- The level is one value at the top of the piece, and each part reads it to decide what it mounts and what moves. If the computer asks for reduced motion, the piece obeys. Say so beside the level control, or the user will think that nothing moves.
- A scene may be a lighter version of the final one, and the board says so beside it. It loads after the piece can be used, over a still picture that holds its place, so the board opens fast.
- Liquid Glass is switched on with attributes on the `html` element, so the whole board turns to glass with the piece. Set and remove them together with the control, and check the text of the board in both modes.
- The piece must work where it matters: the video plays, the list selects, the timeline moves. Say on the page which controls only show the look.
- The piece, with its controls, fits one desktop window without scrolling, in every version. If the controls do not fit, the panel that holds the less important ones scrolls, not the page. Check it at 390 px too.
- If you test the controls or the versions in the user's browser, put them back as they were. A saved test looks like the user's decision.

## After the answer

1. Repeat the choice in one line, with the version or the mix, the level, the character, the mark, the depth, the material and the mode, and write `DESIGN.md`. Correct the brief where an assumption was wrong. Delete the files of the rejected versions and the version control. One line in the Overview says what was rejected and why.
2. Design every screen in scope with that look, in a second artifact that can be clicked through. The preview fixed the surface. Structure, signature and flow are still the designer's work, so return to [direction.md](direction.md) and do not just repeat the preview's layout. Every key moment is there with its structure and motion, and every main screen meets the budget of its level. The mark and its family are complete, and the viewer has the same "Show motion" switch on every screen, refusals included. A full design that moves less than the preview is a defect. With mode `both`, every screen works in both.
3. Answer the hard moments in [ux.md](ux.md) and go through the list of today's functions.
4. Use the whole design as step 5 of the skill describes, with the passes that fit an artifact: worst data, states, widths and every flow. Fix what breaks. Then do the design-quality pass of [critique.md](critique.md), with screenshots and filmstrips, and fix what it finds. Only then show it, and say what is simulated.
5. Go through the rounds below until the user accepts it. Then ask where to keep the design's sources. A temporary folder does not survive.
6. Write the plan for the code. Each step leaves the product working and shows something new. Put first what only changes the interface. Mark what needs new data or new server work, the risks, and whether the project can go back, for example with git. Change the project's code only after a yes to the plan.

## Rounds of correction

The first full design is rarely the last one. For each answer from the user:

1. **Restate each correction as a change**, with what will be different on the screen: "The queue feels heavy" becomes "rows from 56 to 44 px, no line between them". If a comment could mean two opposite changes, show both in the artifact instead of asking in the abstract.
2. **Apply it in the same artifact, as a new version.** The link stays the same. Without artifacts, update the same file.
3. **Leave the rest alone.** Do not redesign what nobody questioned. If a correction breaks something accepted earlier, or goes against `DESIGN.md`, say so before changing it. If it touches a value used on many screens, change it on all of them.
4. **Say what changed**, one line for each correction, and what you did not do and why. Check the screens you touched again first.
5. **Keep the open points in view**: a short list in your answer with what is decided, what is waiting for the user and what is still a stand-in.

Repeat until the user says yes. Silence, or a comment on one detail, is not a yes to the rest. When a decision changes, `DESIGN.md` changes in the same turn. After the yes, go through "Learning from corrections" in [design-file.md](design-file.md).
