/* ==========================================================================
   WordCraft — application logic
   Vanilla JS. No frameworks, no build step.
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.WORDCRAFT_DATA;
  const EXERCISES = DATA.exercises;
  const TOTAL_EXERCISES = EXERCISES.length;
  const STORAGE_KEY = "wordcraft:progress:v1";

  const TITLES = {
    1: "Public safety",
    2: "Praise & agreements",
    3: "Equipment & energy",
    4: "Team decisions",
    5: "Surprises & drama",
    6: "A rescue story",
    7: "Heroic encouragement",
    8: "A novel's mood",
    9: "Debate & growth",
    10: "Speaking with energy",
    11: "Typical solutions",
    12: "Volunteer spirit",
    13: "Digital growth",
    14: "Protecting wildlife",
    15: "An ancient city",
    16: "Street lamps",
    17: "Deepening the story",
    18: "Lessening the burden",
    19: "Widening the scope",
    20: "Research & results",
    21: "A poet's enthusiasm",
    22: "Empowering women",
    23: "Light & mood"
  };

  const ACHIEVEMENTS = [
    { id: "first", name: "First Steps", desc: "Complete your first sentence", icon: "spark", test: t => t.count >= 1 },
    { id: "perfect", name: "Three-Star Mind", desc: "Earn a perfect sentence", icon: "star", test: t => t.perfect >= 1 },
    { id: "halfway", name: "Halfway Hero", desc: "Complete 12 sentences", icon: "target", test: t => t.count >= 12 },
    { id: "master", name: "WordCraft Master", desc: "Complete all 23 sentences", icon: "trophy", test: t => t.count >= TOTAL_EXERCISES },
    { id: "streak", name: "On Fire", desc: "Build a 5-sentence perfect streak", icon: "flame", test: t => t.streak >= 5 }
  ];

  /* Helpers --------------------------------------------------------------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const escapeHtml = value => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  const saved = loadSaved();
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  const state = {
    mode: ["practice", "test", "review"].includes(saved.mode) ? saved.mode : "practice",
    theme: saved.theme === "dark" || saved.theme === "light" ? saved.theme : (prefersDark ? "dark" : "light"),
    sound: saved.sound !== false,
    currentId: clamp(Number(saved.currentId) || 1, 1, TOTAL_EXERCISES),
    progress: {
      completed: saved.progress && typeof saved.progress.completed === "object" ? saved.progress.completed : {},
      order: saved.progress && Array.isArray(saved.progress.order) ? saved.progress.order : []
    },
    draft: {},
    activeSlot: 0,
    stage: 1,
    checked: false,
    results: [],
    stars: 0,
    mistakes: 0,
    xray: false,
    hintFor: null,
    wrong: null,
    bankQuery: "",
    bankFilter: "all",
    pendingScroll: null,
    bankRendered: false,
    labToken: 0
  };

  let toastTimer = null;
  let audioCtx = null;

  /* Persistence ------------------------------------------------------------ */
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mode: state.mode,
        theme: state.theme,
        sound: state.sound,
        currentId: state.currentId,
        progress: state.progress
      }));
    } catch {
      /* Storage can be unavailable in private or file contexts. */
    }
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#080f1e" : "#2563eb");
    const button = $("#themeToggle");
    if (!button) return;
    setButtonIcon(button, state.theme === "dark" ? "sun" : "moon");
    const label = state.theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function setButtonIcon(button, name) {
    const use = button.querySelector("use");
    if (use) use.setAttribute("href", `#i-${name}`);
  }

  /* Exercise helpers -------------------------------------------------------- */
  function currentExercise() {
    return EXERCISES.find(ex => ex.id === state.currentId) || EXERCISES[0];
  }

  function allFilled(ex) {
    return ex.slots.every((_, i) => state.draft[i] && state.draft[i].step2);
  }

  function filledCount(ex) {
    return ex.slots.filter((_, i) => state.draft[i] && state.draft[i].step2).length;
  }

  function slotCorrect(index, ex = currentExercise()) {
    const slot = ex.slots[index];
    const draft = state.draft[index];
    return Boolean(
      draft &&
      draft.step1 === slot.form &&
      draft.step2 === slot.grammar.correct
    );
  }

  function resetDraft({ review = state.mode === "review" } = {}) {
    const ex = currentExercise();
    state.labToken += 1;
    state.draft = {};
    state.checked = false;
    state.results = [];
    state.stars = 0;
    state.mistakes = 0;
    state.xray = review;
    state.hintFor = null;
    state.wrong = null;
    state.activeSlot = null;
    state.stage = 1;

    if (review) {
      ex.slots.forEach((slot, i) => {
        state.draft[i] = { step1: slot.form, step2: slot.grammar.correct };
      });
      state.checked = true;
      state.results = ex.slots.map(() => ({
        correct: true,
        step1Ok: true,
        step2Ok: true,
        chosen: null,
        step1: null
      }));
      state.activeSlot = null;
    }
  }

  function totals() {
    const entries = Object.entries(state.progress.completed)
      .filter(([id]) => EXERCISES.some(ex => String(ex.id) === String(id)))
      .map(([, value]) => value);
    const count = entries.length;
    const correct = entries.reduce((sum, item) => sum + (Number(item.correct) || 0), 0);
    const total = entries.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
    const stars = entries.reduce((sum, item) => sum + (Number(item.stars) || 0), 0);
    const perfect = entries.filter(item => Number(item.stars) === 3).length;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;

    const ordered = state.progress.order
      .map(id => state.progress.completed[id])
      .filter(Boolean);
    let streak = 0;
    for (let i = ordered.length - 1; i >= 0; i -= 1) {
      if (Number(ordered[i].stars) === 3) streak += 1;
      else break;
    }

    return { count, correct, total, stars, perfect, accuracy, streak };
  }

  function unlockedAchievements(t) {
    return ACHIEVEMENTS.filter(item => item.test(t)).map(item => item.id);
  }

  function recordResult(ex, results, stars, mistakes) {
    const correct = results.filter(item => item.correct).length;
    const progress = state.progress;
    const previous = progress.completed[ex.id];
    const candidate = {
      stars,
      correct,
      total: ex.slots.length,
      mistakes,
      completedAt: new Date().toISOString()
    };
    const better = !previous ||
      candidate.correct > previous.correct ||
      (candidate.correct === previous.correct && candidate.stars > Number(previous.stars || 0));

    if (better) progress.completed[ex.id] = candidate;
    if (!progress.order.includes(ex.id)) progress.order.push(ex.id);
    saveState();
    return { correct, total: ex.slots.length, stars };
  }

  /* Rendering: header ------------------------------------------------------- */
  function renderHeader() {
    const t = totals();
    const score = $("#headerScore");
    const stars = $("#headerStars");
    if (score) score.textContent = String(t.correct);
    if (stars) stars.textContent = String(t.stars);

    $$(".mode-btn").forEach(button => {
      const active = button.dataset.mode === state.mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    const soundButton = $("#soundToggle");
    if (soundButton) {
      setButtonIcon(soundButton, state.sound ? "sound" : "mute");
      soundButton.setAttribute("aria-label", state.sound ? "Mute sounds" : "Turn sounds on");
      soundButton.title = state.sound ? "Sound on" : "Sound off";
    }
  }

  /* Rendering: sentence ----------------------------------------------------- */
  function markerEntries(ex) {
    const map = new Map();
    ex.slots.forEach((slot, index) => {
      slot.grammar.markers.forEach(marker => {
        const key = marker.toLowerCase().replace(/\s+/g, " ").trim();
        if (!map.has(key)) map.set(key, { label: marker, slots: new Set() });
        map.get(key).slots.add(index);
      });
    });
    return map;
  }

  function highlightMarkers(text, ex, markerMap) {
    if (!text) return "";
    if (state.mode === "test" && !state.checked) return escapeHtml(text);
    const keys = Array.from(markerMap.keys()).sort((a, b) => b.length - a.length);
    if (!keys.length) return escapeHtml(text);
    const pattern = new RegExp(`\\b(${keys.map(escapeRegExp).join("|")})\\b`, "gi");
    let output = "";
    let last = 0;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      output += escapeHtml(text.slice(last, match.index));
      const key = match[0].toLowerCase().replace(/\s+/g, " ").trim();
      const entry = markerMap.get(key);
      const slotList = entry ? Array.from(entry.slots) : [];
      const focus = state.mode !== "test" && !state.checked &&
        state.stage === 2 && state.activeSlot !== null &&
        slotList.includes(state.activeSlot);
      const title = entry
        ? `Context clue for blank${slotList.length > 1 ? "s" : ""} ${slotList.map(i => i + 1).join(", ")}`
        : "Context clue";
      output += `<mark class="ctx${focus ? " focus" : ""}" data-slots="${slotList.join(",")}" title="${escapeHtml(title)}">${escapeHtml(match[0])}</mark>`;
      last = match.index + match[0].length;
    }
    output += escapeHtml(text.slice(last));
    return output;
  }

  function renderSentence(ex) {
    const markerMap = markerEntries(ex);
    const parts = ex.sentence.split(/(\{\d+\})/g);
    return parts.map(part => {
      const match = part.match(/^\{(\d+)\}$/);
      if (match) return renderBlank(ex, Number(match[1]) - 1);
      return highlightMarkers(part, ex, markerMap);
    }).join("");
  }

  function renderBlank(ex, index) {
    const slot = ex.slots[index];
    const draft = state.draft[index];
    const isChecked = state.checked;
    const isReview = state.mode === "review";
    const isActive = !isChecked && !isReview && state.activeSlot === index;
    const correct = isChecked && state.results[index] && state.results[index].correct;
    const filled = Boolean(draft && draft.step2);

    const classes = ["blank"];
    if (filled || isReview) classes.push("is-filled");
    if (isActive) classes.push("is-active");
    if (isChecked && correct) classes.push("is-correct");
    if (isChecked && !correct) classes.push("is-wrong");
    if (isReview) classes.push("is-review");

    let content;
    if (filled || isReview) {
      const value = isReview ? slot.grammar.correct : draft.step2;
      content = `<span class="blank-value">${escapeHtml(value)}</span>`;
      if (isChecked) {
        content += correct
          ? `<svg class="icon blank-check" aria-hidden="true"><use href="#i-check"></use></svg>`
          : `<svg class="icon blank-cross" aria-hidden="true"><use href="#i-close"></use></svg>`;
      }
    } else {
      content = `<span class="blank-base">${escapeHtml(slot.base)}</span>`;
    }

    const title = isChecked && !correct
      ? `Correct answer: ${slot.grammar.correct}`
      : isReview
        ? `${slot.base} → ${slot.grammar.correct}`
        : `Blank ${index + 1}: ${slot.base}`;

    return `<button class="${classes.join(" ")}" type="button" data-slot="${index}" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}"><span class="blank-num">${index + 1}</span>${content}</button>`;
  }

  function renderSentenceFoot(ex) {
    const active = state.activeSlot !== null ? ex.slots[state.activeSlot] : null;
    if (state.mode === "test" && !state.checked) {
      return `<span class="clue-pill">${icon("lock")} Test mode</span><span class="hint-text">No clues and one attempt — read the context carefully.</span>`;
    }
    if (state.checked) {
      return `<span class="clue-pill">${icon("check")} ${state.mode === "review" ? "Answer key" : "Checked"}</span><span class="hint-text">Click any blank to see its explanation below.</span>`;
    }
    if (active && state.stage === 2) {
      const markers = active.grammar.markers
        .map(marker => `<span class="marker-chip">${escapeHtml(marker)}</span>`)
        .join(" ");
      return `<span class="clue-pill">${icon("xray")} X-Ray</span>${markers}<span class="hint-text">These words point to the form you need.</span>`;
    }
    return `<span class="clue-pill">${icon("lightbulb")} ${state.mode === "practice" ? "Hints on" : "Study mode"}</span><span class="hint-text">Tap a blank to open the Word Lab.</span>`;
  }

  /* Rendering: Word Lab ----------------------------------------------------- */
  function renderLab(ex) {
    if (state.checked || state.mode === "review" || state.activeSlot === null) return "";
    const index = state.activeSlot;
    const slot = ex.slots[index];
    const draft = state.draft[index] || {};
    const stage = state.stage === 2 && draft.step1 ? 2 : 1;
    const family = DATA.families[slot.family] || [];
    const previewPos = family.find(item => item.word === draft.step1);
    const isPractice = state.mode === "practice";
    const wrongKey = state.wrong;
    const wrongHere = word => wrongKey === `${index}:${word}`;

    const stepOneDone = stage === 2;
    const stepPills = `
      <div class="stepper" aria-label="Two-step word lab">
        <span class="step-pill ${stage === 1 ? "is-active" : "is-done"}">
          <span class="step-no">${stepOneDone && stage === 2 ? icon("check") : "1"}</span>
          Form the word
        </span>
        <span class="step-line"></span>
        <span class="step-pill ${stage === 2 ? "is-active" : ""}">
          <span class="step-no">2</span>
          Grammar check
        </span>
      </div>`;

    const options = stage === 1
      ? family.map(option => {
        const selected = draft.step1 === option.word;
        const wrong = wrongHere(option.word);
        return `<button class="option-btn${selected ? " is-selected" : ""}${wrong ? " is-wrong" : ""}" type="button" data-opt-stage="1" data-word="${escapeHtml(option.word)}" data-slot="${index}">
          ${selected ? `<span class="option-mark">${icon("check")}</span>` : ""}
          <span class="option-word">${escapeHtml(option.word)}</span>
          <span class="option-pos">${escapeHtml(option.pos)}</span>
        </button>`;
      }).join("")
      : slot.grammar.options.map(option => {
        const selected = draft.step2 === option.word;
        const wrong = wrongHere(option.word);
        return `<button class="option-btn${selected ? " is-selected" : ""}${wrong ? " is-wrong" : ""}" type="button" data-opt-stage="2" data-word="${escapeHtml(option.word)}" data-slot="${index}">
          ${selected ? `<span class="option-mark">${icon("check")}</span>` : ""}
          <span class="option-word">${escapeHtml(option.word)}</span>
          <span class="option-pos">${escapeHtml(option.label)}</span>
        </button>`;
      }).join("");

    const optionClass = stage === 1
      ? (family.length === 2 ? "option-grid two" : "option-grid")
      : (slot.grammar.options.length === 2 ? "option-grid two" : slot.grammar.options.length === 4 ? "option-grid four" : "option-grid");

    const prompt = stage === 1
      ? `Build the right part of speech<small>Which derived word does the blank need?</small>`
      : `Grammar X-Ray<small>Choose the grammatical form the context requires.</small>`;

    const baseLine = `
      <div class="base-line">
        <span class="base-word">${escapeHtml(slot.base)}</span>
        <span class="base-arrow">${icon("arrow-right")}</span>
        <span class="base-preview ${draft.step1 ? "" : "is-empty"}">${escapeHtml(draft.step1 || "choose form")}</span>
        ${stage === 2 ? `<span class="base-arrow">${icon("arrow-right")}</span><span class="base-preview ${draft.step2 ? "" : "is-empty"}">${escapeHtml(draft.step2 || "choose form")}</span>` : ""}
        <span class="base-tag">${escapeHtml(stage === 2 ? slot.pos : (previewPos ? previewPos.pos : slot.pos))}</span>
      </div>`;

    let clue = "";
    if (stage === 2) {
      if (isPractice) {
        const markers = slot.grammar.markers
          .map(marker => `<span class="marker-chip">${escapeHtml(marker)}</span>`)
          .join(" ");
        clue = `<div class="lab-clue">${icon("xray")}<div><strong>Context clue${slot.grammar.markers.length > 1 ? "s" : ""}:</strong><span class="marker-list">${markers}</span> — look at the highlighted words in the sentence.</div></div>`;
      } else {
        clue = `<div class="lab-clue is-neutral">${icon("lock")}<div><strong>Test mode:</strong> clues are hidden. Read the full sentence and choose the form.</div></div>`;
      }
    }

    if (state.hintFor === index) {
      const hint = stage === 1
        ? DATA.formationNotes[slot.form] || "Look at the suffix pattern for this word family."
        : slot.grammar.why;
      clue += `<div class="lab-feedback hint">${icon("lightbulb")}<div><strong>Hint:</strong> ${escapeHtml(hint)}</div></div>`;
    }

    if (state.wrong && state.wrong.startsWith(`${index}:`)) {
      const message = stage === 1
        ? DATA.formationNotes[slot.form] || "That word has the wrong part of speech. Try again."
        : slot.grammar.why;
      clue += `<div class="lab-feedback bad">${icon("close")}<div><strong>Not quite.</strong> ${escapeHtml(message)}</div></div>`;
    }

    return `
      <section class="lab" id="wordLab" aria-label="Word Lab for blank ${index + 1}">
        <div class="lab-head">
          <div class="lab-heading">
            <span class="lab-badge">${index + 1}</span>
            <div>
              <div class="lab-eyebrow">Word Lab · Blank ${index + 1} of ${ex.slots.length}</div>
              <div class="lab-title">${escapeHtml(slot.base)} <span>· target ${escapeHtml(slot.pos)}</span></div>
            </div>
          </div>
          <button class="icon-btn lab-close" type="button" data-action="close-lab" aria-label="Close Word Lab">${icon("close")}</button>
        </div>
        <div class="lab-body">
          ${stepPills}
          <div class="lab-prompt">${prompt}</div>
          ${baseLine}
          <div class="${optionClass}" role="group" aria-label="${stage === 1 ? "Choose the derived word" : "Choose the grammatical form"}">
            ${options}
          </div>
          ${clue}
          <div class="lab-actions">
            ${stage === 2 ? `<button class="link-btn" type="button" data-action="back-to-formation">${icon("arrow-left")} Change the word</button>` : ""}
            ${isPractice ? `<button class="link-btn" type="button" data-action="hint">${icon("lightbulb")} ${state.hintFor === index ? "Hide hint" : "Need a hint?"}</button>` : ""}
            <span class="spacer"></span>
            <button class="btn btn-ghost btn-sm" type="button" data-action="close-lab">Close</button>
          </div>
        </div>
      </section>`;
  }

  /* Rendering: feedback ----------------------------------------------------- */
  function renderFeedback(ex) {
    if (!state.checked) return "";
    const results = state.results;
    const correctCount = results.filter(r => r.correct).length;
    const allCorrect = correctCount === results.length;
    const isReview = state.mode === "review";
    const stars = state.stars || 1;
    const title = isReview
      ? "Answer key"
      : allCorrect
        ? (stars === 3 ? "Perfectly formed!" : "Every form fits!")
        : correctCount === 0
          ? "Let's rebuild these"
          : `${correctCount} of ${results.length} correct`;
    const subtitle = isReview
      ? "Every transformation, with the reason it works."
      : allCorrect
        ? (stars === 3
          ? "Every word and every form is right."
          : "All blanks are right — your first tries just needed a little help.")
        : correctCount === 0
          ? "Read each explanation, then try the sentence again."
          : "A few forms need another look. The answer key shows each step.";
    const headerClass = allCorrect ? "perfect" : "mixed";
    const headIcon = allCorrect ? "check" : "lightbulb";

    const rows = ex.slots.map((slot, index) => {
      const result = results[index] || { correct: false };
      const draft = state.draft[index] || {};
      const chosen = result.chosen || draft.step2;
      let line;
      if (result.correct) {
        line = `<span class="result-answer">${escapeHtml(slot.grammar.correct)}</span>`;
      } else if (result.step1Ok === false) {
        const chosenForm = result.step1 ? escapeHtml(result.step1) : "—";
        line = `<span class="result-answer wrong">${chosenForm}</span><span class="result-arrow">→</span><span class="result-correct">${escapeHtml(slot.form)} → ${escapeHtml(slot.grammar.correct)}</span>`;
      } else {
        const chosenText = chosen ? escapeHtml(chosen) : "—";
        line = `<span class="result-answer wrong">${chosenText}</span><span class="result-arrow">→</span><span class="result-correct">${escapeHtml(slot.grammar.correct)}</span>`;
      }
      const formationIssue = !result.correct && result.step1Ok === false;
      const note = formationIssue
        ? "The formation step picked a different word class. Compare the correct chain above."
        : DATA.formationNotes[slot.form] || "";
      return `
        <div class="result-row" data-result-slot="${index}">
          <span class="result-icon${result.correct ? "" : " wrong"}">${icon(result.correct ? "check" : "close")}</span>
          <div class="result-main">
            <div class="result-line">
              <span class="result-num">${index + 1}</span>
              <span class="result-base">${escapeHtml(slot.base)}</span>
              <span class="result-arrow">${icon("arrow-right")}</span>
              ${line}
            </div>
            <div class="result-why">${escapeHtml(slot.grammar.why)}</div>
            ${note ? `<div class="result-note">${icon("spark")} ${escapeHtml(note)}</div>` : ""}
          </div>
        </div>`;
    }).join("");

    let actions;
    if (state.mode === "test") {
      actions = `<span class="action-status-text">Test attempt ${allCorrect ? "complete" : "locked"}</span><span class="spacer"></span><button class="btn btn-primary" type="button" data-action="next">Next sentence ${icon("arrow-right")}</button>`;
    } else if (state.mode === "review") {
      actions = `<button class="btn btn-ghost btn-sm" type="button" data-action="practice-sentence">${icon("lightbulb")} Practise this sentence</button><span class="spacer"></span><button class="btn btn-primary" type="button" data-action="next">Next sentence ${icon("arrow-right")}</button>`;
    } else if (!allCorrect) {
      actions = `<button class="btn btn-ghost btn-sm" type="button" data-action="reset-exercise">${icon("reset")} Start over</button><span class="spacer"></span><button class="btn btn-soft" type="button" data-action="retry">${icon("reset")} Fix mistakes</button><button class="btn btn-primary" type="button" data-action="next">Next sentence ${icon("arrow-right")}</button>`;
    } else {
      actions = `<button class="btn btn-ghost btn-sm" type="button" data-action="reset-exercise">${icon("reset")} Try again</button><span class="spacer"></span><button class="btn btn-primary" type="button" data-action="next">Next sentence ${icon("arrow-right")}</button>`;
    }

    return `
      <section class="feedback" id="feedback" aria-label="Answer feedback" aria-live="polite">
        <div class="feedback-head ${headerClass}">
          <span class="feedback-icon">${icon(headIcon)}</span>
          <div class="feedback-copy">
            <div class="feedback-title">${title}</div>
            <div class="feedback-sub">${subtitle}</div>
          </div>
          ${isReview ? "" : `<div class="star-row" aria-label="${stars} out of 3 stars">
            ${[1, 2, 3].map(n => `<svg class="icon star${n <= stars ? " on" : ""}" aria-hidden="true"><use href="#i-star"></use></svg>`).join("")}
          </div>`}
          <div class="feedback-score">${correctCount}/${results.length}<small>blanks</small></div>
        </div>
        <div class="feedback-body">${rows}</div>
        <div class="feedback-actions">${actions}</div>
      </section>`;
  }

  /* Rendering: workspace ---------------------------------------------------- */
  function renderWorkspace() {
    const ex = currentExercise();
    const filled = filledCount(ex);
    const ready = allFilled(ex);
    const completed = state.progress.completed[ex.id];
    const total = ex.slots.length;
    const modeNote = state.mode === "practice"
      ? "Practice · hints on"
      : state.mode === "test"
        ? "Test · one attempt"
        : "Review · answer key";
    const instruction = state.mode === "practice"
      ? "Tap a blank, build the word, then fit the grammar."
      : state.mode === "test"
        ? "No clues this time. Fill every blank, then check once."
        : "Study each transformation — every blank is already solved.";

    const difficulty = [1, 2, 3].map(n => `<span class="dot${n <= ex.difficulty ? " on" : ""}"></span>`).join("");
    const completedBadge = completed
      ? `<span class="exercise-count completed-badge">${icon("star")} ${completed.stars}-star best</span>`
      : "";

    const sentenceFoot = renderSentenceFoot(ex);
    const lab = renderLab(ex);
    const feedback = renderFeedback(ex);

    const actionBar = state.checked || state.mode === "review" ? "" : `
      <div class="action-bar">
        <div class="action-status">
          <div class="action-status-text">${filled} of ${total} blanks filled</div>
          <div class="action-status-sub">${state.mode === "test" ? "One attempt — check when you are ready." : "Enter checks the sentence when every blank is filled."}</div>
          <div class="fill-track"><div class="fill-bar" style="--fill: ${total ? Math.round((filled / total) * 100) : 0}%"></div></div>
        </div>
        <div class="action-buttons">
          <button class="btn btn-ghost" type="button" data-action="reset-exercise">${icon("reset")} Start over</button>
          <button class="btn btn-primary check-btn${ready ? " is-ready" : ""}" type="button" data-action="check"${ready ? "" : " disabled"}>
            ${icon("check")} Check answers
          </button>
        </div>
      </div>`;

    $("#workspace").innerHTML = `
      <article class="exercise-card${state.xray ? " xray-on" : ""}" aria-labelledby="exerciseTitle">
        <div class="card-accent"></div>
        <div class="exercise-head">
          <div>
            <div class="exercise-kicker">
              <span class="exercise-count">Sentence ${String(ex.id).padStart(2, "0")} / ${TOTAL_EXERCISES}</span>
              <span class="difficulty" title="Difficulty">${difficulty}<span class="label">${modeNote}</span></span>
              ${completedBadge}
            </div>
            <h1 class="exercise-title" id="exerciseTitle">${escapeHtml(TITLES[ex.id] || "Word formation")}</h1>
            <p class="exercise-instruction">${instruction}</p>
          </div>
          <div class="exercise-tools">
            <button class="btn btn-ghost btn-sm${state.xray ? " is-on" : ""}" type="button" data-action="xray" aria-pressed="${state.xray}" title="Highlight context clues">${icon("xray")} X-Ray</button>
            <button class="icon-btn nav-btn" type="button" data-action="prev" aria-label="Previous sentence" title="Previous sentence"${ex.id === 1 ? " disabled" : ""}>${icon("arrow-left")}</button>
            <button class="icon-btn nav-btn" type="button" data-action="next" aria-label="Next sentence" title="Next sentence">${icon("arrow-right")}</button>
          </div>
        </div>
        <div class="sentence-wrap">
          <p class="sentence">${renderSentence(ex)}</p>
          <div class="sentence-foot">${sentenceFoot}</div>
        </div>
        ${lab}
        ${feedback}
        ${actionBar}
      </article>`;
  }

  /* Rendering: progress panel ---------------------------------------------- */
  function renderProgress() {
    const t = totals();
    const ex = currentExercise();
    const pct = Math.round((t.count / TOTAL_EXERCISES) * 100);
    const unlocked = unlockedAchievements(t);
    const next = EXERCISES.find(item => !state.progress.completed[item.id]);

    const achievements = ACHIEVEMENTS.map(item => {
      const on = unlocked.includes(item.id);
      return `<div class="achievement ${on ? "is-unlocked" : "is-locked"}" title="${escapeHtml(item.desc)}">
        <span class="achievement-icon">${icon(on ? item.icon : "lock")}</span>
        <div>
          <div class="achievement-name">${escapeHtml(item.name)}</div>
          <div class="achievement-desc">${escapeHtml(item.desc)}</div>
        </div>
      </div>`;
    }).join("");

    const map = EXERCISES.map(item => {
      const done = state.progress.completed[item.id];
      const classes = ["map-cell"];
      if (done) classes.push("is-done");
      if (item.id === ex.id) classes.push("is-current");
      return `<button class="${classes.join(" ")}" type="button" data-action="go" data-id="${item.id}" title="Sentence ${item.id}${done ? ` · ${done.stars} stars` : ""}" aria-label="Go to sentence ${item.id}">${item.id}${done && Number(done.stars) === 3 ? `<svg class="icon mini-star" aria-hidden="true"><use href="#i-star"></use></svg>` : ""}</button>`;
    }).join("");

    $("#progressPanel").innerHTML = `
      <div class="progress-top">
        <div class="progress-ring" style="--p: ${pct}%">
          <div class="progress-ring-inner"><strong>${t.count}/${TOTAL_EXERCISES}</strong><span>complete</span></div>
        </div>
        <div class="progress-copy">
          <h2>Your progress</h2>
          <p>${t.count === 0 ? "Your first sentence is waiting." : `${pct}% of the collection mastered.`}</p>
          ${next ? `<span class="next-up">${icon("arrow-right")} Next up: sentence ${next.id}</span>` : `<span class="next-up">${icon("trophy")} All sentences complete</span>`}
        </div>
      </div>
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card-label">${icon("target")} Accuracy</div>
          <div class="stat-card-value">${t.accuracy}<small>%</small></div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">${icon("star")} Stars</div>
          <div class="stat-card-value">${t.stars}<small>/ ${TOTAL_EXERCISES * 3}</small></div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">${icon("spark")} Perfect</div>
          <div class="stat-card-value">${t.perfect}<small>runs</small></div>
        </div>
        <div class="stat-card">
          <div class="stat-card-label">${icon("flame")} Streak</div>
          <div class="stat-card-value">${t.streak}<small>in a row</small></div>
        </div>
      </div>
      <div class="panel-section">
        <div class="section-head"><h3>Achievements</h3><span>${unlocked.length}/${ACHIEVEMENTS.length}</span></div>
        <div class="achievement-list">${achievements}</div>
      </div>
      <div class="panel-section">
        <div class="section-head"><h3>Sentence map</h3><span>${t.count} done</span></div>
        <div class="sentence-map">${map}</div>
      </div>
      <div class="reset-row">
        <span>Progress saved in this browser</span>
        <button class="link-btn reset-link" type="button" data-action="reset-progress">${icon("reset")} Reset</button>
      </div>`;
  }

  /* Rendering: word bank ---------------------------------------------------- */
  function bankGroup(key, label, dot, rows) {
    return `
      <details class="bank-group" data-group="${key}" open>
        <summary><span class="group-dot ${dot}"></span>${label}<span class="group-count">${rows.length}</span>${icon("chevron")}</summary>
        ${rows.join("")}
      </details>`;
  }

  function renderWordBank() {
    const nouns = DATA.reference.nouns.map(([base, form]) => `
      <div class="word-row" data-search="${escapeHtml(`${base} ${form}`.toLowerCase())}">
        <span class="word-base">${escapeHtml(base)}</span>
        <span class="word-arrow">${icon("arrow-right")}</span>
        <span class="word-forms"><b>${escapeHtml(form)}</b></span>
      </div>`);

    const adjectives = DATA.reference.adjectives.map(([base, adjective, adverb]) => `
      <div class="word-row" data-search="${escapeHtml(`${base} ${adjective} ${adverb}`.toLowerCase())}">
        <span class="word-base">${escapeHtml(base)}</span>
        <span class="word-arrow">${icon("arrow-right")}</span>
        <span class="word-forms"><b>${escapeHtml(adjective)}</b> · <span class="adv">${escapeHtml(adverb)}</span></span>
      </div>`);

    const verbs = DATA.reference.verbs.map(([base, form]) => `
      <div class="word-row" data-search="${escapeHtml(`${base} ${form}`.toLowerCase())}">
        <span class="word-base">${escapeHtml(base)}</span>
        <span class="word-arrow">${icon("arrow-right")}</span>
        <span class="word-forms"><b>${escapeHtml(form)}</b></span>
      </div>`);

    $("#bankContent").innerHTML =
      bankGroup("nouns", "Nouns", "nouns", nouns) +
      bankGroup("adjectives", "Adjectives → Adverbs", "adjectives", adjectives) +
      bankGroup("verbs", "Verbs", "verbs", verbs);

    state.bankRendered = true;
    applyBankFilter();
  }

  function applyBankFilter() {
    if (!state.bankRendered) return;
    const query = state.bankQuery;
    let anyVisible = false;

    $$(".bank-group").forEach(group => {
      const filterOk = state.bankFilter === "all" || state.bankFilter === group.dataset.group;
      let visibleRows = 0;
      $$(".word-row", group).forEach(row => {
        const matches = !query || row.dataset.search.includes(query);
        row.classList.toggle("is-hidden", !matches);
        if (matches) visibleRows += 1;
      });
      const visible = filterOk && visibleRows > 0;
      group.classList.toggle("is-hidden", !visible);
      if (visible) anyVisible = true;
      if (query) group.open = true;
    });

    const empty = $("#bankEmpty");
    const content = $("#bankContent");
    if (empty) empty.hidden = anyVisible;
    if (content) content.hidden = !anyVisible;

    const searchField = $(".search-field");
    if (searchField) searchField.classList.toggle("has-query", Boolean(query));
    const clear = $("#searchClear");
    if (clear) clear.hidden = !query;
  }

  /* Render all -------------------------------------------------------------- */
  function renderAll() {
    renderHeader();
    renderWorkspace();
    renderProgress();
    if (!state.bankRendered) renderWordBank();
    handlePendingScroll();
  }

  function handlePendingScroll() {
    const target = state.pendingScroll;
    state.pendingScroll = null;
    if (!target) return;
    requestAnimationFrame(() => {
      if (target === "lab") {
        const lab = $("#wordLab");
        if (lab) lab.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else if (target === "feedback") {
        const feedback = $("#feedback");
        if (feedback) feedback.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (target === "top") {
        const card = $(".exercise-card");
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  /* Navigation / mode ------------------------------------------------------- */
  function goToExercise(id, { scroll = true } = {}) {
    state.currentId = clamp(Number(id) || 1, 1, TOTAL_EXERCISES);
    saveState();
    resetDraft();
    state.pendingScroll = scroll ? "top" : null;
    renderAll();
  }

  function nextExercise() {
    const next = state.currentId >= TOTAL_EXERCISES ? 1 : state.currentId + 1;
    goToExercise(next);
  }

  function previousExercise() {
    if (state.currentId <= 1) return;
    goToExercise(state.currentId - 1);
  }

  function setMode(mode) {
    if (!["practice", "test", "review"].includes(mode) || mode === state.mode) return;
    state.mode = mode;
    saveState();
    resetDraft();
    renderAll();
    const messages = {
      practice: "Practice mode — hints and instant feedback are on.",
      test: "Test mode — no clues, one attempt.",
      review: "Review mode — the full answer key is open."
    };
    toast(messages[mode]);
  }

  /* Actions ---------------------------------------------------------------- */
  function openSlot(index) {
    if (state.checked) {
      const row = document.querySelector(`[data-result-slot="${index}"]`);
      if (row) {
        row.scrollIntoView({ behavior: "smooth", block: "center" });
        row.classList.add("is-highlight");
        window.setTimeout(() => row.classList.remove("is-highlight"), 1400);
      }
      return;
    }
    state.labToken += 1;
    state.activeSlot = index;
    state.stage = state.draft[index] && state.draft[index].step1 ? 2 : 1;
    state.wrong = null;
    state.hintFor = null;
    state.pendingScroll = "lab";
    renderWorkspace();
    handlePendingScroll();
  }

  function closeLab() {
    state.labToken += 1;
    state.activeSlot = null;
    renderWorkspace();
  }

  function selectOption(slotIndex, stage, word) {
    if (state.checked || state.mode === "review") return;
    const ex = currentExercise();
    const slot = ex.slots[slotIndex];
    if (!slot) return;

    state.wrong = null;
    state.hintFor = null;

    if (stage === 1) {
      if (state.mode === "practice" && word !== slot.form) {
        state.mistakes += 1;
        state.wrong = `${slotIndex}:${word}`;
        playSound("wrong");
        renderWorkspace();
        return;
      }
      state.draft[slotIndex] = { step1: word, step2: null };
      if (state.mode === "practice") playSound("correct");
      state.stage = 2;
      renderWorkspace();
      state.pendingScroll = "lab";
      handlePendingScroll();
      return;
    }

    const draft = state.draft[slotIndex] || {};
    if (!draft.step1) {
      state.stage = 1;
      renderWorkspace();
      return;
    }

    if (state.mode === "practice" && word !== slot.grammar.correct) {
      state.mistakes += 1;
      state.wrong = `${slotIndex}:${word}`;
      playSound("wrong");
      renderWorkspace();
      return;
    }

    state.draft[slotIndex] = { step1: draft.step1, step2: word };
    playSound("correct");
    state.stage = 2;

    const exerciseId = ex.id;
    const token = ++state.labToken;
    const filledNow = allFilled(ex);
    renderAll();

    if (filledNow) {
      state.activeSlot = null;
      state.pendingScroll = null;
      renderAll();
      toast("All blanks filled — check your sentence.");
      return;
    }

    window.setTimeout(() => {
      if (state.currentId !== exerciseId || state.labToken !== token || state.checked) return;
      const next = ex.slots.findIndex((_, index) =>
        index > slotIndex && !(state.draft[index] && state.draft[index].step2)
      );
      const fallback = ex.slots.findIndex((_, index) =>
        !(state.draft[index] && state.draft[index].step2)
      );
      const target = next >= 0 ? next : fallback;
      if (target >= 0) {
        state.activeSlot = target;
        state.stage = state.draft[target] && state.draft[target].step1 ? 2 : 1;
        state.wrong = null;
        state.hintFor = null;
        state.pendingScroll = "lab";
        renderAll();
      }
    }, 430);
  }

  function toggleXray() {
    if (state.mode === "test" && !state.checked) {
      toast("Context clues are hidden in Test mode.");
      return;
    }
    state.xray = !state.xray;
    renderWorkspace();
  }

  function showHint() {
    if (state.mode !== "practice" || state.activeSlot === null) return;
    state.hintFor = state.hintFor === state.activeSlot ? null : state.activeSlot;
    renderWorkspace();
  }

  function backToFormation() {
    if (state.activeSlot === null) return;
    state.draft[state.activeSlot] = { step1: null, step2: null };
    state.wrong = null;
    state.hintFor = null;
    state.stage = 1;
    renderWorkspace();
  }

  function clearDraft() {
    const ex = currentExercise();
    state.draft = {};
    state.checked = false;
    state.results = [];
    state.stars = 0;
    state.mistakes = 0;
    state.hintFor = null;
    state.wrong = null;
    state.xray = false;
    state.activeSlot = null;
    state.stage = 1;
    state.pendingScroll = "top";
    renderAll();
    toast(`Sentence ${ex.id} reset.`);
  }

  function checkAnswers() {
    const ex = currentExercise();
    if (state.mode === "review" || state.checked) return;
    if (!allFilled(ex)) {
      toast("Fill every blank before checking.");
      return;
    }

    const results = ex.slots.map((slot, index) => {
      const draft = state.draft[index] || {};
      const step1Ok = draft.step1 === slot.form;
      const step2Ok = draft.step2 === slot.grammar.correct;
      return {
        correct: step1Ok && step2Ok,
        step1Ok,
        step2Ok,
        chosen: draft.step2 || null,
        step1: draft.step1 || null
      };
    });

    const correctCount = results.filter(item => item.correct).length;
    let stars;
    if (correctCount === ex.slots.length) {
      if (state.mode === "test") stars = 3;
      else stars = state.mistakes === 0 ? 3 : state.mistakes <= 2 ? 2 : 1;
    } else if (correctCount >= ex.slots.length - 1) {
      stars = 2;
    } else {
      stars = 1;
    }

    state.checked = true;
    state.results = results;
    state.stars = stars;
    state.activeSlot = null;
    state.xray = false;
    state.wrong = null;
    state.hintFor = null;

    const before = new Set(unlockedAchievements(totals()));
    const summary = recordResult(ex, results, stars, state.mistakes);
    const afterTotals = totals();
    const newlyUnlocked = unlockedAchievements(afterTotals).filter(id => !before.has(id));

    if (correctCount === ex.slots.length) {
      playSound("win");
      burstConfetti();
    } else if (correctCount > 0) {
      playSound("correct");
    } else {
      playSound("wrong");
    }

    state.pendingScroll = "feedback";
    renderAll();

    if (newlyUnlocked.length) {
      const names = newlyUnlocked
        .map(id => ACHIEVEMENTS.find(item => item.id === id))
        .filter(Boolean)
        .map(item => item.name);
      window.setTimeout(() => toast(`Achievement unlocked: ${names.join(" · ")}`, 4200), 850);
    }

    if (state.mode === "test") {
      window.setTimeout(() => toast(`Test complete — ${summary.correct} of ${summary.total} correct.`, 3200), newlyUnlocked.length ? 4600 : 300);
    }
  }

  function retryMistakes() {
    if (state.mode !== "practice" || !state.checked) return;
    const ex = currentExercise();
    let firstWrong = null;
    ex.slots.forEach((_, index) => {
      if (!state.results[index] || !state.results[index].correct) {
        delete state.draft[index];
        if (firstWrong === null) firstWrong = index;
      }
    });
    state.checked = false;
    state.results = [];
    state.stars = 0;
    state.wrong = null;
    state.hintFor = null;
    state.xray = false;
    state.activeSlot = firstWrong !== null ? firstWrong : 0;
    state.stage = 1;
    state.pendingScroll = "lab";
    renderAll();
  }

  function practiceThisSentence() {
    state.mode = "practice";
    saveState();
    resetDraft({ review: false });
    state.pendingScroll = "top";
    renderAll();
    toast("Practice mode — build the sentence yourself.");
  }

  /* Word bank interactions -------------------------------------------------- */
  function updateBankFilter(filter) {
    state.bankFilter = filter;
    $$(".filter-chip").forEach(chip => chip.classList.toggle("is-active", chip.dataset.filter === filter));
    applyBankFilter();
  }

  function clearBankSearch() {
    state.bankQuery = "";
    const input = $("#bankSearch");
    if (input) input.value = "";
    applyBankFilter();
  }

  function openWordBank() {
    $("#wordbank").classList.add("is-open");
    $("#scrim").classList.add("is-open");
    document.body.style.overflow = "hidden";
    window.setTimeout(() => {
      const input = $("#bankSearch");
      if (input) input.focus();
    }, 280);
  }

  function closeWordBank() {
    $("#wordbank").classList.remove("is-open");
    $("#scrim").classList.remove("is-open");
    document.body.style.overflow = "";
  }

  /* Progress reset ---------------------------------------------------------- */
  function openResetDialog() {
    const dialog = $("#resetDialog");
    if (dialog && typeof dialog.showModal === "function") dialog.showModal();
  }

  function resetProgress() {
    state.progress = { completed: {}, order: [] };
    state.currentId = 1;
    state.mode = "practice";
    saveState();
    closeDialog("resetDialog");
    resetDraft({ review: false });
    state.pendingScroll = "top";
    renderAll();
    toast("Progress reset. A fresh start!");
  }

  function closeDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog && dialog.open) dialog.close();
  }

  /* Sound ------------------------------------------------------------------- */
  function ensureAudio() {
    if (!state.sound) return null;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return null;
    if (!audioCtx) audioCtx = new Audio();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function tone(ctx, frequency, offset, duration, type = "sine", volume = 0.045) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + offset;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playSound(kind) {
    if (!state.sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    if (kind === "correct") {
      tone(ctx, 587.33, 0, 0.12, "sine", 0.038);
      tone(ctx, 880, 0.09, 0.15, "sine", 0.032);
    } else if (kind === "wrong") {
      tone(ctx, 196, 0, 0.14, "triangle", 0.04);
      tone(ctx, 155.56, 0.1, 0.16, "triangle", 0.032);
    } else if (kind === "win") {
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
        tone(ctx, frequency, index * 0.085, 0.22, "sine", 0.038 - index * 0.004);
      });
    } else if (kind === "click") {
      tone(ctx, 420, 0, 0.05, "sine", 0.018);
    }
  }

  function toggleSound() {
    state.sound = !state.sound;
    saveState();
    renderHeader();
    if (state.sound) {
      playSound("correct");
      toast("Sound on.");
    } else {
      toast("Sound muted.");
    }
  }

  /* Theme ------------------------------------------------------------------- */
  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  }

  /* Confetti ---------------------------------------------------------------- */
  function burstConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = $("#confetti");
    if (!layer) return;
    const colors = ["#2563eb", "#10b981", "#f59e0b", "#7c3aed", "#ef4444", "#38bdf8"];
    for (let i = 0; i < 36; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 220)}px`);
      piece.style.setProperty("--spin", `${Math.round(360 + Math.random() * 720)}deg`);
      piece.style.setProperty("--dur", `${1.7 + Math.random() * 1.1}s`);
      piece.style.setProperty("--delay", `${Math.random() * 0.35}s`);
      piece.style.width = `${5 + Math.random() * 6}px`;
      piece.style.height = `${8 + Math.random() * 9}px`;
      layer.appendChild(piece);
      window.setTimeout(() => piece.remove(), 3400);
    }
  }

  /* Toast ------------------------------------------------------------------- */
  function toast(message, duration = 2800) {
    const element = $("#toast");
    if (!element) return;
    window.clearTimeout(toastTimer);
    element.textContent = message;
    element.classList.add("is-visible");
    toastTimer = window.setTimeout(() => element.classList.remove("is-visible"), duration);
  }

  /* Event wiring ------------------------------------------------------------ */
  function wireEvents() {
    document.addEventListener("click", event => {
      const option = event.target.closest(".option-btn");
      if (option) {
        selectOption(Number(option.dataset.slot), Number(option.dataset.optStage), option.dataset.word);
        return;
      }

      const blank = event.target.closest(".blank");
      if (blank) {
        openSlot(Number(blank.dataset.slot));
        return;
      }

      const modeButton = event.target.closest("[data-mode]");
      if (modeButton) {
        setMode(modeButton.dataset.mode);
        return;
      }

      const filter = event.target.closest("[data-filter]");
      if (filter) {
        updateBankFilter(filter.dataset.filter);
        return;
      }

      const closeDialogButton = event.target.closest("[data-close-dialog]");
      if (closeDialogButton) {
        closeDialog(closeDialogButton.dataset.closeDialog);
        return;
      }

      const actionElement = event.target.closest("[data-action]");
      if (!actionElement) return;
      const action = actionElement.dataset.action;

      switch (action) {
        case "xray":
          toggleXray();
          break;
        case "close-lab":
          closeLab();
          break;
        case "back-to-formation":
          backToFormation();
          break;
        case "hint":
          showHint();
          break;
        case "check":
          checkAnswers();
          break;
        case "retry":
          retryMistakes();
          break;
        case "reset-exercise":
          clearDraft();
          break;
        case "next":
          nextExercise();
          break;
        case "prev":
          previousExercise();
          break;
        case "go":
          closeWordBank();
          goToExercise(Number(actionElement.dataset.id));
          break;
        case "reset-progress":
          openResetDialog();
          break;
        case "practice-sentence":
          practiceThisSentence();
          break;
        case "close-wordbank":
          closeWordBank();
          break;
        case "clear-search":
          clearBankSearch();
          break;
        default:
          break;
      }
    });

    $("#themeToggle").addEventListener("click", toggleTheme);
    $("#soundToggle").addEventListener("click", toggleSound);
    $("#helpOpen").addEventListener("click", () => {
      const dialog = $("#helpDialog");
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
    $("#wordbankToggle").addEventListener("click", openWordBank);
    $("#scrim").addEventListener("click", closeWordBank);
    $("#resetConfirm").addEventListener("click", resetProgress);

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeWordBank();
    });

    const search = $("#bankSearch");
    search.addEventListener("input", () => {
      state.bankQuery = search.value.trim().toLowerCase();
      applyBankFilter();
    });

    $$("dialog").forEach(dialog => {
      dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
      });
    });

    document.addEventListener("keydown", event => {
      const target = event.target;
      const isTyping = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");
      const dialogOpen = $$("dialog[open]").length > 0;

      if (event.key === "/" && !isTyping && !dialogOpen) {
        event.preventDefault();
        if (window.innerWidth <= 900) openWordBank();
        else {
          const input = $("#bankSearch");
          if (input) {
            input.focus();
            input.select();
          }
        }
      }

      if (event.key === "Escape" && !dialogOpen) {
        if ($("#wordbank").classList.contains("is-open")) {
          closeWordBank();
        } else if (!state.checked && state.activeSlot !== null && state.mode !== "review") {
          closeLab();
        }
      }

      if (event.key === "Enter" && !isTyping && !dialogOpen) {
        const tag = target && target.tagName;
        if (tag === "BUTTON" || tag === "A") return;
        if (state.mode !== "review" && !state.checked && allFilled(currentExercise())) {
          event.preventDefault();
          checkAnswers();
        }
      }
    });
  }

  /* Boot -------------------------------------------------------------------- */
  applyTheme();
  resetDraft();
  wireEvents();
  renderAll();
})();
