# Changelog

All notable changes to **Kannada Flashcards** are documented here.
Versioning follows [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.

## [v1.5.1] - 2026-12-26
### Fixed
- **Compact Home screen layout (`styles.css`):** Tightened vertical padding, gaps, header text, and mode/footer card spacing on Home so the 3-pill language switcher (`English` · `தமிழ்` · `हिन्दी`) fits cleanly and keeps all bottom icons/buttons visible on mobile screens (while preserving `>= 44px` button touch targets).
- **Localized Letter of the visit (`app.js`):** The `#spotlightBtn` pill now updates immediately when switching between **English**, **தமிழ்**, and **हिन्दी** (prefix, letter label, and `lang` attribute).
- Cache-busted Service Worker (`kannada-flashcards-v1.5.1`).

## [v1.5.0] - 2026-12-26
### Added
- **Multi-language learning bridge (`English` · `தமிழ்` · `हिन्दी`):** Added compact 3-pill switcher on Home (`kannada_flashcards_lang_v1` in `localStorage`) backed by offline packs `i18n-ta.js` and `i18n-hi.js` covering all 187 core cards and all 510 Kagunita forms.
- **Script-to-script bridge chips & sound-gap notes:** Shows direct equivalents (e.g., `ಅ = அ`, `ಆ = आ`) and honest notes where Tamil/Hindi differ from Kannada (aspirated sounds, short/long `ಎ/ಏ` and `ಒ/ಓ`, retroflex `ಳ`).
- **Shareable deep links (`?lang=ta`, `?lang=hi`):** Opening a shared link automatically selects that learning language and saves it locally. The **Share** button includes `?lang=` when a non-English bridge is active.
- **Localized UI & MCQ Practice:** Switches `KN ↔ TA` / `KN ↔ HI` direction buttons, card hint toggle, Recall prompt labels, and MCQ choices using `lang="ta"` / `lang="hi"` attributes for accessibility. Custom cards fall back cleanly to English.
- Cache-busted Service Worker (`kannada-flashcards-v1.5.0`) caching `i18n-ta.js` and `i18n-hi.js`.


## [v1.4.6] - 2026-12-21
### Visual Polish
- **Compact mobile icons & vertical spacing (`styles.css`):** Scaled down mobile glyphs/icons (`.word-display`, `.mode-icon`, `.spotlight-char`) and tightened card, utility-row, and menu padding/gaps while keeping all buttons `>= 44px` tall so `← Previous`, `Next →`, `Shuffle`, and `Reset Level` stay visible above the bottom bar.
- Cache-busted Service Worker (`kannada-flashcards-v1.4.6`).

## [v1.4.5] - 2026-12-21
### Fixed
- **Kagunita (`KG`) next-letter progression (`app.js`):** Finishing a single consonant in **Learn**, **Recall**, or **Practice** now advances to the **next Kagunita consonant** (e.g., `KG · ಕ → KG · ಖ → … → KG · ಳ`) instead of jumping straight to `L1`. Advances to `L1` after `ಳ` or when studying `All 34`.
- **Fixed `undefined` suffix in Kagunita transliterations (`cards.js`):** Changed `c.stem + s.suffix + c.tag` to `c.stem + s.suffix + (c.tag || "")` (fixes `Ghahaundefined`, etc.).
- Cache-busted Service Worker (`kannada-flashcards-v1.4.5`).

## [v1.4.4] - 2026-12-21
### Visual Polish (Dark Mode & Mobile)
- **Dark-mode amber contrast:** Brightened `.badge-top`, `.goal-streak`, `.mode-indicator.practice`, `.btn-level-toggle`, `.card-label`, and `.option-key` to `#fde68a` in dark mode.
- **Balanced Practice filter:** `All` and `Practice only` now share the filter bar width evenly (`flex: 1`).
- **Tighter mobile Practice spacing:** Slightly trimmed vertical padding and gaps so `← Previous` and `Next →` sit comfortably above the fold.
- Cache-busted Service Worker (`kannada-flashcards-v1.4.4`).

## [v1.4.3] - 2026-12-21
### Changed & Fixed
- **Custom card level labels:** Fixed display to show `EV`, `V1`, `L1`, etc. instead of `LEV`, `LV1`.
- **`All` filter button width:** Set `#tabAll { min-width: 44px; }` in `styles.css`.
- **Wording update:** Replaced `"100% offline"` with `"Works offline"`.
- **GA4 privacy flags:** Added `allow_google_signals: false` and `allow_ad_personalization_signals: false` to `gtag('config', 'G-K1GRXE3FQV', ...)`.
- Cache-busted Service Worker (`kannada-flashcards-v1.4.3`).

## [v1.4.2] - 2026-12-21
### Changed & Fixed
- **Kept Google Analytics 4 (`G-K1GRXE3FQV`)** and updated `README.md` (removed *"zero external dependencies"*, documented GA4 accurately).
- **Unified Kagunita transliteration** (`KAGUNITA_SIGNS` in `cards.js`) to match `aa, ee, oo, ē, ō` across all decks (`ē (long)` and `ō (long)`).
- **v1.3.1 streak migration:** Preserves existing streaks on upgrade when `streakEarnedDate` is missing from older saved `goalState`.
- **Goal plan migration:** Automatically migrates saved daily goals of `10 → 12` and `30 → 24`.
- **Touch targets:** All `<button>` elements now have `min-height: 44px` in `styles.css`.
- **Android packaging docs & scripts:** Added `app.js`, `cards.js`, and `styles.css` to the `README.md` copy list and restored `cap:add`, `cap:sync`, and `cap:open` scripts in `package.json`.
- Cache-busted Service Worker (`kannada-flashcards-v1.4.2`).

## [v1.4.1] - 2026-12-21
### Fixed
- **Restored `#practiceFilterRow`, `#tabAll`, and `#tabPractice`** in `index.html` right above the Practice card (fixes startup crash that prevented cards from rendering in Learn, Recall, and Practice).
- **Matched custom card form IDs** (`#editCardId`, `#newLevel`, `#newWord`, `#newTranslit`, `#newEnglish`, `#newTip`) between `index.html` and `app.js`, and consolidated add/edit into a single submit handler.
- **Always show custom card list** (`renderCustomCardManager()`) directly inside `openModal()` every time the pop-up opens, plus after saving/editing/deleting.
- Cache-busted Service Worker (`kannada-flashcards-v1.4.1`).

### Added
- **Headless browser test suite (`tests/browser-test.js`)** that launches real Chromium, verifies **Learn**, **Recall**, and **Practice** render cards, tests **adding, editing, and deleting** a custom card, and fails on any console error.

## [v1.4.0] - 2026-12-21
### Architecture & Testing
- Split single-file `index.html` into modular **`index.html`**, **`styles.css`**, **`cards.js`**, and **`app.js`**.
- Updated `sw.js` (`kannada-flashcards-v1.4.0`) to cache all modular files offline while keeping `tests/` out of the cache.
- Added automated test suite **`tests/run-tests.js`** (`npm test`).

### Accessibility & UX
- Moved **`All / Practice only`** filter directly onto the **Practice** screen (no longer hidden inside Change level).
- Raised amber button and badge contrast to pass WCAG AA (`>= 4.5:1`) in light and dark themes.
- Enlarged **Flag (`⚑`)**, **Home**, and **Change level** tap areas to at least `44×44 px`.
- Added `lang="kn"` to Kannada script elements across Home, Learn, Recall, Practice, and Custom Cards.
- Added keyboard focus trapping (`Tab` / `Shift+Tab`) inside all open modals with focus restoration on close.

### Custom Card Management
- Added **edit**, **delete**, **export (JSON)**, and **import (JSON)** with strict schema validation and safe `textContent` rendering.

## [v1.3.3] - 2026-12-21
### Security & Reliability
- Replaced all dynamic `innerHTML` rendering (`optionsContainer`, `levelsGrid`, `homeMasteryStat`, `spotlightText`) with safe `textContent` DOM nodes.
- Updated `sw.js` cache cleanup to delete **only** old caches starting with `"kannada-flashcards-"` and bumped cache to `kannada-flashcards-v1.3.3`.

### Curriculum & Pedagogy Fixes
- Fixed `"Kaudhi"` → `"Kaudi"` (`#L3-12`).
- Corrected long vowel sound descriptions for `ಓ`, `ಕೇ` (`ಕೇಸರಿ`), and `ಕೋ` (`ಕೋತಿ`) — clearly explained as long `e`/`o`, not `ee`/`oo`.
- Unified long-vowel transliteration across all decks (`aa`, `ee`, `oo` + `ē`, `ō`), including `Kaage`, `Kōti`, `Mēke`, `Kēsari`, `Santōsha`, and `Ōta`.
- Rewrote `ಸಂತೋಷ` tip to reference only retroflex `ಷ` (removed mention of `ಶ` as retroflex).
- Applied Leitner due-card prioritization to decks of **15 cards or fewer** too (`V1`, single-consonant `KG`).
- **Learn mode `✓ Got it`** marks cards seen without advancing their Leitner box (only **Recall** and **Practice** promote boxes).
- **Daily goal & streak fixes:** Streak now resets when yesterday's active goal was missed; pacing options updated accurately for 697 cards (`60d · 12`, `47d · 15`, `30d · 24`).

## [v1.3.2] - 2026-12-21
### Fixed
- **Practice > "Practice only" frozen session list:** Answering a card correctly no longer shrinks the list mid-session or shifts stale MCQ options/feedback onto the next card.
- **Anti-spam counting:** Repeated taps on the same card on the same day can no longer inflate the daily count, streak, or jump multiple Leitner boxes.
- **Reset Level confirmation:** Added a confirmation prompt before resetting a level, with a stronger warning when resetting `ALL`.

### Added
- **Restored `🔊 Listen` button** (`kn-IN` speech synthesis with graceful fallback message when unavailable on the device).
- **Restored `Hide/Show English hint` toggle** in **Learn** and **Recall** (persisted in `localStorage`).
- Cache-busted Service Worker (`kannada-flashcards-v1.3.2`).

## [v1.3.1] - 2026-12-21
### Added
- **Session resume (`kannada_flashcards_session_v1`):** Remembers your last mode, level, Kagunita consonant, quiz direction, and per-deck card index across visits.
- **Continue where you left off** banner button on Home (shown once a session exists) for 1-tap resume.
- Cache-busted Service Worker (`kannada-flashcards-v1.3.1`).

## [v1.3.0] - 2026-12-18
### Added
- **5-box Leitner spaced repetition** (intervals: 1, 3, 7, 14, 30 days) prioritizing due & shaky cards in Recall.
- **Reverse MCQ mode (`EN → KN`)** toggle inside Practice (see English sound → pick the right Kannada letter/word).
- **Optional 30 / 60-day card-based daily goal** (`Off`, `60d · 10`, `30d · 15`, `Fast · 30`) + gentle streak counter on Home.
- **Touch swipe navigation** (swipe left/right) with smooth slide transitions.
- **Automatic dark mode** (`prefers-color-scheme: dark`) using a soft warm-slate palette.
- **SVG progress ring** on Recall session completion summary.
- **Google Analytics 4 (`G-K1GRXE3FQV`)** with lightweight events (mode, level, Recall completion, quiz direction, goal, Share, Feedback) — skips cache in `sw.js` so offline mode stays spotless.

### Changed
- Leaner mobile header (`1 / 15` merged into top bar) + `env(safe-area-inset-bottom)` spacing so `Previous / Next` sit comfortably in the thumb zone.
- Quieter card hierarchy: larger Kannada script (`62px`) with compact `#ID` and `⚑` icon tucked into the top row.
- Updated **About** modal privacy line for anonymous online GA4 stats.
- Cache-busted Service Worker (`kannada-flashcards-v1.3.0`).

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
