# Registre de canvis (Log)

Aquest fitxer documenta els canvis rellevants del projecte, del més recent al més antic.

## Quan cal afegir una entrada?

Afegeix una entrada quan un canvi:
- modifica el contingut o el comportament de la web;
- afegeix, elimina o reorganitza fitxers;
- corregeix un error;
- canvia el disseny, l'accessibilitat o la compatibilitat;
- modifica una decisió tècnica o un requisit del projecte.

No cal registrar cada petit retoc tipogràfic ni canvis automàtics sense impacte. Agrupa canvis petits relacionats en una sola entrada.

## Procés recomanat

1. Abans d'acabar una tasca, comprova què has modificat amb `git diff` o revisant els fitxers a GitHub.
2. Si el canvi és rellevant, afegeix una entrada nova **a dalt del registre**, just després d'aquestes instruccions i abans de les entrades antigues.
3. Utilitza la data del dia en format ISO: `AAAA-MM-DD`.
4. Escriu què ha canviat i per què, en punts breus. Anota incidències o tasques pendents només si n'hi ha.
5. Inclou `log.md` en el mateix commit que el canvi documentat, sempre que sigui pràctic.
6. Abans de fer el commit, comprova que l'entrada sigui fidel als canvis reals. No anotis tasques com a completades si no s'han verificat.

## Format de cada entrada

```markdown
## AAAA-MM-DD — Títol breu del canvi
- **Canvis:** què s'ha afegit, modificat o corregit.
- **Motiu:** quin objectiu té el canvi.
- **Verificació:** com s'ha comprovat (si escau).
- **Pendents/incidències:** només si n'hi ha.
```

Omet els camps que no siguin pertinents. Mantén les entrades concises i orientades a resultats.

---

## 2026-11-27 — Simplify the map and connect the visual flow
- **Changes:** Replaced the detailed street basemap with a dark, hand-shaped world illustration in the project palette; kept gluten-free place markers, place search, and area search. Added more small animated stars across all four sections and softened the color transitions between sections.
- **Why:** Keep attention on gluten-free places and make the experience feel more cohesive and playful.
- **Verification:** Pending live page review.

## 2026-11-27 — Route map searches to regional OpenStreetMap services
- **Canvis:** Routed gluten-free place searches to the OpenStreetMap regional Overpass service that covers the map center, while retaining a manual search button, a short timeout, and area caching.
- **Motiu:** Avoid relying on one overloaded worldwide query endpoint for every continent.
- **Verificació:** Checked that city search and filter controls are wired; live results depend on tagged OpenStreetMap coverage and regional service availability.

## 2026-11-27 — Add playful visual details and stronger prompts
- **Canvis:** Added animated star accents, soft color orbits, varied type emphasis, hover feedback, and clearer prompts to explore the map, tracker, and shared-care threads. Kept the project palette and respected reduced-motion preferences.
- **Motiu:** Make the full site more lively and invite visitors to interact with its tools.

## 2026-11-27 — Replace the sample Celiac map with a live world map
- **Canvis:** Added an interactive Leaflet world map with a plum-and-lavender-tinted OpenStreetMap basemap, city search, area-based gluten-free listings, dedicated-GF / dining / shop filters, map markers, and links to source records. Added a visible note that searches go to OpenStreetMap services. Added a clear note about incomplete community tags and venue safety verification.
- **Motiu:** Make the Celiac section useful for exploring real mapped gluten-free options around the world.
- **Verificació:** Reviewed the source and connected it to the OpenStreetMap `diet:gluten_free` tag; live data availability depends on community mapping.

## 2026-11-27 — Enlarge the diary and save every wellbeing log
- **Canvis:** Made the diary a larger, rounded card matching the zipper panel, with a roomier calendar and writing area. Daily wellbeing scores and notes save automatically per date, restore when the routine tab is reopened, and remain visible in a saved-log list. Date labels use English regardless of browser locale.
- **Motiu:** Keep the website language consistent and make daily entries easy to write and revisit.

