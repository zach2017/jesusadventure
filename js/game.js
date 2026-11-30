/**
 * Roads of Galilee & Judea — Zork-Style Biblical Text Adventure Engine
 * Supports:
 *  - Classic Zork room navigation, items, inventory & scene inspection
 *  - Natural-language & Zork-style Q&A returning paraphrased Mark & Luke verses
 *  - Automatic & manual localStorage persistence (saves + custom uploaded worlds)
 *  - JSON World Data upload, validation against world-schema.json, live editing & export
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    WORLD_MODE: "bible_zork_world_mode_v1",
    CUSTOM_WORLD: "bible_zork_custom_world_v1",
    THEME: "bible_zork_theme_v1",
    SAVE_PREFIX: "bible_zork_save_v1_"
  };

  const DIRECTION_ALIASES = {
    n: "north",
    north: "north",
    s: "south",
    south: "south",
    e: "east",
    east: "east",
    w: "west",
    west: "west",
    u: "up",
    up: "up",
    d: "down",
    down: "down",
    in: "in",
    inside: "in",
    out: "out",
    outside: "out"
  };

  const THEMES = ["lantern", "parchment", "zork-crt"];
  const THEME_LABELS = {
    lantern: "Lantern",
    parchment: "Parchment",
    "zork-crt": "Zork CRT"
  };

  // Runtime state
  let activeWorld = null;
  let worldMode = "default"; // 'default' | 'mini' | 'custom'
  let locationMap = new Map();
  let allItemsMap = new Map(); // itemId -> { item, originLocationId }
  let gameState = null;
  let historyCursor = -1;
  let pendingReflectionLocId = null;
  let activeSideTab = "map";
  let activeModalTab = "upload";

  // DOM Elements
  const dom = {};

  function cacheDom() {
    dom.worldTitle = document.getElementById("world-title");
    dom.worldSubtitle = document.getElementById("world-subtitle");
    dom.customWorldBadge = document.getElementById("custom-world-badge");
    dom.statusLocation = document.getElementById("status-location");
    dom.statusStories = document.getElementById("status-stories");
    dom.statusLessons = document.getElementById("status-lessons");
    dom.statusMoves = document.getElementById("status-moves");
    dom.saveIndicatorText = document.getElementById("save-indicator-text");
    dom.themeLabel = document.getElementById("theme-label");

    dom.terminalOutput = document.getElementById("terminal-output");
    dom.quickActions = document.getElementById("quick-actions");
    dom.commandForm = document.getElementById("command-form");
    dom.commandInput = document.getElementById("command-input");

    dom.adventurePane = document.getElementById("adventure-pane");
    dom.companionPane = document.getElementById("companion-pane");
    dom.mobileProgressBadge = document.getElementById("mobile-progress-badge");

    dom.progressPercent = document.getElementById("progress-percent");
    dom.progressBar = document.getElementById("progress-bar");
    dom.statVisited = document.getElementById("stat-visited");
    dom.statStories = document.getElementById("stat-stories");
    dom.statReflections = document.getElementById("stat-reflections");
    dom.currentRegionBadge = document.getElementById("current-region-badge");
    dom.worldMapGrid = document.getElementById("world-map-grid");
    dom.sceneCharacters = document.getElementById("scene-characters");
    dom.sceneItems = document.getElementById("scene-items");
    dom.sceneInventory = document.getElementById("scene-inventory");
    dom.inventoryCount = document.getElementById("inventory-count");

    dom.storyBookBadges = document.getElementById("story-book-badges");
    dom.storyPanelTitle = document.getElementById("story-panel-title");
    dom.storyPanelVerses = document.getElementById("story-panel-verses");
    dom.storyPanelParaphrase = document.getElementById("story-panel-paraphrase");
    dom.storyPanelLesson = document.getElementById("story-panel-lesson");
    dom.btnMarkStoryRead = document.getElementById("btn-mark-story-read");

    dom.reflectionCard = document.getElementById("reflection-card");
    dom.reflectionStatusBadge = document.getElementById("reflection-status-badge");
    dom.reflectionQuestion = document.getElementById("reflection-question");
    dom.reflectionChoices = document.getElementById("reflection-choices");
    dom.reflectionFeedback = document.getElementById("reflection-feedback");

    dom.journalCountBadge = document.getElementById("journal-count-badge");
    dom.journalFilter = document.getElementById("journal-filter");
    dom.journalEntries = document.getElementById("journal-entries");

    dom.worldModal = document.getElementById("world-modal");
    dom.uploadFeedback = document.getElementById("upload-feedback");
    dom.worldFileInput = document.getElementById("world-file-input");
    dom.dropzoneArea = document.getElementById("dropzone-area");
    dom.jsonEditorTextarea = document.getElementById("json-editor-textarea");
    dom.schemaViewer = document.getElementById("schema-viewer");
  }

  // =========================================================================
  // HTML Escaping & Utility Helpers
  // =========================================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function simpleStem(word) {
    if (word.length <= 3) return word;
    if (word.endsWith("ing") && word.length > 5) return word.slice(0, -3);
    if (word.endsWith("ed") && word.length > 4) return word.slice(0, -2);
    if (word.endsWith("es") && word.length > 4) return word.slice(0, -2);
    if (word.endsWith("s") && word.length > 3) return word.slice(0, -1);
    return word;
  }

  // =========================================================================
  // Schema Validation for Custom Uploaded JSON Worlds
  // =========================================================================
  function validateWorldData(data) {
    const errors = [];
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { valid: false, errors: ["Root JSON value must be an object."] };
    }

    if (typeof data.worldId !== "string" || !data.worldId.trim()) {
      errors.push("Missing or empty required string: 'worldId'.");
    }
    if (typeof data.title !== "string" || !data.title.trim()) {
      errors.push("Missing or empty required string: 'title'.");
    }
    if (typeof data.startLocation !== "string" || !data.startLocation.trim()) {
      errors.push("Missing or empty required string: 'startLocation'.");
    }
    if (!Array.isArray(data.locations) || data.locations.length === 0) {
      errors.push("'locations' must be a non-empty array of Biblical settings.");
      return { valid: false, errors };
    }

    const locIds = new Set();
    data.locations.forEach((loc, idx) => {
      const prefix = `locations[${idx}]`;
      if (!loc || typeof loc !== "object") {
        errors.push(`${prefix} must be an object.`);
        return;
      }
      if (typeof loc.id !== "string" || !loc.id.trim()) {
        errors.push(`${prefix}.id is required.`);
      } else if (locIds.has(loc.id)) {
        errors.push(`Duplicate location id '${loc.id}'.`);
      } else {
        locIds.add(loc.id);
      }

      if (typeof loc.name !== "string" || !loc.name.trim()) {
        errors.push(`${prefix} (${loc.id || "?"}): 'name' is required.`);
      }
      if (typeof loc.description !== "string" || !loc.description.trim()) {
        errors.push(`${prefix} (${loc.id || "?"}): 'description' is required.`);
      }
      if (!loc.exits || typeof loc.exits !== "object" || Array.isArray(loc.exits)) {
        errors.push(`${prefix} (${loc.id || "?"}): 'exits' object is required.`);
      }

      if (!loc.story || typeof loc.story !== "object") {
        errors.push(`${prefix} (${loc.id || "?"}): 'story' object is required.`);
      } else {
        ["title", "verses", "paraphrase", "keyLesson"].forEach((field) => {
          if (typeof loc.story[field] !== "string" || !loc.story[field].trim()) {
            errors.push(`${prefix}.story.${field} is required.`);
          }
        });
        if (!Array.isArray(loc.story.books) || loc.story.books.length === 0) {
          errors.push(`${prefix}.story.books must be a non-empty array (e.g. ["Mark", "Luke"]).`);
        }
        if (loc.story.reflection) {
          const ref = loc.story.reflection;
          if (
            typeof ref.question !== "string" ||
            !Array.isArray(ref.choices) ||
            ref.choices.length < 2 ||
            typeof ref.correctIndex !== "number" ||
            ref.correctIndex < 0 ||
            ref.correctIndex >= ref.choices.length
          ) {
            errors.push(`${prefix}.story.reflection must have 'question', 'choices' (>=2), and valid 'correctIndex'.`);
          }
        }
      }

      if (loc.items !== undefined) {
        if (!Array.isArray(loc.items)) {
          errors.push(`${prefix}.items must be an array if provided.`);
        } else {
          loc.items.forEach((item, iIdx) => {
            if (!item || typeof item.id !== "string" || typeof item.name !== "string" || typeof item.description !== "string") {
              errors.push(`${prefix}.items[${iIdx}] requires 'id', 'name', and 'description'.`);
            }
          });
        }
      }

      if (loc.characters !== undefined) {
        if (!Array.isArray(loc.characters)) {
          errors.push(`${prefix}.characters must be an array if provided.`);
        } else {
          loc.characters.forEach((ch, cIdx) => {
            if (!ch || typeof ch.id !== "string" || typeof ch.name !== "string" || typeof ch.greeting !== "string" || !Array.isArray(ch.qa)) {
              errors.push(`${prefix}.characters[${cIdx}] requires 'id', 'name', 'greeting', and 'qa' array.`);
            } else {
              ch.qa.forEach((q, qIdx) => {
                if (!q || typeof q.topic !== "string" || !Array.isArray(q.keywords) || typeof q.answer !== "string" || typeof q.verse !== "string") {
                  errors.push(`${prefix}.characters[${cIdx}].qa[${qIdx}] requires 'topic', 'keywords' array, 'answer', and 'verse'.`);
                }
              });
            }
          });
        }
      }
    });

    if (data.startLocation && !locIds.has(data.startLocation)) {
      errors.push(`startLocation '${data.startLocation}' does not match any location id.`);
    }

    // Verify exit destinations point to valid locations
    data.locations.forEach((loc) => {
      if (loc && loc.exits && typeof loc.exits === "object") {
        Object.entries(loc.exits).forEach(([dir, targetId]) => {
          if (!locIds.has(targetId)) {
            errors.push(`Location '${loc.id}' exit '${dir}' points to unknown location '${targetId}'.`);
          }
        });
      }
    });

    return { valid: errors.length === 0, errors };
  }

  // =========================================================================
  // World Indexing & LocalStorage State Persistence
  // =========================================================================
  function indexWorld(world) {
    activeWorld = world;
    locationMap = new Map();
    allItemsMap = new Map();

    world.locations.forEach((loc, idx) => {
      // Auto-assign grid coordinates if custom JSON omitted coords
      if (!loc.coords || typeof loc.coords.x !== "number" || typeof loc.coords.y !== "number") {
        loc.coords = { x: idx % 3, y: Math.floor(idx / 3) };
      }
      locationMap.set(loc.id, loc);
      (loc.items || []).forEach((item) => {
        allItemsMap.set(item.id, { item, originLocationId: loc.id });
      });
    });
  }

  function createFreshState(world) {
    return {
      worldId: world.worldId,
      currentLocation: world.startLocation,
      visitedLocations: [world.startLocation],
      storiesRead: [],
      reflectionsSolved: [],
      inventory: [],
      droppedItems: {}, // itemId -> locationId
      journal: [],
      moves: 0,
      lastTalkedCharacterId: null,
      commandHistory: [],
      completionShown: false,
      savedAt: new Date().toISOString()
    };
  }

  function getSaveKey(worldId) {
    return STORAGE_KEYS.SAVE_PREFIX + worldId;
  }

  function saveGameState(flashLabel) {
    if (!activeWorld || !gameState) return;
    gameState.savedAt = new Date().toISOString();
    try {
      localStorage.setItem(getSaveKey(activeWorld.worldId), JSON.stringify(gameState));
      localStorage.setItem(STORAGE_KEYS.WORLD_MODE, worldMode);
      if (worldMode === "custom") {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_WORLD, JSON.stringify(activeWorld));
      }
      if (dom.saveIndicatorText) {
        dom.saveIndicatorText.textContent = flashLabel || "Saved";
      }
    } catch (err) {
      console.warn("Unable to write to localStorage:", err);
    }
  }

  function loadOrCreateState(world) {
    try {
      const raw = localStorage.getItem(getSaveKey(world.worldId));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && locationMap.has(parsed.currentLocation)) {
          return {
            worldId: world.worldId,
            currentLocation: parsed.currentLocation,
            visitedLocations: Array.isArray(parsed.visitedLocations) ? parsed.visitedLocations.filter((id) => locationMap.has(id)) : [parsed.currentLocation],
            storiesRead: Array.isArray(parsed.storiesRead) ? parsed.storiesRead : [],
            reflectionsSolved: Array.isArray(parsed.reflectionsSolved) ? parsed.reflectionsSolved : [],
            inventory: Array.isArray(parsed.inventory) ? parsed.inventory.filter((id) => allItemsMap.has(id)) : [],
            droppedItems: parsed.droppedItems && typeof parsed.droppedItems === "object" ? parsed.droppedItems : {},
            journal: Array.isArray(parsed.journal) ? parsed.journal : [],
            moves: typeof parsed.moves === "number" ? parsed.moves : 0,
            lastTalkedCharacterId: parsed.lastTalkedCharacterId || null,
            commandHistory: Array.isArray(parsed.commandHistory) ? parsed.commandHistory.slice(-40) : [],
            completionShown: Boolean(parsed.completionShown),
            savedAt: parsed.savedAt || new Date().toISOString(),
            _resumedFromStorage: true
          };
        }
      }
    } catch (err) {
      console.warn("Could not restore saved state, creating fresh state:", err);
    }
    return createFreshState(world);
  }

  // =========================================================================
  // Scene Queries (Items & Characters)
  // =========================================================================
  function getCurrentLocation() {
    return locationMap.get(gameState.currentLocation);
  }

  function getItemsInLocation(locId) {
    const present = [];
    allItemsMap.forEach(({ item, originLocationId }, itemId) => {
      if (gameState.inventory.includes(itemId)) return;
      const effectiveLoc = gameState.droppedItems[itemId] || originLocationId;
      if (effectiveLoc === locId) {
        present.push(item);
      }
    });
    return present;
  }

  function getInventoryItems() {
    return gameState.inventory
      .map((id) => (allItemsMap.get(id) ? allItemsMap.get(id).item : null))
      .filter(Boolean);
  }

  function findItemMatch(query, itemsList) {
    const q = normalizeText(query);
    if (!q) return null;
    for (const item of itemsList) {
      const candidates = [item.name, item.id, ...(item.aliases || [])].map(normalizeText);
      if (candidates.some((c) => c === q || c.includes(q) || q.includes(c))) {
        return item;
      }
    }
    return null;
  }

  function findCharacterMatch(query, characters) {
    const q = normalizeText(query);
    if (!q) return null;
    for (const ch of characters || []) {
      const candidates = [ch.name, ch.id, ch.role || "", ...(ch.aliases || [])].map(normalizeText).filter(Boolean);
      if (candidates.some((c) => c === q || c.includes(q) || q.includes(c))) {
        return ch;
      }
    }
    return null;
  }

  function recordJournalEntry(entry) {
    const exists = gameState.journal.some((j) => j.id === entry.id);
    if (!exists) {
      gameState.journal.unshift({
        ...entry,
        timestamp: new Date().toISOString()
      });
      return true;
    }
    return false;
  }

  // =========================================================================
  // Terminal Output Builders
  // =========================================================================
  function appendHtmlBlock(html) {
    const wrapper = document.createElement("div");
    wrapper.className = "animate-fade-in";
    wrapper.innerHTML = html;
    dom.terminalOutput.appendChild(wrapper);
    dom.terminalOutput.scrollTop = dom.terminalOutput.scrollHeight;
  }

  function echoCommand(rawCmd) {
    appendHtmlBlock(`
      <div class="pt-2 font-mono text-sm flex items-center gap-2" style="color: var(--cmd-echo);">
        <span class="font-bold">&gt;</span>
        <span>${escapeHtml(rawCmd)}</span>
      </div>
    `);
  }

  function printSystemNotice(text, tone = "muted") {
    const colorStyle =
      tone === "success"
        ? "color: var(--success);"
        : tone === "accent"
        ? "color: var(--accent-text);"
        : "color: var(--text-muted);";
    appendHtmlBlock(`
      <div class="font-mono text-xs py-1" style="${colorStyle}">
        ${escapeHtml(text)}
      </div>
    `);
  }

  function printWelcomeBanner(resumed) {
    const booksSet = new Set();
    activeWorld.locations.forEach((l) => (l.story?.books || []).forEach((b) => booksSet.add(b)));
    const booksLabel = Array.from(booksSet).join(" & ") || "Mark & Luke";

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-2xl p-4 sm:p-5 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-mono uppercase tracking-widest verse-pill px-2.5 py-0.5 rounded-full">
            Interactive Scripture Adventure · ${escapeHtml(booksLabel)}
          </span>
          <span class="text-xs font-mono theme-muted">
            ${resumed ? "Resumed from localStorage" : "New Journey Started"}
          </span>
        </div>
        <h2 class="font-serif font-bold text-2xl sm:text-3xl tracking-tight theme-accent-text">
          ${escapeHtml(activeWorld.title)}
        </h2>
        ${
          activeWorld.subtitle
            ? `<p class="font-mono text-xs theme-secondary">${escapeHtml(activeWorld.subtitle)}</p>`
            : ""
        }
        ${
          activeWorld.introText
            ? `<p class="text-base leading-relaxed pt-1">${escapeHtml(activeWorld.introText)}</p>`
            : ""
        }
        <div class="pt-2 border-t text-xs font-mono theme-muted flex flex-wrap gap-x-4 gap-y-1" style="border-color: var(--border-subtle);">
          <span>Tip: Type <strong class="theme-accent-text">story</strong> to read each city's Bible passage</span>
          <span>Type <strong class="theme-accent-text">talk to [person]</strong> or <strong class="theme-accent-text">ask [question]</strong></span>
          <span>Type <strong class="theme-accent-text">help</strong> for all Zork commands</span>
        </div>
      </div>
    `);
  }

  function printLocationRoom(loc) {
    const itemsHere = getItemsInLocation(loc.id);
    const charsHere = loc.characters || [];
    const exitsEntries = Object.entries(loc.exits || {});
    const isStoryRead = gameState.storiesRead.includes(loc.id);

    const exitsHtml = exitsEntries
      .map(([dir, targetId]) => {
        const targetLoc = locationMap.get(targetId);
        const shortName = targetLoc ? targetLoc.name.split("—")[0].trim() : targetId;
        return `<button type="button" data-run-cmd="${escapeHtml(dir)}" class="quick-chip font-mono text-xs px-2 py-0.5 rounded inline-flex items-center gap-1">
          <span class="font-bold uppercase">${escapeHtml(dir)}</span>
          <span class="opacity-75">→ ${escapeHtml(shortName)}</span>
        </button>`;
      })
      .join(" ");

    const charsHtml =
      charsHere.length > 0
        ? `<div class="text-sm pt-1">
            <span class="font-mono text-xs uppercase tracking-wider theme-muted">Present here:</span>
            ${charsHere
              .map(
                (c) =>
                  `<button type="button" data-run-cmd="talk to ${escapeHtml(c.name)}" class="underline decoration-dotted underline-offset-4 font-semibold theme-accent-text hover:opacity-80 mx-1">${escapeHtml(c.name)}</button><span class="theme-muted text-xs">(${escapeHtml(c.role || "Witness")})</span>`
              )
              .join(", ")}
          </div>`
        : "";

    const itemsHtml =
      itemsHere.length > 0
        ? `<div class="text-sm">
            <span class="font-mono text-xs uppercase tracking-wider theme-muted">You notice:</span>
            ${itemsHere
              .map(
                (it) =>
                  `<button type="button" data-run-cmd="examine ${escapeHtml(it.name)}" class="underline decoration-dotted underline-offset-4 theme-secondary hover:opacity-80 mx-1">${escapeHtml(it.name)}</button>`
              )
              .join(", ")}
          </div>`
        : "";

    appendHtmlBlock(`
      <div class="space-y-2.5 pt-2 border-t" style="border-color: var(--border-subtle);">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-mono font-bold text-base sm:text-lg tracking-wide uppercase theme-accent-text">
              ${escapeHtml(loc.name)}
            </h3>
            <div class="text-xs font-mono theme-muted">
              ${escapeHtml(loc.region || "Biblical Lands")} · Gospel Setting: <span class="theme-secondary">${escapeHtml(loc.story.verses)}</span>
            </div>
          </div>
          <button type="button" data-run-cmd="story" class="verse-pill text-xs font-mono px-2.5 py-1 rounded-lg hover:opacity-90 transition">
            ${isStoryRead ? "✓ Read Story Again" : "📜 Read Bible Story"} (${escapeHtml(loc.story.books.join(" & "))})
          </button>
        </div>

        <p class="leading-relaxed">${escapeHtml(loc.description)}</p>
        ${charsHtml}
        ${itemsHtml}

        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <span class="font-mono text-xs uppercase tracking-wider theme-muted mr-1">Exits:</span>
          ${exitsHtml || '<span class="text-xs font-mono theme-muted">None</span>'}
        </div>
      </div>
    `);
  }

  function printStoryScroll(loc) {
    const wasNew = !gameState.storiesRead.includes(loc.id);
    if (wasNew) {
      gameState.storiesRead.push(loc.id);
    }

    const addedToJournal = recordJournalEntry({
      id: `story:${loc.id}`,
      locationId: loc.id,
      locationName: loc.name,
      speaker: "Gospel Narrative",
      title: loc.story.title,
      verse: loc.story.verses,
      books: loc.story.books,
      summary: loc.story.paraphrase,
      lesson: loc.story.keyLesson
    });

    const reflectionPromptBtn =
      loc.story.reflection && !gameState.reflectionsSolved.includes(loc.id)
        ? `<button type="button" data-run-cmd="reflect" class="quick-chip font-mono text-xs px-3 py-1.5 rounded-lg mt-2">
             ✦ Answer Reflection Question
           </button>`
        : "";

    appendHtmlBlock(`
      <div class="theme-quote rounded-r-xl p-4 sm:p-5 space-y-3 my-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-mono uppercase tracking-wider theme-accent-text font-semibold">
            📜 ${escapeHtml(loc.story.books.join(" & "))} Story Paraphrase
          </span>
          <span class="verse-pill text-xs font-mono px-2.5 py-0.5 rounded-full">
            ${escapeHtml(loc.story.verses)}
          </span>
        </div>
        <h4 class="font-serif font-bold text-xl">${escapeHtml(loc.story.title)}</h4>
        <p class="leading-relaxed">${escapeHtml(loc.story.paraphrase)}</p>
        <div class="pt-2 border-t text-sm" style="border-color: var(--border-subtle);">
          <span class="font-mono text-xs uppercase tracking-wider theme-accent-text mr-1">Key Lesson:</span>
          <span class="theme-secondary">${escapeHtml(loc.story.keyLesson)}</span>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          ${reflectionPromptBtn}
          ${
            addedToJournal
              ? '<span class="text-xs font-mono" style="color: var(--success);">+ Saved to Scripture Journal</span>'
              : '<span class="text-xs font-mono theme-muted">Recorded in Scripture Journal</span>'
          }
        </div>
      </div>
    `);

    checkWorldCompletion();
    saveGameState();
    updateUI();
  }

  function printCharacterGreeting(character, loc) {
    gameState.lastTalkedCharacterId = character.id;

    const topicButtons = (character.qa || [])
      .map((q) => {
        const cmd = `ask ${character.name} about ${q.topic}`;
        const label = q.sampleQuestion || `Ask about ${q.topic}`;
        return `<button type="button" data-run-cmd="${escapeHtml(cmd)}" class="quick-chip text-left text-xs font-mono px-2.5 py-1.5 rounded-lg">
          ? ${escapeHtml(label)}
        </button>`;
      })
      .join("");

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-serif font-bold text-lg theme-accent-text">${escapeHtml(character.name)}</span>
            ${
              character.role
                ? `<span class="text-xs font-mono theme-muted ml-1.5">· ${escapeHtml(character.role)}</span>`
                : ""
            }
          </div>
          ${
            character.greetingVerse
              ? `<span class="verse-pill text-xs font-mono px-2 py-0.5 rounded-full">${escapeHtml(character.greetingVerse)}</span>`
              : ""
          }
        </div>
        <p class="italic theme-secondary text-sm">${escapeHtml(character.description)}</p>
        <p class="leading-relaxed">“${escapeHtml(character.greeting)}”</p>
        ${
          topicButtons
            ? `<div class="pt-2 border-t space-y-1.5" style="border-color: var(--border-subtle);">
                <div class="text-[11px] font-mono uppercase tracking-wider theme-muted">Ask ${escapeHtml(character.name)} a question (click or type):</div>
                <div class="flex flex-wrap gap-1.5">${topicButtons}</div>
               </div>`
            : ""
        }
      </div>
    `);

    saveGameState();
    updateUI();
  }

  function printCharacterAnswer(character, qaItem, loc) {
    gameState.lastTalkedCharacterId = character.id;

    const books = [];
    if (/mark/i.test(qaItem.verse)) books.push("Mark");
    if (/luke/i.test(qaItem.verse)) books.push("Luke");
    if (books.length === 0 && loc.story?.books) books.push(...loc.story.books);

    const isNew = recordJournalEntry({
      id: `qa:${loc.id}:${character.id}:${qaItem.topic}`,
      locationId: loc.id,
      locationName: loc.name,
      speaker: character.name,
      title: qaItem.sampleQuestion || `About ${qaItem.topic}`,
      verse: qaItem.verse,
      books,
      summary: qaItem.answer,
      lesson: qaItem.lesson || loc.story.keyLesson
    });

    // Show remaining unasked questions for this character
    const remaining = (character.qa || []).filter(
      (other) =>
        other.topic !== qaItem.topic &&
        !gameState.journal.some((j) => j.id === `qa:${loc.id}:${character.id}:${other.topic}`)
    );

    const followUpHtml =
      remaining.length > 0
        ? `<div class="pt-2 border-t flex flex-wrap items-center gap-1.5" style="border-color: var(--border-subtle);">
             <span class="text-[11px] font-mono theme-muted mr-1">Ask more:</span>
             ${remaining
               .map(
                 (r) =>
                   `<button type="button" data-run-cmd="ask ${escapeHtml(character.name)} about ${escapeHtml(r.topic)}" class="quick-chip text-xs font-mono px-2 py-1 rounded">? ${escapeHtml(r.sampleQuestion || r.topic)}</button>`
               )
               .join("")}
           </div>`
        : "";

    appendHtmlBlock(`
      <div class="theme-quote rounded-r-xl p-4 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-serif font-bold text-lg theme-accent-text">
            ${escapeHtml(character.name)} answers:
          </span>
          <span class="verse-pill text-xs font-mono px-2.5 py-0.5 rounded-full" title="Paraphrased from Scripture">
            Paraphrase · ${escapeHtml(qaItem.verse)}
          </span>
        </div>
        <p class="leading-relaxed">“${escapeHtml(qaItem.answer)}”</p>
        ${
          qaItem.lesson
            ? `<div class="text-sm theme-secondary pt-1">
                 <span class="font-mono text-xs uppercase tracking-wider theme-accent-text">What We Learn:</span>
                 ${escapeHtml(qaItem.lesson)}
               </div>`
            : ""
        }
        ${
          isNew
            ? `<div class="text-xs font-mono" style="color: var(--success);">+ Verse paraphrase added to your Scripture Journal</div>`
            : ""
        }
        ${followUpHtml}
      </div>
    `);

    checkWorldCompletion();
    saveGameState();
    updateUI();
  }

  // =========================================================================
  // Natural-Language & Keyword Q&A Matcher
  // =========================================================================
  function scoreQaMatch(queryText, qaItem) {
    const normQuery = normalizeText(queryText);
    if (!normQuery) return 0;

    const queryTokens = normQuery.split(" ").filter(Boolean);
    const queryStems = queryTokens.map(simpleStem);

    let score = 0;
    const normTopic = normalizeText(qaItem.topic);
    if (normTopic && (normQuery === normTopic || normQuery.includes(normTopic))) {
      score += 12;
    }

    for (const kw of qaItem.keywords || []) {
      const normKw = normalizeText(kw);
      if (!normKw) continue;
      if (normKw.includes(" ")) {
        if (normQuery.includes(normKw)) score += 10;
      } else {
        const kwStem = simpleStem(normKw);
        if (queryTokens.includes(normKw)) {
          score += 8;
        } else if (queryStems.includes(kwStem)) {
          score += 6;
        }
      }
    }

    if (qaItem.sampleQuestion) {
      const stopWords = new Set(["what", "why", "how", "who", "when", "where", "did", "does", "the", "you", "your", "about", "for", "with", "and", "from", "that", "this", "tell", "ask"]);
      const sampleTokens = normalizeText(qaItem.sampleQuestion)
        .split(" ")
        .filter((w) => w.length > 2 && !stopWords.has(w));
      for (const st of sampleTokens) {
        if (queryStems.includes(simpleStem(st))) {
          score += 2;
        }
      }
    }

    return score;
  }

  function handleAskQuestion(targetCharQuery, questionQuery) {
    const loc = getCurrentLocation();
    const chars = loc.characters || [];
    if (chars.length === 0) {
      appendHtmlBlock(`<p class="theme-secondary">There is no one here to ask right now. Try traveling to a nearby setting or typing <code class="font-mono theme-accent-text">story</code>.</p>`);
      return;
    }

    let targetChar = null;
    let effectiveQuestion = questionQuery;

    if (targetCharQuery) {
      targetChar = findCharacterMatch(targetCharQuery, chars);
      // If user typed `ask why did the wind stop` without naming a character,
      // `targetCharQuery` won't match a person—treat the entire phrase as the question!
      if (!targetChar) {
        effectiveQuestion = `${targetCharQuery} ${questionQuery || ""}`.trim();
      }
    }

    if (targetChar) {
      if (!effectiveQuestion) {
        printCharacterGreeting(targetChar, loc);
        return;
      }
      let bestQa = null;
      let bestScore = 0;
      for (const q of targetChar.qa || []) {
        const s = scoreQaMatch(effectiveQuestion, q);
        if (s > bestScore) {
          bestScore = s;
          bestQa = q;
        }
      }

      if (bestQa && bestScore > 0) {
        printCharacterAnswer(targetChar, bestQa, loc);
      } else {
        const suggestions = (targetChar.qa || [])
          .map(
            (q) =>
              `<button type="button" data-run-cmd="ask ${escapeHtml(targetChar.name)} about ${escapeHtml(q.topic)}" class="quick-chip text-xs font-mono px-2.5 py-1 rounded">? ${escapeHtml(q.sampleQuestion || q.topic)}</button>`
          )
          .join(" ");
        appendHtmlBlock(`
          <div class="theme-elevated border rounded-xl p-4 space-y-2">
            <p>${escapeHtml(targetChar.fallback || `${targetChar.name} listens thoughtfully and invites you to ask about the Gospel story here.`)}</p>
            <div class="flex flex-wrap gap-1.5 pt-1">${suggestions}</div>
          </div>
        `);
      }
      return;
    }

    // No explicit character matched: search across all characters in the room,
    // giving a slight tie-breaker preference to lastTalkedCharacterId.
    let bestMatch = null;
    let highestScore = 0;

    for (const ch of chars) {
      for (const q of ch.qa || []) {
        let s = scoreQaMatch(effectiveQuestion, q);
        if (s > 0 && ch.id === gameState.lastTalkedCharacterId) {
          s += 1;
        }
        if (s > highestScore) {
          highestScore = s;
          bestMatch = { ch, q };
        }
      }
    }

    if (bestMatch && highestScore > 0) {
      printCharacterAnswer(bestMatch.ch, bestMatch.q, loc);
      return;
    }

    // Fallback: show who is in the room and what questions they can answer
    const defaultChar =
      chars.find((c) => c.id === gameState.lastTalkedCharacterId) || chars[0];
    const allTopicChips = chars
      .flatMap((c) =>
        (c.qa || []).map(
          (q) =>
            `<button type="button" data-run-cmd="ask ${escapeHtml(c.name)} about ${escapeHtml(q.topic)}" class="quick-chip text-xs font-mono px-2.5 py-1 rounded">Ask ${escapeHtml(c.name)}: ${escapeHtml(q.topic)}</button>`
        )
      )
      .join(" ");

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-2">
        <p>${escapeHtml(defaultChar.fallback || `Try asking ${defaultChar.name} about one of the topics from ${loc.story.verses}:`)}</p>
        <div class="flex flex-wrap gap-1.5 pt-1">${allTopicChips}</div>
      </div>
    `);
  }

  // =========================================================================
  // Reflection Comprehension Check
  // =========================================================================
  function showReflectionInTerminal() {
    const loc = getCurrentLocation();
    const ref = loc.story?.reflection;
    if (!ref) {
      appendHtmlBlock(`<p class="theme-secondary">This location has no reflection quiz—type <code class="font-mono theme-accent-text">story</code> to read its Scripture passage.</p>`);
      return;
    }

    pendingReflectionLocId = loc.id;
    const letters = ["A", "B", "C", "D"];
    const solved = gameState.reflectionsSolved.includes(loc.id);

    const choicesHtml = ref.choices
      .map((choice, idx) => {
        const letter = letters[idx] || String(idx + 1);
        return `<button type="button" data-run-cmd="answer ${letter}" class="quick-chip w-full text-left px-3 py-2 rounded-lg text-sm flex items-start gap-2.5">
          <span class="font-mono font-bold theme-accent-text">${letter}.</span>
          <span>${escapeHtml(choice)}</span>
        </button>`;
      })
      .join("");

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-mono uppercase tracking-wider theme-accent-text font-semibold">
            ✦ Scripture Reflection · ${escapeHtml(loc.story.verses)}
          </span>
          <span class="verse-pill text-xs font-mono px-2 py-0.5 rounded">
            ${solved ? "✓ Mastered" : "Type A, B, or C"}
          </span>
        </div>
        <p class="font-semibold">${escapeHtml(ref.question)}</p>
        <div class="space-y-1.5">${choicesHtml}</div>
      </div>
    `);
  }

  function submitReflectionAnswer(choiceInput, fromSidePanel = false) {
    const loc = getCurrentLocation();
    const ref = loc.story?.reflection;
    if (!ref) {
      appendHtmlBlock(`<p class="theme-secondary">There is no reflection question in this location.</p>`);
      return;
    }

    const cleaned = normalizeText(choiceInput);
    const letterMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    let chosenIdx = letterMap[cleaned];

    if (chosenIdx === undefined) {
      // Match against choice text
      chosenIdx = ref.choices.findIndex((c) => normalizeText(c).includes(cleaned));
    }

    if (chosenIdx === undefined || chosenIdx < 0 || chosenIdx >= ref.choices.length) {
      appendHtmlBlock(`<p class="theme-secondary">Please choose <strong class="font-mono theme-accent-text">A</strong>, <strong class="font-mono theme-accent-text">B</strong>, or <strong class="font-mono theme-accent-text">C</strong>.</p>`);
      return;
    }

    const isCorrect = chosenIdx === ref.correctIndex;
    if (isCorrect) {
      pendingReflectionLocId = null;
      if (!gameState.reflectionsSolved.includes(loc.id)) {
        gameState.reflectionsSolved.push(loc.id);
      }
      if (!fromSidePanel) {
        appendHtmlBlock(`
          <div class="theme-quote rounded-r-xl p-4 space-y-1.5" style="border-left-color: var(--success);">
            <div class="font-mono text-xs font-bold uppercase" style="color: var(--success);">
              ✓ Correct! (${escapeHtml(loc.story.verses)})
            </div>
            <p>${escapeHtml(ref.explanation)}</p>
          </div>
        `);
      }
      checkWorldCompletion();
    } else if (!fromSidePanel) {
      appendHtmlBlock(`
        <div class="theme-elevated border rounded-xl p-3.5 space-y-1">
          <div class="font-mono text-xs text-amber-400">Not quite — take another look at ${escapeHtml(loc.story.verses)}!</div>
          <p class="text-sm theme-secondary">Tip: Type <code class="font-mono theme-accent-text">story</code> to read the passage paraphrase, then try another answer.</p>
        </div>
      `);
    }

    saveGameState();
    updateUI(chosenIdx, isCorrect);
  }

  function checkWorldCompletion() {
    if (gameState.completionShown) return;
    const totalLocs = activeWorld.locations.length;
    if (
      gameState.visitedLocations.length >= totalLocs &&
      gameState.storiesRead.length >= totalLocs
    ) {
      gameState.completionShown = true;
      appendHtmlBlock(`
        <div class="theme-elevated border-2 rounded-2xl p-5 space-y-2.5 my-2" style="border-color: var(--border-accent);">
          <div class="text-xs font-mono uppercase tracking-widest theme-accent-text font-bold">
            ★ Journey Complete — All ${totalLocs} Gospel Settings Explored!
          </div>
          <h3 class="font-serif font-bold text-2xl">Well Done, Faithful Traveler!</h3>
          <p class="leading-relaxed">
            You have walked every road in <strong>${escapeHtml(activeWorld.title)}</strong> and read all ${totalLocs} Gospel stories!
            Keep exploring to ask any remaining eyewitness questions, complete every reflection check, or open <strong>World JSON</strong> above to upload or author new Bible cities and stories.
          </p>
        </div>
      `);
    }
  }

  // =========================================================================
  // Movement & Zork Command Execution
  // =========================================================================
  function movePlayer(dirOrQuery) {
    const loc = getCurrentLocation();
    const q = normalizeText(dirOrQuery);
    const canonicalDir = DIRECTION_ALIASES[q] || q;

    let targetId = loc.exits?.[canonicalDir];

    // Also allow `go to capernaum` if Capernaum is directly connected!
    if (!targetId) {
      for (const [, destId] of Object.entries(loc.exits || {})) {
        const destLoc = locationMap.get(destId);
        if (
          normalizeText(destId) === q ||
          (destLoc && normalizeText(destLoc.name).includes(q))
        ) {
          targetId = destId;
          break;
        }
      }
    }

    if (!targetId) {
      const available = Object.keys(loc.exits || {})
        .map((d) => d.toUpperCase())
        .join(", ");
      appendHtmlBlock(`<p class="theme-secondary">You cannot travel that way from here. Available exits: <strong class="font-mono theme-accent-text">${escapeHtml(available || "none")}</strong>.</p>`);
      return;
    }

    const nextLoc = locationMap.get(targetId);
    if (!nextLoc) {
      appendHtmlBlock(`<p class="theme-secondary">That road seems blocked right now.</p>`);
      return;
    }

    gameState.currentLocation = nextLoc.id;
    gameState.moves += 1;
    gameState.lastTalkedCharacterId = null;
    pendingReflectionLocId = null;

    if (!gameState.visitedLocations.includes(nextLoc.id)) {
      gameState.visitedLocations.push(nextLoc.id);
    }

    printLocationRoom(nextLoc);
    saveGameState();
    updateUI();
  }

  function handleExamine(targetQuery) {
    const loc = getCurrentLocation();
    if (!targetQuery || ["room", "around", "here", "scene", "area", "city"].includes(normalizeText(targetQuery))) {
      printLocationRoom(loc);
      return;
    }

    if (["story", "scripture", "bible", "passage", "gospel"].includes(normalizeText(targetQuery))) {
      printStoryScroll(loc);
      return;
    }

    const roomItems = getItemsInLocation(loc.id);
    const invItems = getInventoryItems();
    const item = findItemMatch(targetQuery, [...roomItems, ...invItems]);
    if (item) {
      appendHtmlBlock(`
        <div class="theme-elevated border rounded-xl p-3.5 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-semibold theme-accent-text">${escapeHtml(item.name)}</span>
            ${item.verse ? `<span class="verse-pill text-xs font-mono px-2 py-0.5 rounded">${escapeHtml(item.verse)}</span>` : ""}
          </div>
          <p>${escapeHtml(item.description)}</p>
          ${
            item.readText
              ? `<div class="theme-quote rounded-r-lg p-2.5 text-sm mt-1">${escapeHtml(item.readText)}</div>`
              : ""
          }
          ${
            item.portable && !gameState.inventory.includes(item.id)
              ? `<div class="pt-1"><button type="button" data-run-cmd="take ${escapeHtml(item.name)}" class="quick-chip text-xs font-mono px-2.5 py-1 rounded">Take ${escapeHtml(item.name)}</button></div>`
              : ""
          }
        </div>
      `);
      return;
    }

    const ch = findCharacterMatch(targetQuery, loc.characters || []);
    if (ch) {
      printCharacterGreeting(ch, loc);
      return;
    }

    appendHtmlBlock(`<p class="theme-secondary">You don't see "${escapeHtml(targetQuery)}" here. Type <code class="font-mono theme-accent-text">look</code> to inspect your surroundings.</p>`);
  }

  function handleTake(targetQuery) {
    const loc = getCurrentLocation();
    const roomItems = getItemsInLocation(loc.id);

    if (normalizeText(targetQuery) === "all") {
      const portables = roomItems.filter((i) => i.portable);
      if (portables.length === 0) {
        appendHtmlBlock(`<p class="theme-secondary">There are no portable keepsakes here to carry.</p>`);
        return;
      }
      portables.forEach((it) => {
        gameState.inventory.push(it.id);
        delete gameState.droppedItems[it.id];
      });
      appendHtmlBlock(`<p>Taken into your traveler's satchel: <strong class="theme-accent-text">${portables.map((i) => escapeHtml(i.name)).join(", ")}</strong>.</p>`);
      saveGameState();
      updateUI();
      return;
    }

    const item = findItemMatch(targetQuery, roomItems);
    if (!item) {
      if (findItemMatch(targetQuery, getInventoryItems())) {
        appendHtmlBlock(`<p class="theme-secondary">You are already carrying that in your satchel.</p>`);
      } else {
        appendHtmlBlock(`<p class="theme-secondary">You don't see "${escapeHtml(targetQuery)}" here.</p>`);
      }
      return;
    }

    if (!item.portable) {
      appendHtmlBlock(`<p class="theme-secondary">The <strong>${escapeHtml(item.name)}</strong> belongs right here as part of the scene—try <code class="font-mono theme-accent-text">examine ${escapeHtml(item.name)}</code>${item.readText ? ` or <code class="font-mono theme-accent-text">read ${escapeHtml(item.name)}</code>` : ""} instead.</p>`);
      return;
    }

    gameState.inventory.push(item.id);
    delete gameState.droppedItems[item.id];
    appendHtmlBlock(`
      <p>
        You place the <strong class="theme-accent-text">${escapeHtml(item.name)}</strong> into your satchel
        ${item.verse ? `<span class="verse-pill text-xs font-mono px-2 py-0.5 rounded ml-1">${escapeHtml(item.verse)}</span>` : ""}.
      </p>
    `);
    saveGameState();
    updateUI();
  }

  function handleDrop(targetQuery) {
    const loc = getCurrentLocation();
    const invItems = getInventoryItems();
    const item = findItemMatch(targetQuery, invItems);
    if (!item) {
      appendHtmlBlock(`<p class="theme-secondary">You aren't carrying "${escapeHtml(targetQuery)}".</p>`);
      return;
    }

    gameState.inventory = gameState.inventory.filter((id) => id !== item.id);
    gameState.droppedItems[item.id] = loc.id;
    appendHtmlBlock(`<p>You set down the <strong>${escapeHtml(item.name)}</strong> here in ${escapeHtml(loc.name.split("—")[0].trim())}.</p>`);
    saveGameState();
    updateUI();
  }

  function handleInventory() {
    const inv = getInventoryItems();
    if (inv.length === 0) {
      appendHtmlBlock(`<p class="theme-secondary">Your traveler's satchel is currently empty. Examine objects along your journey to collect Scripture reminders.</p>`);
      return;
    }
    const listHtml = inv
      .map(
        (it) =>
          `<li class="flex items-center justify-between gap-2 py-1 border-b last:border-b-0" style="border-color: var(--border-subtle);">
            <span><strong>${escapeHtml(it.name)}</strong></span>
            ${it.verse ? `<span class="verse-pill text-xs font-mono px-2 py-0.5 rounded">${escapeHtml(it.verse)}</span>` : ""}
          </li>`
      )
      .join("");
    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-2">
        <div class="text-xs font-mono uppercase tracking-wider theme-accent-text font-semibold">Traveler's Satchel (${inv.length})</div>
        <ul class="text-sm">${listHtml}</ul>
      </div>
    `);
  }

  function printHelpGuide() {
    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 sm:p-5 space-y-3 text-sm">
        <h4 class="font-mono font-bold text-sm uppercase tracking-wider theme-accent-text">
          Zork &amp; Bible Study Command Reference
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">Travel &amp; Exploration</div>
            <div><strong>north / south / east / west</strong> (or <strong>n, s, e, w</strong>)</div>
            <div><strong>go [direction or city]</strong> — Walk to connected city</div>
            <div><strong>look</strong> (or <strong>l</strong>) — Describe current city</div>
            <div><strong>map</strong> — Show travel connections</div>
          </div>
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">Scripture &amp; Questions</div>
            <div><strong>story</strong> (or <strong>scripture</strong>) — Read Mark &amp; Luke passage</div>
            <div><strong>talk to [person]</strong> — Greet Jesus or an eyewitness</div>
            <div><strong>ask [person] about [topic]</strong> — Hear verse paraphrase</div>
            <div><strong>ask [any question]</strong> — Ask naturally (e.g. <em>why did the storm stop?</em>)</div>
            <div><strong>reflect</strong> — Take the city's comprehension check</div>
          </div>
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">Objects &amp; Satchel</div>
            <div><strong>examine [object]</strong> (or <strong>x [object]</strong>)</div>
            <div><strong>read [scroll/note]</strong> — Read inscribed verses</div>
            <div><strong>take [item]</strong> / <strong>drop [item]</strong></div>
            <div><strong>inventory</strong> (or <strong>i</strong>) — View satchel</div>
          </div>
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">World Data &amp; Storage</div>
            <div><strong>journal</strong> — View learned Bible verses</div>
            <div><strong>save</strong> / <strong>reset</strong> — Manage localStorage save</div>
            <div><strong>upload</strong> / <strong>schema</strong> — Upload custom world JSON</div>
            <div><strong>clear</strong> — Clear terminal scrollback</div>
          </div>
        </div>
      </div>
    `);
  }

  function printTextMapSummary() {
    const loc = getCurrentLocation();
    const lines = activeWorld.locations
      .map((l) => {
        const isHere = l.id === loc.id;
        const visited = gameState.visitedLocations.includes(l.id);
        const read = gameState.storiesRead.includes(l.id);
        const marker = isHere ? "● [YOU ARE HERE]" : read ? "✓ [Story Read]" : visited ? "○ [Visited]" : "· [Unvisited]";
        return `<div class="flex items-center justify-between gap-2 py-1 border-b last:border-b-0 font-mono text-xs" style="border-color: var(--border-subtle);">
          <span class="${isHere ? "theme-accent-text font-bold" : ""}">${escapeHtml(l.name)}</span>
          <span class="theme-muted">${marker}</span>
        </div>`;
      })
      .join("");

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-2">
        <div class="text-xs font-mono uppercase tracking-wider theme-accent-text font-semibold">World Journey Overview</div>
        <div>${lines}</div>
      </div>
    `);
  }

  function processCommand(rawInput) {
    const trimmed = String(rawInput || "").trim();
    if (!trimmed) return;

    echoCommand(trimmed);

    // Record command history
    if (gameState.commandHistory[gameState.commandHistory.length - 1] !== trimmed) {
      gameState.commandHistory.push(trimmed);
      if (gameState.commandHistory.length > 40) gameState.commandHistory.shift();
    }
    historyCursor = -1;

    const lower = trimmed.toLowerCase();
    const norm = normalizeText(trimmed);
    const loc = getCurrentLocation();

    // If answering a pending reflection with single letter/number
    if (pendingReflectionLocId === loc.id && ["a", "b", "c", "d", "1", "2", "3"].includes(norm)) {
      submitReflectionAnswer(norm);
      return;
    }

    // Direct compass directions
    if (DIRECTION_ALIASES[norm]) {
      movePlayer(DIRECTION_ALIASES[norm]);
      return;
    }

    // Parse verb + rest
    const [verb, ...restParts] = norm.split(" ");
    const rest = restParts.join(" ").trim();

    if (["go", "walk", "travel", "head", "move", "sail"].includes(verb)) {
      const cleanedDest = rest.replace(/^to\s+/, "");
      if (!cleanedDest) {
        appendHtmlBlock(`<p class="theme-secondary">Where would you like to travel? Specify a direction like <code class="font-mono theme-accent-text">east</code> or <code class="font-mono theme-accent-text">south</code>.</p>`);
      } else {
        movePlayer(cleanedDest);
      }
      return;
    }

    if (["l", "look", "around", "where"].includes(verb) && (!rest || rest === "around" || rest === "am i")) {
      printLocationRoom(loc);
      return;
    }

    if (verb === "look" && rest.startsWith("at ")) {
      handleExamine(rest.slice(3));
      return;
    }

    if (["x", "examine", "inspect", "check", "observe", "view"].includes(verb)) {
      handleExamine(rest);
      return;
    }

    if (["story", "scripture", "passage", "gospel", "bible", "study"].includes(verb)) {
      printStoryScroll(loc);
      switchSideTab("story");
      return;
    }

    if (verb === "read") {
      if (!rest || ["story", "scripture", "passage", "bible", "gospel"].includes(rest)) {
        printStoryScroll(loc);
        switchSideTab("story");
      } else {
        const item = findItemMatch(rest, [...getItemsInLocation(loc.id), ...getInventoryItems()]);
        if (item && item.readText) {
          appendHtmlBlock(`
            <div class="theme-quote rounded-r-xl p-4 space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="font-mono text-xs uppercase theme-accent-text">Reading: ${escapeHtml(item.name)}</span>
                ${item.verse ? `<span class="verse-pill text-xs font-mono px-2 py-0.5 rounded">${escapeHtml(item.verse)}</span>` : ""}
              </div>
              <p>${escapeHtml(item.readText)}</p>
            </div>
          `);
        } else if (item) {
          handleExamine(rest);
        } else {
          printStoryScroll(loc);
        }
      }
      return;
    }

    if (["take", "get", "grab", "collect"].includes(verb) || (verb === "pick" && rest.startsWith("up "))) {
      const target = verb === "pick" ? rest.slice(3) : rest;
      if (!target) {
        appendHtmlBlock(`<p class="theme-secondary">What would you like to take?</p>`);
      } else {
        handleTake(target);
      }
      return;
    }

    if (["drop", "leave", "put"].includes(verb)) {
      handleDrop(rest.replace(/^down\s+/, ""));
      return;
    }

    if (["i", "inv", "inventory", "satchel", "bag"].includes(verb)) {
      handleInventory();
      return;
    }

    // Greeting / Talking
    if (["talk", "speak", "greet", "hello", "hi", "chat", "listen"].includes(verb)) {
      const targetStr = rest.replace(/^(to|with)\s+/, "").trim();
      const chars = loc.characters || [];
      if (chars.length === 0) {
        appendHtmlBlock(`<p class="theme-secondary">No one is standing nearby right now.</p>`);
        return;
      }
      const ch = targetStr ? findCharacterMatch(targetStr, chars) : chars[0];
      if (!ch) {
        appendHtmlBlock(`<p class="theme-secondary">You don't see "${escapeHtml(targetStr)}" here. Present here: <strong>${chars.map((c) => escapeHtml(c.name)).join(", ")}</strong>.</p>`);
      } else {
        printCharacterGreeting(ch, loc);
      }
      return;
    }

    // Asking questions:
    //  - `ask jesus about forgiveness`
    //  - `ask simon peter what happened`
    //  - `ask about the storm`
    //  - `ask how can sins be forgiven`
    if (verb === "ask" || (verb === "tell" && rest.startsWith("me about "))) {
      if (verb === "tell") {
        handleAskQuestion(null, rest.slice("me about ".length));
        return;
      }
      if (!rest) {
        const chars = loc.characters || [];
        if (chars.length > 0) {
          printCharacterGreeting(chars[0], loc);
        } else {
          appendHtmlBlock(`<p class="theme-secondary">Try <code class="font-mono theme-accent-text">ask [person] about [topic]</code>.</p>`);
        }
        return;
      }

      if (rest.startsWith("about ")) {
        handleAskQuestion(null, rest.slice(6));
        return;
      }

      const aboutSplit = rest.split(/\s+about\s+/);
      if (aboutSplit.length >= 2) {
        handleAskQuestion(aboutSplit[0], aboutSplit.slice(1).join(" about "));
        return;
      }

      // Check if prefix matches a character in room (`ask jesus why did you calm the storm`)
      const chars = loc.characters || [];
      let matchedChar = null;
      let remainderQuestion = "";
      for (const ch of chars) {
        const namesToTry = [ch.name, ch.id, ...(ch.aliases || [])]
          .map(normalizeText)
          .filter(Boolean)
          .sort((a, b) => b.length - a.length);
        for (const alias of namesToTry) {
          if (rest === alias) {
            matchedChar = ch;
            remainderQuestion = "";
            break;
          }
          if (rest.startsWith(alias + " ")) {
            matchedChar = ch;
            remainderQuestion = rest.slice(alias.length + 1).trim();
            break;
          }
        }
        if (matchedChar) break;
      }

      if (matchedChar) {
        handleAskQuestion(matchedChar.id, remainderQuestion);
      } else {
        handleAskQuestion(null, rest);
      }
      return;
    }

    // Natural question typed directly (`who is my neighbor?`, `why did jesus...`, `what happened...`)
    if (["who", "what", "why", "how", "when"].includes(verb) || lower.endsWith("?")) {
      handleAskQuestion(null, trimmed);
      return;
    }

    // Reflection Quiz
    if (["reflect", "quiz", "question", "test"].includes(verb)) {
      showReflectionInTerminal();
      switchSideTab("story");
      return;
    }

    if (verb === "answer") {
      submitReflectionAnswer(rest);
      return;
    }

    // Journal, Map, Help, Storage, Upload
    if (["journal", "notes", "lessons", "score", "progress"].includes(verb)) {
      switchSideTab("journal");
      appendHtmlBlock(`
        <p class="theme-secondary">
          You have visited <strong>${gameState.visitedLocations.length}/${activeWorld.locations.length}</strong> settings,
          read <strong>${gameState.storiesRead.length}/${activeWorld.locations.length}</strong> Gospel stories,
          and recorded <strong>${gameState.journal.length}</strong> Scripture paraphrases in your Journal (shown in the side panel).
        </p>
      `);
      return;
    }

    if (verb === "map" || verb === "exits") {
      switchSideTab("map");
      printTextMapSummary();
      return;
    }

    if (["save"].includes(verb)) {
      saveGameState("Saved Now");
      printSystemNotice("Progress saved to browser localStorage (" + new Date().toLocaleTimeString() + ").", "success");
      return;
    }

    if (["load", "restore"].includes(verb)) {
      gameState = loadOrCreateState(activeWorld);
      printSystemNotice("Restored latest saved progress from localStorage.", "accent");
      printLocationRoom(getCurrentLocation());
      updateUI();
      return;
    }

    if (["reset", "restart"].includes(verb)) {
      confirmAndResetWorld();
      return;
    }

    if (["upload", "import", "world", "schema", "json"].includes(verb)) {
      openWorldModal(verb === "schema" ? "schema" : "upload");
      return;
    }

    if (["clear", "cls"].includes(verb)) {
      dom.terminalOutput.innerHTML = "";
      printLocationRoom(loc);
      return;
    }

    if (["help", "commands", "?", "info"].includes(verb)) {
      printHelpGuide();
      return;
    }

    // Gentle fallback if user typed a character's name directly or an item's name directly
    if (findCharacterMatch(norm, loc.characters || [])) {
      printCharacterGreeting(findCharacterMatch(norm, loc.characters || []), loc);
      return;
    }
    if (findItemMatch(norm, [...getItemsInLocation(loc.id), ...getInventoryItems()])) {
      handleExamine(norm);
      return;
    }

    appendHtmlBlock(`
      <p class="theme-secondary">
        I didn't quite catch that command. Try <code class="font-mono theme-accent-text">look</code>,
        <code class="font-mono theme-accent-text">story</code>,
        <code class="font-mono theme-accent-text">talk to ${(loc.characters?.[0]?.name || "Jesus")}</code>,
        <code class="font-mono theme-accent-text">ask about [topic]</code>, or <code class="font-mono theme-accent-text">help</code>.
      </p>
    `);
  }

  // =========================================================================
  // UI Rendering (Status Bar, Dynamic Grid Map, Story Tab, Journal Tab)
  // =========================================================================
  function renderQuickActions(loc) {
    const chips = [];

    // Exits
    Object.keys(loc.exits || {}).forEach((dir) => {
      chips.push({ label: `Go ${dir}`, cmd: dir });
    });

    // Story & Reflection
    if (!gameState.storiesRead.includes(loc.id)) {
      chips.push({ label: "📜 Read Story", cmd: "story" });
    } else if (loc.story?.reflection && !gameState.reflectionsSolved.includes(loc.id)) {
      chips.push({ label: "✦ Reflection", cmd: "reflect" });
    }

    // Characters
    (loc.characters || []).forEach((ch) => {
      chips.push({ label: `Talk: ${ch.name}`, cmd: `talk to ${ch.name}` });
    });

    // Portable uncollected items
    getItemsInLocation(loc.id)
      .filter((it) => it.portable)
      .forEach((it) => {
        chips.push({ label: `Take ${it.name}`, cmd: `take ${it.name}` });
      });

    dom.quickActions.innerHTML = chips
      .map(
        (c) =>
          `<button type="button" data-run-cmd="${escapeHtml(c.cmd)}" class="quick-chip text-xs font-mono px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap">${escapeHtml(c.label)}</button>`
      )
      .join("");
  }

  function renderWorldMap() {
    const locs = activeWorld.locations;
    const xs = locs.map((l) => l.coords.x);
    const ys = locs.map((l) => l.coords.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const coordLookup = new Map();
    locs.forEach((l) => coordLookup.set(`${l.coords.x},${l.coords.y}`, l));

    const currentLoc = getCurrentLocation();
    const connectedMap = new Map(); // targetId -> dir from current
    Object.entries(currentLoc.exits || {}).forEach(([dir, targetId]) => {
      connectedMap.set(targetId, dir);
    });

    const cols = maxX - minX + 1;
    let html = `<div class="grid gap-1.5" style="grid-template-columns: repeat(${cols}, minmax(74px, 1fr));">`;

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const cellLoc = coordLookup.get(`${x},${y}`);
        if (!cellLoc) {
          html += `<div class="h-14 rounded-lg opacity-20 border border-dashed flex items-center justify-center text-[10px] font-mono theme-muted" style="border-color: var(--border-subtle);">·</div>`;
          continue;
        }

        const isCurrent = cellLoc.id === currentLoc.id;
        const isVisited = gameState.visitedLocations.includes(cellLoc.id);
        const isMastered =
          gameState.storiesRead.includes(cellLoc.id) &&
          (!cellLoc.story?.reflection || gameState.reflectionsSolved.includes(cellLoc.id));
        const exitDir = connectedMap.get(cellLoc.id);
        const shortTitle = cellLoc.name.split("—")[0].trim();

        const borderStyle = isCurrent
          ? "border: 2px solid var(--accent); background-color: var(--accent-soft);"
          : exitDir
          ? "border: 1px solid var(--border-accent); background-color: var(--bg-panel);"
          : "border: 1px solid var(--border-subtle); background-color: var(--bg-panel);";

        const badge = isCurrent ? "●" : isMastered ? "✓" : isVisited ? "○" : "";
        const clickAttr = exitDir ? `data-run-cmd="${escapeHtml(exitDir)}" title="Travel ${escapeHtml(exitDir)} to ${escapeHtml(cellLoc.name)}"` : isCurrent ? `data-run-cmd="look" title="Current Location: ${escapeHtml(cellLoc.name)}"` : `title="${escapeHtml(cellLoc.name)}"`;

        html += `
          <button type="button" ${clickAttr}
                  class="h-14 rounded-lg p-1.5 flex flex-col justify-between text-left transition ${exitDir || isCurrent ? "cursor-pointer hover:opacity-90" : "opacity-65 cursor-default"}"
                  style="${borderStyle}">
            <div class="flex items-center justify-between w-full text-[10px] font-mono">
              <span class="${isCurrent ? "theme-accent-text font-bold" : "theme-muted"}">${exitDir ? exitDir.toUpperCase() : cellLoc.region ? cellLoc.region.slice(0, 7) : ""}</span>
              <span class="${isMastered ? "text-emerald-400 font-bold" : "theme-accent-text"}">${badge}</span>
            </div>
            <div class="text-[11px] font-semibold leading-tight line-clamp-2 ${isCurrent ? "theme-accent-text" : ""}">
              ${escapeHtml(shortTitle)}
            </div>
          </button>
        `;
      }
    }

    html += `</div>`;
    dom.worldMapGrid.innerHTML = html;
  }

  function renderSceneEntities(loc) {
    const chars = loc.characters || [];
    dom.sceneCharacters.innerHTML =
      chars.length > 0
        ? chars
            .map(
              (c) =>
                `<button type="button" data-run-cmd="talk to ${escapeHtml(c.name)}" class="quick-chip text-xs font-mono px-2.5 py-1 rounded-lg">${escapeHtml(c.name)}</button>`
            )
            .join("")
        : `<span class="text-xs theme-muted">None</span>`;

    const items = getItemsInLocation(loc.id);
    dom.sceneItems.innerHTML =
      items.length > 0
        ? items
            .map(
              (it) =>
                `<button type="button" data-run-cmd="examine ${escapeHtml(it.name)}" class="quick-chip text-xs font-mono px-2.5 py-1 rounded-lg">${escapeHtml(it.name)}${it.portable ? " +" : ""}</button>`
            )
            .join("")
        : `<span class="text-xs theme-muted">None remaining</span>`;

    const inv = getInventoryItems();
    dom.inventoryCount.textContent = String(inv.length);
    dom.sceneInventory.innerHTML =
      inv.length > 0
        ? inv
            .map(
              (it) =>
                `<button type="button" data-run-cmd="examine ${escapeHtml(it.name)}" class="verse-pill text-xs font-mono px-2.5 py-1 rounded-lg">${escapeHtml(it.name)}</button>`
            )
            .join("")
        : `<span class="text-xs theme-muted">Empty satchel</span>`;
  }

  function renderStoryPanel(loc, lastChosenIdx = null, lastCorrect = null) {
    const story = loc.story;
    dom.storyBookBadges.innerHTML = (story.books || [])
      .map((b) => `<span class="verse-pill text-xs font-mono px-2 py-0.5 rounded-full">Gospel of ${escapeHtml(b)}</span>`)
      .join("");
    dom.storyPanelTitle.textContent = story.title;
    dom.storyPanelVerses.textContent = story.verses;
    dom.storyPanelParaphrase.innerHTML = `<p>${escapeHtml(story.paraphrase)}</p>`;
    dom.storyPanelLesson.textContent = story.keyLesson;

    const alreadyRead = gameState.storiesRead.includes(loc.id);
    dom.btnMarkStoryRead.textContent = alreadyRead
      ? "✓ Story Recorded in Journal (Print to Terminal)"
      : "📜 Read & Record Story in Journal";

    // Reflection section
    if (!story.reflection) {
      dom.reflectionCard.classList.add("hidden");
      return;
    }
    dom.reflectionCard.classList.remove("hidden");

    const ref = story.reflection;
    const isSolved = gameState.reflectionsSolved.includes(loc.id);
    dom.reflectionStatusBadge.textContent = isSolved ? "✓ Completed" : "Check";
    dom.reflectionQuestion.textContent = ref.question;

    const letters = ["A", "B", "C", "D"];
    dom.reflectionChoices.innerHTML = ref.choices
      .map((c, idx) => {
        const highlight =
          isSolved && idx === ref.correctIndex
            ? "border-color: var(--success); background-color: rgba(52, 211, 153, 0.12);"
            : lastChosenIdx === idx && lastCorrect === false
            ? "border-color: #f59e0b;"
            : "";
        return `
          <button type="button" data-side-reflect="${idx}"
                  class="quick-chip w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm flex items-start gap-2"
                  style="${highlight}">
            <span class="font-mono font-bold theme-accent-text">${letters[idx] || idx + 1}.</span>
            <span>${escapeHtml(c)}</span>
          </button>
        `;
      })
      .join("");

    if (isSolved) {
      dom.reflectionFeedback.className = "text-xs leading-relaxed p-3 rounded-lg border";
      dom.reflectionFeedback.style.borderColor = "var(--success)";
      dom.reflectionFeedback.innerHTML = `<strong style="color: var(--success);">✓ Mastered:</strong> ${escapeHtml(ref.explanation)}`;
    } else if (lastCorrect === false) {
      dom.reflectionFeedback.className = "text-xs leading-relaxed p-3 rounded-lg border border-amber-500/60";
      dom.reflectionFeedback.textContent = "Not quite — re-read the passage paraphrase above and try again!";
    } else {
      dom.reflectionFeedback.className = "hidden";
    }
  }

  function renderJournalPanel() {
    const filterVal = dom.journalFilter.value || "all";
    dom.journalCountBadge.textContent = String(gameState.journal.length);

    const filtered = gameState.journal.filter((entry) => {
      if (filterVal === "all") return true;
      return (entry.books || []).some((b) => b.toLowerCase() === filterVal.toLowerCase()) ||
        String(entry.verse || "").toLowerCase().includes(filterVal.toLowerCase());
    });

    if (filtered.length === 0) {
      dom.journalEntries.innerHTML = `
        <div class="theme-elevated border rounded-xl p-4 text-center text-xs theme-muted">
          No entries match yet. Type <strong class="font-mono theme-accent-text">story</strong> or ask people questions along your journey!
        </div>
      `;
      return;
    }

    dom.journalEntries.innerHTML = filtered
      .map(
        (j) => `
          <div class="theme-elevated border rounded-xl p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-mono theme-muted">${escapeHtml(j.locationName.split("—")[0].trim())} · ${escapeHtml(j.speaker)}</span>
              <span class="verse-pill text-[11px] font-mono px-2 py-0.5 rounded-full">${escapeHtml(j.verse)}</span>
            </div>
            <h4 class="font-serif font-bold text-base theme-accent-text">${escapeHtml(j.title)}</h4>
            <p class="text-xs leading-relaxed theme-secondary line-clamp-4">${escapeHtml(j.summary)}</p>
            ${
              j.lesson
                ? `<div class="text-xs pt-1 border-t" style="border-color: var(--border-subtle);">
                     <strong class="font-mono text-[10px] uppercase theme-accent-text">Lesson:</strong> ${escapeHtml(j.lesson)}
                   </div>`
                : ""
            }
          </div>
        `
      )
      .join("");
  }

  function updateUI(lastReflectIdx = null, lastReflectCorrect = null) {
    const loc = getCurrentLocation();
    const totalLocs = activeWorld.locations.length;
    const totalReflections = activeWorld.locations.filter((l) => l.story?.reflection).length;

    dom.worldTitle.textContent = activeWorld.title;
    dom.worldSubtitle.textContent = activeWorld.subtitle || "Biblical Text Adventure";
    dom.customWorldBadge.classList.toggle("hidden", worldMode !== "custom");

    dom.statusLocation.textContent = loc.name.split("—")[0].trim().toUpperCase();
    dom.statusStories.textContent = `${gameState.storiesRead.length}/${totalLocs}`;
    dom.statusLessons.textContent = String(gameState.journal.length);
    dom.statusMoves.textContent = String(gameState.moves);
    dom.mobileProgressBadge.textContent = `${gameState.storiesRead.length}/${totalLocs}`;

    const visitedCount = gameState.visitedLocations.length;
    const storiesCount = gameState.storiesRead.length;
    const reflCount = gameState.reflectionsSolved.length;
    const denom = totalLocs * 2 + (totalReflections || 0);
    const pct = denom > 0 ? Math.min(100, Math.round(((visitedCount + storiesCount + reflCount) / denom) * 100)) : 0;

    dom.progressPercent.textContent = `${pct}%`;
    dom.progressBar.style.width = `${Math.max(5, pct)}%`;
    dom.statVisited.textContent = `${visitedCount}/${totalLocs}`;
    dom.statStories.textContent = `${storiesCount}/${totalLocs}`;
    dom.statReflections.textContent = `${reflCount}/${totalReflections}`;
    dom.currentRegionBadge.textContent = loc.region || "Journey";

    renderQuickActions(loc);
    renderWorldMap();
    renderSceneEntities(loc);
    renderStoryPanel(loc, lastReflectIdx, lastReflectCorrect);
    renderJournalPanel();
  }

  // =========================================================================
  // Side Tabs, Theme Switcher & World JSON Upload/Export Modal
  // =========================================================================
  function switchSideTab(tabName) {
    activeSideTab = tabName;
    ["map", "story", "journal"].forEach((t) => {
      const panel = document.getElementById(`side-panel-${t}`);
      if (panel) panel.classList.toggle("hidden", t !== tabName);
    });
    document.querySelectorAll(".side-tab-btn").forEach((btn) => {
      const isSelected = btn.getAttribute("data-side-tab") === tabName;
      btn.style.borderColor = isSelected ? "var(--accent)" : "transparent";
      btn.style.color = isSelected ? "var(--accent-text)" : "var(--text-muted)";
      btn.style.backgroundColor = isSelected ? "var(--accent-soft)" : "transparent";
    });
  }

  function applyTheme(theme) {
    const validTheme = THEMES.includes(theme) ? theme : "lantern";
    document.documentElement.setAttribute("data-theme", validTheme);
    dom.themeLabel.textContent = THEME_LABELS[validTheme];
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, validTheme);
    } catch (_) {}
  }

  function cycleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "lantern";
    const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    applyTheme(next);
  }

  function switchModalTab(tabName) {
    activeModalTab = tabName;
    ["upload", "editor", "schema"].forEach((t) => {
      const p = document.getElementById(`modal-panel-${t}`);
      if (p) p.classList.toggle("hidden", t !== tabName);
    });
    document.querySelectorAll(".modal-tab-btn").forEach((btn) => {
      const isSelected = btn.getAttribute("data-modal-tab") === tabName;
      btn.style.borderColor = isSelected ? "var(--accent)" : "transparent";
      btn.style.color = isSelected ? "var(--accent-text)" : "var(--text-muted)";
    });
    if (tabName === "editor" && !dom.jsonEditorTextarea.value.trim()) {
      dom.jsonEditorTextarea.value = JSON.stringify(activeWorld, null, 2);
    }
  }

  function showUploadFeedback(message, isError) {
    dom.uploadFeedback.classList.remove("hidden");
    dom.uploadFeedback.style.borderColor = isError ? "#ef4444" : "var(--success)";
    dom.uploadFeedback.style.color = isError ? "#fca5a5" : "var(--success)";
    dom.uploadFeedback.style.backgroundColor = isError ? "rgba(239, 68, 68, 0.1)" : "rgba(52, 211, 153, 0.1)";
    dom.uploadFeedback.textContent = message;
  }

  function openWorldModal(initialTab = "upload") {
    dom.uploadFeedback.classList.add("hidden");
    dom.schemaViewer.textContent = JSON.stringify(window.WORLD_SCHEMA || {}, null, 2);
    dom.jsonEditorTextarea.value = JSON.stringify(activeWorld, null, 2);
    switchModalTab(initialTab);
    dom.worldModal.classList.remove("hidden");
    dom.worldModal.classList.add("flex");
  }

  function closeWorldModal() {
    dom.worldModal.classList.add("hidden");
    dom.worldModal.classList.remove("flex");
    dom.commandInput.focus();
  }

  function activateWorld(worldObj, modeLabel, announceMessage) {
    worldMode = modeLabel;
    indexWorld(worldObj);
    gameState = loadOrCreateState(worldObj);
    pendingReflectionLocId = null;

    dom.terminalOutput.innerHTML = "";
    printWelcomeBanner(Boolean(gameState._resumedFromStorage));
    if (announceMessage) {
      printSystemNotice(announceMessage, "success");
    }
    printLocationRoom(getCurrentLocation());
    saveGameState();
    updateUI();
  }

  function handleUploadedJsonText(rawText, sourceLabel) {
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      showUploadFeedback(`Invalid JSON syntax in ${sourceLabel}:\n${err.message}`, true);
      return false;
    }

    const check = validateWorldData(parsed);
    if (!check.valid) {
      showUploadFeedback(
        `Schema validation failed (${check.errors.length} issue${check.errors.length > 1 ? "s" : ""}):\n• ` +
          check.errors.join("\n• "),
        true
      );
      return false;
    }

    activateWorld(
      parsed,
      "custom",
      `Loaded custom world "${parsed.title}" (${parsed.locations.length} locations) and saved to localStorage.`
    );
    showUploadFeedback(`✓ Loaded "${parsed.title}" (${parsed.locations.length} locations)!`, false);
    setTimeout(() => closeWorldModal(), 650);
    return true;
  }

  function downloadJsonObject(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function confirmAndResetWorld() {
    const ok = window.confirm(`Reset all saved progress for "${activeWorld.title}"?`);
    if (!ok) return;
    try {
      localStorage.removeItem(getSaveKey(activeWorld.worldId));
    } catch (_) {}
    gameState = createFreshState(activeWorld);
    pendingReflectionLocId = null;
    dom.terminalOutput.innerHTML = "";
    printWelcomeBanner(false);
    printSystemNotice("World progress has been reset.", "accent");
    printLocationRoom(getCurrentLocation());
    saveGameState("Reset");
    updateUI();
  }

  // =========================================================================
  // Autocomplete & Event Bindings
  // =========================================================================
  function handleTabAutocomplete() {
    const val = dom.commandInput.value;
    if (!val.trim()) return;
    const loc = getCurrentLocation();

    const candidates = [
      "look",
      "story",
      "reflect",
      "inventory",
      "journal",
      "map",
      "help",
      "north",
      "south",
      "east",
      "west",
      ...(loc.characters || []).map((c) => `talk to ${c.name.toLowerCase()}`),
      ...(loc.characters || []).flatMap((c) =>
        (c.qa || []).map((q) => `ask ${c.name.toLowerCase()} about ${q.topic.toLowerCase()}`)
      ),
      ...getItemsInLocation(loc.id).map((it) => `examine ${it.name.toLowerCase()}`),
      ...getItemsInLocation(loc.id)
        .filter((it) => it.portable)
        .map((it) => `take ${it.name.toLowerCase()}`)
    ];

    const lower = val.toLowerCase();
    const match = candidates.find((c) => c.startsWith(lower) && c !== lower);
    if (match) {
      dom.commandInput.value = match;
    }
  }

  function bindEvents() {
    dom.commandForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = dom.commandInput.value;
      dom.commandInput.value = "";
      processCommand(value);
    });

    dom.commandInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        const hist = gameState.commandHistory;
        if (hist.length === 0) return;
        e.preventDefault();
        if (historyCursor === -1) historyCursor = hist.length - 1;
        else if (historyCursor > 0) historyCursor -= 1;
        dom.commandInput.value = hist[historyCursor];
      } else if (e.key === "ArrowDown") {
        const hist = gameState.commandHistory;
        if (historyCursor === -1) return;
        e.preventDefault();
        if (historyCursor < hist.length - 1) {
          historyCursor += 1;
          dom.commandInput.value = hist[historyCursor];
        } else {
          historyCursor = -1;
          dom.commandInput.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        handleTabAutocomplete();
      }
    });

    // Delegated click handler for `[data-run-cmd]` buttons anywhere in terminal, quick-bar, or side-pane
    document.addEventListener("click", (e) => {
      const cmdBtn = e.target.closest("[data-run-cmd]");
      if (cmdBtn) {
        const cmd = cmdBtn.getAttribute("data-run-cmd");
        if (cmd) {
          processCommand(cmd);
          dom.commandInput.focus();
        }
        return;
      }

      const sideReflectBtn = e.target.closest("[data-side-reflect]");
      if (sideReflectBtn) {
        const idx = Number(sideReflectBtn.getAttribute("data-side-reflect"));
        const letters = ["a", "b", "c", "d"];
        submitReflectionAnswer(letters[idx] || String(idx + 1), true);
      }
    });

    // Side tabs
    document.querySelectorAll(".side-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchSideTab(btn.getAttribute("data-side-tab")));
    });

    // Mobile adventure / companion toggle
    document.querySelectorAll(".mobile-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.getAttribute("data-mobile-view");
        const showAdventure = view === "adventure";
        dom.adventurePane.classList.toggle("hidden", !showAdventure);
        dom.companionPane.classList.toggle("hidden", showAdventure);
        dom.companionPane.classList.toggle("flex", !showAdventure);

        document.querySelectorAll(".mobile-tab-btn").forEach((b) => {
          const active = b.getAttribute("data-mobile-view") === view;
          b.style.backgroundColor = active ? "var(--accent-soft)" : "transparent";
          b.style.color = active ? "var(--accent-text)" : "var(--text-secondary)";
        });
      });
    });

    dom.btnMarkStoryRead.addEventListener("click", () => {
      printStoryScroll(getCurrentLocation());
    });

    dom.journalFilter.addEventListener("change", renderJournalPanel);

    // Header buttons
    document.getElementById("btn-theme").addEventListener("click", cycleTheme);
    document.getElementById("btn-help").addEventListener("click", () => processCommand("help"));
    document.getElementById("btn-reset").addEventListener("click", confirmAndResetWorld);
    document.getElementById("btn-open-world-modal").addEventListener("click", () => openWorldModal("upload"));
    document.getElementById("btn-close-world-modal").addEventListener("click", closeWorldModal);

    // Modal tabs
    document.querySelectorAll(".modal-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchModalTab(btn.getAttribute("data-modal-tab")));
    });

    // Close modal on backdrop click or Escape
    dom.worldModal.addEventListener("click", (e) => {
      if (e.target === dom.worldModal) closeWorldModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !dom.worldModal.classList.contains("hidden")) {
        closeWorldModal();
      }
    });

    // File upload & drag-drop
    dom.worldFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => handleUploadedJsonText(String(reader.result || ""), file.name);
      reader.readAsText(file);
      e.target.value = "";
    });

    dom.dropzoneArea.addEventListener("dragover", (e) => {
      e.preventDefault();
      dom.dropzoneArea.style.borderColor = "var(--accent)";
    });
    dom.dropzoneArea.addEventListener("dragleave", () => {
      dom.dropzoneArea.style.borderColor = "var(--border-subtle)";
    });
    dom.dropzoneArea.addEventListener("drop", (e) => {
      e.preventDefault();
      dom.dropzoneArea.style.borderColor = "var(--border-subtle)";
      const file = e.dataTransfer?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => handleUploadedJsonText(String(reader.result || ""), file.name);
      reader.readAsText(file);
    });

    // Built-in world switchers & JSON downloads
    document.getElementById("btn-load-default-world").addEventListener("click", () => {
      activateWorld(window.DEFAULT_WORLD_DATA, "default", "Loaded default 10-city world: Roads of Galilee & Judea.");
      closeWorldModal();
    });

    document.getElementById("btn-load-mini-world").addEventListener("click", () => {
      activateWorld(window.SAMPLE_MINI_WORLD_DATA, "mini", "Loaded sample 3-location world: Shores of Faith.");
      closeWorldModal();
    });

    document.getElementById("btn-download-default-world").addEventListener("click", () => {
      downloadJsonObject(window.DEFAULT_WORLD_DATA, "mark-luke-world.json");
    });

    document.getElementById("btn-download-mini-world").addEventListener("click", () => {
      downloadJsonObject(window.SAMPLE_MINI_WORLD_DATA, "parables-and-miracles-mini.json");
    });

    document.getElementById("btn-export-active-world").addEventListener("click", () => {
      const slug = (activeWorld.worldId || "custom-bible-world").replace(/[^a-z0-9-_]/gi, "-");
      downloadJsonObject(activeWorld, `${slug}.json`);
    });

    document.getElementById("btn-download-schema").addEventListener("click", () => {
      downloadJsonObject(window.WORLD_SCHEMA || {}, "world-schema.json");
    });

    document.getElementById("btn-populate-editor").addEventListener("click", () => {
      dom.jsonEditorTextarea.value = JSON.stringify(activeWorld, null, 2);
      showUploadFeedback("Loaded active world JSON into editor.", false);
    });

    document.getElementById("btn-apply-json-editor").addEventListener("click", () => {
      handleUploadedJsonText(dom.jsonEditorTextarea.value, "JSON Editor");
    });
  }

  // =========================================================================
  // Initialization
  // =========================================================================
  function init() {
    cacheDom();

    // Restore saved theme
    let savedTheme = "lantern";
    try {
      savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "lantern";
    } catch (_) {}
    applyTheme(savedTheme);

    // Restore previously active world (including custom uploaded JSON world!)
    let initialWorld = window.DEFAULT_WORLD_DATA;
    let initialMode = "default";
    try {
      const savedMode = localStorage.getItem(STORAGE_KEYS.WORLD_MODE);
      if (savedMode === "mini" && window.SAMPLE_MINI_WORLD_DATA) {
        initialWorld = window.SAMPLE_MINI_WORLD_DATA;
        initialMode = "mini";
      } else if (savedMode === "custom") {
        const customRaw = localStorage.getItem(STORAGE_KEYS.CUSTOM_WORLD);
        if (customRaw) {
          const parsed = JSON.parse(customRaw);
          if (validateWorldData(parsed).valid) {
            initialWorld = parsed;
            initialMode = "custom";
          }
        }
      }
    } catch (err) {
      console.warn("Falling back to default world:", err);
    }

    bindEvents();
    switchSideTab("map");
    activateWorld(initialWorld, initialMode);
    dom.commandInput.focus();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
