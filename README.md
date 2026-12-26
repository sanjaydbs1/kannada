# Kannada Flashcards

**Live App:** [https://sanjaydbs1.github.io/kannada/](https://sanjaydbs1.github.io/kannada/)

A free, ad-free, **offline-first** Kannada script learning app for school kids, parents, and beginners — aligned with the Karnataka KTBS Class 1 & 2 (2026–27) textbooks.

## Creator & Build Story
Built by **Sanjay** as an AI-assisted educational project designed to help learners read Kannada script step by step (breaking word-guessing habits), refined from real phone testing and hosted live on GitHub Pages.

- **Feedback / Error Reports:** `sanchins@gmail.com` (every card includes a permanent Index ID like `#V1-03` for quick reporting).
- **Kid-Safe & Private:** Zero ads, zero login — progress stays on your device. Anonymous online usage stats are measured via **Google Analytics 4** (skipped cleanly by the service worker when offline).

## What's Inside (697 Cards · English · தமிழ் · हिन्दी)
- **Language Bridge Switcher (`?lang=en|ta|hi`)** — Learn Kannada through **English**, **தமிழ் (Tamil)**, or **हिन्दी (Hindi/Devanagari)** with script-to-script bridge chips, honest sound-gap notes, and shareable deep links.
- **Learn** — Audio button (`🔊 Listen` with graceful fallback), English equivalents, reading tips, and an optional **`Hide English hint`** toggle.
- **Recall** — 5-box Leitner spaced repetition with **15 fresh non-repeating cards** per session (persisted in `localStorage`).
- **Practice** — 4-option MCQ quizzes in both `KN → EN` and Reverse `EN → KN` directions, with a visible **`All / Practice only`** filter and frozen review sessions.
- **Custom Cards** — Add, edit, delete, export JSON, and import validated JSON cards.
- **Complete Curriculum:**
  - `V1` Vowels (13 Swaras + 2 Yogavahas)
  - `V2` Consonants (25 Vargiya + 9 Avargiya)
  - `KG` Kagunita (all 34 consonants × 15 vowel signs = 510 forms, unified `aa, ee, oo, ē, ō` style)
  - `L1–L5` KTBS progressive word decks (100 words)
  - `LA` Look-Alike Pairs (18 cards)
  - `EV` Everyday Words & Numbers 1–10 (20 cards)
  - `ALL` Mixed practice + custom cards

## Automated Tests
```bash
npm test
npm run test:browser
```

## Package as a Standalone Android `.apk`
Copy `index.html`, `styles.css`, `cards.js`, `i18n-ta.js`, `i18n-hi.js`, `app.js`, `manifest.json`, `sw.js`, and `icon.svg` into a `www/` subfolder, then run:
```bash
npm install
npm run cap:add
npm run cap:sync
npm run cap:open
```
