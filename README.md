# Footsteps of Jesus — Four Gospels Text Adventure

A mobile-friendly, **Zork-style Biblical text adventure** built with **HTML, Tailwind CSS, and vanilla JavaScript**. Players travel from the **Bethlehem Nativity** through **Judea, Samaria, the Jordan Valley, and Galilee** across **Matthew, Mark, Luke, and John**—choosing a traveler role, watching their path unfold on a live SVG map, interviewing eyewitnesses to hear answers paraphrased from Scripture, earning points, and answering roadside popup quizzes along the way.

## Quick Start

Open `index.html` directly in any desktop or mobile browser—no build step or server required—or serve locally:

```bash
python3 -m http.server 8000
```

## Key Features

- **Accessible `12pt–36pt` Font Size Controls & Mobile-Friendly UI**:
  - Tap **`A-` / `A+`** in the top bar (or type `font 24`) to scale reading typography smoothly between **`12pt` and `36pt`** (persisted in `localStorage`).
  - Dynamic `100dvh` mobile viewport, thumb-friendly bottom navigation (`Adventure`, `Map`, `Story`, `Journal`), swipeable touch action chips, and `16px` mobile command input (prevents unwanted iOS auto-zoom).
- **Live Interactive SVG Holy Land Travel Map**:
  - Updates dynamically as you walk from city to city (`Bethlehem ──🚶──▶ Jerusalem`), illuminating traveled roads, animating your latest route segment, and letting you tap connected cities directly on the map (both in the collapsible inline mobile map drawer and the Map tab).
- **Bethlehem Nativity & All Four Gospels (Matthew, Mark, Luke & John)**:
  - **14 Biblical Locations**: *Bethlehem (Nativity), Jerusalem, Road to Emmaus, Bethany, Jericho, Sychar (Samaria), Jordan River, Sea of Galilee, Nain, Nazareth, Cana, Mount of Beatitudes, Capernaum, and Bethsaida*.
  - Interview **Mary**, **Joseph**, **Eliab the Shepherd**, and **Balthazar of the Magi** in Bethlehem, plus **Nicodemus**, **Mary Magdalene**, **Cleopas**, **Martha**, **Lazarus**, **Zacchaeus**, **Bartimaeus**, **the Samaritan Woman**, **John the Baptist**, **Simon Peter**, **Matthew**, **the Widow of Nain**, **the Cana Banquet Steward**, **young Micah with five loaves**, and **Jesus**!
- **5 Playable Traveler Roles**:
  - Travel as a **Devoted Disciple**, **Curious Stranger**, **Person Healed**, **Questioning Pharisee**, or **Humble Shepherd**—unlocking tailored observations and character greetings in every city.
- **Point Scoring & Roadside Popup Quizzes**:
  - Earn **+25 pts** per city visited, **+50 pts** per Gospel story read, **+15 pts** per new eyewitness question, **+10 pts** per Scripture keepsake, and **+75 pts** (**+40 pts** on retry) for passing **Roadside Popup Quizzes** that trigger at checkpoints as you travel!
- **Local Storage & Custom JSON World Upload**:
  - Auto-saves progress, score, Scripture Journal, font size, role, and custom uploaded `.json` worlds in `localStorage`.
  - Tap **JSON** in the top bar (or type `upload` / `schema`) to upload custom game worlds, switch between 3 included worlds, edit JSON live, or download `world-schema.json`.

## Project Structure

| File | Description |
| --- | --- |
| `index.html` | Mobile-first Tailwind CSS UI with `12–36pt` font controls, SVG map, Role modal, Popup Quiz modal & JSON manager |
| `js/game.js` | Zork parser, natural-question Q&A matcher, SVG map renderer, scoring, popup quizzes, roles & `localStorage` |
| `js/default-data.js` | Offline-ready data bundle synced with `schema/` and `data/` JSON files |
| `schema/world-schema.json` | Simple JSON Schema for authoring custom Biblical text adventure worlds |
| `data/four-gospels-world.json` | Default 14-city Nativity & Four Gospels world (*Matthew, Mark, Luke & John*) |
| `data/mark-luke-world.json` | Classic 10-city *Mark & Luke* world |
| `data/parables-and-miracles-mini.json` | Compact 3-city sample JSON world for testing custom uploads |
