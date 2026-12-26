# Page patterns

Each one works in `examples/index.html`.

## Page order that works
Hero, then what it is in one line, line-up, the big feature in a dark band, how it works, proof, price, questions, footer. Alternate white, pale and one dark band.

## Hero
Small label, huge short headline, one line, one button, then the picture. The picture needs its own space: measure the text block rather than guessing a percentage, or they collide on wide screens.

## Line-up ("Explore the homes.")
A sideways row of 3 to 6 cards. Each has a picture, colour dots, a name, one line, a "From" price and a button.
- The dots change the picture **and** the button's link, so the choice is kept.
- Work out the price with the same code as the product page. Two prices that disagree kill trust.
- Dots look 20px but their tap area is 44px. Give each a real name: "Bungalow in white".

## Sideways gallery
Native `overflow-x: auto` with `scroll-snap`, plus two round buttons at the end. No library, no autoplay. The next card peeks in, which tells people it moves.
- Start the first card on the same line as the heading: `padding-inline: max(20px, calc(50vw - 534px))` for a 1068px column.
- Turn off each button at its end.
- `role="region"`, a label and `tabindex="0"`, so the keyboard can scroll it.

## Tiles
28px corners, one idea each, headline at the top left. Bold the first few words and leave the rest of the sentence normal.

## Configurator ("Design yours")
- The picture fills the screen. Glass panels sit left (choices) and right (price). On phones they stack below.
- Show what each choice adds: "+£5,200". Show "chosen" on the picked one.
- The price is always visible and lists every line.
- If a choice makes another impossible, fix it quietly and say so.
- Keep the choices in the address so the page can be shared.
- Check the panels at 1000 and 1280px. Things that float in the middle end up under them.

## Timeline
Pause, a slider and "Done", in one glass pill. A small "Week 12 of 40" label sits at the top. Dragging the slider pauses it.

## Dashboard
- Greeting, then four big numbers, then **"Needs your eye"**: a short list with one button per row. The owner should get the day in five seconds.
- White cards on `#f5f5f7`, 24px corners, no borders. Red only for late.
- Side list on a computer. On a phone, a glass bar along the bottom with four items and More.
- Charts: grey bars, this month in black, the number written on each bar.
- Boards use plain words: "New", "Survey booked", "Quote sent".
- Things that go to a customer wait for an OK.
- Every button works, or it is not there.

## Footer
Pale band, link columns, a quiet last line. If you add a drawing, give it an `aspect-ratio`. A fixed height with a stretching width cuts the top off on wide screens.