## 2026-11-27 — Refine the emotion zipper and save each change
- **Canvis:** Rebuilt the check-in card around the Figma layout with the original plum, paper, coral, and lavender palette. Mood slider changes now save immediately per selected date; choosing a calendar day restores its sliders and note.
- **Motiu:** Make the tracker feel closer to the supplied prototype and keep daily entries available after refresh in the same browser.
- **Verificació:** Updated the published HTML, CSS, and JavaScript references with a fresh asset version; checked the published tracker and tightened the calendar, journal, and tracker card to fit narrow phone screens.

## 2026-11-27 — Expand Hashimoto’s self-tracking tools
- **Canvis:** Reworked the mood check-in as an emotion zipper with four sliders; added a calendar journal, medication-period timeline, and daily wellbeing log. Entries are saved in the visitor’s browser. Added versioned asset URLs so the updated styles and interactions load without stale browser cache.
- **Motiu:** Bring the Hashimoto’s section closer to the supplied interactive prototype and make the daily tools useful beyond a single visit.

## 2026-11-25 — Route condition choices to dedicated sections
- **Canvis:** Added a Celiac section, kept the existing Hashimoto’s tools in their own section, and renamed the shared-care destination to In Common.
- **Motiu:** Give each home-page topic choice a dedicated place for current and future content.
- **Verificació:** Clicked Celiac, In common, and Hashimoto’s on the published page and confirmed each navigates to its matching section.

## 2026-11-24 — Darkened section 03 with a continuous fade
- **Canvis:** Changed section 03 to deep plum, updated text and cards for contrast, and made section 02 fade into the same plum at its lower edge on desktop and mobile.
- **Motiu:** Give the Intersection section a darker canvas without a hard divider between sections 02 and 03.

## 2026-11-24 — Blend sections 02 and 03
- **Canvis:** Added a lavender glow at the bottom of section 02 and a matching orbit and gradient at the top of section 03, with a tighter version on mobile.
- **Motiu:** Make the handoff between the Hashimoto’s tools and Intersection explorer feel intentional and continuous.

## 2026-11-24 — Smoother transitions across scrolls
- **Canvis:** Added a subtle lavender fade at the hero’s lower edge and soft coral/lavender gradients through the Hashimoto’s and Intersection sections.
- **Motiu:** Carry the same color and orbit language across section boundaries.

## 2026-11-24 — Third scroll: The Intersection
- **Canvis:** Added an interactive connection explorer for shared symptom questions, food/dining decisions, and medication/meal routines, plus navigation from the second scroll.
- **Motiu:** Bring the repository’s tri-mode “The Intersection” concept and fragmented-care narrative into the page.
- **Verificació:** Reviewed the section structure and connected each topic control to its copy and discussion prompt.

## 2026-11-18 — Smoother transition between scrolls
- **Canvis:** Added a gradual plum-to-alabaster transition and carried the orbit detail and lavender accents into the Hashimoto’s section.
- **Motiu:** Make both scrolls feel like one continuous visual identity while keeping the second section lighter.

## 2026-11-18 — Hashimoto’s second scroll and tool prototypes
- **Canvis:** Added a light Hashimoto’s section with interactive symptom check-in, personal routine form, and searchable food prompts; updated project context and memory.
- **Motiu:** Turn the three MVP utility concepts into an explorable second screen.
- **Verificació:** Reviewed HTML section structure and wired tool switching, range values, routine summary, and finder filtering in the page script.
- **Pendents/incidències:** Browser preview reload was unavailable in this environment; final visual review remains pending.

## 2026-11-18 — First-screen landing page
- **Canvis:** Reworked `index.html`, `style.css`, and `script.js` into a responsive first-screen hero with the Celiac / In common / Hashimoto’s selector, expandable research question, and dark plum canvas with adapted contrast.
- **Motiu:** Translate the project’s visual identity and connected-care concept into the first view of the website.
- **Verificació:** Reviewed the updated source and checked that the controls expose their selected and expanded states accessibly.

