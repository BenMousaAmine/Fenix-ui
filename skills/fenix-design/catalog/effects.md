# Effects

Installed in `components/effects`, imported from `@/components/effects/<name>`. How many a screen gets depends on the expression level in `DESIGN.md`: see references/motion.md.

Generated from registry.json by scripts/build-catalog.mjs. Do not edit by hand.

## Cards and pointer

- `spotlight-card`: Card with a light that follows the cursor.
- `tilt-card`: Card that tilts in 3D with a glare, also with the gyroscope.
- `gradient-border`: Border with a rotating conic gradient.
- `border-beam`: Beam of light that travels along the border.
- `glow-card`: Card with a colored glow on hover.
- `magic-card`: Border that lights up near the cursor.
- `shine-card`: Glare that sweeps across the card.
- `holo-card`: Holographic card with foil that changes with the angle.
- `direction-aware-card`: Overlay that enters from the side of the cursor.
- `wobble-card`: Elastic card that follows the pointer.
- `scramble-text`: Text that scrambles and reassembles.
- `encrypted-card`: Random characters under the cursor.

## Motion

- `flip-card`: Card that flips in 3D.
- `expandable-card`: Card that expands into a dialog with a shared element.
- `swipe-deck`: Stack of cards to swipe with gesture physics.
- `depth-stack`: Cards in depth to scroll through with the wheel or arrow keys.
- `cover-flow`: 3D carousel of covers.
- `sticky-stack`: Cards that stack up as you scroll.
- `marquee`: Continuous horizontal or vertical scrolling.
- `focus-cards`: Grid where the other cards blur.
- `reveal`: Scroll entrances, single or staggered.
- `draggable-card`: Draggable card that bounces off the edges.
- `peel-sticker`: Sticker with a corner that peels off.
- `folder-reveal`: Folder that opens and shows its files.
- `card-stack`: Stack of cards that cycles on its own and pauses on hover.
- `pixel-card`: Card that fills with pixels from the center on hover.
- `electric-border`: Border that crackles like an electric discharge, with an SVG filter.
- `animated-tooltip`: Avatars with a tooltip that follows the cursor and tilts, also from the keyboard.
- `link-preview`: Link with a card preview: image, title and description.
- `marquee-3d`: Columns of cards tilted in 3D that scroll in opposite directions.
- `icon-cloud`: CSS 3D sphere of icons that rotates and can be dragged.

## Other

- `video-preview-card`: Video that plays on hover.

## Backgrounds

- `mesh-gradient`: Animated mesh gradient in CSS.
- `aurora`: Moving bands of light.
- `grain`: Grain texture over any background.
- `pattern`: Dots, grid, lines, crosses and retro grid.
- `shader-background`: WebGL background with Paper Shaders in 14 styles, paused offscreen. **Heavy:** @paper-design/shaders-react.
- `particles`: Canvas particles attracted to the cursor.
- `meteors`: Meteors crossing the background.
- `lamp`: Cone of light from above.
- `ripple`: Pulsing concentric circles.
- `globe`: Draggable 3D globe with office locations. **Heavy:** cobe.
- `animated-beam`: Animated line that connects two elements.
- `background-beams`: Beams of light that fall and burst when they hit the bottom.
- `wavy-lines`: Wavy, blurred lines that flow on canvas.
- `vortex`: Particles that spin in a vortex and leave a trail.
- `starfield`: Twinkling starry sky with shooting stars.
- `flickering-grid`: Grid of small squares that flicker gently.
- `interactive-grid`: Grid with cells that light up under the cursor and slowly fade.
- `light-rays`: Rays of light that sway from above, in CSS.
- `spotlight`: Beam of light that enters from one side of the hero.
- `warp-tunnel`: Tunnel of perspective grids that move toward the viewer.
- `dot-reveal`: Colored dots that expand from the cursor on hover.

## Text

