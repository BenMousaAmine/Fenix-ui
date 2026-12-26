# Choices: what the board decides

The choices board is the first artifact the user sees for a new product or a redesign. It is the working piece of [preview.md](preview.md) with every design decision laid out beside it. The user reacts to a recommendation. They do not fill in a form.

Every axis has four parts:

```
Recommended   the value the piece opens with
Because       one line that points to the brief, the business, a key moment or the research
Instead       the best alternative, switched on in the piece with one control
Turn down     when the answer is no: why, and the switch to see it anyway
```

"It looks modern" is not a reason. If the reason would fit any product, look at the brief again. Expression level, motion character, depth, material and mode are on every board, also when the answer is no: a silent no looks like nobody thought about it.

## Structure

The versions, one to three, each with its name and its bet. The recommendation comes from the pattern in the brief and from the first answer. The alternative is another version, never the same layout in another color.

## Expression level

`quiet`, `alive` or `showpiece`, with the budgets in [direction.md](direction.md). Recommend from how often the person opens it: all day is `quiet`, a few times a week is `alive`, a page that has to sell is `showpiece`. Give each area its own level when they differ.

- The control changes which things move and which Fenix pieces are mounted, not only how long they take. If two levels look the same after ten seconds of use, it is not finished.
- The level one step above is always there to try. From `showpiece`, show `alive`.
- "Quiet. Mechanics open it forty times a day. Try Alive: the last bike of the day pulls the shutter down."

## Motion character

How this product moves, from [identity.md](identity.md): the sentence, then the six lines, `Enters`, `Directions`, `Overshoot`, `Order`, `Speed`, `Never`. The alternative is a second character from the same subject, with its own sentence. It changes entrances, directions and bans in the piece. If only the speed differs, nobody will feel it.

Each key moment has a "Play" control, so both characters can be compared without redoing the task. Play changes nothing the user chose.

## The mark and its family

The logo found in the project or supplied by the user, or the product's name set in its typeface and marked "stand-in, waits for your logo". Never a symbol you drew, presented as the brand.

- The mark, the loader, the success mark and the page change play on the board, side by side, each from its own "Play". Name the part or gesture they share. A member the level refuses is listed with its reason.
- Ask here, once, for what is missing: "Send the logo as an SVG file. With a PNG I can only uncover it, scale it or fade it".
- The alternative is another gesture for the family, never a change to a supplied logo.

## Depth

`flat`, `layered` or `3D`. Recommend `3D` when a scene has a sentence: what the visitor understands because of it. When the product matches Object or Place in [scenes.md](scenes.md), a 3D scene is on the board, recommended or as the alternative, unless the area is a `quiet` tool.

- The value one step above is always there to try, built and playing: `layered` above `flat`, `3D` above `layered`. From `3D`, show `layered`. If you recommend `flat` for a product that matches Object or Place, the switch goes to `3D`. On a `quiet` tool it stops at `layered`.
- The alternative can be a light version, and says so. With no model yet, it uses a marked stand-in.
- Beside the scene, while it plays: its sentence, the weight of code and assets on a phone, and who supplies the model or the photos.
- A refusal names what is specific to this product. "It reads better flat" would fit any.
- "No 3D. The parts table is read all day, and a brake that turns tells the mechanic nothing."

## Material

The options in [direction.md](direction.md): solid, and then say lines, tone or shadow; glass on bars, menus and controls; glass everywhere; one glass piece. Recommend from what passes under the surface and how much text sits on it. When images or other rich content scroll under the bars, glass on bars, menus and controls is the default, and a refusal needs a reason only this product has.

- Recommend solid, and the switch shows glass on bars, menus and controls. Recommend glass, and it shows solid.
- Write beside the control what the browser does: Chromium bends the light, Safari and Firefox show a blur.
- "Glass: no. Only rows of part numbers pass under the bar, and a digit showing through could be read as part of the total. Switch it on to see."

## Mode

`light`, `dark` or `both`. Recommend `both`, following the system with a switch, unless the brief gives a reason for one. The control shows light and dark whatever you recommend. "Light only. The van drivers read it outdoors at noon. Dark is here to compare."

## Color, type, corners, density

