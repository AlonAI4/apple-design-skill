# Tokens: type, colour, space, shape

**Measured** means we read computed styles on apple.com/uk on 28 November 2026 at 1440 and 375px. It is a snapshot: Apple changes its pages often. **Ours** means our recommendation.

## Type (measured, size / line height in px)

| Role | Desktop | Phone | Weight | Tracking |
|---|---|---|---|---|
| Page title | 80 / 84 | 48 / 52 | 600 | -1.5% |
| Section headline | 56 / 60 | 32 / 36 | 600 | -0.5% |
| Sub-headline | 48 / 52 | 28 / 32 | 600 | -0.3% |
| Card headline | 32 / 36 | 21 / 25 | 600 | +0.4% |
| Card title | 28 / 32 | 21 / 25 | 600 | +0.7% |
| Lead | 21 / 25 | 19 / 23 | 400 or 600 | +1.1% |
| Body | 17 / 25 | 17 / 25 | 400 | -2.2% |
| Small | 14 / 20 | 14 / 20 | 400 | -1.6% |

- Display text drops about 40% on phones. Body stays 17px.
- The tracking numbers fit Apple's font only. **Ours, for other fonts:** -1% to -2.5% at 40px and up, 0 for body, then judge by eye.
- **Ours:** never below 16px for anything a visitor needs. Apple goes down to 12px. Do not copy that.
- Avoid thin weights (300 and under), except huge display text.
- Numbers that change (prices, timers): `font-variant-numeric: tabular-nums`.

## Colour (measured)

| Use | Value |
|---|---|
| Text | `#1d1d1f` |
| Second text | `#6e6e73` |
| Third text, large only | `#86868b` (too pale for small text on white) |
| Text on dark | `#f5f5f7` |
| Link, on dark | `#0066cc`, `#2997ff` |
| Button | `#0071e3` |
| Band | `#f5f5f7`, sometimes `#fafafc` |
| Dark band | `#000` |
| Line (ours) | `#d2d2d7` |

For your own brand, keep the greys quiet and swap the blue for one accent. Warm set that does not look like Apple: text `#1f1d1a`, muted `#6b665e`, page `#fffdf9`, band `#f4efe6`, accent `#a8441f`. Check every pair for 4.5:1.

## Space
- Section padding 112 to 144px on desktop (measured). Ours: 96 to 120px, 64 to 72px on phones.
- Content width 1260px (measured), 980px for legal. Ours: 1068 to 1120px. Reading column about 680px.
- Steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Unrelated things sit at least twice as far apart as related ones.
- Side gutter 20px on phones.

## Shape
- Cards 28px, medium cards 18 to 20px, buttons fully round (measured).
- Inner radius = outer radius minus the gap. A 28px panel with 8px padding holds a 20px button.
- Smoother corners where supported: `@supports (corner-shape: squircle) { .card { corner-shape: squircle } }`. Everyone else gets the normal corner.

## Buttons
- 44px high, padding 11px 21px, 17px text, weight 400, no shadow, no gradient (measured).
- One filled button per section. The second action is a text link with a small chevron.
- Tap areas 44 by 44px at least, 8px apart.

## Breakpoints (measured)
Up to 734, 735 to 1068, 1069 and up, with an extra-wide step at 1441.
