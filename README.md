# WordCraft — Word Formation Master

**Live app:** [kuchurtep-cpu.github.io/wordcraft](https://kuchurtep-cpu.github.io/wordcraft/)

A polished, static web app for learning English word formation through a two-step **Word Lab**: first build the right word form, then choose the grammar form that fits the sentence context.

## What’s inside

- **23 practice sentences** with **58 blanks**, based on the provided word-formation materials.
- **Two-step mechanic per blank**
  - **Step 1 — Form the word:** choose the correct derived word from the word family.
  - **Step 2 — Grammar X-Ray:** choose the grammatical form that fits the context (plural, tense, adjective/adverb, etc.).
- **Three modes**
  - **Practice:** hints, instant feedback, and retry support.
  - **Test:** no hints, one attempt per check.
  - **Review:** full answer key with explanations.
- **Learning support**
  - Searchable/collapsible word bank with noun, adjective/adverb, and verb reference tables.
  - Context clue highlighting (X-Ray).
  - Per-blank explanations and formation notes.
- **Progress tracking**
  - Score, completion progress, star ratings, streaks, and achievements.
  - Progress saved locally in `localStorage`.
- **Polished UI**
  - Responsive card layout for desktop and mobile.
  - Light/dark theme toggle.
  - Smooth animations, confetti, and optional subtle sounds.

## Project structure

```text
.
├── .nojekyll       # Serve the site as-is on GitHub Pages
├── assets/
│   └── favicon.svg
├── css/
│   └── styles.css
├── js/
│   ├── app.js      # Application state, rendering, interactions
│   └── data.js     # Exercises, word families, reference tables
├── index.html      # App shell
└── README.md
```

## Run locally

This is a static site with no build step.

### Option 1: open directly
Open `index.html` in a browser.

### Option 2: serve locally (recommended)

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Data model

Exercise data lives in [`js/data.js`](./js/data.js) as `window.WORDCRAFT_DATA`.

Each blank includes:
- `base` — root/base word shown in the sentence
- `form` — target derived word (Stage 1 answer)
- `pos` — target part of speech
- `family` — word family key used by the Word Lab
- `grammar.options` — grammar choices for Stage 2
- `grammar.correct` — final correct answer
- `grammar.markers` — context clues highlighted by X-Ray
- `grammar.why` — explanation shown in feedback

## Tech

- Vanilla **HTML5 / CSS3 / JavaScript**
- No frameworks, no bundler
- Google Fonts loaded from the web; app works offline otherwise
- Local progress stored in browser `localStorage`

## Deploy to GitHub Pages

The repository is already configured: **Pages → Source: Deploy from a branch → `main` / `/ (root)`**.

To deploy your own copy:

1. Push the repository to GitHub.
2. In repository settings, enable **GitHub Pages** from the `main` branch, `/ (root)` folder.
3. The app will be available at your Pages URL.

The empty `.nojekyll` file keeps GitHub Pages from running Jekyll, so every asset is served exactly as committed.

## License

Educational project content based on the provided word-formation exercises.