## 2026-11-02 – Revisió inicial i documentació
•⁠  ⁠*Canvis:* revisats ⁠ README.md ⁠, ⁠ index.html ⁠, ⁠ style.css ⁠ i ⁠ script.js ⁠; afegits ⁠ memoria.md ⁠, ⁠ context.md ⁠ i aquest registre.
•⁠  ⁠*Motiu:* documentar l'estructura inicial i establir una base per al manteniment.
•⁠  ⁠*Verificació:* llegits els quatre fitxers originals; identificada una pàgina HTML bàsica amb CSS i JavaScript.
•⁠  ⁠*Pendents/incidències:* definir el contingut definitiu de la pàgina i millorar el disseny.

## 2026-11-17 — Project definition, research synthesis & initial content update
- **Canvis:** Updated `context.md`, `memoria.md`, and `index.html` with the project title (*Dual Autoimmunity: Celiac & Hashimoto’s*), descriptive summary, primary research question, 4Q narrative, MVP feature definitions, and Figma color palette (`#31263E`, `#FBF5F3`, `#FF8552`, `#8765DD`).
- **Motiu:** Adapt the starter template to the specific research findings, UX architecture (tri-mode toggle), and visual identity defined for bridging Celiac Disease and Hashimoto’s Thyroiditis.
- **Verificació:** Reviewed updated Markdown files and HTML structure on GitHub to confirm formatting and intact `#boton` / `#texto` IDs.
- **Pendents/incidències:** Implement the split-screen Figma layout, central toggle slider (`Celiac | Intersection | Hashimoto's`), and custom color styles in `style.css` and `script.js`.


## 2026-11-27 — Interactive gluten-free world map and playful visual refresh
- **Changes:** Added an interactive Leaflet world map with place search, area search, category filters, and community-mapped gluten-free listings; refined the project-color map treatment and added playful stars, shapes, stronger type hierarchy, and small interaction details across the site. Updated the Celiac map instructions and kept the interface in English.
- **Why:** Make the Celiac section useful for discovering nearby options and bring more energy to the whole experience while staying within the project palette.
- **Verification:** Confirmed on the published page that the map loaded and returned mapped places for the searched area; confirmed the current map and page assets loaded. Source includes OpenStreetMap attribution and a clear note that tags are incomplete and are not safety certifications.
- **Notes:** Coverage depends on OpenStreetMap tags and the public regional Overpass service; results are not Find Me Gluten Free reviews and should be checked directly with each venue.

## 2026-11-29 — Real street map with live gluten-free places
- **Changes:** Replaced the conceptual SVG world map with real OpenStreetMap tiles (zoom down to street level). Places now load automatically as you move or zoom the map (from zoom 12), starting in Barcelona. Added "GF" pin markers (coral = 100% gluten-free, purple = gluten-free options, grey = limited), grouped clusters with counts, a legend, a "near me" location button, and richer popups (address, opening hours, directions, website, OSM entry). City search now zooms to street level. Added a fallback Overpass server.
- **Why:** Make the Celiac map feel like a real place-finder (similar in use to apps like Find Me Gluten Free) instead of a concept diagram.
- **Verification:** Tested locally: Barcelona loaded 248 tagged places shown as clusters; searching "Kraków" moved the map and listed places; popups open and stay open when results refresh; no console errors.
- **Notes:** Data is OpenStreetMap `diet:gluten_free` tags, not Find Me Gluten Free reviews (their data is not openly available). Location is only requested when the user taps ◎ and is not stored.

## 2026-11-29 — Simpler map in the project palette
- **Changes:** Swapped the detailed street tiles for a minimal Esri dark-grey canvas tinted to the site plum/lavender, with soft labels; larger clusters and a whole-city starting view for a calmer, more readable map. Pins, popups, search and "near me" unchanged.
- **Why:** The detailed street map felt too busy and did not match the visual identity.
- **Verification:** Tested locally in Barcelona: tiles and labels loaded, places clustered, no console errors.

