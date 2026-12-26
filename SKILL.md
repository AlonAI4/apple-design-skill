---
name: apple-design
description: Design and build websites and web apps with an Apple-like feel - big quiet headlines, soft grey bands, liquid glass controls, sideways galleries, product line-ups, scroll-driven scenes and calm dashboards. Holds measured values (type, colour, spacing, radii, easing), working HTML, CSS and JavaScript, and a checklist. Use when asked for an "Apple style", "liquid glass", "clean and premium" or "like apple.com" page, or to review one.
---

# Apple design for the web

Independent project. Not made by, linked to or approved by Apple. It teaches principles and measured values, never Apple's logos, fonts, pictures or code.

## How to use it

1. Ask or work out: what is the one thing this page is about, and what should the visitor do next?
2. Read only the reference you need:

| Job | Read |
|---|---|
| Any new page | `references/principles.md`, then `references/tokens.md` |
| Glass, blur, floating bars | `references/glass.md` |
| Scroll scenes, hover, easing | `references/motion.md` |
| Line-up, gallery, footer, dashboard, configurator | `references/patterns.md` |
| Before you say it is done | `references/checklist.md` |
| "Is that number real?" | `references/sources.md` |

3. Copy from `examples/` (open `examples/index.html` in a browser to see every part working) and change the colours, words and pictures.
4. Look at the result at 375, 768 and 1440 pixels wide. Then run the checklist.

## The ten rules that matter most

1. **One message per screen.** One headline, one sentence, one or two links. Cut the rest.
2. **Size makes the hierarchy, not bold.** Two weights, 400 and 600.
3. **Tighten big text only.** About -1.5% at 80px, near 0 at 21 to 32px. Line height 1.05 at 80px, 1.47 for body.
4. **Bands, not borders.** White against `#f5f5f7`, black for one dramatic moment. 96 to 144px of padding.
5. **One accent colour,** on links and buttons only. The pictures bring the colour.
6. **Glass is for controls that float,** never for ordinary cards, and never glass on glass.
7. **Pictures do the selling.** If the picture is weak, no effect saves the page. Fix the picture first.
8. **Motion explains something or goes.** Cards grow 1% on hover, not 5%.
9. **At most one pinned scroll scene a page,** and it must work with motion turned off.
10. **Fast is part of the look.** A page that stutters does not feel premium, whatever it looks like.

## Do not

- Use Apple's logo, product names, screenshots, icons (SF Symbols) or its San Francisco font as a web font. `system-ui` is fine: it shows each visitor's own system font.
- Copy Apple's gaps. When measured, its pages had no skip link and weighed up to 23MB.
- Make everything look like a phone advert. A bakery should still feel like a bakery: keep the space, type and calm, then use the business's own colour and photos.
- Claim a page is accessible, fast or finished until you have run the checklist.
