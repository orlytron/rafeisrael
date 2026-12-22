# RafeIsrael.com design

Status: homepage direction chosen by Orly on 2026-12-21. Names and copy marked "placeholder" are not approved.

## Idea
Rafe's own characters sit in a waiting room. The sign says he will be with you shortly.
There is a table of reading material (while you wait). Reading is what the site is for. The site never winks.

## Approved
- The waiting room as the homepage, plain style, orange chairs.
- Characters speak on hover but are not links. They are just who is there.
- Salt and pepper very small in their chairs. Remy in the window. A TV on the wall that says "Coming soon" and cuts to the couch guys.
- A stack of magazines on a table labeled "Reading material". Pointing at it opens the top magazine a little and a bubble says "While you wait." On phones it sits open. It is the only link on the homepage.
- Articles written by Orly on behalf of Rafe. The voice of "Delay Everything" is approved.
- The magazine opening on the table to a contents page.
- The site is public. Rafe has not been told; he finds it by searching his own name.

## Rejected
- Characters turning from ink to color on hover, and the room dimming.
- Articles in the characters' voices, and a sign that answers each character.
- A page for each character.

## Placeholder, not approved
- Drafts of 12 articles, everything except Delay Everything, the fish hammer and One Sec. Rafe's own lines come from the texts; the jokes around them are ours.
- The W and L split. Only One Sec is a loss he conceded himself.

## The magazine: style guide
It is a punk zine. Writing first. The pictures change style from page to page; the type never does.
- **Left page.** Rafe's line on top in white strips, one photo taped under it on flat color. Same layout every time.
- **Hover shows the left page. Click turns to the article.** The article is never shown on hover.
- **One photo per article.** Found or real, never generated: things Rafe texted, then real photos of the thing, then his drawings. Orly approves each one first. No photo yet means an empty print.
- **Length.** As long as it needs. Longer pieces scroll inside the page, and a "More" arrow shows until you reach the end.
- **Type.** Hanken Grotesk only.
- **W or L.** Every article gets one, small and light, in the margin of the contents. A W is a flex. An L is a lesson.
- **The record.** Top right of the contents. One total across every issue, the same in every book, with no label (Orly rejected "Lifetime"). Small, about the size of the article titles. It never changes as you point at articles.
- **Issues.** Each magazine on the table is an issue with its own cover and contents. Fifteen articles fill one. The newest is on top, and the others are linked at the top right. Issue 1 is full. Covers use Rafe's own frames.
- **Being a top Google result is not permission.** Every borrowed picture still needs a license or a swap before launch.
- **Plane stories** stay far apart in the running order.
- **Ending.** Every article ends on its W or L with one plain reason, in first person (`verdict` in the file). Nothing comes after it. A W says how he won, an L says what he learned. The site will not build if one is missing. The fiction line sits on the left page.

## Before launch
`public/found/` holds other people's pictures. The site is public, so take one down the same day if anyone complains.
- Orly decided to keep the Wiggles. The fish hammer is cropped in, with the seller credited at the foot of the page (`credit` in the file).
- Most likely to be a problem: Wiggles still, GTA 6 shot, fish hammer photo.
- Check who took it: gorilla, salt in hands, foul pole, white elephant, plane, plane window, pocket watch, goat farmer (a real person), coach portrait, Type Shit hat, candle, lamp, Ronaldo bust, pretzel stand, couch in plastic, soda machine, Drake CDs, baguettes.
- Lowest risk: the Franz Ferdinand car (1914).

### The switch
**Launched 2026-12-21. Step 1 is done.** The password page is in the git history if it is ever needed again.
Orly has decided Rafe finds this himself, publicly. Do not suggest showing him first.
1. Set `LIVE` to true in `src/launch.js` and delete `middleware.js`. That opens robots.txt and removes noindex.
2. Add the site in Google Search Console and submit `/sitemap.xml`.
3. Orly links to it from his own site. Never from anything of Rafe's.
Search descriptions say the articles are fiction. They never say "by Rafe Israel".

## Rafe's voice
Each article is a small tale, closer to Chaucer than to an opinion column. Rafe is the narrator. He is completely sure of himself, he sees everyone else clearly, and the story catches him out anyway.
- **Start from something he really said.** The opinion and the poster line come from his texts. The tale around it is invented.
- **He plays against the world, himself or the situation.** Not against Orly. Orly appears in two at most: One Sec and It's Just France, and he wins both.
- **Fill it with types.** The man at the fire, the guy in the vest, the scarf, Denise. One telling detail each. Never real friends or family.
- **End the tale on the turn.** Then the W or L says what it cost or won, and it can be ironic.
- **A W doesn't have to be a victory.** Sometimes it just means he appreciates life more. Say it with a small, plain detail (some bread, the long way home), never a moral. Keep it to a few articles so it still lands.
- Off the hip. Short sentences. A touch of Gen Z, never overt. He is amused, never angry.

## Adding an article
Each file in `src/reading/` is one article. `line` is word for word from his texts and `source` says when. The text goes below the second `---`. With no text, the page says "Not written yet."
- Every opinion must trace to something he actually said. No line, no article.
- Leave out family, friends by name, dating, work, health, money and anything a stranger could hold against him.
- Every article carries the line "This article is fiction."

## The waiting room
Every character is from a skit of Rafe's that isn't out yet. They are waiting for him to finish it. That is what the whole room is about.
- Everyone is always in full color. No color effect, no dimming.
- Point at someone (tap on a phone) and a speech bubble says some version of "wait". It changes each time.
- **Every line is word for word from Rafe's texts.** The one exception is the goldfish: he wants to get out, in lines Orly asked for.
- **The TV** has three channels: "Coming soon", two palm trees swaying, then the couch guys. It does not talk and it is not clickable. The trees are Rafe's own frames from a stretch with no dialogue. Never show that video's title or words.
- **Rejected: playing Goldfish Problems.** It was up briefly and Orly had it removed. Do not play any of Rafe's movies unless he asks for that one.
- **The car picture** hangs under the TV. It is one of Rafe's drawings, frame and all. It says nothing. No room for it on phones.
- **The goldfish** is from "Goldfish Problems". His chair plays Rafe's own 12 drawn frames at Rafe's speed (6 a second). Nothing about the swim is ours. Salt and Pepper share a chair to make room.
- Remy works the office window. Behind him is Rafe's door with the light on. Rafe himself is never shown.
- **The letter board.** "Rafe's Recs" and "In the meantime". Five movies he has told somebody to see, chosen by Orly: The Piano Teacher, Hunt for the Wilderpeople, Puss in Boots 2, Hard Boiled, No Other Choice. Point at one and his own words come up, word for word. It is not called a top five, because he never made one. Rejected: movies on a shelf, they looked like books.
- Characters are not links. The table is the only link.
- Proposed, not approved: when a skit is finished, that character's chair is empty and the skit plays on the TV.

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
