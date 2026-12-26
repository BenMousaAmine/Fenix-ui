# Scenes: motion and 3D made for this product

A scene is motion authored for this product beyond the catalog pieces: a 3D scene, a shader, a canvas drawing, an SVG that draws or morphs, a sequence tied to the scroll. You can write all of these well. Propose one when it earns its place. When it does not, say what in this product rules it out. This file covers the judgment and the limits, not the syntax.

## 1. The sentence first

Write what the visitor understands because of the scene: "The person choosing a pitch sees that the upper terraces get the sun first." If the sentence cannot be written, there is no scene. "It feels premium" is not a sentence. The scene shown as an alternative on the board needs one too: write the best this product allows.

| Level of the area | Scenes |
|---|---|
| `quiet` | None, unless the signature itself is drawn and carries data |
| `alive` | One, where it explains something or rewards a key moment |
| `showpiece` | At least one, in the first view or tied to the scroll |

A scene counts inside the budget of its level: it takes the place of an effect piece or a scroll scene and is not added on top. It follows the motion character in [identity.md](identity.md).

## 2. Depth

Depth is about space on the screen, not about how cards are separated. Decide it for each area and write the reason, also when the answer is `flat`.

| Depth | What it is | Choose it when |
|---|---|---|
| `flat` | One plane. Drawing, type and motion do the work | The area is for reading, comparing or filling in and the object itself decides nothing there, or the subject is flat: paper, fabric patterns, maps |
| `layered` | A few planes at different distances, moved with transforms | Near and far help, but nobody needs to go around anything |
| `3D` | Real geometry, a camera and light | Turning it, entering it or lighting it tells something a photo cannot |

"Flat: a parts table read all day." "3D: buyers ask how the case opens, and three photos have not answered."

**A refusal names something specific to this product.** "It reads better flat", "3D would hide the content" and "a photo is enough" are true of almost anything, so they decide nothing. A missing model is not a reason either: a marked stand-in shows the idea.

**Flat and 3D can live together.** Draw flat what must be measured, and show in the round what must be desired. A boatbuilder's page gives length and draught on a profile drawing, and beside it the hull turns until the light runs along the varnish. Needing the first does not rule out the second.

## 3. When it earns its place

| Pattern | Helps when | An example | Cheaper route |
|---|---|---|---|
| Object | Shape, finish or parts decide the purchase | A luthier's guitar, turned until the light shows the arch of the top | A pre-rendered turntable, or a model viewer |
| Place | Layout, slope or distance matters | A terraced campsite, with the shade crossing the pitches from morning to evening | Depth-layered photos on a scroll timeline |
| Material and light | Texture is the message | A linen weaver's cloth, whose folds show how heavy each weave is | One shader plane, or a graded video loop |
| Layered depth | Atmosphere only | Night kayak tours: mist, water and one lantern | Three to five image layers, transforms only |
| Data as space | The data is truly geographic or volumetric | A ski-touring guide's route on real elevation, colored by slope | An SVG or canvas 2D map |

When the product matches Object or Place, a 3D scene is on the board: recommended on a `showpiece` or `alive` area, or at least the alternative. A `quiet` tool can stay `flat` with its reason, and no scene is built.

The cheaper route is what the poster, the phone that cannot keep up and reduced motion use. It becomes the scene itself only when it delivers the whole sentence. Scenes do not belong in forms, tables and repeated tasks, or where the object says nothing about the product.

## 4. The ladder of techniques

Choose the lightest technique that delivers the whole sentence, not the cheapest one that comes near it. If the visitor must turn the object, a tilted photo comes near it.

| Technique | For | Fenix pieces to look at first |
|---|---|---|
| CSS and SVG | A line that draws itself, a mask, a loop, a shape that fills with data | `draw-text` for letters |
| Motion | Springs, gestures, shared elements, anything interrupted halfway inside a screen | `tilt-card`, `parallax`, `scroll-story`, `horizontal-scroll`, `scroll-line` with your own `path` |
| CSS scroll-driven animations | Effects that follow the scroll, with no JavaScript. Put them inside `@supports (animation-timeline: view())`, write `animation-timeline` after the `animation` shorthand, and switch them off for reduced motion | None uses them: the scroll pieces run on Motion |
| View Transitions | One route becoming another. They cannot be turned around halfway | `page-transition` |
| Canvas 2D | Hundreds of moving marks, a drawing fed by data | `use-canvas-loop`: sizes the canvas, stops off screen and in hidden tabs, draws one frame with reduced motion. Compose that frame: it comes with `still` true and `time` 0 |
| A shader plane | Light, liquid, cloth, grain | `shader-background`, 14 styles in your colors. `glass-scene` for glass over an image, and as a model for WebGL2 without three.js |
| three.js with React Three Fiber | Geometry, camera and light together | `globe` for places in the world, which needs no three.js |

`text-3d` and `icon-cloud` look three-dimensional but are CSS: light, and enough when the depth is only a touch.

