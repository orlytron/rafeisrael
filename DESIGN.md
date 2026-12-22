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
- Articles written by Orly on behalf of Rafe. The voice of "Delay Everything" is approved.
- The magazine opening on the table to a contents page.
- The site is a surprise. It stays behind the password and out of search until Orly says otherwise.

## Rejected
- Articles in the characters' voices, and a sign that answers each character.
- A page for each character.

## Placeholder, not approved
- The 15 article ideas and headlines in `src/reading/`.

## The magazine: style guide
It is a punk zine. Writing first. The pictures change style from page to page; the type never does.
- **Hover is the poster.** Rafe's line on top, one picture under it. Never the article.
- **Orly approves every picture before it goes in.** Suggest first, with the reason. A subject that is a real thing gets a real picture of that thing.
- **Click is the article.** The page turns, and something he texted gets taped over the poster.
- **Length.** One page, about 200 words. If a screen is too short, a "More" arrow shows.
- **Pictures are found, not generated.** First choice: things Rafe texted Orly. Then his own drawings. No image generation.
- **Mix the treatments.** Photocopy (black dots on one paper color, `tools/xerox.py`), full color, a photo taped in, a GIF taped in. Neighbors in the contents should not match.
- **Tape is for something real he sent.** One taped thing per article, slightly crooked. No fake scribbles or ransom-note type.
- **Line.** On white pasted strips, exactly as he texted it.
- **Type.** Hanken Grotesk only.
- **W or L.** Every article gets one, big, in the margin of the contents page. A W is a flex. An L is a lesson. It never appears in the article as a score.
- **Ending.** In first person, Rafe talking. A W ends on the flex. An L ends on what he learned. No third-person verdicts.

## Before launch
`public/found/` holds other people's work (a game screenshot, two GIFs). Fine behind the password. Clear or swap each one before the site is public.

## Rafe's voice
Taken from his texts with Orly. He argues like a sports commentator, not a professor: ranks things, borrows sports terms, makes a real case for something small, and takes the L when he loses. Short sentences. A touch of Gen Z, never overt: his slang shows up in the poster line, not all over the article. He is amused, never angry. That is the difference from Erick.

## Adding an article
Each file in `src/reading/` is one article. `line` is word for word from his texts and `source` says when. The text goes below the second `---`. With no text, the page says "Not written yet."
- Every opinion must trace to something he actually said. No line, no article.
- Leave out family, friends by name, dating, work, health, money and anything a stranger could hold against him.
- Every article carries the line "This article is fiction."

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
