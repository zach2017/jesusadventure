# Roads of Galilee & Judea — Biblical Text Adventure (Mark & Luke)

A **Zork-style interactive text adventure** built with **HTML, Tailwind CSS, and vanilla JavaScript**. Players walk the roads of Galilee, the Jordan Valley, and Judea through settings from the **Gospels of Mark and Luke**, examine Biblical objects, read faithful Scripture story paraphrases, and ask Jesus, His disciples, and eyewitnesses questions to hear answers paraphrased directly from Bible verses.

## Quick Start

Open `index.html` directly in any modern web browser—no build step or backend server required—or serve the folder locally:

```bash
python3 -m http.server 8000
```

## Key Features

- **Classic Zork Parser + Natural Questions**:
  - Travel with `north` (`n`), `south` (`s`), `east` (`e`), `west` (`w`), or `go [city]`.
  - Inspect scenes and objects with `look` (`l`), `examine [item]` (`x`), `read [scroll]`, `take [item]`, `drop [item]`, and `inventory` (`i`).
  - Study each city's Gospel account with `story` (or `scripture`) and test comprehension with `reflect`.
  - Converse naturally: `talk to Jesus`, `ask Simon Peter about fever`, `ask Zacchaeus about the tree`, or ask free-form questions like `how can sins be forgiven?` or `who is my neighbor?`
- **Local Storage Persistence**:
  - Automatically saves your current city, visited map, satchel inventory, completed reflections, and **Scripture Journal** of learned verses in `localStorage`.
  - Also persists custom uploaded JSON worlds across browser refreshes.
- **Upload & Export Custom Game Worlds (`.json`)**:
  - Click **World JSON** in the top bar (or type `upload` / `schema`) to upload any `.json` file matching `schema/world-schema.json`, edit JSON live in the built-in editor, or download the active world.
- **Three Reading Themes**:
  - Switch anytime between **Lantern** (warm study dark mode), **Parchment** (daylight scroll mode), and **Zork CRT** (classic phosphor terminal).

## Included World Data & Schema

| File | Description |
| --- | --- |
| `schema/world-schema.json` | Simple JSON Schema defining locations, exits, stories, items, characters, and verse-paraphrased Q&A |
| `data/mark-luke-world.json` | Default 10-location journey from Mark & Luke: **Nazareth, Capernaum, Bethsaida, Nain, Sea of Galilee, Jordan River, Jericho, Bethany, Jerusalem, and Emmaus** |
| `data/parables-and-miracles-mini.json` | Example 3-location custom upload world from Mark 4–5 & Luke 8 (**Cove of the Sower, Gerasene Shore, House of Jairus**) |

## Simple World JSON Schema Overview

Each world JSON file has four required top-level fields (`worldId`, `title`, `startLocation`, `locations`):

```json
{
  "worldId": "my-gospel-journey",
  "title": "Walk Through Galilee",
  "subtitle": "Stories from Mark & Luke",
  "introText": "Welcome, traveler!",
  "startLocation": "nazareth",
  "locations": [
    {
      "id": "nazareth",
      "name": "Nazareth — Synagogue",
      "region": "Galilee",
      "coords": { "x": 0, "y": 0 },
      "description": "Inside the limestone synagogue where the scroll of Isaiah is unrolled...",
      "exits": { "east": "capernaum" },
      "story": {
        "title": "The Scroll of Isaiah",
        "books": ["Luke", "Mark"],
        "verses": "Luke 4:16–30; Mark 6:1–6",
        "paraphrase": "Faithful paraphrase of the passage...",
        "keyLesson": "Core lesson to remember...",
        "reflection": {
          "question": "Which scroll did Jesus read?",
          "choices": ["Isaiah", "Jonah"],
          "correctIndex": 0,
          "explanation": "Luke 4:17 records..."
        }
      },
      "items": [
        {
          "id": "scroll",
          "name": "Scroll of Isaiah",
          "aliases": ["isaiah"],
          "description": "A parchment scroll on wooden rollers.",
          "portable": false,
          "readText": "The Spirit of the Lord is upon Me...",
          "verse": "Luke 4:18"
        }
      ],
      "characters": [
        {
          "id": "jesus",
          "name": "Jesus",
          "aliases": ["rabbi", "teacher"],
          "role": "Messiah",
          "description": "Teaching with gracious authority.",
          "greeting": "Today this Scripture is fulfilled in your hearing.",
          "greetingVerse": "Luke 4:21",
          "qa": [
            {
              "topic": "mission",
              "sampleQuestion": "Why did the Spirit anoint You?",
              "keywords": ["spirit", "poor", "mission", "isaiah"],
              "answer": "To proclaim good news to the poor, sight to the blind, and freedom for the oppressed.",
              "verse": "Luke 4:18–19",
              "lesson": "Jesus brings spiritual rescue and mercy."
            }
          ]
        }
      ]
    }
  ]
}
```
# jesusadventure
