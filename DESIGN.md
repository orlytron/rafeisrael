# RafeIsrael.com design

Status: homepage direction chosen by Orly on 2026-12-21. Names and copy marked "placeholder" are not approved.

## Idea
Rafe's own characters sit in a waiting room. The sign says he will be with you shortly.
There is a table of reading material (while you wait). Reading is what the site is for. The site never winks.

## Approved
- The waiting room as the homepage, plain style, orange chairs.
- Characters light up on hover but are not links. They are just who is there.
- Salt and pepper small in their chairs. Remy in the window. The couch guys in a picture.
- A stack of magazines on a table labeled "Reading material (while you wait)". It is the only link on the homepage.
- Articles written by Orly on behalf of Rafe.
- The site is a surprise. It stays behind the password and out of search until Orly says otherwise.

## Rejected
- Articles in the characters' voices, and a sign that answers each character.
- A page for each character.

## Placeholder, not approved
- The three cover headlines in `src/reading/`.

## Adding an article
Each file in `src/reading/` is one magazine: a headline, a picture and a color at the top, the text below. With no text, the page says "Not written yet."
Every article carries the line "This article is fiction."

## Hover
- At rest every character is drawn in one ink on white. The chairs are the color.
- Pointing at one opens its real color from where the cursor came in and dims the room. Pairs light together.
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
