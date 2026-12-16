# In Common: project memory

By Gabriela Turcza. This file is about why the site looks and works the way it does. The detailed list of changes is in `log.md`.

## Where it comes from

I have celiac disease and Hashimoto's. Both were found when I was a child, after high cholesterol, not growing, being cold and being tired all the time. So this topic is personal: I have been living with it for years.

Two things from my own life shaped the project most:

- **Finding food was always a struggle.** Once I discovered tools for finding gluten-free places, evenings out stopped being a problem for me and for the people I go out with.
- **I could not answer my doctors.** They asked how I had felt on a certain dose and I did not know what to say. When I started writing it down, I could see which doses worked better for me, and when.

The map and the daily check-in come directly from these two experiences.

## The questions

1. How can one place connect celiac disease and Hashimoto's, so food, symptoms and medication feel simpler?
2. And how easy can it be to manage both day to day, with a few simple tools to find safe food, log how you feel and keep track of medication and results?

The first question was there from the beginning. I added the second one on 2026-12-14, when I noticed that the site had really become two things: information and tracking.

## My position

**How you feel is evidence.**

You can't see either of these conditions. Both most often affect women, whose tiredness is easily written off as stress. Writing down how you feel, day by day, is how you get taken seriously.

This was missing for a long time. I got feedback that the site explained a lot but had no critical statement of its own. I wanted it at the very start, so it is on the home page, and it comes back at the end as the answer to the questions.

## Decisions, and what I said no to

**It should not feel like a hospital.** The first light version of the Hashimoto's section looked like a medical form. I moved it to the dark plum of the rest of the page and asked for softer transitions, so the sections read as one story.

**One line through everything.** An orange line starts in my story, draws a thyroid and an ear of wheat, and then continues down the page. It connects the two conditions without explaining it in words.

**The colours stayed.** Deep plum, warm paper, coral and lavender were chosen in Figma at the start. Coral belongs to celiac, lavender to Hashimoto's, and In Common uses both. When new colours crept in, I went back to these.

**The font changed a few times.** I did not want serifs. Another font reminded me too much of an AI interface. I ended up with Jost, a simple geometric sans.

**Less "made by AI".** On 2026-11-30 I asked myself what made the page look generated, and took things out: glows, pulsing pins, most of the blinking stars. I added paper grain instead. I also had a quiz-like block in In Common reworked, because it looked too much like Quizlet.

**Stars.** I tried replacing them with objects linked to the conditions and did not like it. The stars came back as a whole night sky, with wheat, a thyroid and a pill hidden in it as constellations, like the Little Dipper.

**My character.** I wanted the page to be more funky but still easy to use. The first try was too childish, so I asked for sharper shapes and brought in a character I had designed myself. She walks along the page, gives tips, and is tired too.

**The version I deleted.** On 2026-12-02 I tried a full redesign based on my animation *Salvatore*. The colours were too bright for this topic and the cut-outs did not fit together. I removed it the same day.

**A planner instead of a checklist.** The "For my appointment" list had potential but was useless: the same for everyone. Now it uses what you have logged, lets you add notes, and remembers what you have already covered. I took out a full-screen "visit mode" because even I did not understand what it was for.

**A happy ending.** The last section lets you tap three worries and turn them into something lighter. I rewrote the last sentence until it said what I meant: "This story can have a happy ending."

**Mood faces from my sketchbook.** The faces in the daily check-in started as a drawing of cells and faces in a web. The first digital version was too sketchy, so they were redrawn flat, like the glossary, keeping my composition. They move while you hover, and choosing one sets the mood slider.

## Timeline

| Date | What changed | Why |
|---|---|---|
| 2026-11-04 | Repository created from the course template | Start of the project |
| 2026-11-17 | Topic, first research question, palette and three tool ideas | Turning the research and the Figma work into a plan |
| 2026-11-18 | First landing page and Hashimoto's tools | To see the idea working in a browser |
| 2026-11-24 to 11-25 | The Intersection section, then a separate section for each condition | Each condition needed its own place, and the link between them too |
| 2026-11-27 | Gluten-free map, diary and daily check-ins | The tools should be useful, not only shown |
| 2026-11-29 | Simpler map with real places, "My story" cards, the orange line, lab results instead of a food finder | Make it personal, calmer and more about the thyroid |
| 2026-11-30 | "What is…?" animations, celiac glossary, "Living with both", new landing, Jost, night sky, my character | Explain the illnesses first, and find the site's own look |
| 2026-12-02 | Account prototype; *Salvatore* version tried and removed | Keep check-ins in one place; test a bolder style |
| 2026-12-04 | Phone version | It has to work on a phone |
| 2026-12-09 | Appointment planner, one daily check-in, English and Polish, closing section | Simplify what was confusing and end on something positive |
| 2026-12-14 | Position and second question, Story and Tools separated, Learn menu, mood faces, Hashimoto's glossary | Answer the feedback about a critical statement and give the page a clear structure |
| 2026-12-15 | My own story and personal notes | Replace the placeholders with what really happened |
| 2026-12-16 | Three topics in tabs, one JavaScript file and one CSS file, documentation in English | Feedback: the scroll was too long, and the files and language were not consistent |

## How I worked

Since 2026-11-29 I have worked with Claude, an AI assistant. It wrote most of the code from then on and drafted texts and documentation with me. The story, the character, the sketch and the direction are mine. For bigger visual changes I learned to ask for a separate preview first, keep the old version next to it, and only then decide. Many of those previews never made it to the site.

## What the site does not do

- It does not diagnose, and it does not recommend doses. It helps you collect what you want to tell your doctor.
- A pin on the map is not a safety guarantee. The places come from OpenStreetMap and are added by volunteers, so always ask about cross-contact.
- Everything you log stays in your own browser. The account is a prototype, not a secure login.

## Still open

- A real account with a secure database, so the notes can be opened on another device.
- My personal note in the In Common section is still empty.
