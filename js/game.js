/**
 * Footsteps of Jesus — Four Gospels Zork-Style Text Adventure Engine
 * Features:
 *  - 12pt–36pt accessible font size scaling persisted in localStorage
 *  - Mobile-friendly bottom navigation + live city-to-city SVG Journey Map
 *  - 5 playable Biblical Traveler Roles (Disciple, Stranger, Person Healed, Pharisee, Shepherd)
 *  - Point scoring & learner ranks for cities visited, stories read, Q&A, items, and quizzes
 *  - Roadside Popup Quizzes triggered as you travel + on-demand quizzes
 *  - Full Four Gospels (Matthew, Mark, Luke, John) including the Bethlehem Nativity
 *  - Custom JSON World Data upload, validation against world-schema.json, live editor & export
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    WORLD_MODE: "bible_zork_world_mode_v2",
    CUSTOM_WORLD: "bible_zork_custom_world_v2",
    THEME: "bible_zork_theme_v3_christmas",
    FONT_PT: "bible_zork_font_pt_v2",
    WELCOME_SEEN: "bible_zork_welcome_seen_v1",
    SAVE_PREFIX: "bible_zork_save_v2_"
  };

  const FONT_CONFIG = {
    MIN: 12,
    MAX: 36,
    STEP: 2,
    DEFAULT: 16
  };

  const POINTS = {
    VISIT_CITY: 25,
    READ_STORY: 50,
    ASK_QUESTION: 15,
    TAKE_ITEM: 10,
    QUIZ_FIRST_TRY: 75,
    QUIZ_RETRY: 40
  };

  const DEFAULT_ROLES = [
    {
      id: "disciple",
      name: "Devoted Disciple",
      icon: "👣",
      description: "Walking closely behind Rabbi Jesus to learn the Kingdom of God and treasure His words.",
      perspectivePrompt: "You listen eagerly as a follower on the Way, asking how to live out Jesus' teaching."
    },
    {
      id: "stranger",
      name: "Curious Stranger",
      icon: "🧭",
      description: "A traveler from afar hearing rumors of a Messiah and asking honest questions at every gate.",
      perspectivePrompt: "Everything in Judea and Galilee is fresh to your eyes—witnesses gladly share the whole story."
    },
    {
      id: "healed",
      name: "Person Healed",
      icon: "🌿",
      description: "Someone restored by Jesus' mercy, traveling with overflowing gratitude and empathy.",
      perspectivePrompt: "Having experienced Jesus' healing mercy yourself, you notice His compassion everywhere."
    },
    {
      id: "pharisee",
      name: "Questioning Pharisee",
      icon: "📜",
      description: "A Torah scholar like Nicodemus, testing every sign and teaching carefully against Scripture.",
      perspectivePrompt: "You weigh every miracle and parable thoughtfully against Moses and the Prophets."
    },
    {
      id: "shepherd",
      name: "Humble Shepherd",
      icon: "🐑",
      description: "An ordinary working villager rejoicing that God brings good news to lowly people first.",
      perspectivePrompt: "You feel right at home among stables, fishing boats, and hillside crowds."
    }
  ];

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

  const SHORT_DIR_BADGE = {
    north: "N",
    south: "S",
    east: "E",
    west: "W",
    up: "U",
    down: "D",
    in: "IN",
    out: "OUT"
  };

  const THEMES = ["nativity", "bethlehem", "midnight"];
  const THEME_LABELS = {
    nativity: "Nativity",
    bethlehem: "Bethlehem Ivory",
    midnight: "Midnight Mass"
  };
  const THEME_META_COLORS = {
    nativity: "#081711",
    bethlehem: "#f7efe0",
    midnight: "#080d1c"
  };

  const DIRECTION_ARROWS = {
    north: "⬆",
    south: "⬇",
    east: "➡",
    west: "⬅",
    up: "⤴",
    down: "⤵",
    in: "🚪",
    out: "🚶"
  };

  // Sacred Christian Christmas & Black Jesus Artwork Collection
  const SACRED_GALLERY = [
    {
      id: "nativity",
      src: "./images/black-jesus-nativity.jpg",
      title: "The Nativity in Bethlehem",
      shortTitle: "The Nativity",
      verse: "Luke 2:7–12",
      caption: "Mary and Joseph watch tenderly over Baby Black Jesus sleeping in a wooden manger beneath the radiant Star of Bethlehem."
    },
    {
      id: "teaching",
      src: "./images/black-jesus-teaching.jpg",
      title: "Black Jesus Teaching on the Hillside",
      shortTitle: "Teaching",
      verse: "Matthew 5:1–16",
      caption: "Jesus teaches the Beatitudes and the Kingdom of God beneath Galilean olive trees wrapped in warm golden light."
    },
    {
      id: "galilee",
      src: "./images/black-jesus-galilee.jpg",
      title: "Peace, Be Still — Sea of Galilee",
      shortTitle: "Sea of Galilee",
      verse: "Mark 4:39",
      caption: "Black Jesus stands serenely in the fishing boat calming the stormy waves as golden heavenly light breaks through the clouds."
    },
    {
      id: "magi",
      src: "./images/bethlehem-magi.jpg",
      title: "Balthazar of the Magi & Shepherds",
      shortTitle: "Magi & Star",
      verse: "Matthew 2:1–11",
      caption: "King Balthazar bearing gold and frankincense joins humble shepherds beneath the Star of Bethlehem shining over Judea."
    },
    {
      id: "jerusalem",
      src: "./images/black-jesus-jerusalem.jpg",
      title: "Light of the World in Jerusalem",
      shortTitle: "Jerusalem Dawn",
      verse: "John 8:12",
      caption: "Black Jesus walks in luminous ivory and crimson robes along an olive-lined path toward Jerusalem in the morning light."
    }
  ];

  const LOCATION_ART_MAP = {
    bethlehem: "nativity",
    jericho: "magi",
    "jordan-river": "magi",
    nazareth: "teaching",
    beatitudes: "teaching",
    capernaum: "teaching",
    sychar: "teaching",
    cana: "teaching",
    nain: "teaching",
    "sea-of-galilee": "galilee",
    bethsaida: "galilee",
    jerusalem: "jerusalem",
    bethany: "jerusalem",
    emmaus: "jerusalem"
  };

  function getArtForLocation(loc) {
    if (!loc) return SACRED_GALLERY[0];
    const mappedId = LOCATION_ART_MAP[loc.id];
    if (mappedId) {
      return SACRED_GALLERY.find((a) => a.id === mappedId) || SACRED_GALLERY[0];
    }
    const text = `${loc.id} ${loc.name} ${loc.region || ""}`.toLowerCase();
    if (text.includes("bethlehem") || text.includes("manger") || text.includes("nativity")) return SACRED_GALLERY[0];
    if (text.includes("sea") || text.includes("boat") || text.includes("shore") || text.includes("gerasene")) return SACRED_GALLERY[2];
    if (text.includes("jerusalem") || text.includes("emmaus") || text.includes("bethany") || text.includes("tomb")) return SACRED_GALLERY[4];
    if (text.includes("magi") || text.includes("star") || text.includes("jordan") || text.includes("jericho")) return SACRED_GALLERY[3];
    return SACRED_GALLERY[1];
  }

  // Runtime state
  let activeWorld = null;
  let worldMode = "default"; // 'default' | 'markluke' | 'mini' | 'custom'
  let locationMap = new Map();
  let allItemsMap = new Map();
  let gameState = null;
  let readerFontPt = FONT_CONFIG.DEFAULT;
  let historyCursor = -1;
  let pendingReflectionLocId = null;
  let activeQuizModalLocId = null;
  let activeSideTab = "map";
  let activeMobileNav = "adventure";
  let inlineMapOpen = false;
  let mobileKeyboardOpen = false;
  let activeDialogueCharId = null;
  let activeGalleryArtId = "nativity";
  let toastTimer = null;

  const dom = {};

  function cacheDom() {
    dom.scoreToast = document.getElementById("score-toast");
    dom.worldTitle = document.getElementById("world-title");
    dom.worldSubtitle = document.getElementById("world-subtitle");
    dom.customWorldBadge = document.getElementById("custom-world-badge");

    dom.statusLocation = document.getElementById("status-location");
    dom.statusStories = document.getElementById("status-stories");
    dom.statusLessons = document.getElementById("status-lessons");
    dom.statusMoves = document.getElementById("status-moves");
    dom.statusScore = document.getElementById("status-score");
    dom.saveIndicatorText = document.getElementById("save-indicator-text");
    dom.themeLabel = document.getElementById("theme-label");

    dom.activeRoleIcon = document.getElementById("active-role-icon");
    dom.activeRoleName = document.getElementById("active-role-name");
    dom.btnFontDecrease = document.getElementById("btn-font-decrease");
    dom.btnFontReset = document.getElementById("btn-font-reset");
    dom.btnFontIncrease = document.getElementById("btn-font-increase");
    dom.fontSizeLabel = document.getElementById("font-size-label");
    dom.mobileFontSizeLabel = document.getElementById("mobile-font-size-label");

    dom.travelRouteBanner = document.getElementById("travel-route-banner");
    dom.cityFlowStepper = document.getElementById("city-flow-stepper");
    dom.btnToggleInlineMap = document.getElementById("btn-toggle-inline-map");
    dom.inlineMapToggleLabel = document.getElementById("inline-map-toggle-label");
    dom.inlineMapDrawer = document.getElementById("inline-map-drawer");
    dom.inlineSvgMap = document.getElementById("inline-svg-map");

    dom.terminalOutput = document.getElementById("terminal-output");
    dom.primaryFlowCta = document.getElementById("primary-flow-cta");
    dom.btnToggleKeyboard = document.getElementById("btn-toggle-keyboard");
    dom.quickActions = document.getElementById("quick-actions");
    dom.commandForm = document.getElementById("command-form");
    dom.commandInput = document.getElementById("command-input");

    dom.adventurePane = document.getElementById("adventure-pane");
    dom.companionPane = document.getElementById("companion-pane");
    dom.mobileMapBadge = document.getElementById("mobile-map-badge");
    dom.mobileJournalBadge = document.getElementById("mobile-journal-badge");

    dom.playerRankLabel = document.getElementById("player-rank-label");
    dom.progressPercent = document.getElementById("progress-percent");
    dom.progressBar = document.getElementById("progress-bar");
    dom.statScoreCard = document.getElementById("stat-score-card");
    dom.statVisited = document.getElementById("stat-visited");
    dom.statStories = document.getElementById("stat-stories");
    dom.statReflections = document.getElementById("stat-reflections");
    dom.currentRegionBadge = document.getElementById("current-region-badge");
    dom.worldMapGrid = document.getElementById("world-map-grid");
    dom.sceneCharacters = document.getElementById("scene-characters");
    dom.sceneItems = document.getElementById("scene-items");
    dom.sceneInventory = document.getElementById("scene-inventory");
    dom.inventoryCount = document.getElementById("inventory-count");

    dom.storyPanelArt = document.getElementById("story-panel-art");
    dom.storyBookBadges = document.getElementById("story-book-badges");
    dom.storyPanelTitle = document.getElementById("story-panel-title");
    dom.storyPanelVerses = document.getElementById("story-panel-verses");
    dom.storyPanelParaphrase = document.getElementById("story-panel-paraphrase");
    dom.storyPanelLesson = document.getElementById("story-panel-lesson");
    dom.btnMarkStoryRead = document.getElementById("btn-mark-story-read");
    dom.btnOpenStoryQuiz = document.getElementById("btn-open-story-quiz");

    dom.reflectionCard = document.getElementById("reflection-card");
    dom.reflectionStatusBadge = document.getElementById("reflection-status-badge");
    dom.reflectionQuestion = document.getElementById("reflection-question");
    dom.reflectionChoices = document.getElementById("reflection-choices");
    dom.reflectionFeedback = document.getElementById("reflection-feedback");

    dom.journalCountBadge = document.getElementById("journal-count-badge");
    dom.journalFilter = document.getElementById("journal-filter");
    dom.journalEntries = document.getElementById("journal-entries");

    // Mobile Menu, First-Time Welcome Banner & Sacred Gallery Modals
    dom.mobileMenuModal = document.getElementById("mobile-menu-modal");
    dom.welcomeModal = document.getElementById("welcome-modal");
    dom.galleryModal = document.getElementById("gallery-modal");
    dom.galleryFeaturedImg = document.getElementById("gallery-featured-img");
    dom.galleryFeaturedTitle = document.getElementById("gallery-featured-title");
    dom.galleryFeaturedVerse = document.getElementById("gallery-featured-verse");
    dom.galleryFeaturedCaption = document.getElementById("gallery-featured-caption");
    dom.galleryThumbs = document.getElementById("gallery-thumbs");

    // Role Modal
    dom.roleModal = document.getElementById("role-modal");
    dom.roleCardsList = document.getElementById("role-cards-list");

    // Quiz Modal
    dom.quizModal = document.getElementById("quiz-modal");
    dom.quizModalKicker = document.getElementById("quiz-modal-kicker");
    dom.quizModalCity = document.getElementById("quiz-modal-city");
    dom.quizModalVerses = document.getElementById("quiz-modal-verses");
    dom.quizModalQuestion = document.getElementById("quiz-modal-question");
    dom.quizModalChoices = document.getElementById("quiz-modal-choices");
    dom.quizModalFeedback = document.getElementById("quiz-modal-feedback");
    dom.btnQuizLater = document.getElementById("btn-quiz-later");
    dom.btnQuizContinue = document.getElementById("btn-quiz-continue");

    // World Data Modal
    dom.worldModal = document.getElementById("world-modal");
    dom.uploadFeedback = document.getElementById("upload-feedback");
    dom.worldFileInput = document.getElementById("world-file-input");
    dom.dropzoneArea = document.getElementById("dropzone-area");
    dom.jsonEditorTextarea = document.getElementById("json-editor-textarea");
    dom.schemaViewer = document.getElementById("schema-viewer");
  }

  // =========================================================================
  // Helpers & Font Size Control (12pt – 36pt)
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

  function setReaderFontSize(newPt) {
    const numeric = Number(newPt);
    const clamped = Math.max(
      FONT_CONFIG.MIN,
      Math.min(FONT_CONFIG.MAX, Number.isFinite(numeric) ? Math.round(numeric) : FONT_CONFIG.DEFAULT)
    );
    readerFontPt = clamped;
    document.documentElement.style.setProperty("--reader-font-pt", `${clamped}pt`);
    if (dom.fontSizeLabel) {
      dom.fontSizeLabel.textContent = `${clamped}pt`;
    }
    if (dom.mobileFontSizeLabel) {
      dom.mobileFontSizeLabel.textContent = `${clamped}pt`;
    }
    if (dom.btnFontDecrease) {
      dom.btnFontDecrease.style.opacity = clamped <= FONT_CONFIG.MIN ? "0.4" : "1";
    }
    if (dom.btnFontIncrease) {
      dom.btnFontIncrease.style.opacity = clamped >= FONT_CONFIG.MAX ? "0.4" : "1";
    }
    try {
      localStorage.setItem(STORAGE_KEYS.FONT_PT, String(clamped));
    } catch (_) {}
  }

  function makeEdgeKey(locA, locB) {
    return [locA, locB].sort().join("::");
  }

  function getAvailableRoles() {
    if (Array.isArray(activeWorld?.roles) && activeWorld.roles.length > 0) {
      return activeWorld.roles;
    }
    return DEFAULT_ROLES;
  }

  function getActiveRole() {
    const roles = getAvailableRoles();
    return roles.find((r) => r.id === gameState?.roleId) || roles[0];
  }

  function getRankForScore(score) {
    if (score >= 1000) return "Master Scribe of the Gospels";
    if (score >= 600) return "Gospel Chronicler";
    if (score >= 300) return "Faithful Follower";
    if (score >= 100) return "Seeker of the Word";
    return "Wayfarer";
  }

  // =========================================================================
  // Points & Score Toast
  // =========================================================================
  function showScoreToast(points, label) {
    if (!dom.scoreToast) return;
    dom.scoreToast.textContent = `+${points} pts · ${label}`;
    dom.scoreToast.style.opacity = "1";
    dom.scoreToast.style.transform = "translateY(0)";
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.scoreToast.style.opacity = "0";
      dom.scoreToast.style.transform = "translateY(8px)";
    }, 2200);
  }

  function awardPointsOnce(eventKey, points, reasonLabel, showToast = true) {
    if (!gameState) return 0;
    if (gameState.scoredEvents.includes(eventKey)) return 0;
    gameState.scoredEvents.push(eventKey);
    gameState.score += points;
    if (showToast) {
      showScoreToast(points, reasonLabel);
    }
    return points;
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
          errors.push(`${prefix}.story.books must be a non-empty array.`);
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
    const defaultRole = (world.roles && world.roles[0] && world.roles[0].id) || "disciple";
    return {
      worldId: world.worldId,
      currentLocation: world.startLocation,
      previousLocation: null,
      visitedLocations: [world.startLocation],
      traveledEdges: [],
      storiesRead: [],
      reflectionsSolved: [],
      quizWrongAttempts: {},
      quizPromptedLocs: [],
      inventory: [],
      droppedItems: {},
      journal: [],
      score: POINTS.VISIT_CITY,
      scoredEvents: [`visit:${world.startLocation}`],
      roleId: defaultRole,
      roleConfirmed: false,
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
        const p = JSON.parse(raw);
        if (p && typeof p === "object" && locationMap.has(p.currentLocation)) {
          return {
            worldId: world.worldId,
            currentLocation: p.currentLocation,
            previousLocation: p.previousLocation && locationMap.has(p.previousLocation) ? p.previousLocation : null,
            visitedLocations: Array.isArray(p.visitedLocations) ? p.visitedLocations.filter((id) => locationMap.has(id)) : [p.currentLocation],
            traveledEdges: Array.isArray(p.traveledEdges) ? p.traveledEdges : [],
            storiesRead: Array.isArray(p.storiesRead) ? p.storiesRead : [],
            reflectionsSolved: Array.isArray(p.reflectionsSolved) ? p.reflectionsSolved : [],
            quizWrongAttempts: p.quizWrongAttempts && typeof p.quizWrongAttempts === "object" ? p.quizWrongAttempts : {},
            quizPromptedLocs: Array.isArray(p.quizPromptedLocs) ? p.quizPromptedLocs : [],
            inventory: Array.isArray(p.inventory) ? p.inventory.filter((id) => allItemsMap.has(id)) : [],
            droppedItems: p.droppedItems && typeof p.droppedItems === "object" ? p.droppedItems : {},
            journal: Array.isArray(p.journal) ? p.journal : [],
            score: typeof p.score === "number" ? p.score : POINTS.VISIT_CITY,
            scoredEvents: Array.isArray(p.scoredEvents) ? p.scoredEvents : [`visit:${p.currentLocation}`],
            roleId: typeof p.roleId === "string" ? p.roleId : "disciple",
            roleConfirmed: Boolean(p.roleConfirmed),
            moves: typeof p.moves === "number" ? p.moves : 0,
            lastTalkedCharacterId: p.lastTalkedCharacterId || null,
            commandHistory: Array.isArray(p.commandHistory) ? p.commandHistory.slice(-40) : [],
            completionShown: Boolean(p.completionShown),
            savedAt: p.savedAt || new Date().toISOString(),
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
  // Scene Helpers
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

  function getRolePerspectiveForLocation(loc) {
    const role = getActiveRole();
    if (loc.roleNotes && loc.roleNotes[role.id]) {
      return loc.roleNotes[role.id];
    }
    return `${role.icon} As a ${role.name}: ${role.perspectivePrompt || role.description}`;
  }

  // =========================================================================
  // Scalable Terminal Output Builders (Respects 12pt–36pt!)
  // =========================================================================
  function appendHtmlBlock(html) {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = html;
    dom.terminalOutput.appendChild(wrapper);
    dom.terminalOutput.scrollTop = dom.terminalOutput.scrollHeight;
  }

  function echoCommand(rawCmd) {
    appendHtmlBlock(`
      <div class="pt-1 font-mono reader-sub flex items-center gap-2" style="color: var(--cmd-echo);">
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
      <div class="font-mono reader-sub py-0.5" style="${colorStyle}">
        ${escapeHtml(text)}
      </div>
    `);
  }

  function buildSacredArtCardHtml(art, compact = false) {
    if (!art) return "";
    const heightClass = compact ? "h-36 sm:h-48" : "h-44 sm:h-56";
    return `
      <button type="button" data-open-art="${escapeHtml(art.id)}"
              class="sacred-art-frame w-full text-left block group focus:outline-none focus:ring-2 focus:ring-amber-400">
        <img src="${escapeHtml(art.src)}" alt="${escapeHtml(art.title)}" loading="lazy"
             class="w-full ${heightClass} object-cover block transition-transform duration-300 group-hover:scale-[1.02]" />
        <div class="sacred-art-overlay absolute inset-0 flex flex-col justify-end p-3 sm:p-4">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display font-bold text-sm sm:text-base text-amber-100 drop-shadow truncate">
              ${escapeHtml(art.title)}
            </span>
            <span class="verse-pill text-[10px] sm:text-xs font-mono px-2 py-0.5 rounded-full shrink-0">
              ${escapeHtml(art.verse)}
            </span>
          </div>
          <div class="text-[11px] font-mono text-amber-200/85 mt-0.5 flex items-center justify-between gap-2">
            <span class="truncate">${escapeHtml(art.caption)}</span>
            <span class="shrink-0 underline">Expand</span>
          </div>
        </div>
      </button>
    `;
  }

  function printWelcomeBanner(resumed) {
    const booksSet = new Set();
    activeWorld.locations.forEach((l) => (l.story?.books || []).forEach((b) => booksSet.add(b)));
    const booksLabel = Array.from(booksSet).join(" · ") || "Matthew · Mark · Luke · John";
    const role = getActiveRole();

    const thumbStrip = SACRED_GALLERY.map(
      (art) => `
        <button type="button" data-open-art="${escapeHtml(art.id)}"
                class="relative rounded-xl overflow-hidden border transition hover:border-amber-300 active:scale-95 shrink-0 w-24 sm:w-28 text-left"
                style="border-color: var(--border-subtle);" title="View ${escapeHtml(art.title)}">
          <img src="${escapeHtml(art.src)}" alt="${escapeHtml(art.title)}" class="w-full h-14 sm:h-16 object-cover block" />
          <div class="px-1.5 py-1 text-[10px] font-mono truncate theme-elevated theme-accent-text">
            ${escapeHtml(art.shortTitle)}
          </div>
        </button>
      `
    ).join("");

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-2xl p-3.5 sm:p-5 space-y-3">
        ${buildSacredArtCardHtml(SACRED_GALLERY[0], false)}
        <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <span class="reader-chip font-mono uppercase tracking-wider verse-pill px-2.5 py-0.5 rounded-full">
            ✦ ${escapeHtml(booksLabel)}
          </span>
          <span class="reader-chip font-mono theme-muted">
            ${resumed ? "Resumed from localStorage" : "+25 pts · Journey Begun"}
          </span>
        </div>
        <h2 class="reader-title font-display font-bold tracking-tight theme-accent-text">
          ${escapeHtml(activeWorld.title)}
        </h2>
        ${
          activeWorld.introText
            ? `<p>${escapeHtml(activeWorld.introText)}</p>`
            : ""
        }
        <div class="space-y-1.5 pt-1">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-mono uppercase tracking-wider theme-muted">Sacred Christmas &amp; Gospel Artwork (Tap any)</span>
            <button type="button" data-action="open-gallery" class="text-[11px] font-mono theme-accent-text underline">
              View All
            </button>
          </div>
          <div class="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            ${thumbStrip}
          </div>
        </div>
        <div class="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2" style="border-color: var(--border-subtle);">
          <span class="reader-sub font-mono theme-secondary">
            Traveling as: <strong class="theme-accent-text">${escapeHtml(role.icon || "👣")} ${escapeHtml(role.name)}</strong>
          </span>
          <button type="button" data-action="open-role-modal" class="quick-chip reader-chip font-mono px-3 py-1.5 rounded-xl min-h-[38px]">
            Change Role
          </button>
        </div>
      </div>
    `);
  }

  function printLocationRoom(loc, arrivedFromLoc = null, earnedVisitPts = 0) {
    const itemsHere = getItemsInLocation(loc.id);
    const charsHere = loc.characters || [];
    const exitsEntries = Object.entries(loc.exits || {});
    const isStoryRead = gameState.storiesRead.includes(loc.id);
    const roleNote = getRolePerspectiveForLocation(loc);
    const cityArt = getArtForLocation(loc);

    const travelHeader = arrivedFromLoc
      ? `<div class="reader-sub font-mono px-3 py-2 rounded-xl theme-elevated border flex flex-wrap items-center justify-between gap-2">
           <span>✦ Traveled: <strong>${escapeHtml(arrivedFromLoc.name.split("—")[0].trim())}</strong> ──▶ <strong class="theme-accent-text">${escapeHtml(loc.name.split("—")[0].trim())}</strong></span>
           ${earnedVisitPts > 0 ? `<span style="color: var(--success);">+${earnedVisitPts} pts (New City!)</span>` : `<span class="theme-muted">Visited</span>`}
         </div>`
      : "";

    const exitsHtml = exitsEntries
      .map(([dir, targetId]) => {
        const targetLoc = locationMap.get(targetId);
        const shortName = targetLoc ? targetLoc.name.split("—")[0].trim() : targetId;
        const visitedTarget = gameState.visitedLocations.includes(targetId);
        const arrow = DIRECTION_ARROWS[dir] || "→";
        return `<button type="button" data-run-cmd="${escapeHtml(dir)}" class="quick-chip reader-chip font-mono px-3 py-2 rounded-xl inline-flex items-center gap-1.5 min-h-[42px]">
          <span class="font-bold uppercase theme-accent-text">${arrow} ${escapeHtml(dir)}</span>
          <span>· ${escapeHtml(shortName)}${visitedTarget ? "" : " ★"}</span>
        </button>`;
      })
      .join(" ");

    const charsHtml =
      charsHere.length > 0
        ? `<div class="pt-1">
            <span class="font-mono reader-sub uppercase tracking-wider theme-muted">People here (tap to greet &amp; ask):</span>
            <div class="flex flex-wrap gap-2 mt-1.5">
              ${charsHere
                .map(
                  (c) =>
                    `<button type="button" data-run-cmd="talk to ${escapeHtml(c.name)}" class="quick-chip reader-chip font-mono px-3 py-2 rounded-xl min-h-[42px]">
                      💬 <strong class="theme-accent-text">${escapeHtml(c.name)}</strong> <span class="opacity-75">(${escapeHtml(c.role || "Witness")})</span>
                    </button>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    const itemsHtml =
      itemsHere.length > 0
        ? `<div class="pt-1">
            <span class="font-mono reader-sub uppercase tracking-wider theme-muted">Objects nearby:</span>
            <div class="flex flex-wrap gap-1.5 mt-1.5">
              ${itemsHere
                .map(
                  (it) =>
                    `<button type="button" data-run-cmd="examine ${escapeHtml(it.name)}" class="quick-chip reader-chip font-mono px-2.5 py-1.5 rounded-xl min-h-[38px]">🔍 ${escapeHtml(it.name)}${it.portable ? " (+10)" : ""}</button>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    appendHtmlBlock(`
      <div class="space-y-3 pt-3 border-t" style="border-color: var(--border-subtle);">
        ${travelHeader}
        ${arrivedFromLoc ? buildSacredArtCardHtml(cityArt, true) : ""}
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 class="reader-title font-display font-bold tracking-wide uppercase theme-accent-text">
              ${escapeHtml(loc.name)}
            </h3>
            <div class="reader-sub font-mono theme-muted">
              ${escapeHtml(loc.region || "Holy Land")} · ${escapeHtml((loc.story.books || []).join(", "))} (${escapeHtml(loc.story.verses)})
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" data-run-cmd="story" class="${isStoryRead ? "verse-pill" : "cta-primary"} reader-chip font-mono font-bold px-3 py-2 rounded-xl min-h-[42px]">
              ${isStoryRead ? "✓ Story Read" : "📖 Read Story (+50)"}
            </button>
            ${
              loc.story?.reflection
                ? `<button type="button" data-action="open-city-quiz" class="quick-chip reader-chip font-mono font-semibold px-3 py-2 rounded-xl min-h-[42px]">
                    ${gameState.reflectionsSolved.includes(loc.id) ? "✓ Quiz Done" : "✦ Quiz (+75)"}
                   </button>`
                : ""
            }
          </div>
        </div>

        <p>${escapeHtml(loc.description)}</p>

        <div class="theme-quote rounded-r-xl px-3.5 py-2.5 reader-sub theme-secondary">
          ${escapeHtml(roleNote)}
        </div>

        ${charsHtml}
        ${itemsHtml}

        <div class="pt-1 space-y-1.5">
          <div class="font-mono reader-sub uppercase tracking-wider theme-muted">Roads Out:</div>
          <div class="flex flex-wrap items-center gap-2">
            ${exitsHtml || '<span class="reader-sub font-mono theme-muted">None</span>'}
          </div>
        </div>
      </div>
    `);
  }

  function printStoryScroll(loc) {
    const wasNew = !gameState.storiesRead.includes(loc.id);
    if (wasNew) {
      gameState.storiesRead.push(loc.id);
    }
    const pts = awardPointsOnce(`story:${loc.id}`, POINTS.READ_STORY, "Bible Story Read");

    recordJournalEntry({
      id: `story:${loc.id}`,
      locationId: loc.id,
      locationName: loc.name,
      speaker: "Gospel Account",
      title: loc.story.title,
      verse: loc.story.verses,
      books: loc.story.books,
      summary: loc.story.paraphrase,
      lesson: loc.story.keyLesson
    });

    const quizBtn =
      loc.story.reflection && !gameState.reflectionsSolved.includes(loc.id)
        ? `<button type="button" data-action="open-city-quiz" class="quick-chip reader-chip font-mono px-3 py-1.5 rounded-lg">
             ✦ Take Story Quiz (+75 pts)
           </button>`
        : "";

    appendHtmlBlock(`
      <div class="theme-quote rounded-r-xl p-4 sm:p-5 space-y-3 my-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="reader-sub font-mono uppercase tracking-wider theme-accent-text font-semibold">
            📜 ${escapeHtml(loc.story.books.join(" · "))} Paraphrase
          </span>
          <span class="verse-pill reader-chip font-mono px-2.5 py-0.5 rounded-full">
            ${escapeHtml(loc.story.verses)}
          </span>
        </div>
        <h4 class="reader-title font-bold">${escapeHtml(loc.story.title)}</h4>
        <p>${escapeHtml(loc.story.paraphrase)}</p>
        <div class="pt-2 border-t" style="border-color: var(--border-subtle);">
          <span class="font-mono reader-sub uppercase tracking-wider theme-accent-text mr-1">Key Lesson:</span>
          <span class="theme-secondary">${escapeHtml(loc.story.keyLesson)}</span>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          ${quizBtn}
          <span class="reader-sub font-mono" style="color: var(--success);">
            ${pts > 0 ? `+${pts} pts · Saved to Scripture Journal` : "Recorded in Scripture Journal"}
          </span>
        </div>
      </div>
    `);

    checkWorldCompletion();
    saveGameState();
    updateUI();
  }

  function getRoleGreetingPrefix(character) {
    const role = getActiveRole();
    if (!role) return "";
    switch (role.id) {
      case "pharisee":
        return `${character.name} notices your scholar's tassel with warm respect: `;
      case "healed":
        return `${character.name} sees the gratitude of one touched by mercy in your eyes: `;
      case "stranger":
        return `${character.name} welcomes you warmly as a traveler from afar: `;
      case "shepherd":
        return `${character.name} greets you like a trusted neighbor from the hills: `;
      default:
        return `${character.name} welcomes you as a fellow learner on the Way: `;
    }
  }

  function printCharacterGreeting(character) {
    gameState.lastTalkedCharacterId = character.id;
    activeDialogueCharId = character.id;
    const roleIntro = getRoleGreetingPrefix(character);

    const topicButtons = (character.qa || [])
      .map((q) => {
        const cmd = `ask ${character.name} about ${q.topic}`;
        const label = q.sampleQuestion || `Ask about ${q.topic}`;
        const asked = gameState.scoredEvents.includes(
          `qa:${gameState.currentLocation}:${character.id}:${q.topic}`
        );
        return `<button type="button" data-run-cmd="${escapeHtml(cmd)}" class="quick-chip text-left reader-chip font-mono px-2.5 py-1.5 rounded-lg">
          ${asked ? "✓" : "?"} ${escapeHtml(label)} ${asked ? "" : "(+15 pts)"}
        </button>`;
      })
      .join("");

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="reader-title font-bold theme-accent-text">${escapeHtml(character.name)}</span>
            ${
              character.role
                ? `<span class="reader-sub font-mono theme-muted ml-1.5">· ${escapeHtml(character.role)}</span>`
                : ""
            }
          </div>
          ${
            character.greetingVerse
              ? `<span class="verse-pill reader-chip font-mono px-2 py-0.5 rounded-full">${escapeHtml(character.greetingVerse)}</span>`
              : ""
          }
        </div>
        <p class="italic theme-secondary reader-sub">${escapeHtml(character.description)}</p>
        <p><span class="theme-muted reader-sub">${escapeHtml(roleIntro)}</span>“${escapeHtml(character.greeting)}”</p>
        ${
          topicButtons
            ? `<div class="pt-2 border-t space-y-1.5" style="border-color: var(--border-subtle);">
                <div class="reader-sub font-mono uppercase tracking-wider theme-muted">Ask ${escapeHtml(character.name)} (tap or type):</div>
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
    ["Matthew", "Mark", "Luke", "John"].forEach((g) => {
      if (new RegExp(g, "i").test(qaItem.verse)) books.push(g);
    });
    if (books.length === 0 && loc.story?.books) books.push(...loc.story.books);

    const eventId = `qa:${loc.id}:${character.id}:${qaItem.topic}`;
    const pts = awardPointsOnce(eventId, POINTS.ASK_QUESTION, "Scripture Question");

    recordJournalEntry({
      id: eventId,
      locationId: loc.id,
      locationName: loc.name,
      speaker: character.name,
      title: qaItem.sampleQuestion || `About ${qaItem.topic}`,
      verse: qaItem.verse,
      books,
      summary: qaItem.answer,
      lesson: qaItem.lesson || loc.story.keyLesson
    });

    const remaining = (character.qa || []).filter(
      (other) =>
        other.topic !== qaItem.topic &&
        !gameState.scoredEvents.includes(`qa:${loc.id}:${character.id}:${other.topic}`)
    );

    const followUpHtml =
      remaining.length > 0
        ? `<div class="pt-2 border-t flex flex-wrap items-center gap-1.5" style="border-color: var(--border-subtle);">
             <span class="reader-sub font-mono theme-muted mr-1">Ask next:</span>
             ${remaining
               .map(
                 (r) =>
                   `<button type="button" data-run-cmd="ask ${escapeHtml(character.name)} about ${escapeHtml(r.topic)}" class="quick-chip reader-chip font-mono px-2.5 py-1 rounded-lg">? ${escapeHtml(r.sampleQuestion || r.topic)} (+15 pts)</button>`
               )
               .join("")}
           </div>`
        : "";

    appendHtmlBlock(`
      <div class="theme-quote rounded-r-xl p-4 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="reader-title font-bold theme-accent-text">
            ${escapeHtml(character.name)} answers:
          </span>
          <span class="verse-pill reader-chip font-mono px-2.5 py-0.5 rounded-full">
            Paraphrase · ${escapeHtml(qaItem.verse)}
          </span>
        </div>
        <p>“${escapeHtml(qaItem.answer)}”</p>
        ${
          qaItem.lesson
            ? `<div class="reader-sub theme-secondary pt-1">
                 <span class="font-mono uppercase tracking-wider theme-accent-text">Lesson:</span>
                 ${escapeHtml(qaItem.lesson)}
               </div>`
            : ""
        }
        ${
          pts > 0
            ? `<div class="reader-sub font-mono" style="color: var(--success);">+${pts} pts · Added to Scripture Journal</div>`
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
  // Natural-Language & Keyword Q&A Engine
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
      appendHtmlBlock(`<p class="theme-secondary">No one is standing nearby right now—type <code class="font-mono theme-accent-text">story</code> to read this setting's passage.</p>`);
      return;
    }

    let targetChar = null;
    let effectiveQuestion = questionQuery;

    if (targetCharQuery) {
      targetChar = findCharacterMatch(targetCharQuery, chars);
      if (!targetChar) {
        effectiveQuestion = `${targetCharQuery} ${questionQuery || ""}`.trim();
      }
    }

    if (targetChar) {
      if (!effectiveQuestion) {
        printCharacterGreeting(targetChar);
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
              `<button type="button" data-run-cmd="ask ${escapeHtml(targetChar.name)} about ${escapeHtml(q.topic)}" class="quick-chip reader-chip font-mono px-2.5 py-1 rounded-lg">? ${escapeHtml(q.sampleQuestion || q.topic)}</button>`
          )
          .join(" ");
        appendHtmlBlock(`
          <div class="theme-elevated border rounded-xl p-4 space-y-2">
            <p>${escapeHtml(targetChar.fallback || `${targetChar.name} invites you to ask about the Gospel story here:`)}</p>
            <div class="flex flex-wrap gap-1.5 pt-1">${suggestions}</div>
          </div>
        `);
      }
      return;
    }

    // Search all characters present in current city
    let bestMatch = null;
    let highestScore = 0;
    for (const ch of chars) {
      for (const q of ch.qa || []) {
        let s = scoreQaMatch(effectiveQuestion, q);
        if (s > 0 && ch.id === gameState.lastTalkedCharacterId) s += 1;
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

    const allPeopleChips = chars
      .flatMap((c) =>
        (c.qa || []).map(
          (q) =>
            `<button type="button" data-run-cmd="ask ${escapeHtml(c.name)} about ${escapeHtml(q.topic)}" class="quick-chip reader-chip font-mono px-2.5 py-1 rounded-lg">Ask ${escapeHtml(c.name)}: ${escapeHtml(q.topic)}</button>`
        )
      )
      .join(" ");

    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-2">
        <p>Here are the eyewitnesses present in <strong>${escapeHtml(loc.name.split("—")[0].trim())}</strong> and topics you can ask them:</p>
        <div class="flex flex-wrap gap-1.5 pt-1">${allPeopleChips}</div>
      </div>
    `);
  }

  // =========================================================================
  // Roadside & On-Demand Popup Quiz Modal + Terminal Reflection
  // =========================================================================
  function openQuizModalForLocation(loc, kickerText) {
    const ref = loc?.story?.reflection;
    if (!ref) return false;

    activeQuizModalLocId = loc.id;
    pendingReflectionLocId = loc.id;

    const alreadySolved = gameState.reflectionsSolved.includes(loc.id);
    const hadWrong = Boolean(gameState.quizWrongAttempts[loc.id]);
    const rewardPts = alreadySolved ? 0 : hadWrong ? POINTS.QUIZ_RETRY : POINTS.QUIZ_FIRST_TRY;

    dom.quizModalKicker.textContent =
      kickerText ||
      (alreadySolved
        ? "✦ Story Quiz Completed"
        : `✦ Gospel Story Quiz · +${rewardPts} Points`);
    dom.quizModalCity.textContent = `${loc.name.split("—")[0].trim()} — ${loc.story.title}`;
    dom.quizModalVerses.textContent = loc.story.verses;
    dom.quizModalQuestion.textContent = ref.question;

    const letters = ["A", "B", "C", "D"];
    dom.quizModalChoices.innerHTML = ref.choices
      .map((choiceText, idx) => {
        const solvedStyle =
          alreadySolved && idx === ref.correctIndex
            ? "border-color: var(--success); background-color: rgba(52, 211, 153, 0.14);"
            : "";
        return `
          <button type="button" data-quiz-modal-idx="${idx}"
                  class="quick-chip w-full text-left px-3.5 py-3 rounded-xl text-sm sm:text-base flex items-start gap-3 min-h-[48px]"
                  style="${solvedStyle}">
            <span class="font-mono font-bold theme-accent-text shrink-0">${letters[idx] || idx + 1}.</span>
            <span>${escapeHtml(choiceText)}</span>
          </button>
        `;
      })
      .join("");

    if (alreadySolved) {
      dom.quizModalFeedback.className = "p-3.5 rounded-xl border text-sm font-sans leading-relaxed";
      dom.quizModalFeedback.style.borderColor = "var(--success)";
      dom.quizModalFeedback.innerHTML = `<strong style="color: var(--success);">✓ Mastered:</strong> ${escapeHtml(ref.explanation)}`;
      dom.btnQuizContinue.classList.remove("hidden");
      dom.btnQuizLater.classList.add("hidden");
    } else {
      dom.quizModalFeedback.className = "hidden";
      dom.btnQuizContinue.classList.add("hidden");
      dom.btnQuizLater.classList.remove("hidden");
    }

    dom.quizModal.classList.remove("hidden");
    dom.quizModal.classList.add("flex");
    return true;
  }

  function closeQuizModal() {
    dom.quizModal.classList.add("hidden");
    dom.quizModal.classList.remove("flex");
    activeQuizModalLocId = null;
    if (window.innerWidth >= 1024) dom.commandInput.focus();
  }

  function evaluateQuizChoice(loc, chosenIdx, source) {
    const ref = loc?.story?.reflection;
    if (!ref || chosenIdx < 0 || chosenIdx >= ref.choices.length) return;

    const isCorrect = chosenIdx === ref.correctIndex;
    if (isCorrect) {
      pendingReflectionLocId = null;
      if (!gameState.reflectionsSolved.includes(loc.id)) {
        gameState.reflectionsSolved.push(loc.id);
      }
      const hadWrong = Boolean(gameState.quizWrongAttempts[loc.id]);
      const ptsToAward = hadWrong ? POINTS.QUIZ_RETRY : POINTS.QUIZ_FIRST_TRY;
      const earned = awardPointsOnce(`quiz:${loc.id}`, ptsToAward, "Quiz Passed!");

      if (source === "modal") {
        dom.quizModalFeedback.className = "p-3.5 rounded-xl border text-sm font-sans leading-relaxed";
        dom.quizModalFeedback.style.borderColor = "var(--success)";
        dom.quizModalFeedback.innerHTML = `
          <div class="font-mono font-bold mb-1" style="color: var(--success);">
            ✓ Correct! ${earned > 0 ? `(+${earned} pts)` : ""}
          </div>
          <div>${escapeHtml(ref.explanation)}</div>
        `;
        dom.btnQuizContinue.classList.remove("hidden");
        dom.btnQuizLater.classList.add("hidden");
        // Highlight winning button
        dom.quizModalChoices.querySelectorAll("[data-quiz-modal-idx]").forEach((btn) => {
          const bIdx = Number(btn.getAttribute("data-quiz-modal-idx"));
          if (bIdx === ref.correctIndex) {
            btn.style.borderColor = "var(--success)";
            btn.style.backgroundColor = "rgba(52, 211, 153, 0.16)";
          }
        });
      } else if (source === "terminal") {
        appendHtmlBlock(`
          <div class="theme-quote rounded-r-xl p-4 space-y-1.5" style="border-left-color: var(--success);">
            <div class="font-mono reader-sub font-bold uppercase" style="color: var(--success);">
              ✓ Correct! ${earned > 0 ? `+${earned} pts` : ""} (${escapeHtml(loc.story.verses)})
            </div>
            <p>${escapeHtml(ref.explanation)}</p>
          </div>
        `);
      }

      checkWorldCompletion();
    } else {
      gameState.quizWrongAttempts[loc.id] = (gameState.quizWrongAttempts[loc.id] || 0) + 1;
      if (source === "modal") {
        dom.quizModalFeedback.className = "p-3.5 rounded-xl border border-amber-500/70 text-sm font-sans leading-relaxed";
        dom.quizModalFeedback.innerHTML = `
          <div class="font-mono font-semibold text-amber-400 mb-1">Not quite — try another choice!</div>
          <div class="theme-secondary">Hint from ${escapeHtml(loc.story.verses)}: ${escapeHtml(loc.story.keyLesson)}</div>
        `;
      } else if (source === "terminal") {
        appendHtmlBlock(`
          <div class="theme-elevated border rounded-xl p-3.5 space-y-1">
            <div class="font-mono reader-sub text-amber-400">Not quite — check ${escapeHtml(loc.story.verses)} and try again!</div>
            <p class="reader-sub theme-secondary">Hint: ${escapeHtml(loc.story.keyLesson)}</p>
          </div>
        `);
      }
    }

    saveGameState();
    updateUI(chosenIdx, isCorrect);
  }

  function maybeTriggerTravelPopupQuiz(departedLoc, arrivedLoc) {
    // 1. If the player read the departed city's story and hasn't solved its quiz yet, trigger checkpoint!
    if (
      departedLoc?.story?.reflection &&
      gameState.storiesRead.includes(departedLoc.id) &&
      !gameState.reflectionsSolved.includes(departedLoc.id) &&
      !gameState.quizPromptedLocs.includes(departedLoc.id)
    ) {
      gameState.quizPromptedLocs.push(departedLoc.id);
      openQuizModalForLocation(
        departedLoc,
        `✦ Roadside Story Checkpoint (Leaving ${departedLoc.name.split("—")[0].trim()}) · +75 pts`
      );
      return;
    }

    // 2. Every 2 travel moves, offer a roadside checkpoint quiz on a visited city with an unsolved quiz
    if (gameState.moves > 0 && gameState.moves % 2 === 0) {
      const candidates = [departedLoc, ...gameState.visitedLocations.map((id) => locationMap.get(id))]
        .filter(Boolean)
        .filter(
          (l) =>
            l.id !== arrivedLoc.id &&
            l.story?.reflection &&
            !gameState.reflectionsSolved.includes(l.id) &&
            !gameState.quizPromptedLocs.includes(l.id)
        );
      if (candidates.length > 0) {
        const quizLoc = candidates[0];
        gameState.quizPromptedLocs.push(quizLoc.id);
        openQuizModalForLocation(
          quizLoc,
          `✦ Traveler's Roadside Quiz (${quizLoc.name.split("—")[0].trim()}) · +75 pts`
        );
      }
    }
  }

  function showReflectionInTerminal() {
    const loc = getCurrentLocation();
    if (!loc.story?.reflection) {
      appendHtmlBlock(`<p class="theme-secondary">This setting has no quiz—type <code class="font-mono theme-accent-text">story</code> to read its Scripture passage.</p>`);
      return;
    }
    pendingReflectionLocId = loc.id;
    openQuizModalForLocation(loc);
  }

  function submitTerminalQuizAnswer(choiceInput) {
    const targetLoc = locationMap.get(pendingReflectionLocId) || getCurrentLocation();
    const ref = targetLoc?.story?.reflection;
    if (!ref) {
      appendHtmlBlock(`<p class="theme-secondary">No quiz is active here.</p>`);
      return;
    }

    const cleaned = normalizeText(choiceInput);
    const letterMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    let chosenIdx = letterMap[cleaned];
    if (chosenIdx === undefined) {
      chosenIdx = ref.choices.findIndex((c) => normalizeText(c).includes(cleaned));
    }
    if (chosenIdx === undefined || chosenIdx < 0 || chosenIdx >= ref.choices.length) {
      appendHtmlBlock(`<p class="theme-secondary">Choose <strong class="font-mono theme-accent-text">A</strong>, <strong class="font-mono theme-accent-text">B</strong>, or <strong class="font-mono theme-accent-text">C</strong>.</p>`);
      return;
    }
    evaluateQuizChoice(targetLoc, chosenIdx, "terminal");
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
          <div class="reader-sub font-mono uppercase tracking-widest theme-accent-text font-bold">
            ★ All ${totalLocs} Gospel Cities Explored · Score: ${gameState.score} pts!
          </div>
          <h3 class="reader-title font-bold">Well Done, ${escapeHtml(getActiveRole().name)}!</h3>
          <p>
            You have traveled every road in <strong>${escapeHtml(activeWorld.title)}</strong> and studied all ${totalLocs} Gospel passages!
            Keep interviewing witnesses, master any remaining quizzes, switch roles to discover new insights, or tap <strong>JSON</strong> above to upload custom worlds.
          </p>
        </div>
      `);
    }
  }

  // =========================================================================
  // Role Selection Modal
  // =========================================================================
  function renderRoleModalCards() {
    const roles = getAvailableRoles();
    dom.roleCardsList.innerHTML = roles
      .map((r) => {
        const isCurrent = r.id === gameState.roleId;
        const borderStyle = isCurrent
          ? "border: 2px solid var(--accent); background-color: var(--accent-soft);"
          : "border: 1px solid var(--border-subtle);";
        return `
          <button type="button" data-select-role="${escapeHtml(r.id)}"
                  class="theme-elevated rounded-xl p-3.5 text-left transition hover:opacity-95 flex flex-col justify-between gap-2"
                  style="${borderStyle}">
            <div>
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="font-serif font-bold text-base theme-accent-text">
                  ${escapeHtml(r.icon || "👣")} ${escapeHtml(r.name)}
                </span>
                ${isCurrent ? '<span class="verse-pill text-[10px] font-mono px-2 py-0.5 rounded-full">Selected</span>' : ""}
              </div>
              <p class="text-xs theme-secondary leading-relaxed">${escapeHtml(r.description)}</p>
            </div>
            <div class="text-[11px] font-mono theme-muted pt-1 border-t" style="border-color: var(--border-subtle);">
              Tap to travel as ${escapeHtml(r.name)}
            </div>
          </button>
        `;
      })
      .join("");
  }

  function openRoleModal() {
    renderRoleModalCards();
    dom.roleModal.classList.remove("hidden");
    dom.roleModal.classList.add("flex");
  }

  function closeRoleModal() {
    dom.roleModal.classList.add("hidden");
    dom.roleModal.classList.remove("flex");
    if (window.innerWidth >= 1024) dom.commandInput.focus();
  }

  function selectRole(roleId) {
    const roles = getAvailableRoles();
    const chosen = roles.find((r) => r.id === roleId);
    if (!chosen) return;

    gameState.roleId = chosen.id;
    gameState.roleConfirmed = true;
    closeRoleModal();

    const loc = getCurrentLocation();
    appendHtmlBlock(`
      <div class="theme-quote rounded-r-xl p-3.5 space-y-1">
        <div class="reader-sub font-mono uppercase tracking-wider theme-accent-text font-semibold">
          ${escapeHtml(chosen.icon || "👣")} Role Selected: ${escapeHtml(chosen.name)}
        </div>
        <p class="reader-sub theme-secondary">${escapeHtml(getRolePerspectiveForLocation(loc))}</p>
      </div>
    `);

    saveGameState();
    updateUI();
  }

  // =========================================================================
  // Movement, Items & Command Parser
  // =========================================================================
  function movePlayer(dirOrQuery) {
    const departedLoc = getCurrentLocation();
    const q = normalizeText(dirOrQuery);
    const canonicalDir = DIRECTION_ALIASES[q] || q;

    let targetId = departedLoc.exits?.[canonicalDir];
    if (!targetId) {
      for (const [, destId] of Object.entries(departedLoc.exits || {})) {
        const destLoc = locationMap.get(destId);
        if (normalizeText(destId) === q || (destLoc && normalizeText(destLoc.name).includes(q))) {
          targetId = destId;
          break;
        }
      }
    }

    if (!targetId) {
      const available = Object.keys(departedLoc.exits || {})
        .map((d) => d.toUpperCase())
        .join(", ");
      appendHtmlBlock(`<p class="theme-secondary">You cannot travel that way from here. Roads lead: <strong class="font-mono theme-accent-text">${escapeHtml(available || "none")}</strong>.</p>`);
      return;
    }

    const nextLoc = locationMap.get(targetId);
    if (!nextLoc) return;

    gameState.previousLocation = departedLoc.id;
    gameState.currentLocation = nextLoc.id;
    gameState.moves += 1;
    gameState.lastTalkedCharacterId = null;
    activeDialogueCharId = null;
    pendingReflectionLocId = null;

    const edgeKey = makeEdgeKey(departedLoc.id, nextLoc.id);
    if (!gameState.traveledEdges.includes(edgeKey)) {
      gameState.traveledEdges.push(edgeKey);
    }

    if (!gameState.visitedLocations.includes(nextLoc.id)) {
      gameState.visitedLocations.push(nextLoc.id);
    }

    const earnedVisitPts = awardPointsOnce(
      `visit:${nextLoc.id}`,
      POINTS.VISIT_CITY,
      `Arrived in ${nextLoc.name.split("—")[0].trim()}`
    );

    printLocationRoom(nextLoc, departedLoc, earnedVisitPts);
    checkWorldCompletion();
    saveGameState();
    updateUI();

    // Check if a roadside story popup quiz should trigger on this travel leg!
    maybeTriggerTravelPopupQuiz(departedLoc, nextLoc);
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
            <span class="font-bold theme-accent-text">${escapeHtml(item.name)}</span>
            ${item.verse ? `<span class="verse-pill reader-chip font-mono px-2 py-0.5 rounded">${escapeHtml(item.verse)}</span>` : ""}
          </div>
          <p>${escapeHtml(item.description)}</p>
          ${
            item.readText
              ? `<div class="theme-quote rounded-r-lg p-2.5 reader-sub mt-1">${escapeHtml(item.readText)}</div>`
              : ""
          }
          ${
            item.portable && !gameState.inventory.includes(item.id)
              ? `<div class="pt-1"><button type="button" data-run-cmd="take ${escapeHtml(item.name)}" class="quick-chip reader-chip font-mono px-2.5 py-1 rounded-lg">Take ${escapeHtml(item.name)} (+10 pts)</button></div>`
              : ""
          }
        </div>
      `);
      return;
    }

    const ch = findCharacterMatch(targetQuery, loc.characters || []);
    if (ch) {
      printCharacterGreeting(ch);
      return;
    }

    appendHtmlBlock(`<p class="theme-secondary">You don't see "${escapeHtml(targetQuery)}" here. Type <code class="font-mono theme-accent-text">look</code> to inspect the city.</p>`);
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
      let totalPts = 0;
      portables.forEach((it) => {
        gameState.inventory.push(it.id);
        delete gameState.droppedItems[it.id];
        totalPts += awardPointsOnce(`item:${it.id}`, POINTS.TAKE_ITEM, `Collected ${it.name}`, false);
      });
      if (totalPts > 0) showScoreToast(totalPts, "Keepsakes Collected");
      appendHtmlBlock(`<p>Placed in your satchel: <strong class="theme-accent-text">${portables.map((i) => escapeHtml(i.name)).join(", ")}</strong>${totalPts > 0 ? ` <span class="font-mono reader-sub" style="color: var(--success);">(+${totalPts} pts)</span>` : ""}.</p>`);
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
      appendHtmlBlock(`<p class="theme-secondary">The <strong>${escapeHtml(item.name)}</strong> stays here as part of the setting—try <code class="font-mono theme-accent-text">examine ${escapeHtml(item.name)}</code>.</p>`);
      return;
    }

    gameState.inventory.push(item.id);
    delete gameState.droppedItems[item.id];
    const pts = awardPointsOnce(`item:${item.id}`, POINTS.TAKE_ITEM, `Collected ${item.name}`);
    appendHtmlBlock(`
      <p>
        You place the <strong class="theme-accent-text">${escapeHtml(item.name)}</strong> into your satchel
        ${item.verse ? `<span class="verse-pill reader-chip font-mono px-2 py-0.5 rounded ml-1">${escapeHtml(item.verse)}</span>` : ""}
        ${pts > 0 ? `<span class="font-mono reader-sub ml-1" style="color: var(--success);">+${pts} pts</span>` : ""}.
      </p>
    `);
    saveGameState();
    updateUI();
  }

  function handleDrop(targetQuery) {
    const loc = getCurrentLocation();
    const item = findItemMatch(targetQuery, getInventoryItems());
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
      appendHtmlBlock(`<p class="theme-secondary">Your traveler's satchel is empty. Examine objects in each city to collect Scripture keepsakes (+10 pts each).</p>`);
      return;
    }
    const listHtml = inv
      .map(
        (it) =>
          `<li class="flex items-center justify-between gap-2 py-1 border-b last:border-b-0" style="border-color: var(--border-subtle);">
            <span><strong>${escapeHtml(it.name)}</strong></span>
            ${it.verse ? `<span class="verse-pill reader-chip font-mono px-2 py-0.5 rounded">${escapeHtml(it.verse)}</span>` : ""}
          </li>`
      )
      .join("");
    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 space-y-2">
        <div class="reader-sub font-mono uppercase tracking-wider theme-accent-text font-semibold">Traveler's Satchel (${inv.length})</div>
        <ul>${listHtml}</ul>
      </div>
    `);
  }

  function printHelpGuide() {
    appendHtmlBlock(`
      <div class="theme-elevated border rounded-xl p-4 sm:p-5 space-y-3">
        <h4 class="reader-sub font-mono font-bold uppercase tracking-wider theme-accent-text">
          Four Gospels Adventure — Commands &amp; Scoring
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono reader-sub">
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">Travel &amp; Map (+25 pts/city)</div>
            <div><strong>north / south / east / west</strong> (or <strong>n, s, e, w</strong>)</div>
            <div><strong>go [city]</strong> · <strong>look</strong> · <strong>map</strong></div>
            <div>Tap any connected city directly on the SVG Map!</div>
          </div>
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">Stories, People &amp; Quizzes</div>
            <div><strong>story</strong> — Read Gospel passage (+50 pts)</div>
            <div><strong>talk to [person]</strong> — Greet any eyewitness</div>
            <div><strong>ask [person] about [topic]</strong> — Verse answer (+15 pts)</div>
            <div><strong>quiz</strong> (or <strong>reflect</strong>) — Story Quiz (+75 pts)</div>
          </div>
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">Roles &amp; Font Size (12–36pt)</div>
            <div><strong>role</strong> — Switch Disciple / Pharisee / Healed / Stranger</div>
            <div><strong>font [12-36]</strong> — Or tap <strong>A- / A+</strong> in top bar</div>
          </div>
          <div class="space-y-1">
            <div class="theme-accent-text font-semibold">Objects, Score &amp; JSON</div>
            <div><strong>examine [item]</strong> · <strong>take [item]</strong> (+10 pts) · <strong>i</strong></div>
            <div><strong>score</strong> · <strong>journal</strong> · <strong>save</strong> · <strong>upload</strong></div>
          </div>
        </div>
      </div>
    `);
  }

  function processCommand(rawInput) {
    const trimmed = String(rawInput || "").trim();
    if (!trimmed) return;

    // On mobile, if user submits a command while viewing Map/Story/Journal tab, switch to Adventure view so they see output
    if (window.innerWidth < 1024 && activeMobileNav !== "adventure") {
      switchMobileNav("adventure");
    }

    echoCommand(trimmed);

    if (gameState.commandHistory[gameState.commandHistory.length - 1] !== trimmed) {
      gameState.commandHistory.push(trimmed);
      if (gameState.commandHistory.length > 40) gameState.commandHistory.shift();
    }
    historyCursor = -1;

    const lower = trimmed.toLowerCase();
    const norm = normalizeText(trimmed);
    const loc = getCurrentLocation();

    if (pendingReflectionLocId && ["a", "b", "c", "d", "1", "2", "3"].includes(norm)) {
      submitTerminalQuizAnswer(norm);
      return;
    }

    if (DIRECTION_ALIASES[norm]) {
      movePlayer(DIRECTION_ALIASES[norm]);
      return;
    }

    const [verb, ...restParts] = norm.split(" ");
    const rest = restParts.join(" ").trim();

    if (["go", "walk", "travel", "head", "move", "sail"].includes(verb)) {
      const cleanedDest = rest.replace(/^to\s+/, "");
      if (!cleanedDest) {
        appendHtmlBlock(`<p class="theme-secondary">Specify a direction such as <code class="font-mono theme-accent-text">north</code> or <code class="font-mono theme-accent-text">east</code>.</p>`);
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
      if (window.innerWidth >= 1024) switchSideTab("story");
      return;
    }

    if (verb === "read") {
      if (!rest || ["story", "scripture", "passage", "bible", "gospel"].includes(rest)) {
        printStoryScroll(loc);
      } else {
        const item = findItemMatch(rest, [...getItemsInLocation(loc.id), ...getInventoryItems()]);
        if (item && item.readText) {
          appendHtmlBlock(`
            <div class="theme-quote rounded-r-xl p-4 space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="font-mono reader-sub uppercase theme-accent-text">Reading: ${escapeHtml(item.name)}</span>
                ${item.verse ? `<span class="verse-pill reader-chip font-mono px-2 py-0.5 rounded">${escapeHtml(item.verse)}</span>` : ""}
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
      if (!target) appendHtmlBlock(`<p class="theme-secondary">What would you like to take?</p>`);
      else handleTake(target);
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

    if (["role", "persona", "character"].includes(verb)) {
      if (rest) {
        const matchedRole = getAvailableRoles().find(
          (r) => normalizeText(r.id) === rest || normalizeText(r.name).includes(rest)
        );
        if (matchedRole) {
          selectRole(matchedRole.id);
          return;
        }
      }
      openRoleModal();
      return;
    }

    if (["font", "fontsize", "size"].includes(verb)) {
      const num = parseInt(rest, 10);
      if (Number.isFinite(num)) {
        setReaderFontSize(num);
        printSystemNotice(`Font size set to ${readerFontPt}pt (range: 12pt–36pt).`, "success");
      } else {
        printSystemNotice(`Current font size is ${readerFontPt}pt. Use 'font 12' through 'font 36' or tap A- / A+.`, "accent");
      }
      return;
    }

    if (["talk", "speak", "greet", "hello", "hi", "chat", "listen"].includes(verb)) {
      const targetStr = rest.replace(/^(to|with)\s+/, "").trim();
      const chars = loc.characters || [];
      if (chars.length === 0) {
        appendHtmlBlock(`<p class="theme-secondary">No one is standing nearby right now.</p>`);
        return;
      }
      const ch = targetStr ? findCharacterMatch(targetStr, chars) : chars[0];
      if (!ch) {
        appendHtmlBlock(`<p class="theme-secondary">Present here: <strong>${chars.map((c) => escapeHtml(c.name)).join(", ")}</strong>.</p>`);
      } else {
        printCharacterGreeting(ch);
      }
      return;
    }

    if (verb === "ask" || (verb === "tell" && rest.startsWith("me about "))) {
      if (verb === "tell") {
        handleAskQuestion(null, rest.slice("me about ".length));
        return;
      }
      if (!rest) {
        const chars = loc.characters || [];
        if (chars.length > 0) printCharacterGreeting(chars[0]);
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

      if (matchedChar) handleAskQuestion(matchedChar.id, remainderQuestion);
      else handleAskQuestion(null, rest);
      return;
    }

    if (["who", "what", "why", "how", "when", "where"].includes(verb) || lower.endsWith("?")) {
      handleAskQuestion(null, trimmed);
      return;
    }

    if (["reflect", "quiz", "question", "test"].includes(verb)) {
      showReflectionInTerminal();
      return;
    }

    if (verb === "answer") {
      submitTerminalQuizAnswer(rest);
      return;
    }

    if (["score", "points", "rank", "journal", "notes", "progress"].includes(verb)) {
      if (window.innerWidth >= 1024) switchSideTab("journal");
      appendHtmlBlock(`
        <div class="theme-elevated border rounded-xl p-4 space-y-1">
          <div class="font-mono reader-sub theme-accent-text font-bold">
            ★ Score: ${gameState.score} pts · Rank: ${escapeHtml(getRankForScore(gameState.score))}
          </div>
          <p class="reader-sub theme-secondary">
            Cities Visited: <strong>${gameState.visitedLocations.length}/${activeWorld.locations.length}</strong> ·
            Stories Read: <strong>${gameState.storiesRead.length}/${activeWorld.locations.length}</strong> ·
            Quizzes Passed: <strong>${gameState.reflectionsSolved.length}</strong> ·
            Journal Entries: <strong>${gameState.journal.length}</strong>
          </p>
        </div>
      `);
      return;
    }

    if (verb === "map" || verb === "exits") {
      toggleInlineMap(true);
      if (window.innerWidth >= 1024) switchSideTab("map");
      printSystemNotice("Updated Journey Map opened above—tap any connected city to travel!", "accent");
      return;
    }

    if (verb === "save") {
      saveGameState("Saved Now");
      printSystemNotice("Saved progress & score to localStorage (" + new Date().toLocaleTimeString() + ").", "success");
      return;
    }

    if (["load", "restore"].includes(verb)) {
      gameState = loadOrCreateState(activeWorld);
      printSystemNotice("Restored saved state from localStorage.", "accent");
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

    if (["welcome", "intro", "about", "tutorial"].includes(verb)) {
      openWelcomeModal();
      return;
    }

    if (findCharacterMatch(norm, loc.characters || [])) {
      printCharacterGreeting(findCharacterMatch(norm, loc.characters || []));
      return;
    }
    if (findItemMatch(norm, [...getItemsInLocation(loc.id), ...getInventoryItems()])) {
      handleExamine(norm);
      return;
    }

    appendHtmlBlock(`
      <p class="theme-secondary">
        Try <code class="font-mono theme-accent-text">look</code>,
        <code class="font-mono theme-accent-text">story</code>,
        <code class="font-mono theme-accent-text">talk to ${(loc.characters?.[0]?.name || "Mary")}</code>,
        <code class="font-mono theme-accent-text">quiz</code>, or <code class="font-mono theme-accent-text">help</code>.
      </p>
    `);
  }

  // =========================================================================
  // Interactive SVG Holy Land Travel Map Renderer
  // =========================================================================
  function buildSvgMapMarkup() {
    const locs = activeWorld.locations;
    const xs = locs.map((l) => l.coords.x);
    const ys = locs.map((l) => l.coords.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);

    const padX = 56;
    const padY = 42;
    const stepX = 86;
    const stepY = 66;
    const width = padX * 2 + spanX * stepX;
    const height = padY * 2 + spanY * stepY;

    const toSvg = (loc) => ({
      cx: padX + (loc.coords.x - minX) * stepX,
      cy: padY + (loc.coords.y - minY) * stepY
    });

    const currentLoc = getCurrentLocation();
    const prevLocId = gameState.previousLocation;
    const activeEdgeKey = prevLocId ? makeEdgeKey(prevLocId, currentLoc.id) : null;

    const connectedFromCurrent = new Map();
    Object.entries(currentLoc.exits || {}).forEach(([dir, destId]) => {
      connectedFromCurrent.set(destId, dir);
    });

    // Optional geographic water backdrop if world has Galilee/Jordan coordinates
    let backdropWater = "";
    const seaLoc = locationMap.get("sea-of-galilee");
    const jordanLoc = locationMap.get("jordan-river");
    const jerichoLoc = locationMap.get("jericho");
    if (seaLoc && jordanLoc) {
      const pSea = toSvg(seaLoc);
      const pJordan = toSvg(jordanLoc);
      const pSouth = jerichoLoc ? toSvg(jerichoLoc) : { cx: pJordan.cx, cy: pJordan.cy + stepY };
      backdropWater = `
        <path d="M ${pSea.cx + 12} ${pSea.cy - 24} Q ${pJordan.cx} ${pJordan.cy} ${pSouth.cx} ${pSouth.cy + 28}"
              fill="none" stroke="var(--map-water-stroke)" stroke-width="10" stroke-linecap="round" opacity="0.55" />
        <ellipse cx="${pSea.cx + 6}" cy="${pSea.cy - 4}" rx="24" ry="18"
                 fill="var(--map-water)" stroke="var(--map-water-stroke)" stroke-width="1.5" />
        <ellipse cx="${pSouth.cx}" cy="${pSouth.cy + 34}" rx="16" ry="22"
                 fill="var(--map-water)" stroke="var(--map-water-stroke)" stroke-width="1.5" />
      `;
    }

    // Deduplicate undirected road lines
    const drawnPairs = new Set();
    let edgesSvg = "";
    locs.forEach((loc) => {
      const p1 = toSvg(loc);
      Object.values(loc.exits || {}).forEach((destId) => {
        const dest = locationMap.get(destId);
        if (!dest) return;
        const pairKey = makeEdgeKey(loc.id, dest.id);
        if (drawnPairs.has(pairKey)) return;
        drawnPairs.add(pairKey);

        const p2 = toSvg(dest);
        const isActiveStep = pairKey === activeEdgeKey;
        const isTraveled = gameState.traveledEdges.includes(pairKey);

        if (isActiveStep) {
          edgesSvg += `
            <line x1="${p1.cx}" y1="${p1.cy}" x2="${p2.cx}" y2="${p2.cy}"
                  stroke="var(--accent)" stroke-width="5" opacity="0.28" stroke-linecap="round" />
            <line x1="${p1.cx}" y1="${p1.cy}" x2="${p2.cx}" y2="${p2.cy}"
                  stroke="var(--accent)" stroke-width="3" class="animated-route-line" stroke-linecap="round" />
          `;
        } else if (isTraveled) {
          edgesSvg += `
            <line x1="${p1.cx}" y1="${p1.cy}" x2="${p2.cx}" y2="${p2.cy}"
                  stroke="var(--accent)" stroke-width="2.6" opacity="0.8" stroke-linecap="round" />
          `;
        } else {
          edgesSvg += `
            <line x1="${p1.cx}" y1="${p1.cy}" x2="${p2.cx}" y2="${p2.cy}"
                  stroke="var(--map-road)" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round" />
          `;
        }
      });
    });

    const roleIcon = getActiveRole().icon || "●";
    let nodesSvg = "";
    locs.forEach((loc) => {
      const { cx, cy } = toSvg(loc);
      const isCurrent = loc.id === currentLoc.id;
      const isVisited = gameState.visitedLocations.includes(loc.id);
      const isMastered =
        gameState.storiesRead.includes(loc.id) &&
        (!loc.story?.reflection || gameState.reflectionsSolved.includes(loc.id));
      const exitDir = connectedFromCurrent.get(loc.id);
      const shortName = loc.name.split("—")[0].trim();
      const shortLabel = shortName.length > 15 ? shortName.slice(0, 14) + "…" : shortName;

      const clickAttr = exitDir
        ? `data-run-cmd="${escapeHtml(exitDir)}"`
        : isCurrent
        ? `data-run-cmd="look"`
        : "";
      const cursorClass = exitDir || isCurrent ? "cursor-pointer" : "opacity-75";

      const circleFill = isCurrent
        ? "var(--accent)"
        : isMastered
        ? "var(--success)"
        : isVisited
        ? "var(--bg-elevated)"
        : "var(--bg-panel)";

      const circleStroke = isCurrent || exitDir
        ? "var(--accent)"
        : isMastered
        ? "var(--success)"
        : "var(--border-subtle)";

      const dirPill = exitDir
        ? `<g transform="translate(${cx + 12}, ${cy - 15})">
             <rect x="-10" y="-8" width="20" height="15" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1" />
             <text x="0" y="3" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--accent-text)">${escapeHtml(SHORT_DIR_BADGE[exitDir] || exitDir[0].toUpperCase())}</text>
           </g>`
        : "";

      nodesSvg += `
        <g ${clickAttr} class="${cursorClass}">
          <title>${escapeHtml(loc.name)}${exitDir ? ` (Tap to go ${exitDir.toUpperCase()})` : ""}</title>
          ${
            isCurrent
              ? `<circle cx="${cx}" cy="${cy}" r="18" fill="var(--accent)" class="map-pulse-ring" />`
              : ""
          }
          <circle cx="${cx}" cy="${cy}" r="${isCurrent ? 13 : 10}"
                  fill="${circleFill}" stroke="${circleStroke}" stroke-width="${exitDir || isCurrent ? 2.5 : 1.8}" />
          ${
            isCurrent
              ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12">${escapeHtml(roleIcon)}</text>`
              : isMastered
              ? `<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" font-weight="bold" fill="#052e16">✓</text>`
              : ""
          }
          ${dirPill}
          <text x="${cx}" y="${cy + 25}" text-anchor="middle"
                font-size="10.5" font-family="Inter, sans-serif"
                font-weight="${isCurrent || exitDir ? "700" : "500"}"
                fill="${isCurrent ? "var(--accent-text)" : "var(--text-primary)"}">
            ${escapeHtml(shortLabel)}
          </text>
        </g>
      `;
    });

    return `
      <svg viewBox="0 0 ${width} ${height}" class="w-full h-auto rounded-xl border select-none"
           style="background-color: var(--map-land); border-color: var(--border-subtle);">
        <!-- Compass Indicator -->
        <g transform="translate(${width - 26}, 22)" opacity="0.7">
          <circle cx="0" cy="0" r="12" fill="none" stroke="var(--border-subtle)" stroke-width="1" />
          <text x="0" y="3.5" text-anchor="middle" font-size="9" font-family="JetBrains Mono, monospace" font-weight="bold" fill="var(--accent-text)">N↑</text>
        </g>
        ${backdropWater}
        ${edgesSvg}
        ${nodesSvg}
      </svg>
    `;
  }

  function renderTravelRouteBanner(loc) {
    const shortCurr = loc.name.split("—")[0].trim();
    const prevLoc = gameState.previousLocation ? locationMap.get(gameState.previousLocation) : null;

    if (prevLoc) {
      const shortPrev = prevLoc.name.split("—")[0].trim();
      dom.travelRouteBanner.innerHTML = `
        <span class="theme-muted truncate">${escapeHtml(shortPrev)}</span>
        <span class="theme-accent-text font-bold shrink-0">──🚶──▶</span>
        <span class="font-bold theme-accent-text truncate">${escapeHtml(shortCurr)}</span>
        <span class="verse-pill text-[10px] px-1.5 py-0.2 rounded hidden sm:inline-block shrink-0">${escapeHtml(loc.region || "")}</span>
      `;
    } else {
      dom.travelRouteBanner.innerHTML = `
        <span class="theme-accent-text font-bold">📍 ${escapeHtml(shortCurr)}</span>
        <span class="theme-muted">· ${escapeHtml(loc.region || "Holy Land")} (${gameState.visitedLocations.length}/${activeWorld.locations.length} cities)</span>
      `;
    }
  }

  function toggleInlineMap(forceState) {
    inlineMapOpen = typeof forceState === "boolean" ? forceState : !inlineMapOpen;
    dom.inlineMapDrawer.classList.toggle("hidden", !inlineMapOpen);
    dom.inlineMapToggleLabel.textContent = inlineMapOpen ? "Hide Map" : "Map";
  }

  // =========================================================================
  // Guided City 3-Step Flow Stepper & Mobile-First Action Dock
  // =========================================================================
  function getNextRecommendedExit(loc) {
    const exits = Object.entries(loc.exits || {});
    if (exits.length === 0) return null;
    const unvisited = exits.find(([, destId]) => !gameState.visitedLocations.includes(destId));
    return unvisited || exits[0];
  }

  function renderCityFlowStepper(loc) {
    if (!dom.cityFlowStepper) return;
    const storyDone = gameState.storiesRead.includes(loc.id);
    const hasQuiz = Boolean(loc.story?.reflection);
    const quizDone = !hasQuiz || gameState.reflectionsSolved.includes(loc.id);
    const nextExit = getNextRecommendedExit(loc);
    const nextCityName = nextExit
      ? (locationMap.get(nextExit[1])?.name.split("—")[0].trim() || nextExit[0])
      : "Explore";

    const stepStyle = (done, active) => {
      if (done) {
        return "background-color: rgba(74, 222, 128, 0.14); border: 1px solid var(--success); color: var(--success);";
      }
      if (active) {
        return "background-color: var(--crimson-soft); border: 1px solid var(--border-accent); color: var(--accent-text);";
      }
      return "background-color: var(--bg-elevated); border: 1px solid var(--border-subtle); color: var(--text-muted);";
    };

    const step1Active = !storyDone;
    const step2Active = storyDone && !quizDone;
    const step3Active = storyDone && quizDone;

    dom.cityFlowStepper.innerHTML = `
      <button type="button" data-run-cmd="story"
              class="flow-step-pill rounded-xl px-2 py-1.5 font-mono text-[11px] font-semibold truncate text-center min-h-[34px]"
              style="${stepStyle(storyDone, step1Active)}">
        ${storyDone ? "✓ 1. Story" : "1. Read Story"}
      </button>
      <button type="button" ${hasQuiz ? 'data-action="open-city-quiz"' : 'data-run-cmd="look"'}
              class="flow-step-pill rounded-xl px-2 py-1.5 font-mono text-[11px] font-semibold truncate text-center min-h-[34px]"
              style="${stepStyle(quizDone, step2Active)}">
        ${quizDone ? "✓ 2. Quiz" : "2. Story Quiz"}
      </button>
      <button type="button" ${nextExit ? `data-run-cmd="${escapeHtml(nextExit[0])}"` : 'data-run-cmd="map"'}
              class="flow-step-pill rounded-xl px-2 py-1.5 font-mono text-[11px] font-semibold truncate text-center min-h-[34px]"
              style="${stepStyle(false, step3Active)}">
        ${nextExit ? `3. Go ${escapeHtml(nextCityName)} →` : "3. Explore Map"}
      </button>
    `;
  }

  function renderQuickActions(loc) {
    const chars = loc.characters || [];
    const activeChar = activeDialogueCharId ? chars.find((c) => c.id === activeDialogueCharId) : null;
    const storyDone = gameState.storiesRead.includes(loc.id);
    const hasQuiz = Boolean(loc.story?.reflection);
    const quizDone = !hasQuiz || gameState.reflectionsSolved.includes(loc.id);
    const nextExit = getNextRecommendedExit(loc);

    // 1. Primary Smart Next-Step CTA (Always 1 big clear thumb button!)
    if (dom.primaryFlowCta) {
      if (activeChar) {
        dom.primaryFlowCta.innerHTML = `
          <button type="button" data-action="exit-dialogue-deck"
                  class="quick-chip w-full py-2.5 px-3.5 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-between gap-2 min-h-[44px]">
            <span class="truncate">💬 Asking ${escapeHtml(activeChar.name)}</span>
            <span class="theme-accent-text shrink-0">← City Buttons</span>
          </button>
        `;
      } else if (!storyDone) {
        dom.primaryFlowCta.innerHTML = `
          <button type="button" data-run-cmd="story"
                  class="cta-primary w-full py-2.5 px-4 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-center gap-2 min-h-[44px]">
            <span>📖</span>
            <span>Read ${escapeHtml(loc.name.split("—")[0].trim())} Story (+50 pts)</span>
          </button>
        `;
      } else if (hasQuiz && !quizDone) {
        dom.primaryFlowCta.innerHTML = `
          <button type="button" data-action="open-city-quiz"
                  class="cta-primary w-full py-2.5 px-4 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-center gap-2 min-h-[44px]">
            <span>✦</span>
            <span>Take Story Quiz (+75 pts)</span>
          </button>
        `;
      } else if (nextExit) {
        const [dir, destId] = nextExit;
        const destLoc = locationMap.get(destId);
        const shortDest = destLoc ? destLoc.name.split("—")[0].trim() : dir;
        const isUnvisited = !gameState.visitedLocations.includes(destId);
        const arrow = DIRECTION_ARROWS[dir] || "→";
        dom.primaryFlowCta.innerHTML = `
          <button type="button" data-run-cmd="${escapeHtml(dir)}"
                  class="cta-primary w-full py-2.5 px-4 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-center gap-2 min-h-[44px]">
            <span>${arrow}</span>
            <span>Travel ${escapeHtml(dir.toUpperCase())} to ${escapeHtml(shortDest)}${isUnvisited ? " ★ (+25)" : ""}</span>
          </button>
        `;
      } else {
        dom.primaryFlowCta.innerHTML = `
          <button type="button" data-run-cmd="look"
                  class="cta-primary w-full py-2.5 px-4 rounded-xl font-mono text-xs sm:text-sm font-bold flex items-center justify-center gap-2 min-h-[44px]">
            <span>✦</span>
            <span>Inspect ${escapeHtml(loc.name.split("—")[0].trim())}</span>
          </button>
        `;
      }
    }

    // 2. Contextual Touch Buttons Grid / Strip
    if (activeChar && (activeChar.qa || []).length > 0) {
      dom.quickActions.innerHTML = (activeChar.qa || [])
        .map((q) => {
          const asked = gameState.scoredEvents.includes(
            `qa:${gameState.currentLocation}:${activeChar.id}:${q.topic}`
          );
          const cmd = `ask ${activeChar.name} about ${q.topic}`;
          const label = q.sampleQuestion || `Ask about ${q.topic}`;
          return `
            <button type="button" data-run-cmd="${escapeHtml(cmd)}"
                    class="${asked ? "quick-chip opacity-80" : "verse-pill"} text-left text-xs font-mono px-3 py-2 rounded-xl min-h-[42px] flex-1 min-w-[200px]">
              ${asked ? "✓" : "?"} ${escapeHtml(label)}${asked ? "" : " (+15)"}
            </button>
          `;
        })
        .join("");
      return;
    }

    const buttons = [];

    // Roads out (with clear arrows and unvisited star)
    Object.entries(loc.exits || {}).forEach(([dir, destId]) => {
      const dest = locationMap.get(destId);
      const shortDest = dest ? dest.name.split("—")[0].trim() : dir;
      const isNew = !gameState.visitedLocations.includes(destId);
      const arrow = DIRECTION_ARROWS[dir] || "→";
      buttons.push({
        label: `${arrow} ${shortDest}${isNew ? " ★" : ""}`,
        cmd: dir,
        kind: "travel"
      });
    });

    // People to talk to
    chars.forEach((ch) => {
      const shortChar = ch.name.split("(")[0].trim();
      buttons.push({
        label: `💬 ${shortChar}`,
        cmd: `talk to ${ch.name}`,
        kind: "person"
      });
    });

    // Portable items
    getItemsInLocation(loc.id)
      .filter((it) => it.portable)
      .forEach((it) => {
        buttons.push({
          label: `🎁 Take ${it.name}`,
          cmd: `take ${it.name}`,
          kind: "item"
        });
      });

    // Ensure Story / Quiz quick buttons remain reachable even when already done
    if (storyDone && hasQuiz && !quizDone) {
      buttons.push({ label: "📖 Re-read Story", cmd: "story", kind: "meta" });
    } else if (!storyDone && hasQuiz && !quizDone) {
      buttons.push({ label: "✦ Story Quiz (+75)", cmd: "quiz", kind: "meta" });
    }

    dom.quickActions.innerHTML = buttons
      .map((b) => {
        const extraClass = b.kind === "travel" ? "crimson-pill font-semibold" : "quick-chip";
        return `<button type="button" data-run-cmd="${escapeHtml(b.cmd)}" class="${extraClass} text-xs font-mono px-3 py-2 rounded-xl whitespace-nowrap min-h-[40px] flex-grow sm:flex-grow-0">${escapeHtml(b.label)}</button>`;
      })
      .join("");
  }

  function renderSceneEntities(loc) {
    const chars = loc.characters || [];
    dom.sceneCharacters.innerHTML =
      chars.length > 0
        ? chars
            .map(
              (c) =>
                `<button type="button" data-run-cmd="talk to ${escapeHtml(c.name)}" class="quick-chip text-xs font-mono px-2.5 py-1.5 rounded-lg">💬 ${escapeHtml(c.name)}</button>`
            )
            .join("")
        : `<span class="text-xs theme-muted">None</span>`;

    const items = getItemsInLocation(loc.id);
    dom.sceneItems.innerHTML =
      items.length > 0
        ? items
            .map(
              (it) =>
                `<button type="button" data-run-cmd="examine ${escapeHtml(it.name)}" class="quick-chip text-xs font-mono px-2.5 py-1.5 rounded-lg">${escapeHtml(it.name)}${it.portable ? " (+10)" : ""}</button>`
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
    if (dom.storyPanelArt) {
      dom.storyPanelArt.innerHTML = buildSacredArtCardHtml(getArtForLocation(loc), true);
    }
    dom.storyBookBadges.innerHTML = (story.books || [])
      .map((b) => `<span class="verse-pill text-xs font-mono px-2 py-0.5 rounded-full">${escapeHtml(b)}</span>`)
      .join("");
    dom.storyPanelTitle.textContent = story.title;
    dom.storyPanelVerses.textContent = story.verses;
    dom.storyPanelParaphrase.innerHTML = `<p>${escapeHtml(story.paraphrase)}</p>`;
    dom.storyPanelLesson.textContent = story.keyLesson;

    const alreadyRead = gameState.storiesRead.includes(loc.id);
    dom.btnMarkStoryRead.textContent = alreadyRead ? "✓ Story Read (Print Again)" : "📜 Read Story (+50 pts)";

    if (!story.reflection) {
      dom.reflectionCard.classList.add("hidden");
      dom.btnOpenStoryQuiz.classList.add("hidden");
      return;
    }
    dom.reflectionCard.classList.remove("hidden");
    dom.btnOpenStoryQuiz.classList.remove("hidden");

    const ref = story.reflection;
    const isSolved = gameState.reflectionsSolved.includes(loc.id);
    dom.btnOpenStoryQuiz.textContent = isSolved ? "✓ Quiz Passed" : "✦ Popup Quiz (+75 pts)";
    dom.reflectionStatusBadge.textContent = isSolved ? "✓ Passed" : "+75 pts";
    dom.reflectionQuestion.textContent = ref.question;

    const letters = ["A", "B", "C", "D"];
    dom.reflectionChoices.innerHTML = ref.choices
      .map((c, idx) => {
        const highlight =
          isSolved && idx === ref.correctIndex
            ? "border-color: var(--success); background-color: rgba(52, 211, 153, 0.14);"
            : lastChosenIdx === idx && lastCorrect === false
            ? "border-color: #f59e0b;"
            : "";
        return `
          <button type="button" data-side-reflect="${idx}"
                  class="quick-chip w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm flex items-start gap-2 min-h-[42px]"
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
      dom.reflectionFeedback.textContent = "Not quite — review the passage above and try another option!";
    } else {
      dom.reflectionFeedback.className = "hidden";
    }
  }

  function renderJournalPanel() {
    const filterVal = dom.journalFilter.value || "all";
    dom.journalCountBadge.textContent = String(gameState.journal.length);
    if (dom.mobileJournalBadge) {
      dom.mobileJournalBadge.textContent = String(gameState.journal.length);
    }

    const filtered = gameState.journal.filter((entry) => {
      if (filterVal === "all") return true;
      return (
        (entry.books || []).some((b) => b.toLowerCase() === filterVal.toLowerCase()) ||
        String(entry.verse || "").toLowerCase().includes(filterVal.toLowerCase())
      );
    });

    if (filtered.length === 0) {
      dom.journalEntries.innerHTML = `
        <div class="theme-elevated border rounded-xl p-4 text-center text-xs font-sans theme-muted">
          No entries match yet. Read stories and ask questions across Matthew, Mark, Luke, and John!
        </div>
      `;
      return;
    }

    dom.journalEntries.innerHTML = filtered
      .map(
        (j) => `
          <div class="theme-elevated border rounded-xl p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2 font-sans">
              <span class="text-[11px] font-mono theme-muted">${escapeHtml(j.locationName.split("—")[0].trim())} · ${escapeHtml(j.speaker)}</span>
              <span class="verse-pill text-[11px] font-mono px-2 py-0.5 rounded-full">${escapeHtml(j.verse)}</span>
            </div>
            <h4 class="reader-title font-bold theme-accent-text">${escapeHtml(j.title)}</h4>
            <p class="reader-sub theme-secondary">${escapeHtml(j.summary)}</p>
            ${
              j.lesson
                ? `<div class="reader-sub pt-1 border-t" style="border-color: var(--border-subtle);">
                     <strong class="font-mono uppercase theme-accent-text">Lesson:</strong> ${escapeHtml(j.lesson)}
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
    const role = getActiveRole();

    dom.worldTitle.textContent = activeWorld.title;
    dom.worldSubtitle.textContent = activeWorld.subtitle || "Matthew · Mark · Luke · John";
    dom.customWorldBadge.classList.toggle("hidden", worldMode !== "custom");

    dom.activeRoleIcon.textContent = role.icon || "👣";
    dom.activeRoleName.textContent = role.name.replace(/^(Devoted|Curious|Questioning|Humble)\s+/, "");

    dom.statusLocation.textContent = loc.name.split("—")[0].trim().toUpperCase();
    dom.statusStories.textContent = `${gameState.storiesRead.length}/${totalLocs}`;
    dom.statusLessons.textContent = String(gameState.journal.length);
    dom.statusMoves.textContent = String(gameState.moves);
    dom.statusScore.textContent = String(gameState.score);
    dom.statScoreCard.textContent = String(gameState.score);
    dom.playerRankLabel.textContent = getRankForScore(gameState.score);

    const visitedCount = gameState.visitedLocations.length;
    const storiesCount = gameState.storiesRead.length;
    const reflCount = gameState.reflectionsSolved.length;
    if (dom.mobileMapBadge) {
      dom.mobileMapBadge.textContent = `${visitedCount}/${totalLocs}`;
    }

    const denom = totalLocs * 2 + (totalReflections || 0);
    const pct = denom > 0 ? Math.min(100, Math.round(((visitedCount + storiesCount + reflCount) / denom) * 100)) : 0;

    dom.progressPercent.textContent = `${pct}%`;
    dom.progressBar.style.width = `${Math.max(6, pct)}%`;
    dom.statVisited.textContent = `${visitedCount}/${totalLocs}`;
    dom.statStories.textContent = `${storiesCount}/${totalLocs}`;
    dom.statReflections.textContent = `${reflCount}/${totalReflections}`;
    dom.currentRegionBadge.textContent = loc.region || "Holy Land";

    renderTravelRouteBanner(loc);
    renderCityFlowStepper(loc);
    const svgMapHtml = buildSvgMapMarkup();
    dom.worldMapGrid.innerHTML = svgMapHtml;
    dom.inlineSvgMap.innerHTML = svgMapHtml;

    renderQuickActions(loc);
    renderSceneEntities(loc);
    renderStoryPanel(loc, lastReflectIdx, lastReflectCorrect);
    renderJournalPanel();
  }

  // =========================================================================
  // Navigation Tabs, Themes & World JSON Modal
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

  function switchMobileNav(navTarget) {
    activeMobileNav = navTarget;
    const isAdventure = navTarget === "adventure";
    dom.adventurePane.classList.toggle("hidden", !isAdventure);
    dom.companionPane.classList.toggle("hidden", isAdventure);
    dom.companionPane.classList.toggle("flex", !isAdventure);

    if (!isAdventure) {
      switchSideTab(navTarget);
    }

    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
      const selected = btn.getAttribute("data-mobile-nav") === navTarget;
      btn.setAttribute("data-active", selected ? "true" : "false");
      btn.style.color = selected ? "var(--accent-text)" : "var(--text-muted)";
      btn.style.backgroundColor = selected ? "var(--accent-soft)" : "transparent";
    });
  }

  function toggleMobileKeyboard(forceState) {
    mobileKeyboardOpen = typeof forceState === "boolean" ? forceState : !mobileKeyboardOpen;
    if (window.innerWidth < 1024) {
      dom.commandForm.classList.toggle("hidden", !mobileKeyboardOpen);
      if (dom.btnToggleKeyboard) {
        dom.btnToggleKeyboard.setAttribute("aria-expanded", mobileKeyboardOpen ? "true" : "false");
        dom.btnToggleKeyboard.style.borderColor = mobileKeyboardOpen ? "var(--accent)" : "";
        dom.btnToggleKeyboard.style.color = mobileKeyboardOpen ? "var(--accent-text)" : "";
      }
      if (mobileKeyboardOpen) {
        dom.commandInput.focus();
      }
    }
  }

  function renderGalleryModal(artId) {
    const art = SACRED_GALLERY.find((a) => a.id === artId) || SACRED_GALLERY[0];
    activeGalleryArtId = art.id;

    if (dom.galleryFeaturedImg) {
      dom.galleryFeaturedImg.src = art.src;
      dom.galleryFeaturedImg.alt = art.title;
    }
    if (dom.galleryFeaturedTitle) dom.galleryFeaturedTitle.textContent = art.title;
    if (dom.galleryFeaturedVerse) dom.galleryFeaturedVerse.textContent = art.verse;
    if (dom.galleryFeaturedCaption) dom.galleryFeaturedCaption.textContent = art.caption;

    if (dom.galleryThumbs) {
      dom.galleryThumbs.innerHTML = SACRED_GALLERY.map((item) => {
        const active = item.id === art.id;
        return `
          <button type="button" data-select-gallery="${escapeHtml(item.id)}"
                  class="rounded-xl overflow-hidden text-left transition active:scale-95 ${active ? "ring-2 ring-amber-400" : "opacity-80 hover:opacity-100"}"
                  style="border: 1.5px solid ${active ? "var(--accent)" : "var(--border-subtle)"}; background-color: var(--bg-elevated);">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" class="w-full h-16 sm:h-20 object-cover block" />
            <div class="p-1.5">
              <div class="text-[11px] font-mono font-bold truncate ${active ? "theme-accent-text" : ""}">${escapeHtml(item.shortTitle)}</div>
              <div class="text-[10px] font-mono theme-muted truncate">${escapeHtml(item.verse)}</div>
            </div>
          </button>
        `;
      }).join("");
    }
  }

  function openGalleryModal(artId) {
    const loc = getCurrentLocation();
    const defaultId = artId || (loc ? getArtForLocation(loc).id : "nativity");
    renderGalleryModal(defaultId);
    dom.galleryModal.classList.remove("hidden");
    dom.galleryModal.classList.add("flex");
  }

  function closeGalleryModal() {
    dom.galleryModal.classList.add("hidden");
    dom.galleryModal.classList.remove("flex");
  }

  function hasSeenWelcome() {
    try {
      return localStorage.getItem(STORAGE_KEYS.WELCOME_SEEN) === "1";
    } catch (_) {
      return false;
    }
  }

  function markWelcomeSeen() {
    try {
      localStorage.setItem(STORAGE_KEYS.WELCOME_SEEN, "1");
    } catch (_) {}
  }

  function openWelcomeModal() {
    if (!dom.welcomeModal) return;
    dom.welcomeModal.classList.remove("hidden");
    dom.welcomeModal.classList.add("flex");
  }

  function closeWelcomeModal(proceedToRolePicker = false) {
    markWelcomeSeen();
    if (dom.welcomeModal) {
      dom.welcomeModal.classList.add("hidden");
      dom.welcomeModal.classList.remove("flex");
    }
    if (proceedToRolePicker && gameState && !gameState.roleConfirmed) {
      openRoleModal();
    } else if (window.innerWidth >= 1024) {
      dom.commandInput.focus();
    }
  }

  function openMobileMenu() {
    if (!dom.mobileMenuModal) return;
    syncThemePickerButtons(document.documentElement.getAttribute("data-theme") || "nativity");
    dom.mobileMenuModal.classList.remove("hidden");
    dom.mobileMenuModal.classList.add("flex");
  }

  function closeMobileMenu() {
    if (!dom.mobileMenuModal) return;
    dom.mobileMenuModal.classList.add("hidden");
    dom.mobileMenuModal.classList.remove("flex");
  }

  function syncThemePickerButtons(activeTheme) {
    document.querySelectorAll(".theme-pick-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-pick-theme") === activeTheme;
      btn.style.borderColor = isMatch ? "var(--accent)" : "var(--border-subtle)";
      btn.style.backgroundColor = isMatch ? "var(--accent-soft)" : "var(--bg-elevated)";
      btn.style.color = isMatch ? "var(--accent-text)" : "var(--text-primary)";
    });
  }

  function applyTheme(theme) {
    // Gracefully migrate older theme names to the new Christian Christmas palettes
    const legacyMap = { lantern: "nativity", parchment: "bethlehem", "zork-crt": "midnight" };
    const mapped = legacyMap[theme] || theme;
    const validTheme = THEMES.includes(mapped) ? mapped : "nativity";
    document.documentElement.setAttribute("data-theme", validTheme);
    if (dom.themeLabel) dom.themeLabel.textContent = THEME_LABELS[validTheme];
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && THEME_META_COLORS[validTheme]) {
      metaTheme.setAttribute("content", THEME_META_COLORS[validTheme]);
    }
    syncThemePickerButtons(validTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, validTheme);
    } catch (_) {}
    if (activeWorld && gameState) updateUI();
  }

  function cycleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "nativity";
    const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    applyTheme(next);
  }

  function switchModalTab(tabName) {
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
    if (window.innerWidth >= 1024) dom.commandInput.focus();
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

    // On first visit, show the Welcome Banner Popup first (which flows into Role selection).
    // On subsequent fresh worlds, prompt role selection directly.
    if (!hasSeenWelcome()) {
      openWelcomeModal();
    } else if (!gameState.roleConfirmed && !gameState._resumedFromStorage) {
      openRoleModal();
    }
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

    // Mark role confirmed when programmatically/custom loading so automated tests or editors start smoothly
    activateWorld(
      parsed,
      "custom",
      `Loaded custom world "${parsed.title}" (${parsed.locations.length} locations) into localStorage.`
    );
    showUploadFeedback(`✓ Loaded "${parsed.title}" (${parsed.locations.length} locations)!`, false);
    setTimeout(() => closeWorldModal(), 500);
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
    const ok = window.confirm(`Reset saved progress and score for "${activeWorld.title}"?`);
    if (!ok) return;
    try {
      localStorage.removeItem(getSaveKey(activeWorld.worldId));
    } catch (_) {}
    gameState = createFreshState(activeWorld);
    pendingReflectionLocId = null;
    dom.terminalOutput.innerHTML = "";
    printWelcomeBanner(false);
    printSystemNotice("Progress reset — choose your role to begin anew!", "accent");
    printLocationRoom(getCurrentLocation());
    saveGameState("Reset");
    updateUI();
    openRoleModal();
  }

  // =========================================================================
  // Autocomplete & Event Listeners
  // =========================================================================
  function handleTabAutocomplete() {
    const val = dom.commandInput.value;
    if (!val.trim()) return;
    const loc = getCurrentLocation();

    const candidates = [
      "look",
      "story",
      "quiz",
      "role",
      "score",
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
      ...getItemsInLocation(loc.id).map((it) => `examine ${it.name.toLowerCase()}`)
    ];

    const lower = val.toLowerCase();
    const match = candidates.find((c) => c.startsWith(lower) && c !== lower);
    if (match) dom.commandInput.value = match;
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

    // Font size 12pt - 36pt buttons
    dom.btnFontDecrease.addEventListener("click", () => setReaderFontSize(readerFontPt - FONT_CONFIG.STEP));
    dom.btnFontIncrease.addEventListener("click", () => setReaderFontSize(readerFontPt + FONT_CONFIG.STEP));
    dom.btnFontReset.addEventListener("click", () => setReaderFontSize(FONT_CONFIG.DEFAULT));

    // Inline map drawer toggle & mobile keyboard toggle
    dom.btnToggleInlineMap.addEventListener("click", () => toggleInlineMap());
    dom.btnToggleKeyboard?.addEventListener("click", () => toggleMobileKeyboard());

    // Delegated clicks for commands, role selection, sacred art, and quizzes
    document.addEventListener("click", (e) => {
      const artBtn = e.target.closest("[data-open-art]");
      if (artBtn) {
        openGalleryModal(artBtn.getAttribute("data-open-art"));
        return;
      }

      const galleryThumb = e.target.closest("[data-select-gallery]");
      if (galleryThumb) {
        renderGalleryModal(galleryThumb.getAttribute("data-select-gallery"));
        return;
      }

      const themePickBtn = e.target.closest("[data-pick-theme]");
      if (themePickBtn) {
        applyTheme(themePickBtn.getAttribute("data-pick-theme"));
        return;
      }

      const cmdBtn = e.target.closest("[data-run-cmd]");
      if (cmdBtn) {
        const cmd = cmdBtn.getAttribute("data-run-cmd");
        if (cmd) processCommand(cmd);
        return;
      }

      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const act = actionBtn.getAttribute("data-action");
        if (act === "open-role-modal") openRoleModal();
        else if (act === "open-city-quiz") openQuizModalForLocation(getCurrentLocation());
        else if (act === "open-gallery") openGalleryModal();
        else if (act === "exit-dialogue-deck") {
          activeDialogueCharId = null;
          renderQuickActions(getCurrentLocation());
        }
        return;
      }

      const roleBtn = e.target.closest("[data-select-role]");
      if (roleBtn) {
        selectRole(roleBtn.getAttribute("data-select-role"));
        return;
      }

      const modalQuizBtn = e.target.closest("[data-quiz-modal-idx]");
      if (modalQuizBtn && activeQuizModalLocId) {
        const qLoc = locationMap.get(activeQuizModalLocId);
        const idx = Number(modalQuizBtn.getAttribute("data-quiz-modal-idx"));
        if (qLoc) evaluateQuizChoice(qLoc, idx, "modal");
        return;
      }

      const sideReflectBtn = e.target.closest("[data-side-reflect]");
      if (sideReflectBtn) {
        const idx = Number(sideReflectBtn.getAttribute("data-side-reflect"));
        evaluateQuizChoice(getCurrentLocation(), idx, "side");
      }
    });

    // Desktop side tabs & Mobile bottom nav
    document.querySelectorAll(".side-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchSideTab(btn.getAttribute("data-side-tab")));
    });

    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchMobileNav(btn.getAttribute("data-mobile-nav")));
    });

    dom.btnMarkStoryRead.addEventListener("click", () => {
      printStoryScroll(getCurrentLocation());
    });
    dom.btnOpenStoryQuiz.addEventListener("click", () => {
      openQuizModalForLocation(getCurrentLocation());
    });
    dom.journalFilter.addEventListener("change", renderJournalPanel);

    // Header, Sacred Gallery & Mobile Menu buttons
    document.getElementById("btn-score-badge").addEventListener("click", () => processCommand("score"));
    document.getElementById("btn-open-role-modal").addEventListener("click", openRoleModal);
    document.getElementById("btn-close-role-modal").addEventListener("click", closeRoleModal);
    document.getElementById("btn-open-gallery")?.addEventListener("click", () => openGalleryModal());
    document.getElementById("btn-open-gallery-crest")?.addEventListener("click", () => openGalleryModal());
    document.getElementById("btn-close-gallery-modal")?.addEventListener("click", closeGalleryModal);

    document.getElementById("btn-open-mobile-menu")?.addEventListener("click", openMobileMenu);
    document.getElementById("btn-close-mobile-menu")?.addEventListener("click", closeMobileMenu);
    document.getElementById("btn-mobile-font-dec")?.addEventListener("click", () => setReaderFontSize(readerFontPt - FONT_CONFIG.STEP));
    document.getElementById("btn-mobile-font-inc")?.addEventListener("click", () => setReaderFontSize(readerFontPt + FONT_CONFIG.STEP));
    document.getElementById("btn-mobile-font-reset")?.addEventListener("click", () => setReaderFontSize(FONT_CONFIG.DEFAULT));
    document.getElementById("btn-menu-gallery")?.addEventListener("click", () => { closeMobileMenu(); openGalleryModal(); });
    document.getElementById("btn-menu-role")?.addEventListener("click", () => { closeMobileMenu(); openRoleModal(); });
    document.getElementById("btn-menu-world")?.addEventListener("click", () => { closeMobileMenu(); openWorldModal("upload"); });
    document.getElementById("btn-menu-help")?.addEventListener("click", () => { closeMobileMenu(); processCommand("help"); });
    document.getElementById("btn-menu-welcome")?.addEventListener("click", () => { closeMobileMenu(); openWelcomeModal(); });
    document.getElementById("btn-menu-reset")?.addEventListener("click", () => { closeMobileMenu(); confirmAndResetWorld(); });

    // First-Time Welcome Banner Popup buttons
    document.getElementById("btn-welcome-begin")?.addEventListener("click", () => closeWelcomeModal(true));
    document.getElementById("btn-welcome-skip")?.addEventListener("click", () => closeWelcomeModal(false));
    document.getElementById("btn-close-welcome-modal")?.addEventListener("click", () => closeWelcomeModal(false));

    dom.btnQuizLater.addEventListener("click", closeQuizModal);
    dom.btnQuizContinue.addEventListener("click", closeQuizModal);

    document.getElementById("btn-theme").addEventListener("click", cycleTheme);
    document.getElementById("btn-mobile-theme")?.addEventListener("click", cycleTheme);
    document.getElementById("btn-help").addEventListener("click", () => processCommand("help"));
    document.getElementById("btn-reset").addEventListener("click", confirmAndResetWorld);
    document.getElementById("btn-mobile-reset")?.addEventListener("click", confirmAndResetWorld);
    document.getElementById("btn-open-world-modal").addEventListener("click", () => openWorldModal("upload"));
    document.getElementById("btn-close-world-modal").addEventListener("click", closeWorldModal);

    document.querySelectorAll(".modal-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchModalTab(btn.getAttribute("data-modal-tab")));
    });

    [dom.worldModal, dom.roleModal, dom.quizModal, dom.galleryModal, dom.mobileMenuModal].filter(Boolean).forEach((modalEl) => {
      modalEl.addEventListener("click", (e) => {
        if (e.target === modalEl) {
          modalEl.classList.add("hidden");
          modalEl.classList.remove("flex");
        }
      });
    });

    if (dom.welcomeModal) {
      dom.welcomeModal.addEventListener("click", (e) => {
        if (e.target === dom.welcomeModal) closeWelcomeModal(false);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeWorldModal();
        closeRoleModal();
        closeQuizModal();
        closeGalleryModal();
        closeMobileMenu();
        if (dom.welcomeModal && !dom.welcomeModal.classList.contains("hidden")) {
          closeWelcomeModal(false);
        }
      }
    });

    // Responsive resize: ensure desktop layout restores cleanly if resized from mobile
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) {
        dom.adventurePane.classList.remove("hidden");
        dom.companionPane.classList.remove("hidden");
        dom.commandForm.classList.remove("hidden");
      } else {
        dom.commandForm.classList.toggle("hidden", !mobileKeyboardOpen);
        switchMobileNav(activeMobileNav);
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

    // Preset Worlds & JSON Downloads
    document.getElementById("btn-load-default-world").addEventListener("click", () => {
      activateWorld(window.DEFAULT_WORLD_DATA, "default", "Loaded 14-city Four Gospels & Nativity Adventure.");
      closeWorldModal();
    });
    document.getElementById("btn-download-default-world").addEventListener("click", () => {
      downloadJsonObject(window.DEFAULT_WORLD_DATA, "four-gospels-world.json");
    });

    document.getElementById("btn-load-markluke-world").addEventListener("click", () => {
      activateWorld(window.MARK_LUKE_WORLD_DATA, "markluke", "Loaded classic 10-city Mark & Luke Adventure.");
      closeWorldModal();
    });
    document.getElementById("btn-download-markluke-world").addEventListener("click", () => {
      downloadJsonObject(window.MARK_LUKE_WORLD_DATA, "mark-luke-world.json");
    });

    document.getElementById("btn-load-mini-world").addEventListener("click", () => {
      activateWorld(window.SAMPLE_MINI_WORLD_DATA, "mini", "Loaded sample 3-city Shores of Faith world.");
      closeWorldModal();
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
      showUploadFeedback("Reloaded active world JSON into editor.", false);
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

    // Restore font size (12pt - 36pt)
    let savedPt = FONT_CONFIG.DEFAULT;
    try {
      const rawPt = localStorage.getItem(STORAGE_KEYS.FONT_PT);
      if (rawPt) savedPt = parseInt(rawPt, 10);
    } catch (_) {}
    setReaderFontSize(savedPt);

    // Restore theme (defaulting to Sacred Christian Christmas Nativity palette)
    let savedTheme = "nativity";
    try {
      savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "nativity";
    } catch (_) {}
    applyTheme(savedTheme);

    // Restore world mode
    let initialWorld = window.DEFAULT_WORLD_DATA;
    let initialMode = "default";
    try {
      const savedMode = localStorage.getItem(STORAGE_KEYS.WORLD_MODE);
      if (savedMode === "markluke" && window.MARK_LUKE_WORLD_DATA) {
        initialWorld = window.MARK_LUKE_WORLD_DATA;
        initialMode = "markluke";
      } else if (savedMode === "mini" && window.SAMPLE_MINI_WORLD_DATA) {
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
    if (window.innerWidth < 1024) {
      switchMobileNav("adventure");
    }
    activateWorld(initialWorld, initialMode);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