## 5. The envelope

Every canvas or 3D scene lives inside these limits.

**Before it loads.** The headline and a poster come from the server. They are the first paint, and a canvas does not count for the Largest Contentful Paint. The poster is a composed still that carries the same information as the scene. It is also the version for reduced motion and for a browser without WebGL. The scene loads after it on the client, also in the first view:

```tsx
"use client";

import dynamic from "next/dynamic";
import { Component, useRef, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";

const TerrainScene = dynamic(() => import("./terrain-scene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  static getDerivedStateFromError = () => ({ failed: true });
  state = { failed: false };
  render = () => (this.state.failed ? null : this.props.children);
}

export function TerrainStage({ poster }: { poster: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "300px" });
  const visible = useInView(ref);
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className="relative aspect-video overflow-hidden">
      {poster}
      {near && !reduce && (
        <SceneBoundary>
          <div aria-hidden="true" className="absolute inset-0"><TerrainScene playing={visible} /></div>
        </SceneBoundary>
      )}
    </div>
  );
}
```

- `ssr: false` works only in a Client Component. The server page passes `poster`, a `next/image` with `preload` when it is in the first view. The scene paints an opaque background and starts on the poster's frame, so it covers it without a jump. With mode `both`, poster and scene exist in light and in dark.
- Keep the boundary. Without WebGL, `Canvas` throws and takes the page down. Its `fallback` prop does not help there: it sits inside the `canvas` element.

**While it runs**

- Something that only answers the pointer, the scroll or a choice uses `frameloop="demand"` and calls `invalidate()` when a value changes. `useFrame` alone does not keep it going.
- Something that moves by itself uses `frameloop={playing ? "always" : "never"}`. The change resets the scene's clock, so add up `delta` in a ref instead of reading `elapsedTime`, or it jumps when it comes back.
- `dpr={[1, 1.5]}` on phones. Measure the frame rate and step down resolution, then shadows, then particle count. drei has `PerformanceMonitor` for this. A frame has 16.7 ms, about 10 of them for your work. Use instancing for repeated objects and stay within a few hundred draw calls.
- Change objects through refs in `useFrame`, never with `setState` on each frame. Warm the shaders with `compileAsync` so the first movement does not freeze.

**For the person**

- Text, links and controls stay in the DOM, over or beside the canvas. What the scene says is also in the text.
- The page still scrolls when a finger or the wheel is over the scene. Every drag has buttons or keys.
- Motion that starts by itself and lasts more than five seconds has a visible pause control.

**When it leaves.** React Three Fiber frees what you wrote as JSX, and the context. It does not free objects passed to `primitive`, textures you created by hand or cached models: call `dispose()`, or `useGLTF.clear(path)`.

## 6. Where the geometry comes from

- **Code** for terrain, particles, cloth and abstract forms. Real data, such as elevation, beats noise when the scene claims to show a real place.
- **Supplied models or photos** for a real product. Never invent the client's product. Until they arrive, use a plain stand-in marked "Stand-in, waits for your model", and say what is needed: a GLB file, or photos from every side.
- **Compression.** Meshopt for geometry, with a decoder of about 8 KB against 75 for Draco. WebP or AVIF for a few textures. KTX2 saves GPU memory, but its decoder weighs about 260 KB.

## 7. Weight and installing

Measured with gzip: three.js about 137 KB, with React Three Fiber about 256 KB, with drei's `useGLTF` and `Environment` about 298 KB. Aim for at most 300 KB of scene code and 1.5 MB of assets on a phone. Write the budget of each scene in `DESIGN.md`.

Tell the user the weight on the board, beside the scene while it plays. It is information for the choice, not a reason to leave the scene out. The board lives outside the project, so install there only when `DESIGN.md` has decided a scene that needs three.js. Checked in December 2026 with React 19.3: `three@^0.188.0`, `@react-three/fiber@^9.8.2`, `@types/three@^0.188.0`, and `@react-three/drei@^10.7.9` only for a helper you really use. Check again with `npm view @react-three/fiber peerDependencies`: version 9.8.2 stops before React 19.4. Stay on the WebGL renderer, the default of Fiber 9. Fiber 10 is a beta, three.js still calls its WebGPU renderer experimental, and WebGPU is missing in some widely used browsers.

## Before you show it

| If you find | Do this |
|---|---|
| A scene with no sentence | Remove it, or find what it explains |
| A long loader, a blank first paint, or a jump when the scene appears | Headline and poster from the server, with a poster that matches the first frame |
| Text or a button drawn in the canvas | Move it to the DOM |
| Frames still drawn after scrolling past | `never` off screen, or `demand` |
| Reduced motion shows a random frozen frame | The composed poster |
| A phone that drops frames | Lower `dpr`, then shadows, then count. Then the cheaper route |
| The client's product, modeled from imagination | A marked stand-in, and ask for the model or photos |
