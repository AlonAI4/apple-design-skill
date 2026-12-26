# Motion

## Values

| Where | Value | Source |
|---|---|---|
| General curve | `cubic-bezier(.4,0,.6,1)` | measured, the most used curve in Apple's CSS |
| Card hover | `scale(1.01)`, .3s `cubic-bezier(0,0,.5,1)` | reported in a video study of the store, checked by us as maths only |
| Card shadow | `2px 4px 12px rgba(0,0,0,.08)` to `2px 4px 16px rgba(0,0,0,.16)` | same |
| Transitions | 240, 300, 400, 500ms | measured |
| Press feedback | 80 to 100ms | measured |
| Entrances | .85 to 1s | measured |

Why the hover feels right: the curve starts fast, so the card answers on the first frame, then lands softly. 1% of a 400px card is 4px. A 5% jump looks cheap.

## Rules
- Motion shows cause and effect, status or where something went. Otherwise delete it.
- Move only `transform` and `opacity`.
- Use transitions for things people touch: they can change direction halfway. Keyframes cannot.
- Hover effects go inside `@media (hover: hover)`, or they stick on phones.
- Content must show without JavaScript. Let the script add the hidden state.
- Always write the reduced-motion version. On one Apple page we measured, it cut the weight from 26MB to 8MB and took scrolling from 12 to 53 frames a second. It is a speed feature too.

## A gentle spring
```css
:root { --spring: linear(0,.135,.397,.653,.846,.965,1.025,1.045,1.043,1.032,1.02,1.01,1.003,1,.998,.998,1) }
.sheet { transition: transform .6s var(--spring) }
```
One object at a time, under 5% overshoot. If you can see it wobble, it is too much.

## The pinned scroll scene
A tall section holds a box that sticks. Turn how far you have scrolled into one number from 0 to 1 and draw everything from it.
```js
const r = scene.getBoundingClientRect();
const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
```
- **One number for the whole picture.** Scrolling back then undoes it by itself, and a slider or a play button can drive the same drawing.
- Give each part its own slice: `part = clamp((p - start) / (end - start))`.
- Overlap the slices a little. Parts that wait for each other look like a slide show.
- Put a "Skip" link in it. Never take over the scroll wheel.
- 300 to 500vh is plenty.

## Keeping 3D and canvas smooth
Learned from a page that lagged badly and then held 60 frames a second:
- Join pieces that share a material into one mesh. Ours went to about 40 draw calls.
- Redraw only when something changed. A still scene should cost nothing.
- Redraw shadows only when something moved.
- Limit the number of pixels while moving, then draw one sharp picture when it stops.
- Paint textures the first time they are needed, not at the start.
- Changing a canvas's size empties it. Redraw in the same step or it flashes.
- Show a still picture until it is ready, and keep it for people without 3D.
- Measure on a large sharp screen and at phone size with the processor slowed to a quarter.

## Too heavy for most sites
Video scrubbed by scrolling, long picture sequences, several pinned scenes, blur on many layers.
