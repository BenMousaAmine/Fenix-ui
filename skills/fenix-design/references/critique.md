# Critique: find what is mediocre

[check.md](check.md) finds what is broken. A design can pass all of it and still be forgettable. This pass runs twice: on the full design before the user sees it, and on the built screens before the report. For one new screen, run it on that screen. Skip it for a small change. Fix what you find, then show the work.

## Take the pictures first

Judge images, not code. The code tells you what you meant, and you will see that instead of what is there.

- Every main screen at 1440 × 900, and at 390 px wide if it is used on a phone. With mode `both`, each one in light and in dark. Ordinary data, not the worst case from the checks.
- Use the session's browser tool, or a headless browser from a script. An artifact can be opened from its local file. Scroll to the end before a full-page picture, or sections that appear on scroll come out blank.
- Open each file and look at it. If no picture can be taken, say so in the report. Do not write a critique from the code as if you had looked.

## Watch the motion

A still does not show motion. Make a **filmstrip**, the frames of one animation side by side, for every key moment, family member and scene. Install `playwright-core` in a temporary folder, never in the project. Set `url`, `trigger` (a selector), `length` in ms, a multiple of 80, and `clip`, the area that moves, as `{ x, y, width, height }`:

```js
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.clock.install();
await page.goto(url);
await page.waitForTimeout(1000);
await page.clock.pauseAt(Date.now() + 1000);
await page.evaluate(() => {
  const born = new Map();
  const hold = (a, at) => { a.pause(); born.set(a, at); };
  const live = () => document.getAnimations().filter((a) => a.timeline === document.timeline && a.playState !== "finished");
  live().forEach((a) => hold(a, -a.currentTime));
  window.seek = (now) => live().forEach((a) => {
    if (!born.has(a)) hold(a, now);
    const at = now - born.get(a);
    if (at >= a.effect.getComputedTiming().endTime) a.finish();
    else a.currentTime = at;
  });
});
await page.click(trigger);
const frames = [];
for (let now = 0; now <= length; now += 16) {
  if (now) await page.clock.runFor(16);
  await page.evaluate((t) => window.seek(t), now);
  if (now % 80 === 0) frames.push((await page.screenshot({ clip, animations: "allow" })).toString("base64"));
}
const images = frames.map((data) => `<img width="300" src="data:image/png;base64,${data}">`).join(" ");
await page.setContent(images);
await page.screenshot({ path: "filmstrip.png", fullPage: true, animations: "allow" });
await browser.close();
```

`runFor` moves what runs on `requestAnimationFrame`, three.js included. `seek` moves CSS, Web Animations and View Transitions. Use both, because Motion can run on either. Load the page again for each animation. For reduced motion call `page.emulateMedia({ reducedMotion: "reduce" })` before `goto`. For motion linked to the scroll, scroll to each position and take a screenshot, with no clock.

**A finding:** a "no" to any of these.

- Does it start from its cause, and end exactly on the resting state? The mark ends on the untouched logo: compare a screenshot of the end with one of the static file.
- Does it follow the motion character: entrance, directions, overshoot, order, and nothing from `Never`?
- Can it be reversed halfway, and triggered twice quickly or from the keyboard, without a jump?
- Does the reduced-motion version carry the same information? Does it say what the key moment promised?

**Measure in a separate run**, at normal speed with no clock and no screenshots. Slow the processor with `Emulation.setCPUThrottlingRate` at `rate: 4`, through `page.context().newCDPSession(page)`. Record a `PerformanceObserver` of type `long-animation-frame`, which reports frames over 50 ms in Chrome, and the longest gap between two `requestAnimationFrame` calls for shorter ones. These numbers compare two versions. They do not prove that a phone is smooth: ask for a look on a real one.

## 1. Beside the bar, and beside today's

Put each main screen next to the best product from the [research](research.md) and write one line with two halves: "Repair queue. Better here: stuck bikes stand apart with no filter. Still better there: 9 repairs visible, here 6". With no picture of the other product, compare with the numbers recorded and say so. **A finding:** the first half is empty or says only "cleaner", or the second half touches a win the research promised.

For a redesign, place each new screen beside the old one. Each needs a structure or a key moment that was not there before: name it. **A finding:** the owner could say "it looks the same". New colors, a new typeface and softer corners on the old layout do not count. In one real redesign, 23 screens kept every function and the owner refused them all for this. Go back to the layout in [direction.md](direction.md). Do not add an effect on top.

## 2. Habit

For typeface, radius, palette, layout and motion character, ask: would I have made the same choice for a different product? "2 px, because it is precise" is true of any tool. "14 px, from the rounded edge of the proofing baskets" is a reason. **A finding:** a choice whose reason would fit another trade. A tell is a default without a reason, not a forbidden element: purple with a reason stays, and the cream that replaced it by reflex goes.

