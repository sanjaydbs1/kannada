# Kannada Flashcards

**Live App:** [https://sanjaydbs1.github.io/kannada/](https://sanjaydbs1.github.io/kannada/)

A free, ad-free, **100% offline** Kannada script learning app built with zero external dependencies for school kids, parents, and beginners — aligned with the Karnataka KTBS Class 1 & 2 (2026–27) textbooks.

## Creator & Build Story
Built by **Sanjay** as an AI-assisted educational project designed to help learners read Kannada script step by step (breaking word-guessing habits), refined from real phone testing and hosted live on GitHub Pages.

- **Feedback / Error Reports:** `sanchins@gmail.com` (every card includes a permanent Index ID like `#V1-03` for quick reporting).
- **Kid-Safe & Private:** Zero ads, zero login, zero cookies — progress stays strictly on the user's device.

## What's Inside (697 Cards)
- **Learn** — Audio-first (`🔊 Listen`) with English equivalents, reading tips, and an optional **`Hide English hint`** toggle.
- **Recall** — Generates **15 fresh non-repeating cards** each session (persisted in `localStorage`).
- **Practice** — 4-option English transliteration MCQ quizzes with instant feedback, streaks, and `Practice only` review.
- **Complete Curriculum:**
  - `V1` Vowels (13 Swaras + 2 Yogavahas)
  - `V2` Consonants (25 Vargiya + 9 Avargiya)
  - `KG` Kagunita (all 34 consonants × 15 vowel signs = 510 forms)
  - `L1–L5` KTBS progressive word decks (100 words)
  - `LA` Look-Alike Pairs (18 cards)
  - `EV` Everyday Words & Numbers 1–10 (20 cards)
  - `ALL` Mixed practice + custom cards

## Package as a Standalone Android `.apk`
Copy `index.html`, `manifest.json`, `sw.js`, and `icon.svg` into a `www/` subfolder, then run:
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