## 2026-11-29 — Site-wide type scale and "My story" narrative (placeholders)
- **Changes:** Added one type scale for the whole site (label 11 · meta 12 · UI 13 · body 14 · lede 17 · h4 16 · h3 24 · h2 40–60 · display 54–88) and removed text smaller than 11px. Added a new "00 / Where this comes from" section after the hero: five rounded story cards that flip on hover (tap/keyboard on touch) with empty placeholder backs, and a coral line that draws itself while scrolling — it forms a thyroid shape near the top and a wheat ear near the bottom. Added small "From my experience" flip notes (empty for now) in the Celiac, Hashimoto's and In Common sections, and a "Why I made this" link in the hero.
- **Why:** Make the hierarchy consistent and calm, and frame the project as coming from years of lived experience with both conditions.
- **Verification:** Checked locally at desktop (1280px) and mobile (375px): no horizontal scroll, no console errors, line draws on scroll, cards flip and stay open on tap.
- **Pending:** Write the five story texts and the three personal notes; confirm card titles.

## 2026-11-29 — Calmer Hashimoto's section
- **Changes:** Restyled the Hashimoto's tools: tabs became one rounded segmented control (stacked on phones); panels are white rounded cards with more space; all inputs, date fields and textareas share one soft style with a lavender focus ring; "Days taken" are pill chips; every slider uses the same lavender→coral track with a round thumb; daily wellbeing scores are six small cards; empty states are dashed boxes; food-finder cards lift on hover. Smoothed the transition from the Celiac section (removed the dark band and a hairline seam).
- **Why:** The section mixed default browser controls, grey sliders and cramped spacing; it now matches the rest of the site.
- **Verification:** Checked locally at 1280px and 375px for all three tabs; no horizontal scroll, no console errors.

## 2026-11-29 — Hashimoto's in the night-plum mood + smoother transitions
- **Changes:** Moved the Hashimoto's section from white "clinical" cards to the same dark plum atmosphere as the hero, story and In Common sections: soft lavender/coral glows, glassy translucent panels, light text, dark fields with a lavender focus ring, coral zipper pull, light primary buttons. Replaced short colour bands between sections with long (~300px) fades (story → Celiac → Hashimoto's), kept glows away from section edges and overlapped sections by 2px to remove hairline seams.
- **Why:** The light version felt like a hospital form; the page now reads as one continuous night-to-day-to-night journey.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors, no visible seams between sections.

## 2026-11-29 — One line through the whole page
- **Changes:** The coral story line now continues past the wheat ear through every section: it sweeps to the Celiac label, runs down the left margin beside the map, makes a wide swoop through the fade into Hashimoto's, runs beside the tools and swoops again into In Common. A node next to each section label lights up when the line reaches it. The path is rebuilt from the real section positions on load and resize; it is drawn fully for reduced-motion users.
- **Why:** Connect the sections visually so the page reads as one story.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors.

## 2026-11-29 — Hero flows into the story section
- **Changes:** The hero bottom now fades into dark plum instead of white (it used to lead into the light Celiac section); the "Less fragmented. More you." label is readable again.
- **Verification:** Checked locally at 1280px.

## 2026-11-29 — Seamless Hashimoto’s → In Common
- **Changes:** Moved background glows and the decorative ring away from the shared edge so the two dark sections meet without a visible step; the page line now re-measures when any section, tab or place list changes size.
- **Verification:** Checked locally at 1280px.

## 2026-11-29 — Editorial pass: fewer frames, clearer kinds of text
- **Changes:** Added Fraunces italic as a "personal voice" serif: the emotional half of every headline (connected., lived experience., gluten-free place., your patterns., in the in-between.), story card titles and numbers, Hashimoto's panel titles, the zipper reading and the In Common question. "From my experience" notes became pull-quotes (big serif quote mark, accent rule, no box). Small print (disclaimers, panel notes, footnotes) is now unboxed serif italic captions. Each section has its own accent (Celiac coral, Hashimoto's lavender, In Common peach). Removed inner borders in Hashimoto's, added large faint chapter numerals 01/02/03 behind the tool panels, colour-coded the food-finder cards with a top stripe, and gave the In Common thread card an accent rule.
- **Why:** Many similar framed boxes blurred together; now UI, personal voice and fine print each look different.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors.