**Refused by habit** is a finding too: depth `flat` or `layered` with no 3D scene shown, on a product that matches Object or Place in [scenes.md](scenes.md), or glass refused where images pass under the bars, with a reason that would fit any product. A `quiet` tool that stays `flat` for its own reason is not one. Do not write a better excuse: build the alternative, so the user can see it. If they have seen it and chosen the lighter one, it is settled.

## 3. Expression, family and scenes

Count the motion moments on each main screen against the level of its area, as [motion.md](motion.md) defines them. The press of a button and the opening of a menu do not count. The motion map must show the same count.

| Level | Under the budget | Over the budget |
|---|---|---|
| `quiet` | A state changes and nothing shows what changed. The signature is missing | An effect piece, a page or section entrance, any other motion beyond state changes, the signature and the family's loader and success mark |
| `alive` | A main screen without one moment, pages that swap with no transition, a key moment with no motion of its own | An effect where the person works against the clock |
| `showpiece` | No strong effect in the first view, no authored scene or scroll sequence, fewer than two scroll scenes, things for sale that ignore the pointer | Two effects competing in the first view, more than four scroll scenes, text that moves while it is read |

- **The family.** Put the filmstrips of all its members on one sheet. A member that does not share the mark's part or gesture is a finding, even when it is good alone.
- **Scenes.** Each has its sentence, or it is removed. Measure its weight against the budget in [scenes.md](scenes.md), look for the poster before it and the composed still of reduced motion, and select its text: if you cannot, it is trapped in the canvas.
- **Material and mode.** With glass, look for long text or table cells on it, and at the fallback without refraction. With `both`, put the two pictures side by side: surfaces that merge, a signature that disappears, a photo that glares.

## 4. The yardstick

Walk each key moment as a journey, from opening the product to its result, and say how many you walked. Then answer yes or no for the kind of product: **T** tool, **P** personal app, **S** site that shows or sells. A "no" is a finding.

| | Criterion | For |
|---|---|---|
| 1 | Every frequent action has a keyboard path, shown beside it | T |
| 2 | Actions show a result within 100 ms. **Measure** | T P |
| 3 | Reversible actions apply at once and offer undo | T P |
| 4 | Keyboard actions do not animate, other interface motion is under 300 ms. **Measure** | T P |
| 5 | No spinner flashes on a fast load. **Measure** | T P |
| 6 | Empty, sparse, dense and error versions exist, and empty and error name the next step | T P |
| 7 | In a blurred screenshot, content stands out more than navigation | T P |
| 8 | The same action sits in the same place on every screen | T P |
| 9 | Elements with the same role share size, weight, radius and hover | T P S |
| 10 | Every status color or dot reflects real data and has a text label | T P S |
| 11 | Text passes contrast in every mode offered, checked separately | T P S |
| 12 | On a phone: 44 px targets, 16 px inputs, no sideways scroll | T P S |
| 13 | The first screen shows the real product, object or person. For P, the one fact they came for | P S |
| 14 | One idea specific to this product recurs in three places or more, and would be wrong on a competitor's | P S |
| 15 | The strongest animation is on a rare or explanatory moment, and reduced motion is respected | P S |
| 16 | No default without a reason, no invented figures, no copy that would fit a competitor | T P S |

For 2, a `PerformanceObserver` of type `event` gives the time from the click to the next paint. For 4, judge when the motion looks finished on a filmstrip: the CSS durations of Fenix include the invisible end of the spring. For 5, answer the request after 60 ms with `page.route` and record on each frame whether the loader is visible.

## 5. Fresh eyes

Whoever drew a screen cannot see it for the first time. When the session can start another agent, give one reviewer the pictures, the filmstrips and the brief, and nothing else. Ask: what is this product, and who is it for? What do you see first on each screen? What looks like any other product? What would you remove? Compare the second answer with the `First` line of the brief. Fix the three most serious answers and take the pictures again.

If you were called in for the critique and built nothing, do this pass first, before opening `DESIGN.md`. With neither, do the name, squint and gray tests from [direction.md](direction.md) on the pictures: blur the file, then remove its color.

## 6. Stand-ins

List everything that holds the place of real material: drawn objects, placeholder images, sample names and prices, the stand-in mark. Beside each one write what changes when the real one arrives. **A finding:** the first view or the signature works only because of a stand-in. Test it with an ordinary photo, or tell the user which picture it needs.

## What goes in the report

- **Compared:** which screens, beside which products, in which modes, and how many journeys and filmstrips.
- **Changed:** what the critique found and what is different now.
- **Still weaker than the bar:** where, which yardstick answers are still "no", and what it would take.
- **Stand-ins:** the list, so the user knows what will change the look.
