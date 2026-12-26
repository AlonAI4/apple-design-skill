# Liquid glass with plain CSS

Real liquid glass bends the light behind it. CSS cannot do that in every browser, so this is a close look, not a copy.

## The nav bar (measured)
```css
.nav { position: sticky; top: 0; height: 52px;
  background: rgba(250,250,252,.8);
  -webkit-backdrop-filter: saturate(1.8) blur(20px); backdrop-filter: saturate(1.8) blur(20px); }
```
Dark version: `rgba(0,0,0,.8)`.

## A floating panel
```css
.glass { color: #f5f5f7; border-radius: 28px;
  background: linear-gradient(150deg, rgba(255,255,255,.08), rgba(255,255,255,0) 46%), rgba(22,24,30,.66);
  -webkit-backdrop-filter: blur(20px) saturate(1.7); backdrop-filter: blur(20px) saturate(1.7);
  box-shadow: 0 20px 50px -20px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.3), inset 0 0 0 1px rgba(255,255,255,.09); }
```
The bright top edge does more than the blur to say "glass".

| Thickness | Use | Blur | Fill |
|---|---|---|---|
| Ultra thin | over rich photos, no text | 12 to 16px | .18 to .30 |
| Thin | round buttons, chips | 16 to 20px | .30 to .45 |
| Regular | nav, sheets, panels with text | 20 to 32px | .55 to .80 |
| Thick | lots of small text | 32 to 40px | .75 to .90 |

These are starting points of ours. Measure, then adjust.

## Rules
1. Controls only. Three to five glass things on screen at most.
2. Never glass on glass. Inside a glass panel use a plain tint: `rgba(255,255,255,.1)`.
3. Colour one thing: the main action.
4. **Measure contrast on the worst pixels behind the text,** not the average. 4.5:1 for text. Bright photos need a denser fill, or about 35% black under clear glass.
5. Never animate `backdrop-filter`. Fade or move the whole element.
6. A parent with `opacity`, `transform`, `filter`, `mask` or `will-change` stops the glass seeing the page behind it.
7. A sticky glass nav gets a short shadow. A long one darkens the text scrolling under it.
8. Give the text a solid fallback:
```css
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .glass { background: #1c1e24 } }
@media (prefers-reduced-transparency: reduce) { .glass { background: #1c1e24; -webkit-backdrop-filter: none; backdrop-filter: none } }
@media (forced-colors: active) { .glass { border: 1px solid CanvasText } }
```

## What we tried and dropped
- Real bending with an SVG filter inside `backdrop-filter`: Chromium only, cost about a quarter of the frames in our tests, and testers barely saw it.
- A light that follows the pointer: halved the frame rate.
