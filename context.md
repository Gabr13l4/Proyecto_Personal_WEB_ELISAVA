# Project context

## General information

- **Project:** In Common, a website about living with celiac disease and Hashimoto's thyroiditis
- **Author:** Gabriela Turcza
- **Repository:** `Gabr13l4/Proyecto_Personal_WEB_ELISAVA`, branch `main`
- **Published at:** https://gabr13l4.github.io/Proyecto_Personal_WEB_ELISAVA/
- **Technologies:** plain HTML, CSS and JavaScript, no build step
- **External services:** Leaflet and its marker cluster plugin (map), OpenStreetMap (places), Esri (basemap), Google Fonts (Jost)
- **Languages:** English, with a Polish version

## How the site is organised

The site has two views.

1. **The story:** home page, My story, three topic tabs (Celiac disease, Hashimoto's, In Common) and a closing section.
2. **Tools:** gluten-free map, daily check-in, medication, lab results and the appointment planner.

## Files

| File | What it contains |
|---|---|
| `index.html` | All the content and structure of both views |
| `style.css` | All the styles: palette, layout, illustrations, phone version |
| `script.js` | All the behaviour: translations, view and tab switching, animations, map, trackers, planner, account prototype, glossaries, mood faces |
| `assets/guide/character-sheet.jpg` | Drawings of the guide character |
| `README.md` | Short introduction and how to run or publish the site |
| `memoria.md` | Why the project exists and the decisions behind it |
| `SOUL.md` | What the project believes, how it feels and how it speaks |
| `INSTRUCTIONS.md` | Rules for working on the site |
| `log.md` | Dated list of changes, newest first |

## Things to keep in mind

- Entries are saved only in the visitor's browser (`localStorage`). The account is a prototype and not a secure login.
- Map listings come from OpenStreetMap and may be incomplete. They do not certify that a place is safe.
- The site helps people organise information for their doctor. It does not diagnose or recommend treatment.
