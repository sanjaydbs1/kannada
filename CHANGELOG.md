# Changelog

All notable changes to **Kannada Flashcards** are documented here.
Versioning follows [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.

## [v1.2.0] - 2026-12-18
### Added
- Colorful Home screen with scattered pastel Kannada letters, gentle floating drift, turmeric-and-vermilion top ribbon, and interactive **Letter of the visit** pill (pure CSS, zero images).
- **Audio-first `🔊 Listen` button** using built-in offline device `kn-IN` speech synthesis with graceful fallback when unavailable.
- Optional **`Hide English hint` / `Show English hint`** toggle in Learn and Recall (persisted in `localStorage`).
- **Look-Alike Pairs (`LA`)** deck (18 cards covering `ಬ/ಭ`, `ಪ/ಫ`, `ದ/ಧ`, `ಘ/ಧ`, `ಮ/ಯ`, `ನ/ಣ`, `ಲ/ಳ`, `ಶ/ಷ`, `ಟ/ತ`).
- **Everyday Words & Numbers (`EV`)** deck (20 cards: numbers 1–10 + essential greetings/words).
- **1-tap `Share` button** on Home screen (`navigator.share` with copy-link fallback).
- **About** modal and subtle creator credit (**Built by Sanjay · Built with AI**) on Home screen.
- Cache-busted Service Worker (`kannada-flashcards-v1.2.0`).

## [v1.1.0] - 2026-12-18
### Added
- Non-repeating **Recall** cycle history persisted in `localStorage` so `New 15 cards` always pulls unseen cards first on larger decks (`V2`, `KG · All 34`, `L1–L5`, `ALL`).
- Guaranteed reshuffled order on 15-card decks (`V1`, single-consonant `KG`) with a clear status toast.
- Visible app version (`v1.1.0`) on the Home screen and auto-attached to every feedback email.
- Cache-busted Service Worker (`kannada-flashcards-v1.1.0`) so returning users automatically receive updates.
- `CHANGELOG.md` for version tracking on GitHub.

### Changed
- Resetting a level (`Reset Level`) now also clears that level's Recall cycle history.

## [v1.0.0] - 2026-12-18
### Added
- Three study modes from the Home screen: **Learn** (answers shown), **Recall** (15 random cards), and **Practice** (4-option English transliteration MCQ).
- Complete Karnataka KTBS 2026–27 curriculum (659 cards): `V1` Vowels (15), `V2` Consonants (34), `KG` Kagunita (34 consonants × 15 vowel signs = 510), and `L1–L5` word decks (100).
- Clarified vowel sounds for `#V1-03` (`ಇ`), `#V1-08` (`ಎ`), and `#V1-09` (`ಏ`).
- Responsive layout: collapsible **`Current deck / Change level ▾`** bar on mobile, 2-column sidebar on desktop.
- End-of-lesson progression prompts (`V1 → V2 → KG → L1 → L2 → L3 → L4 → L5 → ALL`).
- Permanent card index IDs (`#V1-01`, `#KG-KA-AA`, `#L3-07`) and built-in email error reporting (`sanchins@gmail.com`).
- 100% offline-ready PWA (`manifest.json`, `sw.js`, `icon.svg`) and Capacitor Android config (`package.json`, `capacitor.config.json`).
