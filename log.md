# Change log

This file records the relevant changes to the project, newest first.

## When to add an entry

Add an entry when a change:
- alters the content or behaviour of the site;
- adds, removes or reorganises files;
- fixes an error;
- changes the design, accessibility or compatibility;
- changes a technical decision or a project requirement.

Small typographic fixes and automatic changes with no impact do not need an entry. Group small related changes into one.

## Steps

1. Before finishing a task, check what changed with `git diff` or by reviewing the files on GitHub.
2. Add the new entry **at the top of the log**, right after these instructions.
3. Use the date in ISO format: `YYYY-MM-DD`.
4. Write what changed and why, in short points. Note open issues only if there are any.
5. Include `log.md` in the same commit as the change whenever possible.
6. Before committing, check that the entry matches what really changed. Do not mark anything as done if it has not been checked.

## Entry format

```markdown
## YYYY-MM-DD — Short title
- **Changes:** what was added, changed or fixed.
- **Why:** the purpose of the change.
- **Verification:** how it was checked, if relevant.
- **Open issues:** only if there are any.
```

Leave out fields that do not apply. Keep entries short.

---

## 2026-12-16 — Documentation in English
- **Changes:** Rewrote `memoria.md` in my own voice, with the questions, the position, the main decisions and a dated timeline. Updated `context.md` and `README.md` to match the current site. Translated the Catalan parts of this log and put all entries in order, newest first.
- **Why:** Teacher's feedback: the documentation mixed languages and did not match the site.

## 2026-12-16 — Topics in tabs, one JavaScript and one CSS file
- **Changes:**
  - Celiac disease, Hashimoto's and In Common are now three tabs, one open at a time. The tab bar stays at the top, each topic ends with a "Next" button, and links to anything inside a topic open the right tab.
  - The orange line follows only the open topic.
  - `i18n.js`, `views.js`, `hg.js` and `mood.js` were merged into `script.js`; `hg.css` and `mood.css` into `style.css`.
- **Why:** Feedback that the information part had too much scroll, and that the extra files should be unified.
- **Verification:** The page went from about 15 screens to about 9 on desktop, and from about 19 to about 12 on a phone. Checked the internal links, the tools, both languages and the phone layout.

## 2026-12-15 — Personal notes by the tools

- The "From my experience" notes by the gluten-free map and by "Track how you feel" now hold my own words, in English with a Polish version. The notes grow to fit the text.

## 2026-12-15 — My story, written

- The "Story coming soon" placeholders are replaced with my own story, in English with a Polish version.
- Six moments instead of five, in the order they happened: Before the names, Hashimoto's named, Celiac named, Finding the dose, A 180-degree change, Why In Common. "Living with both" was split into medication and diet.
- Cards are slightly wider and grow with their text, so nothing is cut off on phones. Screen readers now read the story text too.

## 2026-12-14 — Hashimoto's glossary

