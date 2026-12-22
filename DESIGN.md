# RafeIsrael.com design

Status: homepage direction chosen by Orly on 2026-12-21. Names and copy marked "placeholder" are not approved.

## Idea
Rafe's own characters sit in chairs in a waiting room. The sign says he will be with you shortly.
Each character opens the page for its sketch. The site never winks.

## Approved
- The waiting room as the homepage, in the plain style with orange chairs. Orly asked for his characters in the chairs, the small non-human ones first (2026-12-21).
- Hover lights things up, using the mechanic from ErickEly.com.
- A made-up blog.
- The site is a surprise. It stays behind the password and out of search until Orly says otherwise.

## Placeholder, not approved
- Sketch names and order (`src/data/waiting.js`), "Still waiting." and "Next, please".
- The lines the sign changes to (`data-call` in `src/pages/index.astro`).
- The blog as a magazine called Waiting, written by the characters. "Pass the Salt" is a voice sample.

## Hover
- At rest every character is drawn in one ink on white. The chairs are the color.
- Pointing at one opens its real color from where the cursor came in, dims the room, and rewrites the sign letter by letter.
- Pairs from the same sketch light together.
- Touch screens have no hover, so everyone is in color.

## Art
- Characters are cut from Rafe's real frames. The ink versions are made from the same pixels. Never redraw, restyle or generate his characters.
- The grocery store frame is left out because of the Nike logo.
- Current art comes from screenshots. Replace it with original files when we have them.

## Type
Hanken Grotesk, 500 and 600. Sentence case. Name at 112/1440 of the design width.

## Color
Wall #b9d8cc, lower wall #6fa393, rail #f1f4ea, skirting #2f5a4e, floor #d8cfb8, text #17302c.
Sketch pages take their background from the frame.

## Layout
- The homepage is one screen, never scrolls. Units scale from a 1440 x 860 design.
- Taller than wide: two rows of chairs.

## Motion
The second hand ticks forward, then back. Everything else moves only when pointed at. All of it is still when reduced motion is on.
