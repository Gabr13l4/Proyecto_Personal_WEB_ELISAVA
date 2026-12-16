# Project context

## General information

- **Project:** In Common, my website about living with celiac disease and Hashimoto's thyroiditis
- **Author:** Gabriela Turcza
- **Repository:** `Gabr13l4/Proyecto_Personal_WEB_ELISAVA`, branch `main`
- **Published at:** https://gabr13l4.github.io/Proyecto_Personal_WEB_ELISAVA/
- **Technologies:** plain HTML, CSS and JavaScript, no build step
- **External services:** Leaflet and its marker cluster plugin (map), OpenStreetMap (places), Esri (basemap), Google Fonts (Jost)
- **Languages:** English, with a Polish version

## How I organised the site

I divided the site into two views.

1. **The story:** home page, My story, three topic tabs (Celiac disease, Hashimoto's, In Common) and a closing section.
2. **Tools:** gluten-free map, daily check-in, medication, lab results and the appointment planner.

## Files

| File | What it contains |
|---|---|
| `index.html` | All the content and structure of both views |
| `style.css` | All the styles: palette, layout, illustrations, phone version |
| `script.js` | All the behaviour: translations, view and tab switching, animations, map, trackers, planner, account prototype, glossaries, mood faces |
| `assets/guide/character-sheet.jpg` | Drawings of my guide character |
| `README.md` | Short introduction and how to run or publish the site |
| `memoria.md` | Why I made the project and the decisions behind it |
| `SOUL.md` | What I believe in, how I want the site to feel and speak |
| `INSTRUCTIONS.md` | My rules for working on the site |
| `log.md` | My dated list of changes, newest first |

## Things to keep in mind

- Entries are saved only in the visitor's browser (`localStorage`). The account is a prototype and not a secure login.
- Map listings come from OpenStreetMap and may be incomplete. They do not certify that a place is safe.
- I made the site to help people organise information for their doctor. It does not diagnose or recommend treatment.
