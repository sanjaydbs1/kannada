# Kannada Flashcards

A 100% offline Kannada script learning app built with zero external dependencies, organized around the Karnataka KTBS 2026–27 textbooks.

## What's Inside
- **Learn** — Shows Kannada script, English transliteration, meaning, and reading tip together.
- **Recall** — Generates a fresh **random set of 15 cards** every session (tap or press `Space` to reveal and self-rate).
- **Practice** — 4-option English transliteration MCQ test with instant feedback, streaks, and Practice-only review.
- **Complete Curriculum (659 cards):**
  - `V1` Vowels (13 Swaras + 2 Yogavahas)
  - `V2` Consonants (25 Vargiya + 9 Avargiya)
  - `KG` Kagunita (all 34 consonants × 15 vowel signs = 510 forms)
  - `L1–L5` Progressive word decks (100 textbook words)
  - `ALL` Mixed practice + custom cards saved in `localStorage`

## 1. Host on GitHub Pages (Free Live App + Offline PWA)
1. Create a new public repository on GitHub named `kannada-flashcards`.
2. Upload all files from this folder (`index.html`, `manifest.json`, `sw.js`, `icon.svg`, `README.md`, `package.json`, `capacitor.config.json`).
3. Go to **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. After ~1 minute, your live app URL will appear (`https://<your-username>.github.io/kannada-flashcards/`).
6. Open it on your Android phone in Chrome and tap **⋮ → Add to Home screen** to install it offline!

## 2. Package as a Standalone Android `.apk` (with Google Antigravity / Capacitor)
Copy `index.html`, `manifest.json`, `sw.js`, and `icon.svg` into a `www/` subfolder, then run:
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
From Android Studio (or Antigravity's Android plugin), select **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

## License
Personal educational project.
