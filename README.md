# SketchKit — Draw Something Every Day

One honest prompt a day, a real sketch pad in the browser, five-minute warm-up drills, eight small lessons and a gallery that fills up. No account, no cloud, no audience — everything stays on your device.

**Live:** https://abhiramunni.github.io/sketchkit/

## What it does

- **Today's prompt** — a daily drawing prompt from a deck of 30 (objects, people, places, nature, animals), each with a plain-language hint, level and time estimate. Shuffle once, pick by mood from the deck, or mark it done.
- **The sketch pad** — draw with finger, mouse or stylus: pencil, ink pen, brush and eraser, 8 warm colours, line-size slider, optional grid, undo and clear. A 2 / 5 / 10-minute challenge timer keeps you honest — when it ends, you save the page as it is.
- **Save to gallery** — sketches are stored on-device with title, prompt and date. Star favourites, download any sketch as PNG, or delete it.
- **Five-minute drills** — six warm-ups (straight lines, ellipses, boxes, blind contour, value ladder, gesture) with a daily progress ring. Ticks reset every morning.
- **Eight small lessons** — seeing shapes, the brave first line, light and shadow, perspective, faces, hands, ink confidence, and finishing. Each ends with one thing to try.
- **Practice log** — log minutes (paper drawing counts too), see your streak, a 7-day chart against a gentle 10-minute goal, and recent entries.
- **Plain-language guides** — which pencil for what, the 10-minute rule, drawing from life, shading, fixing wrong-looking drawings, and a first kit under Rs 300.
- **Settings** — copy a plain-text summary, remove sample data (your own pages survive), two-tap erase-all.

Seeded with 3 sample sketches, 65 practice minutes over the last 5 days (a 5-day streak), 2 finished prompts, 2 drills done today and 2 lessons practised — remove the samples any time from the footer.

## Design

Warm editorial sketchbook: ivory paper, espresso ink, bronze, amber and terracotta. Fraunces + Inter. Full-screen cinematic intro (tap to skip, quick on return visits), a 30-second onboarding tour, AI-generated sketchbook photography with slow Ken Burns drift, and a two-page "spread" layout for today's prompt. No emojis; inline SVG icons only.

## Tech

One self-contained `index.html` (plus two photos and a favicon). No backend, no signup, no build step. State lives in `localStorage` under `sketchkit-v1`. Works offline once loaded, apart from fonts.

## QA

`qa-test.js` — 50 headless jsdom assertions covering seed maths (65 minutes, 5-day streak), prompt deck filters and shuffle, drills and ring, lessons, gallery star filter, drawing a stroke and saving it (title escaping checked), timer chips, practice logging and streak update, sample removal and two-tap erase. `node --check` clean, zero uncaught JS errors.

## Licence

MIT — see `LICENSE`.
