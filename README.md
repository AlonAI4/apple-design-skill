# Apple design skill

![license](https://img.shields.io/badge/license-MIT-blue)
![works with](https://img.shields.io/badge/works%20with-Claude%20Code-black)

**A free skill that teaches Claude Code to build websites with an Apple-like feel: big quiet type, soft bands, liquid glass, sideways galleries, scroll scenes and calm dashboards.**

It holds values we measured, rules we learned by building real pages, and code that runs. No frameworks and no libraries.

> An independent project. Not made by, linked to or approved by Apple. It contains no Apple logos, fonts, pictures or code.

![The example page](examples/preview.jpg)

## What is inside

| File | What it holds |
|---|---|
| `SKILL.md` | The ten rules that matter most, and where to look next |
| `references/tokens.md` | Type sizes, colours, spacing, corners, buttons, breakpoints |
| `references/glass.md` | Liquid glass in plain CSS, with fallbacks and what we dropped |
| `references/motion.md` | Easing, hover, springs, pinned scroll scenes, keeping 3D smooth |
| `references/patterns.md` | Hero, line-up, gallery, configurator, timeline, dashboard, footer |
| `references/checklist.md` | What to check before saying it is done |
| `references/sources.md` | Where each number came from, and how sure we are |
| `examples/` | One page with every part working |

## Install

```bash
git clone https://github.com/AlonAI4/apple-design-skill.git ~/.claude/skills/apple-design
```

Start a new Claude Code session, then ask for something like "make this landing page Apple style" or type `/apple-design`.

Not using Claude Code? The files are plain Markdown, so you can paste them into any AI, or just copy the code.

## See it

Open `examples/index.html` in a browser.

## Good to know

- The measurements are from one day (28 November 2026) on public pages. Apple changes its site often.
- The example was tested in Chromium at 320, 390 and 1440px and with reduced motion. It has not been tested in Safari or Firefox, on a real phone, or with a screen reader yet. Found a problem? Open an issue.
- An Apple look is a tool, not a goal. Keep the space and the calm, then use your own colour, words and photos.

## Licence

MIT. Use it for anything, paid work included.