## 2026-11-29 — Info boxes as colour blocks with organic shapes
- **Changes:** Replaced the look-alike translucent boxes with solid colour blocks (coral, lavender, cream) and asymmetric "leaf" corners (big–small–big–small, mirrored on alternate items). Story card fronts are coral/lavender/cream with dark text; Celiac place cards are soft lavender (peach for 100% GF) with coloured number bubbles; Hashimoto's panels are solid plum leaves, wellbeing scores are coloured blocks, food-finder prompts are coloured leaves with a dark round icon; the In Common question is a cream card with a coral "Try asking" block. Also stretched the map to fill its panel (removed an empty strip under it).
- **Why:** The boxes blurred together; colour and shape now tell them apart.
- **Verification:** Checked locally at 1280px and 375px; no horizontal scroll, no console errors.

## 2026-11-29 — Calm pass: sans-serif only, fewer colours at once
- **Changes:** Removed the Fraunces serif (all headings, notes and captions are back to Manrope / DM Sans). Toned down the colour blocks: story cards are calm plum leaves with a coral/lavender number, wellbeing scores share one quiet tone, panel icons are neutral, place cards are neutral with a coloured number, and the big 01/02/03 numerals are gone. Colour blocks stay only where colour means something: the three food-finder question types and the coral "Try asking" block in In Common. Leaf-shaped corners stay.
- **Why:** Feedback that the page felt overloaded and the serif did not fit.
- **Verification:** Checked locally at 1280px and 375px; no serif fonts left, no horizontal scroll, no console errors.

## 2026-11-29 — Back to home from every section
- **Changes:** Added a floating "Home ↑" pill (bottom right) that appears once the hero is out of view and scrolls back to the top; on phones it is a round coral ↑ button.
- **Verification:** Checked locally at 1280px and 375px: hidden on the home screen, visible in every other section, click returns to the top.

## 2026-11-29 — Hashimoto's tab 03: Lab results instead of Food finder
- **Changes:** Removed the Food finder (three fixed gluten prompts that duplicated the Celiac map and sat in the wrong section). Added "Lab results": log TSH, Free T4, Free T3, Anti-TPO, ferritin, vitamin D and B12 with date and the lab's own range; see each test as a line chart with the range shaded and out-of-range points highlighted; a short plain-language note explains each test; results can be deleted and are saved only in this browser.
- **Why:** Keep every Hashimoto's tool about the thyroid, and make it useful for appointments.
- **Verification:** Added four sample TSH results locally: chart, range band, out-of-range highlighting, list and delete all work; no console errors.

## 2026-11-29 — Hashimoto's tools: time periods
- **Changes:** Added a shared period bar above the three tools (7 days, 30 days, 3 months, All, Custom from–to) that filters every view. Check-ins and daily wellbeing logs can now be saved for "one day" or "a period" (from–to), and the save buttons change to "Save for this period". New history views: a heat strip per measure across the chosen period (check-ins and daily logs) with notes grouped by consecutive days, a medication timeline with bars for each period (ongoing ones fade out), and lab charts limited to the period. "Summary for my doctor" builds one overview of the chosen period (averages, notes, medication periods, lab results with range flags) that can be printed (print shows only the summary) or copied as text.
- **Verification:** Tested locally with sample data at 1280px and 375px: range saving, filtering, timeline, summary text, print layout rules; no console errors. Sample data removed afterwards.

## 2026-11-30 — In Common: four interactive extras

Added an "Explore the overlap" block under the thread explorer in the In Common section:

1. **Whose symptom is it?** — ten symptoms, one at a time; the visitor picks Thyroid, Both or Celiac, gets a one-line explanation, and the symptom drops into its column. Ends with a score and "Try again".
2. **In numbers** — 62 dots fade in on scroll and one lights up coral: about 1 in 62 people with autoimmune thyroid disease also has celiac disease (1.6% vs ~0.7% in the general population). Sources: Roy et al., *Thyroid* 2016; Singh et al., *Clin Gastroenterol Hepatol* 2018.
3. **Where the pill goes** — an animated SVG of the small intestine. "Healthy lining" (tall villi, most dots reach the bloodstream) vs "Untreated celiac" (flattened villi, fewer reach it). Pauses off-screen; static under reduced motion.
4. **Before your visit** — six checklist items (stay on gluten until tested, thyroid tests, iron/B12/folate/vitamin D, levothyroxine timing, diet changes, bring the doctor summary). Saved in localStorage key `in-common-visit-checklist-v1`.