- `typewriter`: Typewriter text that cycles through several words.
- `split-text`: Text split into words or letters that enter one by one.
- `gradient-text`: Text with an animated gradient.
- `shimmer-text`: Shine that sweeps across text, for loading states.
- `rotating-words`: Word that rotates with animated width.
- `highlighter`: Hand-drawn highlight, underline, circle or box.
- `scroll-color-text`: Words that light up as you scroll.
- `variable-weight-text`: Font weight that increases near the cursor.
- `morphing-text`: Words that morph into each other.
- `circular-text`: Text laid out in a rotating circle.
- `box-reveal`: A colored block uncovers the content.
- `masked-text`: Image, gradient or video inside the letters.
- `sparkles-text`: Text with twinkling sparkles around it.
- `roll-text`: Letters that roll on hover.
- `outline-text`: Outline text that fills in under the cursor.
- `split-flap`: Split-flap board that flips until it shows the text.
- `glitch-text`: Text with RGB glitch.
- `particle-text`: Text made of particles that flee from the cursor.
- `pixel-text`: Pixel or LED text on canvas.
- `text-3d`: Extruded text that tilts with the cursor.
- `physics-letters`: Letters that fall and can be dragged around with gravity.
- `text-on-path`: Text that runs along an SVG curve, looping or on scroll.
- `focus-words`: One sharp word at a time with a moving frame.
- `kinetic-text`: Large text that moves and skews with the scroll.
- `wavy-text`: Letters that rise in a wave under the cursor.
- `line-shadow-text`: Text with an animated striped shadow.
- `draw-text`: Text whose outline draws itself and then fills in.
- `media-text`: Video or any background visible inside the letters.
- `flip-words`: Word that changes letter by letter with a container that adapts.
- `velocity-marquee`: Marquee that speeds up and changes direction with the scroll velocity.

## Scroll

- `custom-cursor`: Custom cursor that grows over links and shows a label.
- `magnetic`: Element attracted to the cursor.
- `cursor-trail`: Trail or sparks behind the cursor.
- `cursor-reveal`: Circle under the cursor that uncovers a second layer.
- `parallax`: Parallax for blocks and images.
- `smooth-scroll`: Smooth scrolling with Lenis, turned off with reduced motion.
- `scroll-story`: Text that scrolls next to a sticky image that changes.
- `horizontal-scroll`: Section that scrolls sideways as you scroll down.
- `scroll-line`: SVG line that draws itself with the scroll.
- `scroll-expand`: Block that grows to full width.
- `scroll-tilt`: Tilted element that straightens on scroll.
- `mask-reveal`: Content uncovered by a growing circle or box.
- `velocity-skew`: Skew that follows the scroll velocity.
- `page-transition`: Page transition with React View Transition.
- `intro-loader`: Full-screen intro loader with a percentage.
- `confetti`: Confetti from a button or from code.
- `hero-parallax`: Rows of cards that straighten and slide with the scroll.
- `parallax-columns`: Columns that scroll at different speeds and directions.
- `scroll-progress`: Reading progress bar for the page or a container.
- `laptop-scroll`: Laptop that opens as you scroll, with real React content.

## Filters and shaders

- `dither`: Dithered background with Paper Shaders. **Heavy:** @paper-design/shaders-react.
- `ascii-art`: Image or animated scene rendered in ASCII characters.
- `pixelate-image`: Image that resolves from large pixels to sharp.
- `fluted-glass`: Image behind fluted glass, with Paper Shaders. **Heavy:** @paper-design/shaders-react.
- `gooey`: SVG filter that merges nearby elements.
- `motion-blur`: Horizontal blur proportional to velocity.

## Glass

- `glass-scene`: WebGL2 scene with draggable glass drops that refract a background or an image in every browser, with a fallback without WebGL.
- `glass-lens`: Glass lens to drag over content, also with the arrow keys.
- `liquid-reveal`: Glass drop that swells, turns into a tile and reveals a logo.

## Micro-interactions

- `number-ticker`: Number with digits that roll like an odometer, in any format.
- `stateful-button`: Button that goes from loading to success or error and back.
- `slide-to-confirm`: Slide to confirm with a spring, also from the keyboard.
- `swipe-row`: Row that reveals actions when swiped, with a button for keyboard and screen readers.
- `click-spark`: Sparks that burst from the click point.
- `theme-transition`: Theme switch with a circle that opens from the button, using View Transitions.
- `dynamic-island`: Pill that changes shape and content with a spring between states.
- `morphing-popover`: Popover that grows out of the button and takes its shape, with managed focus.
- `expandable-toolbar`: Toolbar that expands into a panel for the selected tool.
- `vanish-input`: Field with rotating suggestions and text that vanishes into particles on submit.

## Buttons

- `progressive-blur`: Blur that gradually increases toward the edge.
- `special-buttons`: Five call to action buttons: shimmer, rainbow, moving border, pulse and gradient border.