- **Color.** The accent, the object of the subject's world it comes from, the grays, and where color is not used. The alternative comes from the same world. If the accent sits close to a status color, [craft.md](craft.md) says what to do.
- **Type.** One family or two, and why they fit the subject, seen in a real title, a row and a price. The alternative has another character, not a near twin.
- **Corners** come from the objects of the trade: near zero for precision, large for softness. The alternative is clearly different, not 2 px away.
- **Density** comes from the frequency in the brief, said as a number: "9 repairs visible at 1440 × 900". The alternative shows one step looser or tighter with its own number.

## Imagery

Photos, illustration, drawn objects or none. Raise it every time: it changes the layout, the cost and who has work to do.

- **Photos** when people choose with their eyes. **Illustration** when the thing cannot be photographed. **Drawn objects** when the object carries data, such as a tank filled to its level. **None** when nothing is chosen by looking.
- Say who supplies them, how many and in what shape: "24 photos of loaves from above, taken by the shop".
- Until then use a stand-in, marked on the board: `media-placeholder` for landscapes, `product-art` for a few kinds of goods. Never let a drawing pass as the final answer when the recommendation is photos.

## Signature

The one element people will remember, from [direction.md](direction.md), and the information it carries. It works in the piece and has its own "Play" if it moves. It has no switch, because without it the direction is another one. Say what it costs if it must be built new.

## Assumptions to confirm

The three at most collected in [ux.md](ux.md). Each shows the answer you used, as a control when the piece can show both: "Payment: at the counter / online". Otherwise a short question with two answers to click. A question left open blocks nothing.

## The motion map

A switch, "Show motion", on the board and on every screen of the full design. It shows where the product moves, where it has 3D, and where you refused them.

- **A mark on every animated spot**, with a label: what moves, why, and what it is made with (Fenix piece, Motion, CSS, three.js). "The total rolls, so the price is seen to change. `number-ticker`".
- **Four kinds, told apart** by shape or word, not only by color: state change, key moment, family member, scene.
- **Played from the mark.** A click plays that one animation, on the real screen. With reduced motion on, it shows the reduced version and says so.
- **The count against the budget**, for each screen: "Alive: 3 motion moments, the level asks for at least 1. No scene".
- **The refusals**, on the spot where someone could expect motion: "No 3D here: a parts table read all day".

The map covers no control and moves nothing on the page. With the switch off, no trace of it stays.

## How the answer comes back

One button copies a sentence with the version, the level, the character, the mark, the depth, the material, the mode, whatever else the user changed and the assumptions: "Bench order, alive, moves like the lift, stand-in mark until the SVG comes, flat, solid with lines, light and dark, small corners. Two lifts: yes". An axis the user did not touch keeps the recommendation.

When nobody can answer, take the recommendations and report them as [SKILL.md](../SKILL.md) says, with the assumptions.

## An example

The bakery of [ux.md](ux.md), where people reserve bread from their phone:

```
Structure    Out of the oven, by baking time. Instead: The counter, by kind of bread
Level        alive for customers, they come twice a week. quiet for the baker's list. Try showpiece
Character    it moves like a tray going into the rack: straight in, a firm stop, no bounce. Never up
             Instead: like dough, it grows in place, slowly, and swells a little at the end
Mark         stand-in, the name in the product's typeface. We need the SVG of the logo
Family       the tray that fills: loader, success, page change, empty shelf. Play each
Depth        layered: the loaves pass under the shelf's edge. No 3D: a loaf is chosen by its crust, seen from above
             Instead: 3D, a light version: the oven opens and shows which tray comes out next
Material     glass on bars, menus and controls: the photos of bread pass under the bar. Instead: solid, tone
Mode         both: people order in bed at night and in the street at noon
Color        rye crust brown, from the loaf. Instead: the blue of the flour sacks. None on prices
Type         a soft wide sans, like the lettering on the van. Instead: a narrow one, like the receipt
Corners      large, no loaf has a sharp edge. Instead: near zero, like the paper ticket
Density      4 loaves visible at 390 × 844. Instead: 6, with smaller photos
Imagery      photos from above, 24, taken by the shop. Stand-ins until then
Signature    the next batch fills up as it bakes, and opens for orders when it is out. Play
To confirm   paid at the counter, not online. One shop, not three
```
