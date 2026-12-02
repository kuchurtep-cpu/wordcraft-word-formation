/* ═══════════════════════════════════════════════════════════════
   WordCraft — Word Formation Lab
   Чистый JavaScript (ES2020), без зависимостей.
   ═══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ────────────────────────────── ДАННЫЕ ────────────────────────────── */

  const NOUNS = [
    { base: "achieve", word: "achievement", ru: "достижение", note: "" },
    { base: "agree", word: "agreement", ru: "соглашение", note: "" },
    { base: "announce", word: "announcement", ru: "объявление", note: "" },
    { base: "argue", word: "argument", ru: "спор; аргумент", note: "В слове argument выпадает «e»: argue → argument." },
    { base: "arrange", word: "arrangement", ru: "договорённость", note: "" },
    { base: "develop", word: "development", ru: "развитие", note: "" },
    { base: "encourage", word: "encouragement", ru: "поддержка, поощрение", note: "" },
    { base: "equip", word: "equipment", ru: "оборудование", note: "Equipment — неисчисляемое: без -s." },
    { base: "excite", word: "excitement", ru: "волнение, восторг", note: "" },
    { base: "govern", word: "government", ru: "правительство", note: "" },
    { base: "improve", word: "improvement", ru: "улучшение", note: "" },
    { base: "require", word: "requirement", ru: "требование", note: "" },
    { base: "amaze", word: "amazement", ru: "изумление", note: "" },
    { base: "amuse", word: "amusement", ru: "развлечение", note: "" },
    { base: "disappoint", word: "disappointment", ru: "разочарование", note: "" }
  ];

  const ADJADV = [
    { base: "science", adj: "scientific", adv: "scientifically", ru: "наука" },
    { base: "hero", adj: "heroic", adv: "heroically", ru: "герой" },
    { base: "poet", adj: "poetic", adv: "poetically", ru: "поэт" },
    { base: "drama", adj: "dramatic", adv: "dramatically", ru: "драма" },
    { base: "icon", adj: "iconic", adv: "iconically", ru: "икона, символ" },
    { base: "energy", adj: "energetic", adv: "energetically", ru: "энергия" },
    { base: "economy", adj: "economic", adv: "economically", ru: "экономика" },
    { base: "practice", adj: "practical", adv: "practically", ru: "практика" },
    { base: "type", adj: "typical", adv: "typically", ru: "тип" },
    { base: "enthusiasm", adj: "enthusiastic", adv: "enthusiastically", ru: "энтузиазм" }
  ];

  const VERBS = [
    { base: "able", word: "enable", ru: "способный" },
    { base: "rich", word: "enrich", ru: "богатый" },
    { base: "large", word: "enlarge", ru: "большой" },
    { base: "danger", word: "endanger", ru: "опасность" },
    { base: "sure", word: "ensure", ru: "уверенный" },
    { base: "courage", word: "encourage", ru: "смелость" },
    { base: "circle", word: "encircle", ru: "круг" },
    { base: "power", word: "empower", ru: "сила, власть", note: "empower = em- + power." },
    { base: "bright", word: "brighten", ru: "яркий" },
    { base: "broad", word: "broaden", ru: "широкий" },
    { base: "dark", word: "darken", ru: "тёмный" },
    { base: "deep", word: "deepen", ru: "глубокий" },
    { base: "less", word: "lessen", ru: "меньше" },
    { base: "light", word: "lighten", ru: "светлый" },
    { base: "short", word: "shorten", ru: "короткий" },
    { base: "strong", word: "strengthen", ru: "сильный", note: "strengthen = strength + en." },
    { base: "wide", word: "widen", ru: "широкий" },
    { base: "worse", word: "worsen", ru: "хуже" }
  ];

  /* 23 экзаменационных предложения, 58 пропусков */
  const SENTENCES = [
    {
      id: 1,
      text: "Several {{0}} have introduced new safety {{1}}. The news was {{2}} unnoticed by the public.",
      blanks: [
        { cue: "GOVERN", answers: ["governments"], hint: "После «Several» нужно множественное число: government → governments." },
        { cue: "REQUIRE", answers: ["requirements"], hint: "Safety requirements — множественное число: requirement → requirements." },
        { cue: "PRACTICE", answers: ["practically"], hint: "Наречие к «unnoticed»: practical → practically." }
      ]
    },
    {
      id: 2,
      text: "All his latest {{0}} were praised and a formal {{1}} was signed.",
      blanks: [
        { cue: "ACHIEVE", answers: ["achievements"], hint: "После «All his latest» — множественное число: achievement → achievements." },
        { cue: "AGREE", answers: ["agreement"], hint: "После «a formal» — единственное число: agreement." }
      ]
    },
    {
      id: 3,
      text: "With the new {{0}} in place, the students had real {{1}} and worked {{2}} to {{3}} the project.",
      blanks: [
        { cue: "EQUIP", answers: ["equipment"], hint: "Equipment — неисчисляемое, без -s." },
        { cue: "EXCITE", answers: ["excitement"], hint: "После «real» нужно существительное: excitement." },
        { cue: "ENERGY", answers: ["energetically"], hint: "Наречие образа действия к «worked»: energetically." },
        { cue: "RICH", answers: ["enrich"], hint: "После «to» — инфинитив: enrich." }
      ]
    },
    {
      id: 4,
      text: "After several {{0}}, an {{1}} was reached. It really {{2}} the team.",
      blanks: [
        { cue: "ARGUE", answers: ["arguments"], hint: "После «several» — множественное число; в argument выпадает «e»: arguments." },
        { cue: "ARRANGE", answers: ["arrangement"], hint: "После «an» — единственное число: arrangement." },
        { cue: "STRONG", answers: ["strengthened"], hint: "Past Simple, как и «was reached»: strengthen → strengthened." }
      ]
    },
    {
      id: 5,
      text: "To our {{0}}, the new park was not at all interesting, and the children's {{1}} was {{2}} obvious.",
      blanks: [
        { cue: "AMAZE", answers: ["amazement"], hint: "После «To our» — существительное: amazement." },
        { cue: "DISAPPOINT", answers: ["disappointment"], hint: "После притяжательного «children's» — существительное: disappointment." },
        { cue: "DRAMA", answers: ["dramatically"], hint: "Наречие к «obvious»: dramatically." }
      ]
    },
    {
      id: 6,
      text: "The {{0}} community praised the {{1}} efforts of the rescue team.",
      blanks: [
        { cue: "SCIENCE", answers: ["scientific"], hint: "Прилагательное перед «community»: scientific." },
        { cue: "HERO", answers: ["heroic"], hint: "Прилагательное перед «efforts»: heroic." }
      ]
    },
    {
      id: 7,
      text: "The rescuers acted {{0}} and gave everyone great {{1}}.",
      blanks: [
        { cue: "HERO", answers: ["heroically"], hint: "Наречие к «acted»: heroically." },
        { cue: "ENCOURAGE", answers: ["encouragement"], hint: "После «great» — существительное: encouragement." }
      ]
    },
    {
      id: 8,
      text: "Her {{0}} language and the {{1}} tension made the novel {{2}}.",
      blanks: [
        { cue: "POET", answers: ["poetic"], hint: "Прилагательное перед «language»: poetic." },
        { cue: "DRAMA", answers: ["dramatic"], hint: "Прилагательное перед «tension»: dramatic." },
        { cue: "ICON", answers: ["iconic"], hint: "Прилагательное после «made the novel»: iconic." }
      ]
    },
    {
      id: 9,
      text: "The debate was {{0}} and focused on {{1}} growth.",
      blanks: [
        { cue: "ENERGY", answers: ["energetic"], hint: "Прилагательное после «was»: energetic." },
        { cue: "ECONOMY", answers: ["economic"], hint: "Economic growth — прилагательное: economic." }
      ]
    },
    {
      id: 10,
      text: "The minister spoke {{0}} about the need to {{1}} cooperation.",
      blanks: [
        { cue: "ENERGY", answers: ["energetically"], hint: "Наречие к «spoke»: energetically." },
        { cue: "STRONG", answers: ["strengthen"], hint: "После «to» — инфинитив: strengthen." }
      ]
    },
    {
      id: 11,
      text: "It is {{0}} for such solutions to be {{1}} impossible to implement without extra funding.",
      blanks: [
        { cue: "TYPE", answers: ["typical"], hint: "Прилагательное после «It is»: typical." },
        { cue: "PRACTICE", answers: ["practically"], hint: "Наречие к «impossible»: practically." }
      ]
    },
    {
      id: 12,
      text: "The volunteers worked {{0}}, and it surely is {{1}} others to do the same right now.",
      blanks: [
        { cue: "ENTHUSIASM", answers: ["enthusiastically"], hint: "Наречие к «worked»: enthusiastically." },
        { cue: "COURAGE", answers: ["encouraging"], hint: "Present Continuous после «is … right now»: encouraging." }
      ]
    },
    {
      id: 13,
      text: "Digital tools have {{0}} small businesses to grow, they also help to {{1}} their market reach. Besides they support the {{2}} of local communities.",
      blanks: [
        { cue: "ABLE", answers: ["enabled"], hint: "После «have» — Past Participle: enabled." },
        { cue: "LARGE", answers: ["enlarge"], hint: "После «to» — инфинитив: enlarge." },
        { cue: "DEVELOP", answers: ["development"], hint: "После «the» — существительное: development." }
      ]
    },
    {
      id: 14,
      text: "We must {{0}} that the new rules do not {{1}} wildlife. We should also {{2}} local communities to protect {{3}} species.",
      blanks: [
        { cue: "SURE", answers: ["ensure"], hint: "После «must» — инфинитив: ensure." },
        { cue: "DANGER", answers: ["endanger"], hint: "После «do not» — инфинитив: endanger." },
        { cue: "COURAGE", answers: ["encourage"], hint: "После «should also» — инфинитив: encourage." },
        { cue: "DANGER", answers: ["endangered"], hint: "Причастие-прилагательное к «species»: endangered." }
      ]
    },
    {
      id: 15,
      text: "The ancient city was {{0}} by massive walls. This gave the rulers a {{1}} position and helped them {{2}} their control.",
      blanks: [
        { cue: "CIRCLE", answers: ["encircled"], hint: "Пассив после «was»: encircled." },
        { cue: "POWER", answers: ["powerful"], hint: "Прилагательное перед «position»: powerful." },
        { cue: "STRONG", answers: ["strengthen"], hint: "После «helped them» — инфинитив: strengthen." }
      ]
    },
    {
      id: 16,
      text: "It got dark and the lamps {{0}} the street.",
      blanks: [
        { cue: "BRIGHT", answers: ["brightened"], hint: "Past Simple, как и «got dark»: brightened." }
      ]
    },
    {
      id: 17,
      text: "The discussion has {{0}} and {{1}} the main topic of the story.",
      blanks: [
        { cue: "DEEP", answers: ["deepened"], hint: "После «has» — Past Participle: deepened." },
        { cue: "BROAD", answers: ["broadened"], hint: "После «has» — Past Participle: broadened." }
      ]
    },
    {
      id: 18,
      text: "You can see that the new rules are {{0}} the burden and are {{1}} waiting times.",
      blanks: [
        { cue: "LESS", answers: ["lessening"], hint: "Present Continuous после «are»: lessening." },
        { cue: "SHORT", answers: ["shortening"], hint: "Present Continuous после «are»: shortening." }
      ]
    },
    {
      id: 19,
      text: "The new policy aims to {{0}} the scope of the program and to {{1}} cooperation.",
      blanks: [
        { cue: "WIDE", answers: ["widen"], hint: "После «to» — инфинитив: widen." },
        { cue: "STRONG", answers: ["strengthen"], hint: "После «to» — инфинитив: strengthen." }
      ]
    },
    {
      id: 20,
      text: "The results were {{0}} analysed before the {{1}} was made public, and the first {{2}} are already visible.",
      blanks: [
        { cue: "SCIENCE", answers: ["scientifically"], hint: "Наречие к «analysed»: scientifically." },
        { cue: "ANNOUNCE", answers: ["announcement"], hint: "После «the» — существительное: announcement." },
        { cue: "IMPROVE", answers: ["improvements"], hint: "После «the first» — множественное число: improvements." }
      ]
    },
    {
      id: 21,
      text: "She is {{0}} very {{1}} about poetry and reads verses {{2}}.",
      blanks: [
        { cue: "TYPE", answers: ["typically"], hint: "Наречие к «very enthusiastic»: typically." },
        { cue: "ENTHUSIASM", answers: ["enthusiastic"], hint: "Прилагательное после «very»: enthusiastic." },
        { cue: "POET", answers: ["poetically"], hint: "Наречие к «reads verses»: poetically." }
      ]
    },
    {
      id: 22,
      text: "The project aims to {{0}} women {{1}} and bring a lot of {{2}}.",
      blanks: [
        { cue: "POWER", answers: ["empower"], hint: "После «to» — инфинитив: empower." },
        { cue: "ECONOMY", answers: ["economically"], hint: "Наречие к «empower women»: economically." },
        { cue: "IMPROVE", answers: ["improvements", "improvement"], hint: "После «a lot of» — существительное; допустимы improvement / improvements." }
      ]
    },
    {
      id: 23,
      text: "The sky began to {{0}} as the sun rose, and his mood started to {{1}}.",
      blanks: [
        { cue: "LIGHT", answers: ["lighten"], hint: "После «began to» — инфинитив: lighten." },
        { cue: "WORSE", answers: ["worsen"], hint: "После «started to» — инфинитив: worsen." }
      ]
    }
  ];

  const QUIZ = [
    { q: "Several ___ have introduced new safety rules.", options: ["govern", "governments", "government", "governing"], a: 1, why: "После several — множественное число: governments." },
    { q: "All his latest ___ were praised by the committee.", options: ["achievement", "achievements", "achieving", "achieved"], a: 1, why: "«All his latest» + «were» требуют множественного числа: achievements." },
    { q: "The students worked ___ to enrich the project.", options: ["energetic", "energy", "energetically", "energetics"], a: 2, why: "Наречие описывает глагол worked: energetically." },
    { q: "After several ___ an arrangement was reached.", options: ["argue", "argument", "arguments", "arguing"], a: 2, why: "После several — множественное число: arguments (e выпадает)." },
    { q: "The children's disappointment was ___ obvious.", options: ["drama", "dramatic", "dramatically", "dramatize"], a: 2, why: "Наречие усиливает прилагательное obvious: dramatically." },
    { q: "The ___ community praised the rescue team.", options: ["science", "scientific", "scientifically", "scientist"], a: 1, why: "Перед существительным community нужно прилагательное: scientific." },
    { q: "The rescuers acted ___ and gave everyone encouragement.", options: ["hero", "heroic", "heroically", "heroism"], a: 2, why: "Наречие к глаголу acted: heroically." },
    { q: "The debate was ___ and focused on economic growth.", options: ["energy", "energetic", "energetically", "energize"], a: 1, why: "После was нужно прилагательное: energetic." },
    { q: "Digital tools have ___ small businesses to grow.", options: ["able", "enable", "enabled", "enabling"], a: 2, why: "После have — Past Participle: enabled." },
    { q: "We must ___ that the new rules do not endanger wildlife.", options: ["sure", "ensure", "surely", "ensuring"], a: 1, why: "После must — инфинитив: ensure." },
    { q: "The ancient city was ___ by massive walls.", options: ["circle", "encircle", "encircled", "encircling"], a: 2, why: "Пассив после was: encircled." },
    { q: "The discussion has ___ and broadened the main topic.", options: ["deep", "deepen", "deepened", "deeply"], a: 2, why: "После has — Past Participle: deepened." },
    { q: "The results were ___ analysed before the announcement.", options: ["science", "scientific", "scientifically", "scientist"], a: 2, why: "Наречие к analysed: scientifically." },
    { q: "The project aims to ___ women economically.", options: ["power", "empower", "empowered", "powerful"], a: 1, why: "После to — инфинитив: empower." },
    { q: "His mood started to ___ as the sun rose.", options: ["worse", "worsen", "worsened", "worsening"], a: 1, why: "После started to — инфинитив: worsen." }
  ];

  const BADGES = [
    { id: "spark", icon: "✨", name: "Первый шаг", desc: "Заработайте 20 XP", check: (s) => s.xp >= 20 },
    { id: "collector", icon: "🃏", name: "Коллекционер", desc: "Освойте 10 карточек", check: (s) => s.mastered.length >= 10 },
    { id: "master", icon: "🧠", name: "Мастер слов", desc: "Освойте все 43 карточки", check: (s) => s.mastered.length >= 43 },
    { id: "detective", icon: "🔎", name: "Детектив", desc: "Закройте все 58 пропусков", check: (s) => Object.values(s.blanks).filter(Boolean).length >= 58 },
    { id: "ace", icon: "🏆", name: "Идеальный квиз", desc: "15 из 15 в финальном квизе", check: (s) => s.quizBest >= 15 },
    { id: "flame", icon: "🔥", name: "На серии", desc: "3 дня подряд", check: (s) => s.streak >= 3 }
  ];

  /* ─────────────────────── ПРОИЗВОДНЫЕ СТРУКТУРЫ ─────────────────────── */

  const CARDS = [
    ...NOUNS.map((n, i) => ({
      id: "n-" + i,
      cat: "nouns",
      catLabel: "Nouns · -ment",
      base: n.base,
      pos: "Noun · существительное",
      ru: n.ru,
      note: n.note,
      forms: [{ pos: "Noun", word: n.word }]
    })),
    ...ADJADV.map((a, i) => ({
      id: "a-" + i,
      cat: "adjectives",
      catLabel: "Adj / Adv · -ic / -al",
      base: a.base,
      pos: "Adjective → Adverb",
      ru: a.ru,
      note: a.adj.endsWith("ic")
        ? "Прилагательное на -ic → наречие на -ally."
        : "Прилагательное на -al → наречие на -ly.",
      forms: [
        { pos: "Adjective", word: a.adj },
        { pos: "Adverb", word: a.adv, baseForm: a.adj }
      ]
    })),
    ...VERBS.map((v, i) => ({
      id: "v-" + i,
      cat: "verbs",
      catLabel: "Verbs · en- / -en",
      base: v.base,
      pos: "Verb · глагол",
      ru: v.ru,
      note: v.note || "",
      forms: [{ pos: "Verb", word: v.word }]
    }))
  ];

  const BUILDER_PROMPTS = [
    ...NOUNS.map((n) => ({ base: n.base, target: "Noun", targetRu: "Существительное", cat: "nouns", answer: n.word })),
    ...ADJADV.flatMap((a) => [
      { base: a.base, target: "Adjective", targetRu: "Прилагательное", cat: "adjectives", answer: a.adj },
      { base: a.base, target: "Adverb", targetRu: "Наречие", cat: "adjectives", answer: a.adv }
    ]),
    ...VERBS.map((v) => ({ base: v.base, target: "Verb", targetRu: "Глагол", cat: "verbs", answer: v.word }))
  ];

  const BUILDER_POOLS = {
    nouns: NOUNS.map((n) => n.word),
    adjectives: [...ADJADV.map((a) => a.adj), ...ADJADV.map((a) => a.adv)],
    verbs: VERBS.map((v) => v.word)
  };

  const TOTAL_BLANKS = SENTENCES.reduce((sum, s) => sum + s.blanks.length, 0);
  const TOTAL_ITEMS = CARDS.length + TOTAL_BLANKS + QUIZ.length;

  /* Семейства слов: помогают отличить «верную форму, но не то время/число» */
  const FAMILIES = {};
  function famKey(base) { return base.toUpperCase(); }
  function addFamily(base, forms) {
    const key = famKey(base);
    if (!FAMILIES[key]) FAMILIES[key] = new Set();
    forms.forEach((f) => { if (f) FAMILIES[key].add(f.toLowerCase()); });
  }
  NOUNS.forEach((n) => addFamily(n.base, [n.base, n.word, n.word + "s", n.base + "ing", n.base + "ed"]));
  ADJADV.forEach((a) => addFamily(a.base, [a.base, a.adj, a.adv]));
  VERBS.forEach((v) => addFamily(v.base, [v.base, v.word, v.word + "ed", v.word + "ing", v.word + "s"]));
  addFamily("courage", ["encouragement", "encouragements"]);
  addFamily("encourage", ["encouraging", "encouraged", "encourages", "encouragement", "encouragements"]);
  addFamily("danger", ["dangerous"]);
  addFamily("power", ["powerful"]);
  addFamily("strong", ["strength"]);

  const STORAGE_KEY = "wordcraft.v1";

  /* ────────────────────────────── УТИЛИТЫ ────────────────────────────── */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/^[\s.,!?;:]+|[\s.,!?;:]+$/g, "")
      .trim();
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function daysBetween(from, to) {
    if (!from || !to) return Infinity;
    const a = from.split("-").map(Number);
    const b = to.split("-").map(Number);
    const t1 = Date.UTC(a[0], a[1] - 1, a[2]);
    const t2 = Date.UTC(b[0], b[1] - 1, b[2]);
    return Math.round((t2 - t1) / 86400000);
  }

  /* ─────────────────────────── СОСТОЯНИЕ ─────────────────────────── */

  const DEFAULT_STATE = {
    xp: 0,
    streak: 0,
    lastActive: null,
    mastered: [],
    blanks: {},
    quizBest: 0,
    quizDone: [],
    badges: [],
    builderBest: 0
  };

  function loadState() {
    let loaded = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) loaded = JSON.parse(raw) || {};
    } catch (err) {
      loaded = {};
    }
    const s = Object.assign({}, DEFAULT_STATE, loaded);
    s.xp = Number(s.xp) || 0;
    s.streak = Number(s.streak) || 0;
    s.quizBest = Number(s.quizBest) || 0;
    s.builderBest = Number(s.builderBest) || 0;
    s.mastered = Array.isArray(s.mastered) ? s.mastered.filter((id) => CARDS.some((c) => c.id === id)) : [];
    s.blanks = s.blanks && typeof s.blanks === "object" && !Array.isArray(s.blanks) ? s.blanks : {};
    s.quizDone = Array.isArray(s.quizDone)
      ? s.quizDone.filter((n) => Number.isInteger(n) && n >= 0 && n < QUIZ.length)
      : [];
    s.badges = Array.isArray(s.badges) ? s.badges : [];
    return s;
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* приватный режим — просто продолжаем без сохранения */
    }
  }

  function storedBlanks() {
    return Object.keys(state.blanks).filter((key) => state.blanks[key]).length;
  }

  function effectiveStreak() {
    if (!state.lastActive) return 0;
    const diff = daysBetween(state.lastActive, todayStr());
    return diff >= 0 && diff <= 1 ? state.streak : 0;
  }

  function touchStreak() {
    const today = todayStr();
    if (!state.lastActive) {
      state.streak = 1;
    } else {
      const diff = daysBetween(state.lastActive, today);
      if (diff === 0) return;
      state.streak = diff === 1 ? Math.max(1, state.streak + 1) : 1;
    }
    state.lastActive = today;
  }

  /* ─────────────────────────── ИНТЕРФЕЙС ─────────────────────────── */

  function bumpXp() {
    const pill = $(".hud__pill--xp");
    if (!pill) return;
    pill.classList.remove("is-bump");
    void pill.offsetWidth;
    pill.classList.add("is-bump");
  }

  function renderHud() {
    $("#xp-value").textContent = state.xp;
    $("#streak-value").textContent = effectiveStreak();
    const done = state.mastered.length + storedBlanks() + Math.min(state.quizBest, QUIZ.length);
    const percent = Math.min(100, Math.round((done / TOTAL_ITEMS) * 100));
    $("#global-progress").style.width = percent + "%";
  }

  function renderStats() {
    $("#mastered-count").textContent = state.mastered.length;
    $("#detective-stat").textContent = storedBlanks();
  }

  function renderBadges() {
    const wrap = $("#badges");
    if (!wrap) return;
    wrap.innerHTML = BADGES.map((badge) => {
      const unlocked = state.badges.includes(badge.id);
      return (
        '<div class="badge ' + (unlocked ? "is-unlocked" : "") + '" title="' + escapeHtml(badge.desc) + '">' +
          '<div class="badge__icon" aria-hidden="true">' + badge.icon + "</div>" +
          '<div class="badge__name">' + escapeHtml(badge.name) + "</div>" +
          '<div class="badge__desc">' + escapeHtml(badge.desc) + "</div>" +
        "</div>"
      );
    }).join("");
    $("#badge-count").textContent = state.badges.length;
    $("#ach-meta").textContent = state.badges.length + " / " + BADGES.length;
  }

  function syncBadges(silent) {
    const newly = BADGES.filter((badge) => !state.badges.includes(badge.id) && badge.check(state));
    if (!newly.length) return;
    state.badges.push.apply(state.badges, newly.map((b) => b.id));
    saveState();
    renderBadges();
    if (!silent) {
      newly.forEach((badge, index) => {
        setTimeout(function () {
          toast("🏅", "Награда: " + badge.name, badge.desc);
        }, index * 500);
      });
    }
  }

  function addXp(amount) {
    if (!amount) return;
    state.xp += amount;
    touchStreak();
    saveState();
    renderHud();
    renderStats();
    bumpXp();
    syncBadges(false);
  }

  /* ────────────────────────────── ВКЛАДКИ ────────────────────────────── */

  function switchTab(name) {
    $$(".tab").forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });
    $$(".panel").forEach((panel) => {
      const active = panel.id === "panel-" + name;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  function initTabs() {
    const tabs = $$(".tab");
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => switchTab(tab.dataset.tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        switchTab(tabs[next].dataset.tab);
      });
    });
  }

  /* ─────────────────────── КАРТОЧКИ И ТЕОРИЯ ─────────────────────── */

  let deck = CARDS.slice();
  let deckIndex = 0;
  let activeFilter = "all";
  let showRu = false;

  function formHTML(card, form) {
    const word = form.word;
    let stem = word;
    let affix = "";

    if (form.pos === "Noun") {
      if (word.indexOf(card.base) === 0) {
        stem = card.base;
        affix = word.slice(card.base.length);
      } else {
        const cut = word.endsWith("ments") ? 5 : 4;
        stem = word.slice(0, -cut);
        affix = word.slice(-cut);
      }
    } else if (form.pos === "Adjective") {
      stem = word.slice(0, -2);
      affix = word.slice(-2);
    } else if (form.pos === "Adverb") {
      if (form.baseForm && word.startsWith(form.baseForm)) {
        stem = form.baseForm;
        affix = word.slice(form.baseForm.length);
      } else {
        const cut = word.endsWith("ally") ? 4 : 2;
        stem = word.slice(0, -cut);
        affix = word.slice(-cut);
      }
    } else if (form.pos === "Verb") {
      const prefix = word.startsWith("emp") ? "em" : word.startsWith("en") ? "en" : "";
      const baseStarts = card.base.startsWith("en") || card.base.startsWith("em");
      if (prefix && !baseStarts) {
        return '<em class="affix">' + prefix + "</em>" + word.slice(prefix.length);
      }
      stem = word.slice(0, -2);
      affix = word.slice(-2);
    }

    return escapeHtml(stem) + '<em class="affix">' + escapeHtml(affix) + "</em>";
  }

  function isMastered(id) {
    return state.mastered.indexOf(id) !== -1;
  }

  function renderCard(keepFlip) {
    const cardEl = $("#flashcard");
    if (!cardEl || !deck.length) return;
    const card = deck[deckIndex];
    const wasFlipped = keepFlip && cardEl.classList.contains("is-flipped");

    cardEl.classList.remove("cat-nouns", "cat-adjectives", "cat-verbs", "is-flipped");
    cardEl.classList.add("cat-" + card.cat);
    cardEl.classList.toggle("show-ru", showRu);
    if (wasFlipped) cardEl.classList.add("is-flipped");
    cardEl.setAttribute("aria-label", "Флеш-карточка: " + card.base);

    const mastered = isMastered(card.id);
    $("#deck-count").textContent = deckIndex + 1 + " / " + deck.length;

    $("#card-front").innerHTML =
      '<div class="card-top">' +
        '<span class="card-tag">' + escapeHtml(card.catLabel) + "</span>" +
        '<span class="card-index">' + (deckIndex + 1) + " / " + deck.length + "</span>" +
      "</div>" +
      '<div class="card-center">' +
        '<span class="card-base">' + escapeHtml(card.base) + "</span>" +
        '<span class="card-pos">' + escapeHtml(card.pos) + "</span>" +
        '<span class="card-ru">' + escapeHtml(card.ru) + "</span>" +
      "</div>" +
      '<div class="card-flip-cue">↻ Нажмите, чтобы увидеть ответ</div>';

    $("#card-back").innerHTML =
      '<div class="card-top">' +
        '<span class="card-tag">' + escapeHtml(card.catLabel) + "</span>" +
        (mastered
          ? '<span class="mastered-flag">✓ Освоено</span>'
          : '<span class="card-index">' + (deckIndex + 1) + " / " + deck.length + "</span>") +
      "</div>" +
      '<div class="card-center">' +
        '<div class="card-form">' +
          card.forms.map((form) =>
            '<div class="card-form__row">' +
              '<span class="card-form__pos">' + escapeHtml(form.pos) + "</span>" +
              '<span class="card-form__word">' + formHTML(card, form) + "</span>" +
            "</div>"
          ).join("") +
        "</div>" +
      "</div>" +
      (card.note ? '<div class="card-note">💡 <span>' + escapeHtml(card.note) + "</span></div>" : "") +
      '<div class="card-actions">' +
        '<button class="btn ' + (mastered ? "btn--ghost" : "btn--primary") + '" type="button" data-master>' +
          (mastered ? "Снять отметку" : "✓ Отметить как освоенное") +
        "</button>" +
      "</div>";

    const masterBtn = $("#card-back").querySelector("[data-master]");
    if (masterBtn) {
      masterBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleMastered(card.id);
      });
    }
  }

  function toggleMastered(id) {
    const card = CARDS.find((item) => item.id === id);
    if (!card) return;
    const index = state.mastered.indexOf(id);
    if (index >= 0) {
      state.mastered.splice(index, 1);
      toast("↩️", "Отметка снята", card.base + " → " + card.forms[0].word);
    } else {
      state.mastered.push(id);
      toast("✅", "Карточка освоена", card.base + " → " + card.forms[0].word);
      if (state.mastered.length === CARDS.length) burst(180);
    }
    saveState();
    renderHud();
    renderStats();
    renderCard(true);
    syncBadges(false);
  }

  function setFilter(filter) {
    activeFilter = filter;
    deck = filter === "all" ? CARDS.slice() : CARDS.filter((card) => card.cat === filter);
    deckIndex = 0;
    $$("#card-filters .chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.filter === filter);
    });
    renderCard();
  }

  function goCard(delta) {
    if (!deck.length) return;
    deckIndex = (deckIndex + delta + deck.length) % deck.length;
    renderCard();
  }

  function initStudy() {
    renderBadges();

    $$("#card-filters .chip").forEach((chip) => {
      chip.addEventListener("click", () => setFilter(chip.dataset.filter));
    });

    $("#card-prev").addEventListener("click", () => goCard(-1));
    $("#card-next").addEventListener("click", () => goCard(1));

    const cardEl = $("#flashcard");
    cardEl.addEventListener("click", () => cardEl.classList.toggle("is-flipped"));
    cardEl.addEventListener("keydown", (event) => {
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        cardEl.classList.toggle("is-flipped");
      }
    });

    $("#ru-toggle").addEventListener("change", (event) => {
      showRu = event.target.checked;
      cardEl.classList.toggle("show-ru", showRu);
    });

    document.addEventListener("keydown", (event) => {
      if (document.getElementById("panel-study").hidden) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goCard(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goCard(1);
      }
    });

    renderCard();
  }

  /* ─────────────────────────── КОНСТРУКТОР ─────────────────────────── */

  const builder = {
    running: false,
    endAt: 0,
    score: 0,
    combo: 1,
    correct: 0,
    attempts: 0,
    bestCombo: 1,
    xp: 0,
    timerId: null,
    prompt: null,
    options: [],
    locked: false
  };

  function builderHud() {
    $("#builder-score").textContent = builder.score;
    $("#builder-combo").textContent = "×" + builder.combo;
    $("#builder-combo").classList.toggle("is-hot", builder.combo > 1);
  }

  function builderLeft() {
    return Math.max(0, builder.endAt - Date.now());
  }

  function updateBuilderTimer() {
    const left = builderLeft();
    $("#builder-time").textContent = Math.ceil(left / 1000) + " с";
    const bar = $("#builder-timer");
    bar.style.width = (left / 60000) * 100 + "%";
    bar.classList.toggle("is-low", left <= 10000);
  }

  function builderIdle() {
    builder.running = false;
    builderHud();
    $("#builder-score").textContent = "0";
    $("#builder-combo").textContent = "×1";
    $("#builder-combo").classList.remove("is-hot");
    $("#builder-time").textContent = "60 с";
    $("#builder-timer").style.width = "100%";
    $("#builder-timer").classList.remove("is-low");

    $("#builder-stage").innerHTML =
      '<div class="builder-start">' +
        '<div class="builder-start__icon" aria-hidden="true">🧩</div>' +
        "<h2>60 секунд на слово</h2>" +
        "<p>Появляется основа и нужная часть речи — выберите правильную форму. Серия верных ответов повышает множитель, ошибка сбрасывает его.</p>" +
        '<div class="result-stats">' +
          '<div class="result-stat"><b>' + state.builderBest + "</b><span>лучший счёт</span></div>" +
          '<div class="result-stat"><b>' + BUILDER_PROMPTS.length + "</b><span>заданий в пуле</span></div>" +
          '<div class="result-stat"><b>×5</b><span>макс. множитель</span></div>' +
        "</div>" +
        '<button class="btn btn--primary" id="builder-start" type="button">Начать раунд →</button>' +
      "</div>";

    const start = $("#builder-start");
    if (start) start.addEventListener("click", startBuilder);
  }

  function startBuilder() {
    builder.running = true;
    builder.endAt = Date.now() + 60000;
    builder.score = 0;
    builder.combo = 1;
    builder.correct = 0;
    builder.attempts = 0;
    builder.bestCombo = 1;
    builder.xp = 0;
    builder.locked = false;
    builderHud();
    updateBuilderTimer();
    clearInterval(builder.timerId);
    builder.timerId = setInterval(function () {
      if (!builder.running) return;
      updateBuilderTimer();
      if (builderLeft() <= 0) finishBuilder();
    }, 100);
    nextBuilderPrompt();
  }

  function tileLabel(prompt, word) {
    let stem = word;
    let affix = "";
    let prefix = "";

    if (prompt.target === "Noun") {
      if (word.indexOf(prompt.base) === 0) {
        stem = prompt.base;
        affix = word.slice(prompt.base.length);
      } else if (word.endsWith("ments")) {
        stem = word.slice(0, -5);
        affix = "ments";
      } else if (word.endsWith("ment")) {
        stem = word.slice(0, -4);
        affix = "ment";
      }
    } else if (prompt.target === "Verb") {
      if (word.startsWith("em") && !prompt.base.startsWith("em")) {
        prefix = "em";
        stem = word.slice(2);
      } else if (word.startsWith("en") && !prompt.base.startsWith("en")) {
        prefix = "en";
        stem = word.slice(2);
      } else if (word.endsWith("en")) {
        stem = word.slice(0, -2);
        affix = "en";
      }
    } else if (prompt.target === "Adjective") {
      if (word.endsWith("ic") || word.endsWith("al")) {
        stem = word.slice(0, -2);
        affix = word.slice(-2);
      }
    } else if (prompt.target === "Adverb") {
      if (word.endsWith("ally")) {
        stem = word.slice(0, -4);
        affix = "ally";
      } else if (word.endsWith("ly")) {
        stem = word.slice(0, -2);
        affix = "ly";
      }
    }

    return (
      (prefix ? '<em class="tile__affix">' + escapeHtml(prefix) + "</em>" : "") +
      escapeHtml(stem) +
      (affix ? '<em class="tile__affix">' + escapeHtml(affix) + "</em>" : "")
    );
  }

  function nextBuilderPrompt() {
    if (!builder.running) return;
    const prompt = BUILDER_PROMPTS[Math.floor(Math.random() * BUILDER_PROMPTS.length)];
    const pool = BUILDER_POOLS[prompt.cat].filter((word) => word !== prompt.answer);
    const options = shuffle([prompt.answer].concat(shuffle(pool).slice(0, 3)));

    builder.prompt = prompt;
    builder.options = options;
    builder.locked = false;

    const targetClass =
      prompt.target === "Adjective" ? "is-adj" :
      prompt.target === "Adverb" ? "is-adv" :
      prompt.target === "Verb" ? "is-verb" : "";

    $("#builder-stage").innerHTML =
      '<div class="builder-question">' +
        '<span class="builder-label">Образуйте слово</span>' +
        '<div class="builder-target ' + targetClass + '">' + escapeHtml(prompt.targetRu) + " · " + escapeHtml(prompt.target) + "</div>" +
        '<div class="builder-word">' + escapeHtml(prompt.base.toUpperCase()) + "<small>основа</small></div>" +
      "</div>" +
      '<div class="tiles" role="group" aria-label="Варианты ответа">' +
        options.map((word) =>
          '<button class="tile" type="button" data-word="' + escapeHtml(word) + '">' + tileLabel(prompt, word) + "</button>"
        ).join("") +
      "</div>" +
      '<div class="builder-feedback" id="builder-feedback">Выберите правильную форму</div>';

    $$("#builder-stage .tile").forEach((tile) => {
      tile.addEventListener("click", () => answerBuilder(tile));
    });
  }

  function answerBuilder(tile) {
    if (!builder.running || builder.locked) return;
    builder.locked = true;
    builder.attempts += 1;

    const chosen = tile.dataset.word;
    const isCorrect = chosen === builder.prompt.answer;
    const feedback = $("#builder-feedback");

    $$("#builder-stage .tile").forEach((item) => {
      item.disabled = true;
      if (item.dataset.word === builder.prompt.answer) item.classList.add("is-correct");
    });

    if (isCorrect) {
      const gained = 10 * builder.combo;
      builder.score += gained;
      builder.correct += 1;
      builder.xp += 5;
      builder.combo = Math.min(5, builder.combo + 1);
      builder.bestCombo = Math.max(builder.bestCombo, builder.combo);
      feedback.className = "builder-feedback is-good";
      feedback.textContent = "Верно! +" + gained + " очков";
      addXp(5);
    } else {
      tile.classList.add("is-wrong");
      builder.combo = 1;
      feedback.className = "builder-feedback is-bad";
      feedback.textContent = "Правильно: " + builder.prompt.answer;
    }

    builderHud();
    setTimeout(function () {
      if (builder.running) nextBuilderPrompt();
    }, isCorrect ? 480 : 950);
  }

  function finishBuilder() {
    if (!builder.running) return;
    builder.running = false;
    clearInterval(builder.timerId);
    $("#builder-timer").style.width = "0%";
    $("#builder-timer").classList.add("is-low");
    $("#builder-time").textContent = "0 с";
    builder.combo = 1;
    builderHud();

    if (builder.score > state.builderBest) {
      state.builderBest = builder.score;
      saveState();
    }
    if (builder.score >= 200) burst(160);

    const accuracy = builder.attempts ? Math.round((builder.correct / builder.attempts) * 100) : 0;
    const good = builder.score >= 200;

    $("#builder-stage").innerHTML =
      '<div class="builder-result">' +
        '<div class="builder-result__icon" aria-hidden="true">' + (good ? "🚀" : "🧩") + "</div>" +
        "<h2>" + (good ? "Отличная серия!" : "Раунд завершён") + "</h2>" +
        "<p>" + (good
          ? "Скорость и точность на высоте. Попробуйте побить свой рекорд ещё раз."
          : "Каждая попытка делает формы слов автоматичнее. Сыграйте ещё — результат обязательно вырастет.") + "</p>" +
        '<div class="result-stats">' +
          '<div class="result-stat"><b>' + builder.score + "</b><span>очков</span></div>" +
          '<div class="result-stat"><b>' + builder.correct + "</b><span>верно</span></div>" +
          '<div class="result-stat"><b>' + accuracy + "%</b><span>точность</span></div>" +
          '<div class="result-stat result-stat--xp"><b>+' + builder.xp + "</b><span>XP</span></div>" +
        "</div>" +
        '<button class="btn btn--primary" id="builder-again" type="button">Играть ещё →</button>' +
      "</div>";

    const again = $("#builder-again");
    if (again) again.addEventListener("click", startBuilder);
  }

  function initBuilder() {
    builderIdle();
  }

  /* ─────────────────────── УВЕДОМЛЕНИЯ И КОНФЕТТИ ─────────────────────── */

  function toast(icon, title, text) {
    const wrap = $("#toasts");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML =
      '<div class="toast__icon" aria-hidden="true">' + icon + "</div>" +
      '<div class="toast__body"><b>' + escapeHtml(title) + "</b>" +
      (text ? "<span>" + escapeHtml(text) + "</span>" : "") + "</div>";
    wrap.appendChild(el);
    setTimeout(function () {
      el.classList.add("is-out");
      setTimeout(function () { el.remove(); }, 340);
    }, 3800);
  }

  const confettiCanvas = $("#confetti");
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  const CONFETTI_COLORS = ["#4f46e5", "#0d9488", "#d97706", "#e11d48", "#8b5cf6", "#22c55e", "#f59e0b"];
  let confettiParticles = [];
  let confettiRaf = null;
  let confettiDpr = 1;

  function sizeConfetti() {
    if (!confettiCanvas || !confettiCtx) return;
    confettiDpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * confettiDpr;
    confettiCanvas.height = window.innerHeight * confettiDpr;
    confettiCtx.setTransform(confettiDpr, 0, 0, confettiDpr, 0, 0);
  }

  window.addEventListener("resize", sizeConfetti);
  sizeConfetti();

  function burst(count) {
    if (!confettiCtx) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const total = count || 120;
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.32;
    for (let i = 0; i < total; i += 1) {
      confettiParticles.push({
        x: originX + (Math.random() - 0.5) * window.innerWidth * 0.4,
        y: originY + (Math.random() - 0.5) * 90,
        vx: (Math.random() - 0.5) * 11,
        vy: Math.random() * -13 - 3,
        gravity: 0.34 + Math.random() * 0.12,
        size: 5 + Math.random() * 7,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.32,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        life: 120 + Math.random() * 70,
        shape: Math.random() > 0.5 ? "rect" : "circle"
      });
    }
    if (!confettiRaf) confettiRaf = requestAnimationFrame(confettiTick);
  }

  function confettiTick() {
    if (!confettiCtx) { confettiRaf = null; return; }
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiParticles = confettiParticles.filter(function (p) {
      return p.life > 0 && p.y < window.innerHeight + 60;
    });

    confettiParticles.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.995;
      p.rotation += p.spin;
      p.life -= 1;
      const alpha = Math.min(1, p.life / 28);
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rotation);
      confettiCtx.globalAlpha = alpha;
      confettiCtx.fillStyle = p.color;
      if (p.shape === "rect") {
        confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        confettiCtx.fill();
      }
      confettiCtx.restore();
    });

    if (confettiParticles.length) {
      confettiRaf = requestAnimationFrame(confettiTick);
    } else {
      confettiRaf = null;
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ─────────────────────────── ДЕТЕКТИВ ─────────────────────────── */

  const det = {
    index: 0,
    firstTry: new Set(),
    attempted: new Set(),
    runXp: 0,
    values: {}
  };

  function blankKey(sentence, index) {
    return sentence.id + ":" + index;
  }

  function sentenceSolved(sentence) {
    return sentence.blanks.every((blank, index) => Boolean(state.blanks[blankKey(sentence, index)]));
  }

  function solvedSentenceCount() {
    return SENTENCES.filter(sentenceSolved).length;
  }

  function feedbackItem(kind, icon, title, text) {
    return (
      '<div class="feedback__item feedback__item--' + kind + '">' +
        '<span class="feedback__icon" aria-hidden="true">' + icon + "</span>" +
        "<div><b>" + escapeHtml(title) + "</b>" + escapeHtml(text) + "</div>" +
      "</div>"
    );
  }

  function paintDetectiveProgress() {
    $("#sentence-blanks").textContent = storedBlanks() + " / " + TOTAL_BLANKS;
    $("#detective-bar").style.width = Math.round((storedBlanks() / TOTAL_BLANKS) * 100) + "%";
    $("#sentence-dots").innerHTML = SENTENCES.map(function (sentence, index) {
      return '<span class="dot' +
        (sentenceSolved(sentence) ? " is-done" : "") +
        (index === det.index ? " is-current" : "") +
        '"></span>';
    }).join("");
  }

  function renderSentenceBody(sentence) {
    const body = $("#sentence-body");
    body.innerHTML = sentence.text.split(/(\{\{\d+\}\})/g).map(function (part) {
      const match = part.match(/^\{\{(\d+)\}\}$/);
      if (!match) return escapeHtml(part);
      const index = Number(match[1]);
      const blank = sentence.blanks[index];
      const value = det.values[blankKey(sentence, index)] || "";
      return (
        '<span class="gap">' +
          '<input class="blank" type="text" data-i="' + index + '" value="' + escapeHtml(value) + '"' +
            ' placeholder="…" autocomplete="off" autocapitalize="off" spellcheck="false"' +
            ' aria-label="Пропуск ' + (index + 1) + ": " + escapeHtml(blank.cue) + '" />' +
          '<span class="cue">' + escapeHtml(blank.cue) + "</span>" +
        "</span>"
      );
    }).join("");

    $$("input.blank", body).forEach(function (input) {
      const index = Number(input.dataset.i);
      const key = blankKey(sentence, index);
      input.addEventListener("input", function () {
        det.values[key] = input.value;
      });
      input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          checkDetective();
        }
      });
    });
  }

  function renderDetective() {
    const card = $("#detective-card");
    const summary = $("#detective-summary");

    if (det.index >= SENTENCES.length) {
      showDetectiveSummary();
      return;
    }

    summary.hidden = true;
    card.hidden = false;

    const sentence = SENTENCES[det.index];
    const solved = sentenceSolved(sentence);

    $("#sentence-counter").textContent = "Предложение " + (det.index + 1) + " из " + SENTENCES.length;
    $("#sentence-feedback").innerHTML = "";
    renderSentenceBody(sentence);
    paintDetectiveProgress();

    $("#btn-hint").disabled = false;
    $("#btn-check").hidden = false;
    $("#btn-next").hidden = !solved;
    $("#btn-next").textContent = det.index === SENTENCES.length - 1 ? "Итоги →" : "Дальше →";
    $("#btn-skip").hidden = solved;

    if (solved) {
      $("#sentence-feedback").innerHTML = feedbackItem(
        "hint", "✓", "Это предложение уже решено",
        "Можно идти дальше или проверить себя ещё раз."
      );
    }
  }

  function checkDetective() {
    if (det.index >= SENTENCES.length) return;
    const sentence = SENTENCES[det.index];
    const inputs = $$("#sentence-body input.blank");
    if (!inputs.length) return;

    const wasSolved = sentenceSolved(sentence);
    const items = [];
    let allCorrect = true;
    let newlyCorrect = 0;

    inputs.forEach(function (input) {
      const index = Number(input.dataset.i);
      const blank = sentence.blanks[index];
      const key = blankKey(sentence, index);
      const raw = input.value;
      const value = normalize(raw);
      const already = Boolean(state.blanks[key]);

      det.values[key] = raw;
      input.classList.remove("is-correct", "is-almost", "is-wrong");

      if (!value) {
        allCorrect = false;
        input.classList.add("is-wrong");
        items.push(feedbackItem("bad", "✱", blank.cue + " — пусто", "Впишите ответ. " + blank.hint));
        return;
      }

      const exact = blank.answers.some(function (answer) {
        return normalize(answer) === value;
      });
      const family = FAMILIES[famKey(blank.cue)];
      const inFamily = family ? family.has(value) : false;

      if (!det.attempted.has(key)) {
        det.attempted.add(key);
        if (exact) det.firstTry.add(key);
      }

      if (exact) {
        input.classList.add("is-correct");
        if (!state.blanks[key]) {
          state.blanks[key] = true;
          det.runXp += 20;
          newlyCorrect += 1;
          addXp(20);
        }
        items.push(feedbackItem(
          "good", "✓", blank.cue + " → " + blank.answers[0],
          already ? "Верно! Ответ уже был засчитан." : "Верно! +20 XP"
        ));
      } else if (inFamily) {
        allCorrect = false;
        input.classList.add("is-almost");
        items.push(feedbackItem(
          "almost", "!", blank.cue + " → " + raw,
          "Слово образовано верно, но форма не та. Проверьте грамматику: " + blank.hint
        ));
      } else {
        allCorrect = false;
        input.classList.add("is-wrong");
        items.push(feedbackItem(
          "bad", "✕", blank.cue + " → " + (raw || "—"),
          "Пока не то. " + blank.hint
        ));
      }
    });

    saveState();
    $("#sentence-feedback").innerHTML = items.join("");
    paintDetectiveProgress();
    renderHud();
    renderStats();

    if (allCorrect) {
      $("#btn-next").hidden = false;
      $("#btn-next").textContent = det.index === SENTENCES.length - 1 ? "Итоги →" : "Дальше →";
      $("#btn-skip").hidden = true;
      if (!wasSolved && newlyCorrect > 0) {
        burst(90);
        toast("🎉", "Предложение разобрано!", "+ " + newlyCorrect * 20 + " XP");
      }
    } else {
      $("#btn-next").hidden = true;
      $("#btn-skip").hidden = false;
    }
  }

  function showHint() {
    if (det.index >= SENTENCES.length) return;
    const sentence = SENTENCES[det.index];
    $("#sentence-feedback").innerHTML =
      feedbackItem("hint", "💡", "Подсказка к предложению " + (det.index + 1), "Ниже — часть речи и грамматическая форма для каждого пропуска.") +
      sentence.blanks.map(function (blank) {
        return feedbackItem("hint", "•", blank.cue, blank.hint);
      }).join("");
  }

  function nextDetective() {
    det.index += 1;
    if (det.index >= SENTENCES.length) {
      showDetectiveSummary();
    } else {
      renderDetective();
    }
  }

  function showDetectiveSummary() {
    $("#detective-card").hidden = true;
    const summary = $("#detective-summary");
    summary.hidden = false;

    const solved = solvedSentenceCount();
    const done = storedBlanks();
    const all = done >= TOTAL_BLANKS;

    summary.innerHTML =
      '<div class="summary__icon" aria-hidden="true">' + (all ? "🕵️" : "🗂️") + "</div>" +
      "<h2>" + (all ? "Дело закрыто!" : "Раунд завершён") + "</h2>" +
      "<p>" + (all
        ? "Все " + TOTAL_BLANKS + " пропусков закрыты. Грамматика и словообразование больше не смогут вас запутать."
        : "Закрыто " + done + " из " + TOTAL_BLANKS + " пропусков. Можно вернуться и продолжить с любого предложения.") + "</p>" +
      '<div class="summary__stats">' +
        '<div class="result-stat"><b>' + det.firstTry.size + "</b><span>с первого раза</span></div>" +
        '<div class="result-stat"><b>' + solved + " / " + SENTENCES.length + "</b><span>предложений</span></div>" +
        '<div class="result-stat result-stat--xp"><b>+' + det.runXp + "</b><span>XP за раунд</span></div>" +
      "</div>" +
      '<div class="summary__actions">' +
        '<button class="btn btn--primary" id="det-restart" type="button">Пройти снова</button>' +
        '<button class="btn btn--ghost" id="det-to-study" type="button">К карточкам</button>' +
      "</div>";

    $("#det-restart").addEventListener("click", function () {
      det.index = 0;
      det.firstTry.clear();
      det.attempted.clear();
      det.runXp = 0;
      det.values = {};
      summary.hidden = true;
      renderDetective();
    });

    $("#det-to-study").addEventListener("click", function () {
      switchTab("study");
    });
  }

  function resetDetective() {
    const ok = window.confirm("Сбросить прогресс всех упражнений? XP, карточки и награды останутся.");
    if (!ok) return;
    state.blanks = {};
    det.firstTry.clear();
    det.attempted.clear();
    det.runXp = 0;
    det.values = {};
    det.index = 0;
    saveState();
    $("#detective-summary").hidden = true;
    $("#detective-card").hidden = false;
    renderDetective();
    renderHud();
    renderStats();
    toast("🧹", "Прогресс упражнений сброшен", "Начните детектив заново.");
  }

  function initDetective() {
    $("#btn-check").addEventListener("click", checkDetective);
    $("#btn-next").addEventListener("click", nextDetective);
    $("#btn-skip").addEventListener("click", nextDetective);
    $("#btn-hint").addEventListener("click", showHint);
    $("#reset-progress").addEventListener("click", resetDetective);
    renderDetective();
  }

  /* ────────────────────────────── КВИЗ ────────────────────────────── */

  const quiz = { index: 0, score: 0, answered: false, order: [] };

  function renderQuizStart() {
    $("#quiz-card").innerHTML =
      '<div class="quiz-start">' +
        '<div class="quiz-start__icon" aria-hidden="true">🏆</div>' +
        "<h2>Готовы к финальной битве?</h2>" +
        "<p>15 вопросов с ловушками: похожие формы, лишние суффиксы и слова-обманки. За каждый верный ответ — +10 XP.</p>" +
        '<div class="quiz-meta">' +
          '<span class="chip">15 вопросов</span>' +
          '<span class="chip">4 варианта</span>' +
          '<span class="chip">+10 XP</span>' +
        "</div>" +
        '<div class="result-stats">' +
          '<div class="result-stat"><b>' + state.quizBest + " / " + QUIZ.length + "</b><span>лучший результат</span></div>" +
          '<div class="result-stat"><b>' + state.quizDone.length + "</b><span>вопросов освоено</span></div>" +
        "</div>" +
        '<button class="btn btn--primary" id="quiz-start" type="button">Начать квиз →</button>' +
      "</div>";

    const start = $("#quiz-start");
    if (start) start.addEventListener("click", startQuiz);
  }

  function startQuiz() {
    quiz.index = 0;
    quiz.score = 0;
    quiz.answered = false;
    renderQuestion();
  }

  function renderQuestion() {
    if (quiz.index >= QUIZ.length) {
      renderQuizResult();
      return;
    }

    const question = QUIZ[quiz.index];
    quiz.order = shuffle(question.options.map(function (text, index) {
      return { text: text, correct: index === question.a };
    }));
    quiz.answered = false;

    const progress = Math.round((quiz.index / QUIZ.length) * 100);

    $("#quiz-card").innerHTML =
      '<div class="quiz__top">' +
        '<span class="quiz__counter">Вопрос ' + (quiz.index + 1) + " из " + QUIZ.length + "</span>" +
        '<span class="quiz__score">Верно: ' + quiz.score + "</span>" +
      "</div>" +
      '<div class="quiz__bar"><span style="width:' + progress + '%"></span></div>' +
      '<div class="quiz__question">' + escapeHtml(question.q).replace("___", '<span class="q-blank">___</span>') + "</div>" +
      '<div class="options" role="group" aria-label="Варианты ответа">' +
        quiz.order.map(function (option, index) {
          return (
            '<button class="option" type="button" data-i="' + index + '">' +
              '<span class="option__key">' + "ABCD"[index] + "</span>" +
              "<span>" + escapeHtml(option.text) + "</span>" +
            "</button>"
          );
        }).join("") +
      "</div>" +
      '<div class="quiz__explain" id="quiz-explain" hidden></div>' +
      '<div class="quiz__actions">' +
        '<button class="btn btn--primary" id="quiz-next" type="button" hidden>' +
          (quiz.index === QUIZ.length - 1 ? "Итоги →" : "Дальше →") +
        "</button>" +
      "</div>";

    $$(".option").forEach(function (button) {
      button.addEventListener("click", function () {
        selectQuizOption(Number(button.dataset.i));
      });
    });

    $("#quiz-next").addEventListener("click", function () {
      quiz.index += 1;
      renderQuestion();
    });
  }

  function selectQuizOption(index) {
    if (quiz.answered) return;
    quiz.answered = true;

    const question = QUIZ[quiz.index];
    const chosen = quiz.order[index];
    const correctIndex = quiz.order.findIndex(function (option) { return option.correct; });

    $$(".option").forEach(function (button, i) {
      button.disabled = true;
      if (i === correctIndex) button.classList.add("is-correct");
      else if (i === index) button.classList.add("is-wrong");
      else button.classList.add("is-dim");
    });

    let message;
    if (chosen.correct) {
      quiz.score += 1;
      const isNew = state.quizDone.indexOf(quiz.index) === -1;
      if (isNew) {
        state.quizDone.push(quiz.index);
        saveState();
        addXp(10);
      }
      message = "<b>Верно!</b> " + escapeHtml(question.why) + (isNew ? " <b>+10 XP</b>" : "");
      const scoreLabel = $(".quiz__score");
      if (scoreLabel) scoreLabel.textContent = "Верно: " + quiz.score;
    } else {
      message =
        "<b>Не совсем.</b> Правильный ответ: <b>" +
        escapeHtml(quiz.order[correctIndex].text) +
        "</b>. " + escapeHtml(question.why);
    }

    const explain = $("#quiz-explain");
    explain.innerHTML = message;
    explain.hidden = false;
    $("#quiz-next").hidden = false;
  }

  function renderQuizResult() {
    state.quizBest = Math.max(state.quizBest, quiz.score);
    saveState();
    renderHud();
    renderStats();
    syncBadges(false);

    const total = QUIZ.length;
    const percent = Math.round((quiz.score / total) * 100);

    let icon = "📘";
    let title = "Хорошее начало";
    let text = "Ошибки — это карта пробелов. Вернитесь к теории и карточкам, а затем попробуйте снова.";

    if (percent === 100) {
      icon = "🏆";
      title = "Идеально!";
      text = "15 из 15 — все ловушки пройдены. Word formation у вас в кармане.";
      burst(190);
    } else if (percent >= 80) {
      icon = "🚀";
      title = "Почти идеально!";
      text = "Отличный результат. Осталось закрыть пару каверзных форм — и будет максимум.";
      burst(140);
    } else if (percent >= 50) {
      icon = "💪";
      title = "Уверенный прогресс";
      text = "Больше половины уже позади. Повторите правило -ic → -ally и формы глаголов.";
    }

    $("#quiz-card").innerHTML =
      '<div class="quiz-result">' +
        '<div class="quiz-result__icon" aria-hidden="true">' + icon + "</div>" +
        "<h2>" + title + "</h2>" +
        "<p>" + text + "</p>" +
        '<div class="result-stats">' +
          '<div class="result-stat"><b>' + quiz.score + " / " + total + "</b><span>результат</span></div>" +
          '<div class="result-stat"><b>' + percent + "%</b><span>точность</span></div>" +
          '<div class="result-stat"><b>' + state.quizBest + " / " + total + "</b><span>лучший</span></div>" +
        "</div>" +
        '<div class="summary__actions">' +
          '<button class="btn btn--primary" id="quiz-retry" type="button">Пройти ещё раз</button>' +
          '<button class="btn btn--ghost" id="quiz-to-study" type="button">К теории</button>' +
        "</div>" +
      "</div>";

    $("#quiz-retry").addEventListener("click", startQuiz);
    $("#quiz-to-study").addEventListener("click", function () {
      switchTab("study");
    });
  }

  function initQuiz() {
    renderQuizStart();
  }

  /* ─────────────────────────── ЗАПУСК ─────────────────────────── */

  function init() {
    initTabs();
    initStudy();
    initBuilder();
    initDetective();
    initQuiz();
    renderHud();
    renderStats();
    renderBadges();
    syncBadges(true);
  }

  init();
})();