Styles appended at the end of style.css (plum blocks, leaf corners, sans-serif only). Cache-bust version: `20261130-common`.

## 2026-11-30 — Villi animation moved to Celiac, full width

- The "where the pill goes" animation left In Common and now sits at the end of the Celiac section, under the map, as a full-bleed band (edge to edge, no card or background).
- New intro copy: "Where the gluten damage happens — and where the pill goes." Toggle Healthy lining / Untreated celiac, a "Reaches the blood" meter and a caption below.
- The SVG is drawn in real pixels for the current width and redrawn on resize, so the villi are never stretched. The pills animate only while the band is on screen; with reduced motion the band shows a still image instead.
- In Common now has three extras (sorter, numbers, checklist). The numbers card spans the full width, with the dot grid on the right.
- Cache-bust version: `20261130-villi`.

## 2026-11-30 — Sections now open with "What is…?" explainers

- **Celiac** now opens with "What is celiac disease?": a short definition, three numbered facts (about 1 in 100 people; the villi flatten so nutrients and medicine are absorbed less well; the only treatment is a lifelong gluten-free diet), then the full-width villi animation. It moved from under the map to the top of the section.
  - Three states: Healthy gut / Celiac + gluten (gold gluten particles, flattened villi, much less absorbed) / Gluten-free, healing (villi grow back partway). The villi now animate smoothly between states.
  - Legend, an "Absorbed into the blood" meter and a caption sit below.
- **Hashimoto's** now opens with "What is Hashimoto's?": a definition, three facts (T4/T3 and what they do; hypothyroidism symptoms; levothyroxine and TSH), and a new full-width animation on the dark background.
  - A butterfly-shaped thyroid sends coral hormone dots out "to the body".
  - Three states: Healthy thyroid / Hashimoto's (immune cells gather on the gland, which shrinks and gets patchy; much less hormone) / With levothyroxine (white tablets come in and turn into hormone, so the level is topped up again).
- Both animations run only while on screen and show a still image with reduced motion. On narrow screens the side labels become plain arrows.
- The "02 / Hashimoto's, in context" eyebrow now sits above the explainer. Cache-bust version: `20261130-explain`.

## 2026-11-30 — Page thread no longer touches text

- Measured the orange page thread against every line of text at 375, 716, 900 and 1280 px. On desktop it was already clear; on narrow screens it ran 11 px from the text and the section dots touched the eyebrows.
- On narrow screens (left margin under 60 px) the line now sits closer to the edge (38% of the margin instead of 50%).
- On phones (≤650 px) the Celiac, Hashimoto's and In Common sections get a 38 px left margin (was 22 px), and the full-width explainer bands are shifted to match.
- Result: at least 18 px between the line (and its dots) and any text at all tested widths. Cache-bust version: `20261130-thread`.

## 2026-11-30 — In Common opens with "What do they have in common?"

- Same pattern as Celiac and Hashimoto's: the "03 / In common" eyebrow, then a full-width explainer on the dark background, then the existing "Some answers live in the in-between" content.
- Copy: a short definition plus three facts: shared genes (HLA-DQ2, HLA-DQ8), the same immune misfire (gut lining vs thyroid), and one affecting the other (an inflamed gut absorbs less levothyroxine, iron and selenium).
- Animation: the gut (villi) on the left, the thyroid on the right, and the immune system as a glowing circle in the middle. Three buttons:
  - **Shared genes**: a turning double helix in the centre sends lavender dots to both organs.
  - **The same misfire**: immune cells leave the centre and circle both organs.
  - **Gut → thyroid**: coral dots travel along an arc from gut to thyroid; some fade and drop off ("lost on the way").
- The legend and caption change with each button. Labels shorten on phones. Runs only on screen; still image with reduced motion. Cache-bust version: `20261130-link`.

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

## 2026-11-30 — Glossary turned into an illustration