- New "A small Hashimoto's glossary." at the end of the Hashimoto's section, built like the celiac glossary: two illustrated scenes with numbered pins, a definition card and a "See all words as a list" view.
- Scenes: "In your body" (a person with the thyroid on the neck, the pituitary, brain fog, low energy, immune cells, heart and a side view with the Adam's apple) and "Lab & pharmacy" (TSH, FT4 and FT3 tubes, TPO and Tg antibodies, levothyroxine, empty stomach, 6–8 week recheck).
- 15 terms in three groups: Body & thyroid, Tests, Medication. Polish translations added. Linked from Learn → Hashimoto's → Glossary.
- New files `hg.js` and `hg.css`.

## 2026-12-14 — Mood faces in the daily check-in

- New "How do you feel inside?" card at the top of the daily check-in (Tools). Based on a sketchbook page (a web of faces and small cells), redrawn flat in the glossary style with the site palette.
- Seven states: Tired, Calm, Foggy, Anxious, Irritable, Down, Hopeful. Each face moves in place while hovered in its own way (sway, breathe, wobble, shake, huff, sink, bounce), with small inner animations. The caption shows the state and a short line.
- Clicking a face slides the Mood slider to its value (Hopeful 5, Calm 4, Tired and Foggy 3, Anxious and Irritable 2, Down 1) and highlights the Mood row; the entry is still saved with "Save".
- New files `mood.js` and `mood.css`. Polish translations added. Reduced motion turns the animations off.

## 2026-12-14 — "Learn" menu

- Celiac, Hashimoto's and In Common are grouped in the top bar under one "Learn" dropdown (Polish: "Wiedza"), shown as three colour-coded columns with their sub-pages. The bar now reads Home · My story · Learn · Tools and fits on one line on narrower screens.

## 2026-12-14 — Story and tools split into two views

- The site now has two views. The story (learn) keeps the explanations, glossary, symptom explorer, numbers and the ending. The new Tools view holds the gluten-free map, the daily check-in / medication / lab results and the appointment planner, with the same design as before.
- New "Tools" item in the top menu (with a submenu), an "Open the tools" link in the landing, and small "Tool →" buttons in the story where each tool used to be. `views.js` switches between the views by link/hash.
- The landing now lists two research questions: the original one, plus "how easy can it be to manage both day to day" with simple tools.
- Styles tied to the original section ids were duplicated for the new tool blocks, so they look identical. Polish translations added.

## 2026-12-14 — Conclusions made more visible

- On the landing, "The question" and "The position" are now cut-out cards: a dashed question card and a paper position card with a coral hard shadow and a large "You can't see either of them."
- At the end of the page (under the "It gets lighter." cards) the conclusion returns as "We asked" → "Our answer", ending with a large "how you feel is evidence."
- Polish: "Pytanie" / "Odpowiedź".

## 2026-12-14 — Critical position on the landing

- The landing now takes a position, not only explains. A cut-out coral claim "How you feel is evidence." (label "What this site says") sits under the intro.
- The hero footer is split into "The question" (research question) and "The position": both conditions are invisible and most often affect women, whose tiredness is written off as stress; writing down how you feel is how you get taken seriously.
- Polish translations added.

## 2026-12-09 — Closing section

- A new last section, "It gets lighter.", sits on a light peach background (#ffece3), with a slanted top edge and cut-out stars, using only existing colours.
- It contains:
  - a short positive takeaway;
  - three tilted paper cards: The gut heals / The thyroid can be balanced / You know your body best;
  - a sign-off, "Take it one day at a time.", and the "Back to the beginning" link.
- The guide has a last tip for it.
- Polish texts have been added.
- **Interactive ending ("let it go").**
  - The three cards start dark, each with a worry ("Gluten is everywhere.", "My numbers keep changing.", "Nobody sees how tired I am.") and the hint "Tap to let it go ↑".
  - Tapping a card flips it to its light, reassuring side, a cut-out star floats up, the word "lighter." lifts and tilts a little, and the section background warms from soft lavender to peach.
  - A counter shows "1 of 3 let go"; after all three, the sign-off fades in.
  - Tapping a card again turns it back.
  - With reduced motion turned on in the system, the movement is skipped.
- The closing line is now "Every small step makes it a little lighter." (PL: "Każdy mały krok sprawia, że jest trochę lżej.").
- The closing line is now "This story can have a happy ending." (PL: "Ta historia może mieć szczęśliwe zakończenie.").

## 2026-12-09 — One check-in, summary inside the planner, clearer Hashimoto tools

- **One daily check-in.**
  - The old "Mind-body tracker" (Energy, Inner weather, Lightness, Connection) and the separate "Daily wellbeing check-in" in the medication tab are now a single check-in.
  - It has 5 plain sliders: Energy, Mood, Sleep, Focus, Digestion.
  - The heading reads "How was today?" with a 1 (low) – 5 (good) hint.
- **Existing data is migrated when the page loads:**
  - an old wellbeing log fills the same day's check-in;
  - "Inner weather" becomes Mood, and the other two old sliders had no match;
  - notes are combined;
  - the old data stays stored as it was.
- **Planner.**
  - It reads the merged check-ins ("in your recent check-ins").
  - The save button follows the chosen day ("Save check-in for Dec 3").
  - A day you only open no longer counts as a check-in with default 3s.
- **Summary for my doctor.**
  - It now lives only in the planner. "Print with my summary" and "Copy" include a summary from the last saved visit, or the last 3 months, until today.
  - The summary button and its menu item are gone.
- **Tabs.**
  - The tabs are now "Daily check-in", "Medication" and "Lab results".
  - The medication tab only holds medication periods and the timeline.
  - The period bar reads "Your entries from: Last 7 days / 30 days / 3 months / All time / Custom".
- **Headings.**
  - The two-line heading with coloured italics is kept only on the landing page and in "Living with both".
  - The others are now one plain line: "Built over the years.", "Find gluten-free places near you.", "Track how you feel.", "How was today?", "Your medication.", "Your thyroid in numbers."
- **Map.**
  - When OpenStreetMap is overloaded it sometimes sends an error page instead of data, and the page used to show the raw error.
  - It now shows "The map service is busy…".
  - All map messages are translated to Polish.
- **Polish.**
  - Numbers use decimal commas (2,0; 5,6 mIU/L).
  - All new texts are translated.
- Cache-bust version: `20261209-merge`.

## 2026-12-09 — Month arrows in the journal calendar

- The tracker's "Your month at a glance" now has ‹ › arrows with the month name, so you can go back to earlier months and add or read notes there.
- You can move forward up to the current month.
- Clicking a day still opens that day's note and check-in.
- Polish labels have been added in `i18n.js`.
- The calendar arrows are now small, borderless chevrons next to each other on the right, with the month name on the left.

## 2026-12-09 — Stars always the same on the first visit

- The section stars were counted from each section's height while the page was still loading. On a first, uncached visit the sections were briefly much taller, so far too many stars appeared along the edges.
- The stars are now built once images and fonts have loaded.
- Each section has its own fixed seed and a cap of 16 edge stars, so every visit looks the same.

## 2026-12-09 — Shorter planner sheet, EN / PL language switch

- **Planner:**
  - each section of the sheet shows its first 3 points, and a "+ N more" button opens the rest, so the sheet is about half as long;
  - on desktop the left column (doctor and date) stays in view while you scroll the sheet.
- **Language switch:**
  - "EN / PL" sits in the top bar, next to the profile button. On phones it shows a single button with the other language.
  - The choice is remembered, and the page reloads at the same scroll position.
- **New file `i18n.js`:**
  - It holds the Polish dictionary and swaps every visible text, label, placeholder and message.
  - It also translates text the scripts add later (guide tips, planner, map messages, summary, account window), plus the copied text and confirm dialogs.
  - Dates use Polish month names.
  - The English site code is untouched.
  - To add another language, add a dictionary and a button in `i18n.js`.
- Cache-bust version: `20261209-lang`.

## 2026-12-09 — Planner: no calendar, calmer look

- Removed "Add to calendar" (the `.ics` download) along with its code. The date field stays and shows in the sheet title.
- **Friendlier layout:**
  - shorter intro ("Choose who you're seeing. We'll gather what's worth mentioning from your notes.");
  - the bordered Print / Copy buttons are now two quiet text links under the sheet ("Print with my summary · Copy");
  - "+ note" is now a small round pencil ✎ that turns lavender when a note exists;
  - the "points ready" counter and the save hint are gone;
  - more space between points with soft dividers and lighter section headings;
  - on desktop the reorder and delete buttons on your own questions only appear on hover.
- Cache-bust version: `20261209-simple-plan`.

## 2026-12-09 — Planner remembers what was already covered

- **Saving a visit now marks the ticked points as covered**, so they don't come back in later plans:
  - **Doctor tips** (e.g. "Keep eating gluten until you are tested") are covered for good once raised.
  - **Points from your notes** are covered for that exact wording. A new value, such as a new TSH result or a new average, produces new text and comes back.
  - **Your own questions** are removed from the list if they had a note (answered). Questions saved without a note stay for next time.
  - Points that were unticked during the visit were not raised, so they stay.
- A line under the list ("4 points already covered at a past visit. Show them") reveals covered points crossed out, each with **"↺ ask again"** to bring it back. A section with everything covered says "All covered at a past visit."
- The plan refreshes straight after saving a lab result, medication, daily log or check-in in the tools.
- Stored in the plan as `covered` (keys) and `showCovered`.
- Tested: saved a gastroenterologist visit; 5 raised points hidden, the unticked point kept, the answered question removed and the unanswered one kept; "ask again" restores a point; a new TSH value (6.1) shows again while the old one (5.6) stays covered. Test data removed and previous data restored. Cache-bust version: `20261209-covered2`.

## 2026-12-09 — Planner: notes on the list instead of visit mode

- Removed "Start visit mode" (the full-screen, one-question-at-a-time view). I found it unclear.
- Every point on the "For my appointment" sheet now has a small **"+ note"** button that opens a note field ("What did they say?"). Once filled, the button turns lavender and reads "note".
- **Save this visit** under the list stores the ticked points with their notes in Past visits, then clears the notes for next time. Notes are kept in the plan until then, so they survive a reload and are synced to the account.
- Past visits now show only the points that have a note, plus a line such as "+ 8 other points raised without a note", instead of a "No note" under every point.
- Print shows the note under a point, or an empty answer line if there is none; Copy adds "→ note" under the point.
- Tested: two notes, save, history, print/copy text. The test data was removed and the existing data restored. Cache-bust version: `20261209-notes2`.

## 2026-12-09 — "Before your visit" becomes an appointment planner

The static "For my appointment" checklist did the same for everyone and used none of the data entered elsewhere on the site. It is now a planner that ties the site together.

1. **Who are you seeing?** GP / family doctor, endocrinologist, gastroenterologist or dietitian. Each gives its own list, e.g. the gastroenterologist list starts with "Keep eating gluten until you are tested", and the endocrinologist list covers TSH, FT4, dose and tablet timing.
2. **From your notes:** points generated from the person's own data over the last 60 days:
   - low averages (2.5 or less out of 5) for energy, sleep, focus, mood or digestion, and high stress (3.5 or more);
   - the latest lab result for each test that is outside the lab's range, with value, unit and date;
   - medication started in the last 90 days, plus the questions saved with it;
   - the two latest free-text notes.

   With no data, a hint links to the tracker and lab results.
3. **Your questions:** add your own, move them up or down, delete them.
4. Every point has a checkbox. Ticked means "I'll bring this up"; unticked points fade out and are left out of the visit.
5. **Visit mode:** a full-screen card shows one point at a time in large type, with a "What did they say?" note field, Back and Next, and "Finish and save". Finished visits are stored and listed under **Past visits**, which can be expanded, showing doctor, date, every point and its answer, and can be deleted.
6. **Print with my summary:** prints the plan with an empty answer line under each point, followed by the "Summary for my doctor" on the next page. **Copy** puts the plan and the summary text on the clipboard.
7. **Add to calendar:** once a date is set, downloads an `.ics` reminder for that day, with an alert the day before and preparation notes for the chosen doctor.

- Storage: `in-common-visit-plan-v1` (doctor, date, left-out points, own questions) and `in-common-visits-v1` (saved visits). Both are synced to the prototype account. The account dialog shows "Questions planned" and "Visits saved" instead of "Checklist items ticked". The old checklist key and script are removed.
- Menu hint is now "Plan questions, take notes"; the guide's tip is "Seeing a doctor soon? Plan it here, I'll keep the notes."
- Tested with sample data (low energy, sleep and digestion, high stress, TSH 5.6 above range, levothyroxine started 30 days ago with a question, a note): 8 points from notes, switching doctor, a left-out point, adding and reordering questions, visit mode with notes, saving to history, print layout (print dialog stubbed) and the `.ics` content (download stubbed). Phone layout checked. Sample data was removed afterwards. Cache-bust version: `20261209-planner`.

## 2026-12-09 — Menu: "In numbers" removed

- Removed the "In numbers · 1 in 62, one in a crowd" link from the In Common dropdown. The section itself stays on the page. The dropdown now lists What do they share? · Living with both · Before your visit. Cache-bust version: `20261209-menu`.

## 2026-12-09 — Guide speech bubble: comic style

- The guide's bubble is now a comic speech bubble: cream fill, dark plum text, a 2.5 px dark outline, 20 px rounded corners and a hard 4/5 px shadow.
- A slanted tail (two stacked CSS triangles, outline and fill) points down at her head. When she is on the right half of the screen the bubble and the tail flip to point the other way. The × is dark and turns coral on hover.
- Phone: slightly smaller text and padding. Cache-bust version: `20261209-bubble`.

## 2026-12-04 — Phone pass

Went through the whole page at 375 × 812. Nothing overflows sideways. Fixed:

- **Guide on phones:**
  - smaller (72 px tall instead of 92);
  - only the greeting tip opens by itself; later tips light a small coral dot on the character (with a short ping) and open when she is tapped. Before, the bubble kept popping up mid-screen over text (checklist, Living with both, map panel).
  - Section tips now switch a little earlier (observer margin −35% / −55%) so they match the section better.
- **Small print raised to 13–14 px:** the "What helps" tip (was 10 px), map place count, tag badges, "View OpenStreetMap entry" links, place notes, filters and map status.
- **Tap targets:** glossary pins 32 px, text links and "Next / Back" links get 8 px vertical padding, filter chips at least 38 px tall, OSM links and list jumps padded.
- Cache-bust version: `20261204-phone`.

## 2026-12-02 — Character's face as the account picture

- The guide script now also crops the character's head and shoulders from the front pose (a 160 px square) and shares it as `window.__guideFace` with a `guideface` event.
- **Profile button:** shows the face instead of the person icon. When logged in it gets a coral border and glow; the initial letter is no longer used.
- **Account dialog:** the face sits above "Welcome back" / "New here" when logged out, and beside "Hi, {name}" in the account view.
- Tested logged out and logged in; the test account was removed afterwards. Cache-bust version: `20261202-pfp`.

## 2026-12-02 — Guide walks across the screen and can be dragged

- **Walking across:** the guide's horizontal position follows how far down the page you are. At the top she stands at the left; at the bottom she reaches the right, stopping short of the Home button. Moves ease smoothly. Scrolling back up walks her left and she faces left.
- **Drag and drop:** press and hold on the character (mouse or finger) and drag her anywhere. She tilts as if held. On release she falls back to the bottom with gravity and a small squash on landing, then keeps walking from where she landed: the drop position is kept as an offset to the scroll position. A drag does not open the tip; a plain click still does.
- The speech bubble now sits above her head and flips to her left side when she is on the right half of the screen.
- Tested on desktop: 10 → 1077 px from top to bottom of the page; dragged up 300 px and right 400 px, fell back to the bottom and kept the offset. On a 375 px phone she walks 10 → 257 px with no horizontal overflow. Cache-bust version: `20261202-guidewalk`.

## 2026-12-02 — Version 3 removed

- I didn't like the "Salvatore"-style v3, so it is removed completely: all v3 CSS, the v3 script (eyes close-up, section blob edges, capsule band, cut-edge filter) and the `?v3` switch. The site is back to the v2 version with the guide character. Cache-bust version: `20261202-nov3`.

## 2026-12-02 — V3: muted palette, one cut-out rule

- The colours were too bright for the topic. The palette is now muted: night #16121f, muted indigo #2a2347 / #2f2752, dusty violet #3a3160 / #4a3f7a / #8b7fc0, deep mauve #6e3b55 for Celiac (instead of hot pink), dusty rose #d99ab3 as the accent (instead of neon pink), and cream #ece3de instead of pure white.
- The explainer animations, glossary drawings and menu colours are toned down to match; the leftover coral bits are now rose.
- **One rule for cut-outs:** only the decorative layers are paper. These are the eyes close-up, the blob edges between sections and the capsules. They all share the same hand-cut edge (`#cutEdge`) and the same soft shadow (0 6 px, 38% night). Cards and tags are now flat, with no paper shadows, so the two kinds don't mix.
- Cache-bust version: `20261202-v3muted2`.

## 2026-12-02 — V3 reworked into a cut-paper look

Studied the blinking-eyes shots (around 0:10–0:12) and the later part of *Salvatore* (0:40–0:70): everything is built from flat paper layers stacked on top of each other, with slightly uneven hand-cut edges. The hair is overlapping blobs in several indigo tones; the eyes are white almonds with black slit pupils and a hatched nose between them; 0:48 shows rows of rounded capsules in violet tones with one in magenta; pink scenes have indigo blobs laid over them.

- **Hand-cut edges:** an SVG displacement filter (`#cutEdge`, fractal noise, scale 7) gives every paper shape a slightly irregular edge.
- **Landing close-up:**
  - bumpy hair in three layered indigo tones over a face;
  - a hatched nose bridge between the two white eyes with black slit pupils, and brush strokes under the eyes;
  - eyelids drop as a paper layer to blink every 7 s;
  - on phones it sits under the text.
- **Section edges:** each section starts with three stacked rows of round blobs in the previous section's colours, with a hard paper shadow (indigo over hot pink for Celiac, pinks over ultramarine for Hashimoto's, and so on). Sections are now solid colours instead of gradients.
- **Capsule band:** three rows of rounded capsules (darker end bands, small tabs) in violet tones, with one magenta, slide slowly in alternating directions between Hashimoto's and In Common.
- **Cards and tags** get a hard offset paper shadow, like stacked cut-outs.
- Removed from v3: the diagonal hatching overlay, the glowing orb and the misty eyes from the first v3.
- Cache-bust version: `20261202-v3cut`.

## 2026-12-02 — Version 3 preview (`index.html?v3`): the "Salvatore" look

Based on frames from my animation *Salvatore*: electric indigo and deep violet, near-black, hot magenta backgrounds, stark white; flat shapes without outlines, brush hatching, tired eyes with black slit pupils, and a glowing magenta orb with a lens-flare streak. Normal `index.html` is unchanged; `?v3` adds a `v3` class on top of v2.

- **Section worlds:**
  - landing: electric-indigo glow fading to night;
  - story: misty night violet;
  - Celiac: hot magenta (all text switched to light, tags and toggles in deep indigo);
  - Hashimoto's: ultramarine;
  - In Common: night with a magenta glow.
- **Accents:** hot pink #ff3d8b replaces coral for headings' emphasis, the page line, links, buttons, pins, the Home button and number dots.
- **Texture:** diagonal brush-stroke hatching over the page plus stronger grain. The paper stars, starfield and constellations are hidden in this version.
- **Cards:** flat solid indigo or violet shapes with no borders.
- **Landing art:**
  - a tired face with two white almond eyes, black slit pupils, brush hatching under the eyes and a dark fringe. It blinks every 7 s and its edges fade into the background like mist.
  - a glowing magenta orb with a horizontal flare, slowly pulsing.
- The guide character and account dialog are recoloured to match.
- Cache-bust version: `20261202-v3`.

## 2026-12-02 — No cut corner on bordered boxes

- The account dialog and the guide's speech bubble lost their cut corner: the clipped corner left the coral border broken on the diagonal. Both now have plain sharp corners with a full border, and the × moved into the corner. Cache-bust version: `20261202-accounts3`.

## 2026-12-02 — Accounts (prototype)

- **Profile button** at the top right of the menu bar: a person icon when logged out; the user's initial on coral when logged in.
- **Account dialog** (sharp v2 style, Esc / × / click outside to close):
  - **Log in** and **Create account** tabs. Create account asks for name, email and password (at least 6 characters), with clear error messages.
  - If data was already saved in the browser, an option (on by default) moves it into the new account.
  - When logged in, the dialog shows "Hi, {name}", the email, and counts of what is saved on the account: check-ins, daily logs, medication periods, lab results and ticked checklist items. It also shows the last-saved time, plus "Open my tracker", "Log out" and "Delete account".
- **What is saved to the account:** all tool data, i.e. the localStorage keys `in-common-journal-v1`, `in-common-wellbeing-v1`, `in-common-medication-periods-v1`, `inCommonLabs` and `in-common-visit-checklist-v1`.
  - While logged in, it syncs every 2 s and when the page is hidden or closed.
  - Logging out saves, clears the tools and reloads, so the next person sees nothing.
  - Logging in restores that account's data and reloads. Guest data that was there is kept aside in `in-common-guest-backup-v1`.
- **Prototype only:** accounts live in `in-common-accounts-v1` in this browser, with passwords salted and hashed (SHA-256) but not truly secure. A real version needs a backend (e.g. Supabase in an EU region) for login across devices.
- Tested sign up, auto-save, log out, wrong password, log in (data restored) and delete. Test data was removed afterwards. Cache-bust version: `20261202-accounts2`.

## 2026-11-30 — Version 2 is now the default

- I chose the version with the guide character. The `v2` class is now always added to `<html>`, so the scrapbook-in-space look (sharp tags, section colours, bigger text, thread labels) and the walking guide show at the normal address with no `?v2`.
- Cache-bust version: `20261130-v2default`.

## 2026-11-30 — Guide walks slower

- Walk speed lowered from 8 to **5 frames per second**. Cache-bust version: `20261130-v2guide6`.

## 2026-11-30 — Guide: black fringe parting, slower walk

- The parting in the fringe at the top of the head was cut out, because it opens onto the outer background. The cut-out now closes narrow notches (up to about 14 px) in the outline, but only within 70 px of the top of each head, so gaps by the arms and hands stay transparent. The enclosed gaps removed earlier are protected from refilling.
- The walk slowed from 16 to **8 frames per second**; at 16 it looked jerky.
- Cache-bust version: `20261130-v2guide5`.

## 2026-11-30 — Guide: pupils kept, steady 16 fps walk

- The second cut-out pass was also removing the black pupils. It now only removes enclosed black areas that are long (more than 45 px in one direction), such as the gaps between arm and body, so the eyes keep their pupils.
- Walking now runs on a fixed 16 frames-per-second timer while the page scrolls, instead of swapping frames on scroll events. It stops 0.3 s after scrolling ends and returns to the front pose.
- Cache-bust version: `20261130-v2guide3`.

## 2026-11-30 — Guide cut-out fixed

- Black background was left in the gaps between the arm and the body, because those gaps are enclosed by the outline and the edge flood fill can't reach them. A second pass now also removes enclosed dark blobs larger than 500 px (and wider than 6 px), so details like pupils stay.
- All six poses were checked on a light background with no black left.
- Cache-bust version: `20261130-v2guide2`.

## 2026-11-30 — V2: sharper shapes + the author's character as a guide

- **Sharper (v2):**
  - Stickers are now flat parallelogram tags (clip-path) instead of rounded pills.
  - Tape strips are removed.
  - Cards, panels, tabs and buttons go from rounded or leaf corners to about 2–3 px.
  - Story cards, the glossary card, the Living-with-both card and the tool panels get one cut corner at the top right.
- **Guide character (v2):** my own character from my "Character design" sheet (`assets/guide/character-sheet.jpg`).
  - The page cuts it out in the browser: flood fill of the black background from the edges, then a 2 px grow to keep the black outlines. It is split into poses by empty columns (front, side, four walk frames).
  - The character stands at the bottom left. While the page scrolls it cycles the walk frames (flipped when scrolling up); when scrolling stops it stands facing front.
  - A sharp-cornered speech bubble with a coral border gives one tip per section: landing, story, celiac explainer, map, glossary, Hashimoto's explainer, tools, In Common, Living with both, checklist. It hides after about 6.5 s. × closes the tips; clicking the character shows them again.
  - Smaller on phones; hidden when printing.
- Cache-bust version: `20261130-v2guide`.

## 2026-11-30 — Version 2 preview (`index.html?v2`): "scrapbook in space"

The normal page is unchanged; adding `?v2` to the address switches it on (a class on `<html>`, so the two can be compared side by side).

1. **Stickers and tape**
   - Small-caps labels become rotated pill stickers with a hard paper shadow, coloured per section: hero paper, story lavender, Celiac coral, Hashimoto's lavender, In Common a coral → lavender gradient.
   - Story cards, the glossary card, the Living-with-both card and the doctor summary get a strip of tape on top.
   - Giant outlined section numbers "00 / 01 / 02 / 03" sit behind each section's top right.
2. **A colour world per section**
   - Celiac is warm peach (#ffe8dc) with coral accents.
   - Hashimoto's is deeper violet (#3b2e5e) with lavender number dots, meter and headings.
   - In Common keeps plum with half-coral / half-lavender dots.
   - The gradients between sections are matched so there are no seams.
3. **Readability**
   - Bigger type: body 14 → 17 px, UI 13 → 15, small print 12 → 14, labels 11 → 12.5, lede 17 → 19.
   - Brighter small print on dark sections.
   - The orange page line now carries vertical section names (CELIAC · HASHIMOTO'S · IN COMMON) next to its dots, as a "you are here".

Cache-bust version: `20261130-v2`.

## 2026-11-30 — Simpler links

- Removed the coral circles around link arrows across the whole site. Links are now plain text followed by a small coral arrow, with no circle or underline. On hover the text turns coral and the arrow nudges in its direction.
- Cache-bust version: `20261130-arrows`.

## 2026-11-30 — Dividers removed

- The faint dot trails were barely visible and looked odd, so they are removed. The menu, "The question" and the "1 in 62" crowd are now separated by spacing only, with no lines. The circle-arrow links stay.
- Cache-bust version: `20261130-nolines`.

## 2026-11-30 — Calmer: less festive trails, In numbers line replaced

- The star trails felt too festive. They are now just a few faint dots per 240 px (opacity about 0.2–0.35), with no coral sparkles.
- Background sparkles no longer twinkle.
- The line under the "1 in 62" crowd of people is replaced with the same faint dot trail.
- Cache-bust version: `20261130-calm`.

## 2026-11-30 — Star trails instead of hairlines, circle-arrow links

- The thin lines under the menu and above "The question" are now **star trails**: a repeating row of tiny dots at uneven spacing and brightness, with a small coral sparkle about every 240 px (inline SVG background, `--star-trail`).
- Links no longer have underlines. "Explore the connection", "Why I made this", "Next" and "Back to the beginning" now show their arrow inside a **small coral circle**. On hover the circle fills coral and the arrow nudges in its direction.
- Cache-bust version: `20261130-trails`.

## 2026-11-30 — Constellations visible at every width

- The Wheat Ear and The Thyroid were hidden below 1150 px, so I couldn't see them. They are now part of the layout instead of floating:
  - **Wheat Ear:** second column of the landing grid, beside the description; under the links on phones.
  - **Thyroid:** centred above "00 / Where this comes from" in the story heading.
- Both scale with the screen, so they never overlap text. Cache-bust version: `20261130-constellations2`.

## 2026-11-30 — Stars off the text, plus constellations

- **Landing:** only two cut-out stars remain. The big lavender star is smaller (about 140–220 px) and tucked half off the bottom-right corner, away from the text; the coral sparkle after "connected." stays. The paper-with-hole and small sparkles were removed from the landing.
- **Section starfields:** sparkles now sit only in the side margins (0–5% and 95–99% of the width), and the bigger paper star in each section hangs half off the edge, so nothing blends into text. Tiny dots stay everywhere.
- **Constellations** (stars joined by thin lines, like the Little Dipper). Their lines draw in when scrolled into view, then the stars and a small label fade in:
  - **The Wheat Ear:** landing, right side next to the description (wide screens only);
  - **The Thyroid:** top left of the "Built over the years" story section (wide screens only);
  - **The Pill:** centred at the very end of the page under "Back to the beginning" (all sizes).
- Cache-bust version: `20261130-constellations`.

## 2026-11-30 — Space theme across the whole page

- The condition cut-outs (thyroid, wheat, pill, gluten-free sign) are removed; I didn't like them. The paper cut-out stars are back, now **by default** on the landing (no `?stars` needed):
  - a big lavender five-point star;
  - a paper sparkle with a hole;
  - small coral and lavender sparkles;
  - a coral sparkle after "connected." in the title.
- **A starfield behind every section** (hero, story, Celiac, Hashimoto's, In Common), generated in JavaScript with a fixed seed so it looks the same on every visit:
  - tiny dots like distant stars (light on dark sections, faint plum on the light Celiac section);
  - a handful of small four-point sparkles in the palette, about a third of which twinkle very slowly;
  - one larger cut-out star with a hard paper shadow near a side edge of each section.

  It sits behind the content and does not catch clicks.
- The old drifting ✦ characters are hidden, since the new starfield replaces them. Twinkling stops with reduced motion.
- Cache-bust version: `20261130-space`.

## 2026-11-30 — Preview: condition-related cut-outs instead of stars

- The cut-out preview (`index.html?stars`, or `?cutouts`) now uses shapes tied to the conditions instead of stars, in the same flat paper style with hard shadows and only site colours:
  - a big lavender **thyroid** butterfly (two lobes and an isthmus) on the right;
  - a paper **wheat ear**;
  - a half-paper, half-lavender **levothyroxine pill**;
  - a round **gluten-free sign** (purple wheat crossed out in coral);
  - a small coral **wheat ear** right after "connected." in the title.
- Phones: the title wheat, the thyroid near the bottom right and the pill near the bottom left.
- Cache-bust version: `20261130-cutouts2`.

## 2026-11-30 — Landing: title lower + cut-out stars preview

- The big title now sits lower, right above the description: the grid content is pushed to the bottom and the row gap between title and text is removed.
- **Preview version (`index.html?stars`):** paper cut-out stars on the landing, in the site palette, with flat hard shadows as if cut from paper and laid on the page:
  - a big lavender five-point star half off the right edge;
  - a paper four-point star with a cut-out hole;
  - small coral and lavender sparkles;
  - a coral sparkle "sticker" right after "connected." in the title.

  The small drifting stars are hidden in this version. On phones only the title star, the big star near the bottom and one small sparkle remain. The normal `index.html` has no cut-out stars.
- Cache-bust version: `20261130-cutout`.

## 2026-11-30 — Landing: start card removed

- Removed the "Where do you want to start?" card together with its orbits and Celiac / Hashimoto's nodes; it felt useless. The landing is now just the huge title, the description with its two links, and the question in the footer. The unused card script is harmless.
- Cache-bust version: `20261130-nocard`.

## 2026-11-30 — Landing v5: huge left-aligned title + plain description

- The title "Two conditions, connected." is now huge and runs across almost the full width, left-aligned, on two lines ("connected." in coral, about 9.4vw).
- Below it, on the left: the "CELIAC DISEASE · HASHIMOTO'S · GLUTEN" label and a plain description of what the site is:
  - who it's for (people living with both conditions);
  - how the two relate (one reacts to gluten in the gut, the other affects the thyroid);
  - what you can do here (learn how they are linked, find gluten-free places, track symptoms and medication, bring a summary to the doctor);
  - plus the two links.
- On the right, the "Where do you want to start?" card stays, with the orbits behind it. The question stays in the footer.
- Phones: the title wraps to fit, and the card sits under the description.
- Cache-bust version: `20261130-bigtitle`.

## 2026-11-30 — Landing v4: back to the original orbit + card, clearer words

- The line-drawing landing didn't work for me; going back to the original layout (orbits, Celiac / Hashimoto's nodes, central card) while keeping the feedback fixes.
- **Text:**
  - Eyebrow "CELIAC DISEASE · HASHIMOTO'S · GLUTEN"; headline "Two conditions, connected."
  - One plain lede: they often come together; one reacts to gluten in the gut, the other affects the thyroid; the site puts both in one place.
  - "Explore the connection ↓" now goes to the celiac explainer. "Why I made this ↓" is kept.
- **Card "Where do you want to start?":**
  - The tabs Celiac / Both / Hashimoto's now only switch the card's content. Before, they jumped down the page at once, which is why they seemed to "do nothing".
  - Each tab has concrete copy: "Gluten damages the gut." / "The same immune system, the same gut." / "The thyroid slows down."
  - The card's link goes to the matching explainer.
- **Footer:** the question is now always visible across the bottom ("THE QUESTION · How can one place connect…"). "Less fragmented. More you." and the hidden toggle are gone.
- Cache-bust version: `20261130-orbit2`.

## 2026-11-30 — Landing v3: the line starts on the home page

- Replaced the two-circle landing (not liked) with the direction chosen from four options: the orange line from the story section now starts on the home page.
- **Right side:** a single orange line draws itself over about 3 seconds on load. It comes down from the top, loops into a thyroid (butterfly) shape, winds down into a wheat ear with three pairs of grains, and runs off the bottom of the screen. A faint dashed guide shows the full path, and the labels "THYROID" and "GLUTEN" fade in once it is drawn. It appears instantly with reduced motion.
- **Left side, short and simple:**
  - "Celiac disease and Hashimoto's."
  - One plain lede: two autoimmune conditions that often come together; one reacts to gluten in the gut, the other affects the thyroid.
  - The question in lavender.
  - Four keywords as plain text links: Food · Symptoms · Medication · Daily life. They go to the map, the tracker tab, the medication tab and Living with both.
  - "Follow the line ↓".
- On phones the line sits under the text.
- Cache-bust version: `20261130-line`.

## 2026-11-30 — Feedback round: simpler landing, Jost, no em dashes

Based on outside feedback ("very busy", "empty slogans", "the question behind it is the essence", "font gives away Claude").

- **Landing page rebuilt around one message:**
  - "Celiac disease and Hashimoto's often come together." plus two simple sentences (both autoimmune, both linked to the gut and gluten).
  - The former hidden "question behind it" is now visible under the lede: "How can one place connect celiac and Hashimoto's care, so everyday life feels simpler?"
  - Four keyword buttons that actually go somewhere: Food (gluten-free map), Symptoms (opens the Mind-body tracker tab), Medication (opens the Medication & meals tab), Daily life (Living with both).
  - One "Scroll to begin ↓" link.
  - Removed the slogans ("Your health is connected", "Two conditions. One whole you.", "Less fragmented. More you."), the orbit card with Celiac / In common / Hashimoto's tabs, and the footer.
  - New simple visual: two overlapping circles (coral celiac with a wheat ear, lavender Hashimoto's with the thyroid) and "Gluten + the gut" in the overlap.
- **Font:** everything is now **Jost**, a free Futura-style geometric sans. Bricolage Grotesque and Onest are gone.
- **"Built from lived experience" → "Built over the years."**
- **Em dashes removed** from all visible copy (explainers, glossary, Living with both, checklist, summary text, page title). Only two code comments still contain one.
- **Alignment:** the "Inside the gut" label in the villi animation now lines up with the text column at every width.
- Cache-bust version: `20261130-simple`.

## 2026-11-30 — Body font: Onest

- Instrument Sans felt too close to Claude's interface, so the body and UI font is now **Onest** (Google Fonts, 400–700). Six sans-serif candidates were compared on the same text before choosing.
- Headings stay in Bricolage Grotesque. Cache-bust version: `20261130-onest`.

## 2026-11-30 — Less "AI look": grain, fewer stars, no glows, new fonts

- **Paper grain:** a fine grey noise texture (inline SVG `feTurbulence`) is fixed over the whole page at 8% opacity. It sits under pointer events and is hidden when printing.
- **Stars:** each section keeps 3 of its 9 drifting stars, and they no longer move or twinkle. The ✦ next to headings no longer drifts.
- **Glows removed:** the hero's orange halo and centre glow, the blurred circles behind the sections, the glowing drop-shadow on the orange story and page lines, the coral glow on "1 in 62", and the halo in the In Common animation. Hashimoto's and In Common are now plain plum backgrounds.
- **Calmer pins:** glossary pins no longer pulse; they get a smaller hover and a softer shadow. The map's status dot no longer pulses.
- **Fonts:** Manrope → **Bricolage Grotesque** (headings and numbers) and DM Sans → **Instrument Sans** (body and UI), both sans-serif from Google Fonts. Heading letter-spacing is slightly looser to suit them.
- Cache-bust version: `20261130-grain`.

## 2026-11-30 — In Common extras: less "quiz app", more editorial

- Removed "Three small ways in" and the "Whose symptom is it?" guessing game. It felt like a flashcard app and repeated "Living with both". It is also gone from the menu, along with its script.
- **In numbers** is now a full-width editorial band with no card:
  - a huge "1 in 62" (coral 1, paper 62) beside one sentence;
  - a crowd of 62 small people that appear one after another on scroll, after which one of them turns coral and lifts;
  - a short 1.6% vs ~0.7% comparison and the sources.
- **Before your visit** is now a sheet of paper: slightly tilted, with a coral paperclip, faint ruled lines and a folded corner, titled "For my appointment". Ticked items get a coral strike-through. The intro and the "0 of 6 ready · Clear" counter sit beside the sheet. The checklist still saves in the browser.
- Cache-bust version: `20261130-extras2`.

## 2026-11-30 — Horizontal hover menu kept in narrower windows

- The row menu (Home · My story · Celiac ▾ · Hashimoto's ▾ · In Common ▾) with hover dropdowns now stays down to 681 px wide. Before, it switched to the "Menu" button panel at 900 px.
- The "Menu" button panel is used only on phones (≤680 px).
- To fit, the name "Gabriela Turcza" hides below 1060 px and the links get slightly tighter padding between 681 and 900 px.
- Cache-bust version: `20261130-menu4`.

## 2026-11-30 — Menu panel hover fix, original palette only

- Bug: in narrower windows (≤900 px, the "Menu" panel), hovering a section's links applied the desktop dropdown's `translate(-50%)`. The list slid half out of the panel and looked like it disappeared. In the panel, lists are now pinned: no transform, fade or hiding on hover.
- Menu colours now use only the existing palette: coral #ff8552, lavender #b9a4ff, purple #8765dd, paper #fbf5f3, plum #31263e, peach #ffece3, soft lavender #f1eafb. The wheat and pink tones added in the previous step are gone. My story's dot is purple; In Common keeps its half coral / half lavender dot.
- Cache-bust version: `20261130-menu3`.

## 2026-11-30 — Menu: dropdowns stay open, Home link, section colours

- Dropdowns no longer close while you move the mouse onto them. Opening is now handled in JavaScript: a dropdown opens when the pointer enters a section and closes only 0.4 s after it leaves. The gap between a link and its list is gone, and keyboard focus still opens them.
- Added "Home" (→ top) and kept "My story" as plain links.
- Each section has its colour: a dot before every menu item (Home paper, My story wheat, Celiac coral, Hashimoto's lavender, In Common half coral/half lavender), plus a coloured top edge, a numbered heading ("01 · CELIAC"…) and coloured bullets and hover tints inside each dropdown.
- Phones: the same colours appear as dots and left borders in the "Menu" panel. Cache-bust version: `20261130-menu2`.

## 2026-11-30 — Home page menu with section sub-menus

- The top bar now has a menu: My story · Celiac ▾ · Hashimoto's ▾ · In Common ▾. It replaces the "A more connected way to care" link; the name stays on the right.
- Hovering (or keyboard-focusing) a section opens a light dropdown listing its interactive parts, each with a one-line hint:
  - **Celiac:** What is celiac disease? · Gluten-free map · Glossary
  - **Hashimoto's:** What is Hashimoto's? · Mind-body tracker · Medication & meals · Lab results · Summary for my doctor
  - **In Common:** What do they share? · Living with both · Whose symptom is it? · In numbers · Before your visit
- The three Hashimoto's tool links switch to the right tab and scroll to the period bar. "Summary for my doctor" opens the summary.
- Touch screens: the first tap on a section opens its dropdown. Escape or a click outside closes it.
- Phones (≤900 px): a "Menu" button with an animated icon opens one panel listing every section and sub-link.
- New ids for anchors: `gf-map`, `hashimoto-tools`, `sorter`, `in-numbers`, `visit-checklist`. Cache-bust version: `20261130-menu`.

## 2026-11-30 — Glossary: collapsible full list

- Under the illustration and its card there is now a closed-by-default "See all words as a list" panel (`<details>`).
- When opened it shows all 16 terms with their definitions, grouped into Food & kitchen, Body & tests and Looks similar, but isn't celiac: three columns on desktop, one on phones.
- Each term has its coral number. Clicking the term selects it in the definition card and scrolls to its scene in the illustration.
- Cache-bust version: `20261130-gllist`.

## 2026-11-30 — Glossary turned into an illustration

- The glossary grid of pill-shaped cards is replaced by two illustrated scenes drawn as inline SVG in the site colours:
  - **In the kitchen:** oats jar, soy sauce, a packet with the crossed grain symbol, a "<20 ppm" badge and "may contain" text, a toaster with toast that pops up and crumbs that fall, a bread loaf with a wheat stalk, and a fryer with a "GF" flag and rising steam.
  - **At the doctor's:** a magnifying glass over villi, floating Fe/B12/D nutrients, a microscope, a calendar with bread days, blood test tubes, an arm with a small rash, and a "Looks similar, but isn't celiac" sign.
- 16 numbered coral pins (pulsing) sit at the corners of the objects. Clicking one shows a dark definition card with its number, category, term and definition, plus ←/→ to step through all 16. On phones the card opens right under the scene you tapped.
- Search and filter chips are removed; the illustration replaces them. Animations stop with reduced motion. Cache-bust version: `20261130-glossart`.

## 2026-11-30 — Celiac glossary and "Living with both"

- **Celiac glossary** ("A small celiac glossary"), under the map at the end of the Celiac section:
  - 16 terms in three groups: Food & kitchen, Body & tests, and Not the same as celiac.
  - Includes gluten, cross-contact, dedicated GF, "may contain", 20 ppm, hidden gluten, oats, crossed grain symbol, villi, tTG-IgA, endoscopy & biopsy, gluten challenge, dermatitis herpetiformis, malabsorption, gluten sensitivity and wheat allergy.
  - Search box plus category filters. Each term opens like an accordion (`<details>`), on coloured leaf-shaped cards.
  - The page thread now swoops to Hashimoto's after the glossary instead of after the map.
- **In Common: "Some answers live in the in-between" replaced** by "Living with both. Some things add up."
  - Removed the static Venn diagram and the Symptoms / Food / Medication threads, which still had placeholder copy ("Your project notes…").
  - New explorer with 8 everyday effects: weight, energy, digestion, iron, mood & focus, bones, hair & skin, feeling cold. Each is tagged "adds up" or "pulls apart".
  - For each one: a tug chart (Hashimoto's bar, Celiac bar and a "With both" bar; for opposite pulls a white marker swings around the middle), one line per condition, what it means to have both, and a coral "What helps" tip.
  - Encouraging footnote at the end. On phones the list becomes a horizontal scroll row.
- Cache-bust version: `20261130-both`.

## 2026-11-30 — In Common opens with "What do they have in common?"

- Same pattern as Celiac and Hashimoto's: the "03 / In common" eyebrow, then a full-width explainer on the dark background, then the existing "Some answers live in the in-between" content.
- Copy: a short definition plus three facts: shared genes (HLA-DQ2, HLA-DQ8), the same immune misfire (gut lining vs thyroid), and one affecting the other (an inflamed gut absorbs less levothyroxine, iron and selenium).
- Animation: the gut (villi) on the left, the thyroid on the right, and the immune system as a glowing circle in the middle. Three buttons:
  - **Shared genes**: a turning double helix in the centre sends lavender dots to both organs.
  - **The same misfire**: immune cells leave the centre and circle both organs.
  - **Gut → thyroid**: coral dots travel along an arc from gut to thyroid; some fade and drop off ("lost on the way").
- The legend and caption change with each button. Labels shorten on phones. Runs only on screen; still image with reduced motion. Cache-bust version: `20261130-link`.

## 2026-11-30 — Page thread no longer touches text

- Measured the orange page thread against every line of text at 375, 716, 900 and 1280 px. On desktop it was already clear; on narrow screens it ran 11 px from the text and the section dots touched the eyebrows.
- On narrow screens (left margin under 60 px) the line now sits closer to the edge (38% of the margin instead of 50%).
- On phones (≤650 px) the Celiac, Hashimoto's and In Common sections get a 38 px left margin (was 22 px), and the full-width explainer bands are shifted to match.
- Result: at least 18 px between the line (and its dots) and any text at all tested widths. Cache-bust version: `20261130-thread`.

## 2026-11-30 — Sections now open with "What is…?" explainers

- **Celiac** now opens with "What is celiac disease?": a short definition, three numbered facts (about 1 in 100 people; the villi flatten so nutrients and medicine are absorbed less well; the only treatment is a lifelong gluten-free diet), then the full-width villi animation. It moved from under the map to the top of the section.
  - Three states: Healthy gut / Celiac + gluten (gold gluten particles, flattened villi, much less absorbed) / Gluten-free, healing (villi grow back partway). The villi now animate smoothly between states.
  - Legend, an "Absorbed into the blood" meter and a caption sit below.
- **Hashimoto's** now opens with "What is Hashimoto's?": a definition, three facts (T4/T3 and what they do; hypothyroidism symptoms; levothyroxine and TSH), and a new full-width animation on the dark background.
  - A butterfly-shaped thyroid sends coral hormone dots out "to the body".
  - Three states: Healthy thyroid / Hashimoto's (immune cells gather on the gland, which shrinks and gets patchy; much less hormone) / With levothyroxine (white tablets come in and turn into hormone, so the level is topped up again).
- Both animations run only while on screen and show a still image with reduced motion. On narrow screens the side labels become plain arrows.
- The "02 / Hashimoto's, in context" eyebrow now sits above the explainer. Cache-bust version: `20261130-explain`.

## 2026-11-30 — Villi animation moved to Celiac, full width

- The "where the pill goes" animation left In Common and now sits at the end of the Celiac section, under the map, as a full-bleed band (edge to edge, no card or background).
- New intro copy: "Where the gluten damage happens — and where the pill goes." Toggle Healthy lining / Untreated celiac, a "Reaches the blood" meter and a caption below.
- The SVG is drawn in real pixels for the current width and redrawn on resize, so the villi are never stretched. The pills animate only while the band is on screen; with reduced motion the band shows a still image instead.
- In Common now has three extras (sorter, numbers, checklist). The numbers card spans the full width, with the dot grid on the right.
- Cache-bust version: `20261130-villi`.

## 2026-11-30 — In Common: four interactive extras

Added an "Explore the overlap" block under the thread explorer in the In Common section:

1. **Whose symptom is it?** — ten symptoms, one at a time; the visitor picks Thyroid, Both or Celiac, gets a one-line explanation, and the symptom drops into its column. Ends with a score and "Try again".
2. **In numbers** — 62 dots fade in on scroll and one lights up coral: about 1 in 62 people with autoimmune thyroid disease also has celiac disease (1.6% vs ~0.7% in the general population). Sources: Roy et al., *Thyroid* 2016; Singh et al., *Clin Gastroenterol Hepatol* 2018.
3. **Where the pill goes** — an animated SVG of the small intestine. "Healthy lining" (tall villi, most dots reach the bloodstream) vs "Untreated celiac" (flattened villi, fewer reach it). Pauses off-screen; static under reduced motion.
4. **Before your visit** — six checklist items (stay on gluten until tested, thyroid tests, iron/B12/folate/vitamin D, levothyroxine timing, diet changes, bring the doctor summary). Saved in localStorage key `in-common-visit-checklist-v1`.

Styles appended at the end of style.css (plum blocks, leaf corners, sans-serif only). Cache-bust version: `20261130-common`.

## 2026-11-29 — Hashimoto's tools: time periods
- **Changes:** Added a shared period bar above the three tools (7 days, 30 days, 3 months, All, Custom from–to) that filters every view. Check-ins and daily wellbeing logs can now be saved for "one day" or "a period" (from–to), and the save buttons change to "Save for this period". New history views: a heat strip per measure across the chosen period (check-ins and daily logs) with notes grouped by consecutive days, a medication timeline with bars for each period (ongoing ones fade out), and lab charts limited to the period. "Summary for my doctor" builds one overview of the chosen period (averages, notes, medication periods, lab results with range flags) that can be printed (print shows only the summary) or copied as text.
- **Verification:** Tested locally with sample data at 1280px and 375px: range saving, filtering, timeline, summary text, print layout rules; no console errors. Sample data removed afterwards.

## 2026-11-29 — Hashimoto's tab 03: Lab results instead of Food finder
- **Changes:** Removed the Food finder (three fixed gluten prompts that duplicated the Celiac map and sat in the wrong section). Added "Lab results": log TSH, Free T4, Free T3, Anti-TPO, ferritin, vitamin D and B12 with date and the lab's own range; see each test as a line chart with the range shaded and out-of-range points highlighted; a short plain-language note explains each test; results can be deleted and are saved only in this browser.
- **Why:** Keep every Hashimoto's tool about the thyroid, and make it useful for appointments.
- **Verification:** Added four sample TSH results locally: chart, range band, out-of-range highlighting, list and delete all work; no console errors.

## 2026-11-29 — Back to home from every section
- **Changes:** Added a floating "Home ↑" pill (bottom right) that appears once the hero is out of view and scrolls back to the top; on phones it is a round coral ↑ button.
- **Verification:** Checked locally at 1280px and 375px: hidden on the home screen, visible in every other section, click returns to the top.

## 2026-11-29 — Calm pass: sans-serif only, fewer colours at once
- **Changes:** Removed the Fraunces serif (all headings, notes and captions are back to Manrope / DM Sans). Toned down the colour blocks: story cards are calm plum leaves with a coral/lavender number, wellbeing scores share one quiet tone, panel icons are neutral, place cards are neutral with a coloured number, and the big 01/02/03 numerals are gone. Colour blocks stay only where colour means something: the three food-finder question types and the coral "Try asking" block in In Common. Leaf-shaped corners stay.
- **Why:** Feedback that the page felt overloaded and the serif did not fit.
- **Verification:** Checked locally at 1280px and 375px; no serif fonts left, no horizontal scroll, no console errors.

## 2026-11-29 — Info boxes as colour blocks with organic shapes
- **Changes:** Replaced the look-alike translucent boxes with solid colour blocks (coral, lavender, cream) and asymmetric "leaf" corners (big–small–big–small, mirrored on alternate items). Story card fronts are coral/lavender/cream with dark text; Celiac place cards are soft lavender (peach for 100% GF) with coloured number bubbles; Hashimoto's panels are solid plum leaves, wellbeing scores are coloured blocks, food-finder prompts are coloured leaves with a dark round icon; the In Common question is a cream card with a coral "Try asking" block. Also stretched the map to fill its panel (removed an empty strip under it).
- **Why:** The boxes blurred together; colour and shape now tell them apart.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors.

## 2026-11-29 — Editorial pass: fewer frames, clearer kinds of text
- **Changes:** Added Fraunces italic as a "personal voice" serif: the emotional half of every headline (connected., lived experience., gluten-free place., your patterns., in the in-between.), story card titles and numbers, Hashimoto's panel titles, the zipper reading and the In Common question. "From my experience" notes became pull-quotes (big serif quote mark, accent rule, no box). Small print (disclaimers, panel notes, footnotes) is now unboxed serif italic captions. Each section has its own accent (Celiac coral, Hashimoto's lavender, In Common peach). Removed inner borders in Hashimoto's, added large faint chapter numerals 01/02/03 behind the tool panels, colour-coded the food-finder cards with a top stripe, and gave the In Common thread card an accent rule.
- **Why:** Many similar framed boxes blurred together; now UI, personal voice and fine print each look different.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors.

## 2026-11-29 — Seamless Hashimoto’s → In Common
- **Changes:** Moved background glows and the decorative ring away from the shared edge so the two dark sections meet without a visible step; the page line now re-measures when any section, tab or place list changes size.
- **Verification:** Checked locally at 1280px.

## 2026-11-29 — Hero flows into the story section
- **Changes:** The hero bottom now fades into dark plum instead of white (it used to lead into the light Celiac section); the "Less fragmented. More you." label is readable again.
- **Verification:** Checked locally at 1280px.

## 2026-11-29 — One line through the whole page
- **Changes:** The coral story line now continues past the wheat ear through every section: it sweeps to the Celiac label, runs down the left margin beside the map, makes a wide swoop through the fade into Hashimoto's, runs beside the tools and swoops again into In Common. A node next to each section label lights up when the line reaches it. The path is rebuilt from the real section positions on load and resize; it is drawn fully for reduced-motion users.
- **Why:** Connect the sections visually so the page reads as one story.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors.

## 2026-11-29 — Hashimoto's in the night-plum mood + smoother transitions
- **Changes:** Moved the Hashimoto's section from white "clinical" cards to the same dark plum atmosphere as the hero, story and In Common sections: soft lavender/coral glows, glassy translucent panels, light text, dark fields with a lavender focus ring, coral zipper pull, light primary buttons. Replaced short colour bands between sections with long (~300px) fades (story → Celiac → Hashimoto's), kept glows away from section edges and overlapped sections by 2px to remove hairline seams.
- **Why:** The light version felt like a hospital form; the page now reads as one continuous night-to-day-to-night journey.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors, no visible seams between sections.

## 2026-11-29 — Calmer Hashimoto's section
- **Changes:** Restyled the Hashimoto's tools: tabs became one rounded segmented control (stacked on phones); panels are white rounded cards with more space; all inputs, date fields and textareas share one soft style with a lavender focus ring; "Days taken" are pill chips; every slider uses the same lavender→coral track with a round thumb; daily wellbeing scores are six small cards; empty states are dashed boxes; food-finder cards lift on hover. Smoothed the transition from the Celiac section (removed the dark band and a hairline seam).
- **Why:** The section mixed default browser controls, grey sliders and cramped spacing; it now matches the rest of the site.
- **Verification:** Checked locally at 1280px and 375px for all three tabs; no horizontal scroll, no console errors.

## 2026-11-29 — Site-wide type scale and "My story" narrative (placeholders)
- **Changes:** Added one type scale for the whole site (label 11 · meta 12 · UI 13 · body 14 · lede 17 · h4 16 · h3 24 · h2 40–60 · display 54–88) and removed text smaller than 11px. Added a new "00 / Where this comes from" section after the hero: five rounded story cards that flip on hover (tap/keyboard on touch) with empty placeholder backs, and a coral line that draws itself while scrolling — it forms a thyroid shape near the top and a wheat ear near the bottom. Added small "From my experience" flip notes (empty for now) in the Celiac, Hashimoto's and In Common sections, and a "Why I made this" link in the hero.
- **Why:** Make the hierarchy consistent and calm, and frame the project as coming from years of lived experience with both conditions.
- **Verification:** Checked locally at desktop (1280px) and mobile (375px): no horizontal scroll, no console errors, line draws on scroll, cards flip and stay open on tap.
- **Pending:** Write the five story texts and the three personal notes; confirm card titles.

## 2026-11-29 — Simpler map in the project palette
- **Changes:** Swapped the detailed street tiles for a minimal Esri dark-grey canvas tinted to the site plum/lavender, with soft labels; larger clusters and a whole-city starting view for a calmer, more readable map. Pins, popups, search and "near me" unchanged.
- **Why:** The detailed street map felt too busy and did not match the visual identity.
- **Verification:** Tested locally in Barcelona: tiles and labels loaded, places clustered, no console errors.

## 2026-11-29 — Real street map with live gluten-free places
- **Changes:** Replaced the conceptual SVG world map with real OpenStreetMap tiles (zoom down to street level). Places now load automatically as you move or zoom the map (from zoom 12), starting in Barcelona. Added "GF" pin markers (coral = 100% gluten-free, purple = gluten-free options, grey = limited), grouped clusters with counts, a legend, a "near me" location button, and richer popups (address, opening hours, directions, website, OSM entry). City search now zooms to street level. Added a fallback Overpass server.
- **Why:** Make the Celiac map feel like a real place-finder (similar in use to apps like Find Me Gluten Free) instead of a concept diagram.
- **Verification:** Tested locally: Barcelona loaded 248 tagged places shown as clusters; searching "Kraków" moved the map and listed places; popups open and stay open when results refresh; no console errors.
- **Notes:** Data is OpenStreetMap `diet:gluten_free` tags, not Find Me Gluten Free reviews (their data is not openly available). Location is only requested when the user taps ◎ and is not stored.

## 2026-11-27 — Interactive gluten-free world map and playful visual refresh
- **Changes:** Added an interactive Leaflet world map with place search, area search, category filters, and community-mapped gluten-free listings; refined the project-color map treatment and added playful stars, shapes, stronger type hierarchy, and small interaction details across the site. Updated the Celiac map instructions and kept the interface in English.
- **Why:** Make the Celiac section useful for discovering nearby options and bring more energy to the whole experience while staying within the project palette.
- **Verification:** Confirmed on the published page that the map loaded and returned mapped places for the searched area; confirmed the current map and page assets loaded. Source includes OpenStreetMap attribution and a clear note that tags are incomplete and are not safety certifications.
- **Notes:** Coverage depends on OpenStreetMap tags and the public regional Overpass service; results are not Find Me Gluten Free reviews and should be checked directly with each venue.

## 2026-11-27 — Simplify the map and connect the visual flow
- **Changes:** Replaced the detailed street basemap with a dark, hand-shaped world illustration in the project palette; kept gluten-free place markers, place search, and area search. Added more small animated stars across all four sections and softened the color transitions between sections.
- **Why:** Keep attention on gluten-free places and make the experience feel more cohesive and playful.
- **Verification:** Pending live page review.

## 2026-11-27 — Route map searches to regional OpenStreetMap services
- **Changes:** Routed gluten-free place searches to the OpenStreetMap regional Overpass service that covers the map center, while retaining a manual search button, a short timeout, and area caching.
- **Why:** Avoid relying on one overloaded worldwide query endpoint for every continent.
- **Verification:** Checked that city search and filter controls are wired; live results depend on tagged OpenStreetMap coverage and regional service availability.

## 2026-11-27 — Add playful visual details and stronger prompts
- **Changes:** Added animated star accents, soft color orbits, varied type emphasis, hover feedback, and clearer prompts to explore the map, tracker, and shared-care threads. Kept the project palette and respected reduced-motion preferences.
- **Why:** Make the full site more lively and invite visitors to interact with its tools.

## 2026-11-27 — Replace the sample Celiac map with a live world map
- **Changes:** Added an interactive Leaflet world map with a plum-and-lavender-tinted OpenStreetMap basemap, city search, area-based gluten-free listings, dedicated-GF / dining / shop filters, map markers, and links to source records. Added a visible note that searches go to OpenStreetMap services. Added a clear note about incomplete community tags and venue safety verification.
- **Why:** Make the Celiac section useful for exploring real mapped gluten-free options around the world.
- **Verification:** Reviewed the source and connected it to the OpenStreetMap `diet:gluten_free` tag; live data availability depends on community mapping.

## 2026-11-27 — Enlarge the diary and save every wellbeing log
- **Changes:** Made the diary a larger, rounded card matching the zipper panel, with a roomier calendar and writing area. Daily wellbeing scores and notes save automatically per date, restore when the routine tab is reopened, and remain visible in a saved-log list. Date labels use English regardless of browser locale.
- **Why:** Keep the website language consistent and make daily entries easy to write and revisit.

## 2026-11-27 — Refine the emotion zipper and save each change
- **Changes:** Rebuilt the check-in card around the Figma layout with the original plum, paper, coral, and lavender palette. Mood slider changes now save immediately per selected date; choosing a calendar day restores its sliders and note.
- **Why:** Make the tracker feel closer to the supplied prototype and keep daily entries available after refresh in the same browser.
- **Verification:** Updated the published HTML, CSS, and JavaScript references with a fresh asset version; checked the published tracker and tightened the calendar, journal, and tracker card to fit narrow phone screens.

## 2026-11-27 — Expand Hashimoto’s self-tracking tools
- **Changes:** Reworked the mood check-in as an emotion zipper with four sliders; added a calendar journal, medication-period timeline, and daily wellbeing log. Entries are saved in the visitor’s browser. Added versioned asset URLs so the updated styles and interactions load without stale browser cache.
- **Why:** Bring the Hashimoto’s section closer to the supplied interactive prototype and make the daily tools useful beyond a single visit.

## 2026-11-25 — Route condition choices to dedicated sections
- **Changes:** Added a Celiac section, kept the existing Hashimoto’s tools in their own section, and renamed the shared-care destination to In Common.
- **Why:** Give each home-page topic choice a dedicated place for current and future content.
- **Verification:** Clicked Celiac, In common, and Hashimoto’s on the published page and confirmed each navigates to its matching section.

## 2026-11-24 — Darkened section 03 with a continuous fade
- **Changes:** Changed section 03 to deep plum, updated text and cards for contrast, and made section 02 fade into the same plum at its lower edge on desktop and mobile.
- **Why:** Give the Intersection section a darker canvas without a hard divider between sections 02 and 03.

## 2026-11-24 — Blend sections 02 and 03
- **Changes:** Added a lavender glow at the bottom of section 02 and a matching orbit and gradient at the top of section 03, with a tighter version on mobile.
- **Why:** Make the handoff between the Hashimoto’s tools and Intersection explorer feel intentional and continuous.

## 2026-11-24 — Smoother transitions across scrolls
- **Changes:** Added a subtle lavender fade at the hero’s lower edge and soft coral/lavender gradients through the Hashimoto’s and Intersection sections.
- **Why:** Carry the same color and orbit language across section boundaries.

## 2026-11-24 — Third scroll: The Intersection
- **Changes:** Added an interactive connection explorer for shared symptom questions, food/dining decisions, and medication/meal routines, plus navigation from the second scroll.
- **Why:** Bring the repository’s tri-mode “The Intersection” concept and fragmented-care narrative into the page.
- **Verification:** Reviewed the section structure and connected each topic control to its copy and discussion prompt.

## 2026-11-18 — Smoother transition between scrolls
- **Changes:** Added a gradual plum-to-alabaster transition and carried the orbit detail and lavender accents into the Hashimoto’s section.
- **Why:** Make both scrolls feel like one continuous visual identity while keeping the second section lighter.

## 2026-11-18 — Hashimoto’s second scroll and tool prototypes
- **Changes:** Added a light Hashimoto’s section with interactive symptom check-in, personal routine form, and searchable food prompts; updated project context and memory.
- **Why:** Turn the three MVP utility concepts into an explorable second screen.
- **Verification:** Reviewed HTML section structure and wired tool switching, range values, routine summary, and finder filtering in the page script.
- **Open issues:** Browser preview reload was unavailable in this environment; final visual review remains pending.

## 2026-11-18 — First-screen landing page
- **Changes:** Reworked `index.html`, `style.css`, and `script.js` into a responsive first-screen hero with the Celiac / In common / Hashimoto’s selector, expandable research question, and dark plum canvas with adapted contrast.
- **Why:** Translate the project’s visual identity and connected-care concept into the first view of the website.
- **Verification:** Reviewed the updated source and checked that the controls expose their selected and expanded states accessibly.

## 2026-11-17 — Project definition, research synthesis & initial content update
- **Changes:** Updated `context.md`, `memoria.md`, and `index.html` with the project title (*Dual Autoimmunity: Celiac & Hashimoto’s*), descriptive summary, primary research question, 4Q narrative, MVP feature definitions, and Figma color palette (`#31263E`, `#FBF5F3`, `#FF8552`, `#8765DD`).
- **Why:** Adapt the starter template to the specific research findings, UX architecture (tri-mode toggle), and visual identity defined for bridging Celiac Disease and Hashimoto’s Thyroiditis.
- **Verification:** Reviewed updated Markdown files and HTML structure on GitHub to confirm formatting and intact `#boton` / `#texto` IDs.
- **Open issues:** Implement the split-screen Figma layout, central toggle slider (`Celiac | Intersection | Hashimoto's`), and custom color styles in `style.css` and `script.js`.

## 2026-11-02 — Initial review and documentation
- **Changes:** Reviewed `README.md`, `index.html`, `style.css` and `script.js`; added `memoria.md`, `context.md` and this log.
- **Why:** Document the initial structure and set a base for maintenance.
- **Verification:** Read the four original files; identified a basic HTML page with CSS and JavaScript.
- **Open issues:** Define the final content of the page and improve the design.