- The glossary grid of pill-shaped cards is replaced by two illustrated scenes drawn as inline SVG in the site colours:
  - **In the kitchen:** oats jar, soy sauce, a packet with the crossed grain symbol, a "<20 ppm" badge and "may contain" text, a toaster with toast that pops up and crumbs that fall, a bread loaf with a wheat stalk, and a fryer with a "GF" flag and rising steam.
  - **At the doctor's:** a magnifying glass over villi, floating Fe/B12/D nutrients, a microscope, a calendar with bread days, blood test tubes, an arm with a small rash, and a "Looks similar, but isn't celiac" sign.
- 16 numbered coral pins (pulsing) sit at the corners of the objects. Clicking one shows a dark definition card with its number, category, term and definition, plus ←/→ to step through all 16. On phones the card opens right under the scene you tapped.
- Search and filter chips are removed; the illustration replaces them. Animations stop with reduced motion. Cache-bust version: `20261130-glossart`.

## 2026-11-30 — Glossary: collapsible full list

- Under the illustration and its card there is now a closed-by-default "See all words as a list" panel (`<details>`).
- When opened it shows all 16 terms with their definitions, grouped into Food & kitchen, Body & tests and Looks similar, but isn't celiac: three columns on desktop, one on phones.
- Each term has its coral number. Clicking the term selects it in the definition card and scrolls to its scene in the illustration.
- Cache-bust version: `20261130-gllist`.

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

## 2026-11-30 — Menu: dropdowns stay open, Home link, section colours

- Dropdowns no longer close while you move the mouse onto them. Opening is now handled in JavaScript: a dropdown opens when the pointer enters a section and closes only 0.4 s after it leaves. The gap between a link and its list is gone, and keyboard focus still opens them.
- Added "Home" (→ top) and kept "My story" as plain links.
- Each section has its colour: a dot before every menu item (Home paper, My story wheat, Celiac coral, Hashimoto's lavender, In Common half coral/half lavender), plus a coloured top edge, a numbered heading ("01 · CELIAC"…) and coloured bullets and hover tints inside each dropdown.
- Phones: the same colours appear as dots and left borders in the "Menu" panel. Cache-bust version: `20261130-menu2`.

## 2026-11-30 — Menu panel hover fix, original palette only

- Bug: in narrower windows (≤900 px, the "Menu" panel), hovering a section's links applied the desktop dropdown's `translate(-50%)`. The list slid half out of the panel and looked like it disappeared. In the panel, lists are now pinned: no transform, fade or hiding on hover.
- Menu colours now use only the existing palette: coral #ff8552, lavender #b9a4ff, purple #8765dd, paper #fbf5f3, plum #31263e, peach #ffece3, soft lavender #f1eafb. The wheat and pink tones added in the previous step are gone. My story's dot is purple; In Common keeps its half coral / half lavender dot.
- Cache-bust version: `20261130-menu3`.

## 2026-11-30 — Horizontal hover menu kept in narrower windows

- The row menu (Home · My story · Celiac ▾ · Hashimoto's ▾ · In Common ▾) with hover dropdowns now stays down to 681 px wide. Before, it switched to the "Menu" button panel at 900 px.
- The "Menu" button panel is used only on phones (≤680 px).
- To fit, the name "Gabriela Turcza" hides below 1060 px and the links get slightly tighter padding between 681 and 900 px.
- Cache-bust version: `20261130-menu4`.

## 2026-11-30 — In Common extras: less "quiz app", more editorial

- Removed "Three small ways in" and the "Whose symptom is it?" guessing game. It felt like a flashcard app and repeated "Living with both". It is also gone from the menu, along with its script.
- **In numbers** is now a full-width editorial band with no card:
  - a huge "1 in 62" (coral 1, paper 62) beside one sentence;
  - a crowd of 62 small people that appear one after another on scroll, after which one of them turns coral and lifts;
  - a short 1.6% vs ~0.7% comparison and the sources.
- **Before your visit** is now a sheet of paper: slightly tilted, with a coral paperclip, faint ruled lines and a folded corner, titled "For my appointment". Ticked items get a coral strike-through. The intro and the "0 of 6 ready · Clear" counter sit beside the sheet. The checklist still saves in the browser.
- Cache-bust version: `20261130-extras2`.
