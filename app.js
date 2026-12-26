/* Kannada Flashcards v1.5.1 — Application Logic Module */
(function () {
  "use strict";
  const DATA = window.KANNADA_DATA;
  const {
    LEVELS,
    KAGUNITA_SIGNS,
    KAGUNITA_CONSONANTS,
    defaultCards,
    buildKagunitaCards,
    formatCardIndex
  } = DATA;

  const VALID_LEVELS = new Set(["v1", "v2", "kg", "1", "2", "3", "4", "5", "la", "ev"]);

  function validateImportedCards(payload, existingCards = []) {
    if (!Array.isArray(payload)) {
      return { ok: false, error: "Import file must be a JSON array of cards." };
    }
    if (payload.length === 0) {
      return { ok: false, error: "Import file contains no cards." };
    }
    if (payload.length > 500) {
      return { ok: false, error: "Too many cards in one import (max 500)." };
    }
    const usedIds = new Set(existingCards.map((c) => String(c.id)));
    const imported = [];
    for (let i = 0; i < payload.length; i += 1) {
      const raw = payload[i];
      if (!raw || typeof raw !== "object") {
        return { ok: false, error: `Card #${i + 1} is not a valid object.` };
      }
      const word = String(raw.word || "").trim();
      const translit = String(raw.translit || "").trim();
      const english = String(raw.english || "").trim();
      const tip = String(raw.tip || "").trim();
      const levelStr = String(raw.level ?? "1").trim().toLowerCase();
      if (!word || !translit) {
        return { ok: false, error: `Card #${i + 1} must include both "word" and "translit".` };
      }
      if (word.length > 80 || translit.length > 100 || english.length > 140 || tip.length > 300) {
        return { ok: false, error: `Card #${i + 1} exceeds allowed text length.` };
      }
      const normLevel = VALID_LEVELS.has(levelStr) ? (/^[1-5]$/.test(levelStr) ? Number(levelStr) : levelStr) : 1;
      let id = String(raw.id || "").trim();
      if (!id || !id.startsWith("custom_") || usedIds.has(id)) {
        id = `custom_${Date.now()}_${i}_${Math.floor(Math.random() * 1000)}`;
      }
      usedIds.add(id);
      imported.push({ id, level: normLevel, word, translit, english, tip });
    }
    return { ok: true, cards: imported };
  }

  let lastFocusedBeforeModal = null;
  function getFocusable(container) {
    return Array.from(container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((el) => el.offsetParent !== null);
  }
  function trapModalKeydown(e, modalEl) {
    if (e.key !== "Tab") return;
    const items = getFocusable(modalEl);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  function rememberAndFocus(modalEl) {
    lastFocusedBeforeModal = document.activeElement;
    const items = getFocusable(modalEl);
    if (items.length > 0) setTimeout(() => items[0].focus(), 10);
  }
  function restoreFocus() {
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  }

    const APP_VERSION = "v1.5.1";
    const APP_URL = "https://sanjaydbs1.github.io/kannada/";
    const PROGRESS_KEY = "kannada_flashcards_progress_v5";
    const CUSTOM_CARDS_KEY = "kannada_flashcards_custom_v5";
    const RECALL_HISTORY_KEY = "kannada_flashcards_recall_history_v1";
    const LEITNER_KEY = "kannada_flashcards_leitner_v1";
    const GOAL_KEY = "kannada_flashcards_goal_v1";
    const SESSION_KEY = "kannada_flashcards_session_v1";
    const HIDE_HINT_KEY = "kannada_flashcards_hide_hint_v1";
    const LANG_KEY = "kannada_flashcards_lang_v1";
    const VALID_LANGS = new Set(["en", "ta", "hi"]);
    const EN_UI = {
      homeSub: "Learn · Recall · Practice — built on spaced repetition.",
      contTitle: "Continue where you left off",
      m1Name: "1. Learn",
      m1Pill: "Answers shown",
      m1Desc: "Study vowels, consonants, Kagunita, look-alikes, and words with English equivalents & tips.",
      m2Name: "2. Recall",
      m2Pill: "Spaced · 15 cards",
      m2Desc: "5-box Leitner recall drill: due & tricky cards come back sooner, unseen cards fill the rest.",
      m3Name: "3. Practice",
      m3Pill: "KN ↔ EN MCQ",
      m3Desc: "4-option quizzes in both directions—Kannada → English and Reverse English → Kannada.",
      dirA: "KN → EN",
      dirB: "EN → KN",
      tabAll: "All",
      tabPractice: "Practice only",
      hideHint: "Hide English hint",
      showHint: "Show English hint",
      hintHiddenMsg: 'English hint hidden — tap "Show English hint" to view.',
      listen: "🔊 Listen",
      reveal: "Reveal answer",
      promptHint: "Say it aloud first, then tap to check.",
      flagReview: "Flag for review",
      gotIt: "✓ Got it",
      needPractice: "Need practice",
      prev: "← Previous",
      next: "Next →",
      recallLabel: "Recall",
      learnLabel: "Learn",
      practiceLabel: "Practice",
      spotlightPrefix: "Letter of the visit: "
    };
    const RECALL_SET_SIZE = 15;
    const FEEDBACK_EMAIL = "sanchins@gmail.com";
    const LEITNER_DAYS = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };
    const DAY_MS = 24 * 60 * 60 * 1000;

    function trackEvent(name, params) {
      try {
        if (typeof window.gtag === "function") window.gtag("event", name, params || {});
      } catch (e) {}
    }
    // App State
    let customCards = loadJSON(CUSTOM_CARDS_KEY, []);
    let progress = loadJSON(PROGRESS_KEY, {});
    let leitner = loadJSON(LEITNER_KEY, {}); // cardId -> { box: 1..5, due: timestamp }
    let recallHistory = loadJSON(RECALL_HISTORY_KEY, {});
    let goalState = loadJSON(GOAL_KEY, { target: 15, todayCount: 0, lastDate: "", streak: 0, streakEarnedDate: "", countedCardIds: [] });
    // Item 8 & 9: Backward-compatible migration from v1.3.1
    {
      let migrated = false;
      if (goalState.target === 10) { goalState.target = 12; migrated = true; }
      else if (goalState.target === 30) { goalState.target = 24; migrated = true; }
      if (goalState.streakEarnedDate === undefined) {
        goalState.streakEarnedDate = (goalState.streak || 0) > 0 && goalState.lastDate ? goalState.lastDate : "";
        migrated = true;
      }
      if (!Array.isArray(goalState.countedCardIds)) {
        goalState.countedCardIds = [];
        migrated = true;
      }
      if (migrated) saveJSON(GOAL_KEY, goalState);
    }

    let sessionState = loadJSON(SESSION_KEY, {
      mode: "",
      level: "v1",
      kg: "all",
      index: 0,
      quizDirection: "kn_en",
      lastIndexByDeck: {},
      updatedAt: 0
    });

    let appMode = "home";
    let activeLevel = LEVELS.some((l) => l.id === sessionState.level) ? sessionState.level : "v1";
    let activeKgConsonant = sessionState.kg || "all";
    let filterMode = "all";
    let quizDirection = sessionState.quizDirection === "en_kn" ? "en_kn" : "kn_en"; // "kn_en" | "en_kn"

    let hideEnglishHint = loadJSON(HIDE_HINT_KEY, false) === true;
    let activeLang = (function () {
      try {
        const param = new URLSearchParams(window.location.search).get("lang");
        const norm = param ? param.trim().toLowerCase() : "";
        if (VALID_LANGS.has(norm)) {
          saveJSON(LANG_KEY, norm);
          return norm;
        }
      } catch (e) {}
      const saved = String(loadJSON(LANG_KEY, "en") || "en").toLowerCase();
      return VALID_LANGS.has(saved) ? saved : "en";
    })();

    function getLangPack() {
      if (activeLang === "ta" && window.KANNADA_I18N_TA) return window.KANNADA_I18N_TA;
      if (activeLang === "hi" && window.KANNADA_I18N_HI) return window.KANNADA_I18N_HI;
      return null;
    }
    function getUI() {
      const pack = getLangPack();
      return pack && pack.ui ? { ...EN_UI, ...pack.ui } : EN_UI;
    }
    function getLocalizedCard(card) {
      if (!card) return { bridge: "", translit: "", meaning: "", tip: "", note: "", scriptLang: "en" };
      const pack = getLangPack();
      if (pack && typeof pack.getCard === "function") {
        const loc = pack.getCard(card);
        if (loc && loc.translit) {
          return {
            bridge: loc.bridge || `${card.word} = ${loc.translit}`,
            translit: loc.translit,
            meaning: loc.meaning || card.english || "",
            tip: loc.tip || card.tip || "",
            note: loc.note || "",
            scriptLang: pack.code
          };
        }
      }
      return {
        bridge: "",
        translit: card.translit,
        meaning: card.english || "Kannada practice item",
        tip: card.tip || "Read each letter and vowel sign carefully.",
        note: "",
        scriptLang: "en"
      };
    }
    function getShareUrl() {
      return activeLang === "en" ? APP_URL : `${APP_URL}?lang=${activeLang}`;
    }
    let practiceOnlyDeck = [];
    let deckOrder = [];
    let currentIndex = 0;

    let recallDeck = [];
    let recallIndex = 0;
    let recallRevealed = false;
    let recallResults = {};
    let recallFinished = false;
    let lastRecallOrderKey = "";

    let currentChoices = [];
    let selectedChoiceIndex = null;
    let streak = 0;
    let toastTimer = null;
    let currentFeedbackContext = "General feedback";
    let currentFeedbackCardId = "";

    // DOM Elements
    const mainEl = document.querySelector("main");
    const bgLetters = document.getElementById("bgLetters");
    const homeView = document.getElementById("homeView");
    const workspaceView = document.getElementById("workspaceView");
    const homeMasteryStat = document.getElementById("homeMasteryStat");
    const homeSubtitle = document.getElementById("homeSubtitle");
    const continueTitle = document.getElementById("continueTitle");
    const m1Title = document.getElementById("m1Title");
    const m1Pill = document.getElementById("m1Pill");
    const m1Desc = document.getElementById("m1Desc");
    const m2Title = document.getElementById("m2Title");
    const m2Pill = document.getElementById("m2Pill");
    const m2Desc = document.getElementById("m2Desc");
    const m3Title = document.getElementById("m3Title");
    const m3Pill = document.getElementById("m3Pill");
    const m3Desc = document.getElementById("m3Desc");
    const langPills = Array.from(document.querySelectorAll(".lang-pill"));
    const langShareHint = document.getElementById("langShareHint");
    const learnBridgeChip = document.getElementById("learnBridgeChip");
    const learnBridgeNote = document.getElementById("learnBridgeNote");
    const recallBridgeChip = document.getElementById("recallBridgeChip");
    const recallBridgeNote = document.getElementById("recallBridgeNote");
    const appVersionLabel = document.getElementById("appVersionLabel");
    const spotlightBtn = document.getElementById("spotlightBtn");
    const spotlightChar = document.getElementById("spotlightChar");
    const spotlightText = document.getElementById("spotlightText");
    const continueBanner = document.getElementById("continueBanner");
    const continueSubText = document.getElementById("continueSubText");
    const goalSummaryText = document.getElementById("goalSummaryText");
    const streakBadge = document.getElementById("streakBadge");
    const goalProgressBar = document.getElementById("goalProgressBar");
    const goalPills = Array.from(document.querySelectorAll(".goal-pill"));

    const goLearnBtn = document.getElementById("goLearnBtn");
    const goRecallBtn = document.getElementById("goRecallBtn");
    const goPracticeBtn = document.getElementById("goPracticeBtn");
    const homeShareBtn = document.getElementById("homeShareBtn");
    const homeAddCardBtn = document.getElementById("homeAddCardBtn");
    const homeAboutBtn = document.getElementById("homeAboutBtn");
    const homeFeedbackBtn = document.getElementById("homeFeedbackBtn");

    const homeBackBtn = document.getElementById("homeBackBtn");
    const cardCounter = document.getElementById("cardCounter");
    const modeIndicator = document.getElementById("modeIndicator");
    const progressBar = document.getElementById("progressBar");
    const workspaceSidebar = document.getElementById("workspaceSidebar");
    const levelToggleBtn = document.getElementById("levelToggleBtn");
    const levelToggleText = document.getElementById("levelToggleText");
    const levelToggleAction = document.getElementById("levelToggleAction");
    const levelToggleArrow = document.getElementById("levelToggleArrow");
    const closeDrawerBtn = document.getElementById("closeDrawerBtn");

    const levelsGrid = document.getElementById("levelsGrid");
    const levelInfoTitle = document.getElementById("levelInfoTitle");
    const levelInfoDesc = document.getElementById("levelInfoDesc");
    const kgBar = document.getElementById("kgBar");
    const kgChips = document.getElementById("kgChips");
    const kgActiveLabel = document.getElementById("kgActiveLabel");
    const gotItCount = document.getElementById("gotItCount");
    const practiceCount = document.getElementById("practiceCount");
    const practiceFilterRow = document.getElementById("practiceFilterRow");
    const tabAll = document.getElementById("tabAll");
    const tabPractice = document.getElementById("tabPractice");
    const addCardBtn = document.getElementById("addCardBtn");

    const learnCardSection = document.getElementById("learnCardSection");
    const learnLevelTag = document.getElementById("learnLevelTag");
    const learnIdBadge = document.getElementById("learnIdBadge");
    const learnBoxBadge = document.getElementById("learnBoxBadge");
    const learnStatusBadge = document.getElementById("learnStatusBadge");
    const learnReportBtn = document.getElementById("learnReportBtn");
    const learnListenBtn = document.getElementById("learnListenBtn");
    const learnHintToggleBtn = document.getElementById("learnHintToggleBtn");
    const learnHintHiddenMsg = document.getElementById("learnHintHiddenMsg");
    const recallListenBtn = document.getElementById("recallListenBtn");
    const recallHintToggleBtn = document.getElementById("recallHintToggleBtn");
    const recallHintHiddenMsg = document.getElementById("recallHintHiddenMsg");
    const learnWord = document.getElementById("learnWord");
    const learnTranslit = document.getElementById("learnTranslit");
    const learnEnglish = document.getElementById("learnEnglish");
    const learnTip = document.getElementById("learnTip");
    const learnPracticeBtn = document.getElementById("learnPracticeBtn");
    const learnGotItBtn = document.getElementById("learnGotItBtn");
    const learnCompleteBanner = document.getElementById("learnCompleteBanner");
    const learnCompleteTitle = document.getElementById("learnCompleteTitle");
    const learnGoRecallBtn = document.getElementById("learnGoRecallBtn");
    const learnNextLevelBtn = document.getElementById("learnNextLevelBtn");

    const recallCardSection = document.getElementById("recallCardSection");
    const recallActiveView = document.getElementById("recallActiveView");
    const recallSummaryView = document.getElementById("recallSummaryView");
    const recallLevelTag = document.getElementById("recallLevelTag");
    const recallIdBadge = document.getElementById("recallIdBadge");
    const recallBoxBadge = document.getElementById("recallBoxBadge");
    const recallStatusBadge = document.getElementById("recallStatusBadge");
    const recallReportBtn = document.getElementById("recallReportBtn");
    const recallTapArea = document.getElementById("recallTapArea");
    const recallWord = document.getElementById("recallWord");
    const recallPromptHint = document.getElementById("recallPromptHint");
    const revealRecallBtn = document.getElementById("revealRecallBtn");
    const recallAnswerBox = document.getElementById("recallAnswerBox");
    const recallTranslit = document.getElementById("recallTranslit");
    const recallEnglish = document.getElementById("recallEnglish");
    const recallTip = document.getElementById("recallTip");
    const recallRateRow = document.getElementById("recallRateRow");
    const recallNeedPracticeBtn = document.getElementById("recallNeedPracticeBtn");
    const recallGotItBtn = document.getElementById("recallGotItBtn");
    const recallRingCircle = document.getElementById("recallRingCircle");
    const recallRingText = document.getElementById("recallRingText");
    const summaryGoodCount = document.getElementById("summaryGoodCount");
    const summaryBadCount = document.getElementById("summaryBadCount");
    const summaryNewSetBtn = document.getElementById("summaryNewSetBtn");
    const summaryPracticeBtn = document.getElementById("summaryPracticeBtn");
    const summaryNextLevelBtn = document.getElementById("summaryNextLevelBtn");

    const practiceCardSection = document.getElementById("practiceCardSection");
    const activeCardView = document.getElementById("activeCardView");
    const emptyPracticeView = document.getElementById("emptyPracticeView");
    const cardLevelTag = document.getElementById("cardLevelTag");
    const practiceIdBadge = document.getElementById("practiceIdBadge");
    const cardStatusBadge = document.getElementById("cardStatusBadge");
    const practiceReportBtn = document.getElementById("practiceReportBtn");
    const dirKnEnBtn = document.getElementById("dirKnEnBtn");
    const dirEnKnBtn = document.getElementById("dirEnKnBtn");
    const frontWord = document.getElementById("frontWord");
    const optionsContainer = document.getElementById("optionsContainer");
    const feedbackPanel = document.getElementById("feedbackPanel");
    const feedbackTitle = document.getElementById("feedbackTitle");
    const feedbackDetail = document.getElementById("feedbackDetail");
    const practiceCompleteBanner = document.getElementById("practiceCompleteBanner");
    const practiceCompleteTitle = document.getElementById("practiceCompleteTitle");
    const practiceGoRecallBtn = document.getElementById("practiceGoRecallBtn");
    const practiceNextLevelBtn = document.getElementById("practiceNextLevelBtn");
    const backToAllBtn = document.getElementById("backToAllBtn");

    const navRow = document.getElementById("navRow");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const newRecallSetBtn = document.getElementById("newRecallSetBtn");
    const shuffleBtn = document.getElementById("shuffleBtn");
    const resetBtn = document.getElementById("resetBtn");
    const toast = document.getElementById("toast");

    // Modals
    const modalBackdrop = document.getElementById("modalBackdrop");
    const addCardForm = document.getElementById("addCardForm");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const cancelModalBtn = document.getElementById("cancelModalBtn");
    const editCardId = document.getElementById("editCardId");
    const newLevel = document.getElementById("newLevel");
    const newWord = document.getElementById("newWord");
    const newTranslit = document.getElementById("newTranslit");
    const newEnglish = document.getElementById("newEnglish");
    const newTip = document.getElementById("newTip");
    const modalTitleEl = document.getElementById("modalTitle");
    const formError = document.getElementById("formError");

    const feedbackModalBackdrop = document.getElementById("feedbackModalBackdrop");
    const feedbackForm = document.getElementById("feedbackForm");
    const closeFeedbackBtn = document.getElementById("closeFeedbackBtn");
    const fbContextBox = document.getElementById("fbContextBox");
    const fbType = document.getElementById("fbType");
    const fbMessage = document.getElementById("fbMessage");
    const fbError = document.getElementById("fbError");
    const copyFeedbackBtn = document.getElementById("copyFeedbackBtn");

    const aboutModalBackdrop = document.getElementById("aboutModalBackdrop");
    const closeAboutBtn = document.getElementById("closeAboutBtn");
    const closeAboutDoneBtn = document.getElementById("closeAboutDoneBtn");

    function loadJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }
    function saveJSON(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }
    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
    }
    function shuffleArray(list) {
      const arr = [...list];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    function animateCard(el, dir = 1) {
      el.style.setProperty("--slide-x", dir >= 0 ? "14px" : "-14px");
      el.classList.remove("card-animate");
      void el.offsetWidth;
      el.classList.add("card-animate");
    }

    // Daily goal helpers
    function todayKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    function syncDailyDate() {
      const today = todayKey();
      if (!Array.isArray(goalState.countedCardIds)) goalState.countedCardIds = [];
      if (goalState.lastDate !== today) {
        if (goalState.lastDate) {
          const diff = (new Date(today) - new Date(goalState.lastDate)) / DAY_MS;
          const missedYesterdayGoal = goalState.target > 0 && goalState.streakEarnedDate !== goalState.lastDate;
          if (diff > 1.5 || missedYesterdayGoal) goalState.streak = 0;
        }
        goalState.todayCount = 0;
        goalState.countedCardIds = [];
        goalState.lastDate = today;
        saveJSON(GOAL_KEY, goalState);
      }
    }
    function recordDailyActivity(cardId) {
      syncDailyDate();
      const today = todayKey();
      if (cardId) {
        if (goalState.countedCardIds.includes(cardId)) return false;
        goalState.countedCardIds.push(cardId);
      }
      const prev = goalState.todayCount || 0;
      goalState.todayCount = prev + 1;
      if (goalState.target > 0 && goalState.streakEarnedDate !== today && prev < goalState.target && goalState.todayCount >= goalState.target) {
        goalState.streak = (goalState.streak || 0) + 1;
        goalState.streakEarnedDate = today;
        showToast(`Daily goal reached! Day ${goalState.streak} streak`);
      }
      saveJSON(GOAL_KEY, goalState);
      return true;
    }

    // 5-Box Leitner Spaced Repetition update (capped to 1 upward box move per card per day)
    function updateLeitner(cardId, isCorrect) {
      const today = todayKey();
      const current = leitner[cardId] || { box: 1, due: 0, lastRatedDate: "" };
      if (isCorrect) {
        if (current.lastRatedDate === today && current.box) {
          return { movedUp: false, box: current.box };
        }
        const nextBox = Math.min(5, (current.box || 1) + 1);
        const days = LEITNER_DAYS[nextBox];
        leitner[cardId] = { box: nextBox, due: Date.now() + days * DAY_MS, lastRatedDate: today };
        saveJSON(LEITNER_KEY, leitner);
        return { movedUp: true, box: nextBox };
      } else {
        leitner[cardId] = { box: 1, due: Date.now(), lastRatedDate: today };
        saveJSON(LEITNER_KEY, leitner);
        return { movedUp: false, box: 1 };
      }
    }

    // Speech synthesis helper with graceful fallback
    function speakKannada(text) {
      if (!text) return;
      if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
        showToast("Audio not supported on this browser.");
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const knVoice = voices.find((v) => /kn[-_]IN/i.test(v.lang)) || voices.find((v) => /^kn/i.test(v.lang));
        if (voices.length > 0 && !knVoice) {
          showToast("Kannada voice isn't installed on this device.");
          return;
        }
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = knVoice ? knVoice.lang : "kn-IN";
        if (knVoice) utter.voice = knVoice;
        utter.rate = 0.85;
        utter.onerror = () => showToast("Audio unavailable on this device.");
        window.speechSynthesis.speak(utter);
      } catch (e) {
        showToast("Audio unavailable on this device.");
      }
    }

    function applyLanguageUI() {
      const ui = getUI();
      langPills.forEach((btn) => {
        const isAct = btn.dataset.lang === activeLang;
        btn.classList.toggle("active", isAct);
        btn.setAttribute("aria-pressed", String(isAct));
      });
      if (activeLang === "en") {
        langShareHint.classList.add("hidden");
        langShareHint.textContent = "";
      } else {
        langShareHint.textContent = `Share link: ?lang=${activeLang}`;
        langShareHint.classList.remove("hidden");
      }
      homeSubtitle.textContent = ui.homeSub;
      homeSubtitle.setAttribute("lang", activeLang);
      continueTitle.textContent = ui.contTitle;
      m1Title.textContent = ui.m1Name;
      m1Pill.textContent = ui.m1Pill;
      m1Desc.textContent = ui.m1Desc;
      m2Title.textContent = ui.m2Name;
      m2Pill.textContent = ui.m2Pill;
      m2Desc.textContent = ui.m2Desc;
      m3Title.textContent = ui.m3Name;
      m3Pill.textContent = ui.m3Pill;
      m3Desc.textContent = ui.m3Desc;

      dirKnEnBtn.textContent = ui.dirA;
      dirEnKnBtn.textContent = ui.dirB;
      tabAll.textContent = ui.tabAll;
      tabPractice.textContent = ui.tabPractice;
      learnListenBtn.textContent = ui.listen;
      recallListenBtn.textContent = ui.listen;
      revealRecallBtn.textContent = ui.reveal;
      recallPromptHint.textContent = ui.promptHint;
      learnPracticeBtn.textContent = ui.flagReview;
      learnGotItBtn.textContent = ui.gotIt;
      recallNeedPracticeBtn.textContent = ui.needPractice;
      recallGotItBtn.textContent = ui.gotIt;
      prevBtn.textContent = ui.prev;
      learnHintHiddenMsg.textContent = ui.hintHiddenMsg;
      recallHintHiddenMsg.textContent = ui.hintHiddenMsg;
      if (typeof renderSpotlight === "function") renderSpotlight();
    }

    function setLanguage(lang) {
      const norm = String(lang || "en").toLowerCase();
      if (!VALID_LANGS.has(norm) || norm === activeLang) return;
      activeLang = norm;
      saveJSON(LANG_KEY, activeLang);
      trackEvent("language_changed", { lang: activeLang });
      if (appMode === "practice") {
        const deck = getActivePracticeDeck();
        if (deck[currentIndex]) {
          selectedChoiceIndex = null;
          currentChoices = generateChoicesForCard(deck[currentIndex]);
        }
      }
      render();
      const label = activeLang === "ta" ? "தமிழ்" : activeLang === "hi" ? "हिन्दी" : "English";
      showToast(`Language: ${label}`);
    }

    function applyHintToggleUI() {
      const ui = getUI();
      const label = hideEnglishHint ? ui.showHint : ui.hideHint;
      learnHintToggleBtn.textContent = label;
      recallHintToggleBtn.textContent = label;
      learnHintToggleBtn.classList.toggle("active", hideEnglishHint);
      recallHintToggleBtn.classList.toggle("active", hideEnglishHint);
      learnHintHiddenMsg.classList.toggle("hidden", !hideEnglishHint);
      recallHintHiddenMsg.classList.toggle("hidden", !hideEnglishHint);
      learnTranslit.classList.toggle("hint-hidden", hideEnglishHint);
      learnEnglish.classList.toggle("hint-hidden", hideEnglishHint);
      recallTranslit.classList.toggle("hint-hidden", hideEnglishHint);
      recallEnglish.classList.toggle("hint-hidden", hideEnglishHint);
      learnBridgeChip.classList.toggle("hint-hidden", hideEnglishHint);
      learnBridgeNote.classList.toggle("hint-hidden", hideEnglishHint);
      recallBridgeChip.classList.toggle("hint-hidden", hideEnglishHint);
      recallBridgeNote.classList.toggle("hint-hidden", hideEnglishHint);
    }

    function toggleEnglishHint() {
      hideEnglishHint = !hideEnglishHint;
      saveJSON(HIDE_HINT_KEY, hideEnglishHint);
      applyHintToggleUI();
      showToast(hideEnglishHint ? "Hints hidden" : "Hints shown");
    }

    function isCardDue(cardId) {
      const entry = leitner[cardId];
      if (!entry) return false;
      return entry.due <= Date.now() || progress[cardId] === "practice";
    }

    function setBoxBadge(el, cardId) {
      const entry = leitner[cardId];
      if (entry && entry.box) {
        el.textContent = `Box ${entry.box}`;
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    }


    function getAllCards() {
      return [...defaultCards, ...buildKagunitaCards("all"), ...customCards];
    }
    function getCardsForLevel(levelId) {
      if (levelId === "kg") {
        const customKg = customCards.filter((c) => String(c.level) === "kg");
        return [...buildKagunitaCards(activeKgConsonant), ...customKg];
      }
      const all = getAllCards();
      if (levelId === "all") return all;
      return all.filter((c) => String(c.level) === String(levelId));
    }
    function rebuildDeckOrder(shouldShuffle = false) {
      const base = getCardsForLevel(activeLevel);
      deckOrder = shouldShuffle ? shuffleArray(base) : [...base];
    }
    function freezePracticeOnlyDeck() {
      practiceOnlyDeck = deckOrder.filter((c) => progress[c.id] === "practice" || isCardDue(c.id));
    }
    function getActivePracticeDeck() {
      if (filterMode === "practice") return practiceOnlyDeck;
      return deckOrder;
    }
    function getRecallDeckKey() {
      return activeLevel === "kg" ? `kg_${activeKgConsonant}` : activeLevel;
    }

    function saveSession() {
      if (appMode === "home") return;
      const deckKey = getRecallDeckKey();
      const idx = appMode === "recall" ? recallIndex : currentIndex;
      if (!sessionState.lastIndexByDeck || typeof sessionState.lastIndexByDeck !== "object") {
        sessionState.lastIndexByDeck = {};
      }
      if (appMode !== "recall") {
        sessionState.lastIndexByDeck[deckKey] = idx;
      }
      sessionState.mode = appMode;
      sessionState.level = activeLevel;
      sessionState.kg = activeKgConsonant;
      sessionState.index = idx;
      sessionState.quizDirection = quizDirection;
      sessionState.updatedAt = Date.now();
      saveJSON(SESSION_KEY, sessionState);
    }

    function getSavedDeckIndex(deckKey) {
      const map = sessionState.lastIndexByDeck || {};
      const val = Number(map[deckKey]);
      return Number.isFinite(val) && val > 0 ? val : 0;
    }

    function getSessionLabel() {
      const modeName = sessionState.mode === "learn" ? "Learn" : sessionState.mode === "recall" ? "Recall" : "Practice";
      const meta = LEVELS.find((l) => l.id === sessionState.level) || LEVELS[0];
      let levelLabel = meta.short;
      if (sessionState.level === "kg" && sessionState.kg && sessionState.kg !== "all") {
        const cObj = KAGUNITA_CONSONANTS.find((c) => c.id === sessionState.kg);
        if (cObj) levelLabel = `KG (${cObj.label})`;
      }
      if (sessionState.mode === "recall") {
        return `${modeName} · ${levelLabel} · 15-card set`;
      }
      const cardNum = (Number(sessionState.index) || 0) + 1;
      const ui = getUI();
      const dirText = sessionState.mode === "practice" ? ` · ${sessionState.quizDirection === "en_kn" ? ui.dirB : ui.dirA}` : "";
      return `${modeName} · ${levelLabel} · Card ${cardNum}${dirText}`;
    }

    // Smart Leitner-prioritized non-repeating Recall set (15 cards)
    function startNewRecallSet(showNotice = false) {
      const pool = getCardsForLevel(activeLevel);
      const deckKey = getRecallDeckKey();
      const targetSize = Math.min(RECALL_SET_SIZE, pool.length);
      let chosen = [];
      let toastMsg = "";

      if (pool.length <= RECALL_SET_SIZE) {
        const dueCards = shuffleArray(pool.filter((c) => isCardDue(c.id)));
        const otherCards = shuffleArray(pool.filter((c) => !isCardDue(c.id)));
        chosen = [...dueCards, ...otherCards];
        if (dueCards.length === 0) {
          let attempts = 0;
          while (chosen.map((c) => c.id).join(",") === lastRecallOrderKey && attempts < 6) {
            chosen = shuffleArray(pool);
            attempts += 1;
          }
          toastMsg = `Reshuffled all ${pool.length} cards!`;
        } else {
          toastMsg = `${dueCards.length} due card${dueCards.length > 1 ? "s" : ""} placed first!`;
        }
      } else {
        const dueCards = shuffleArray(pool.filter((c) => isCardDue(c.id)));
        const prevSeen = new Set(Array.isArray(recallHistory[deckKey]) ? recallHistory[deckKey] : []);
        const unseen = shuffleArray(pool.filter((c) => !isCardDue(c.id) && !prevSeen.has(c.id)));
        const rest = shuffleArray(pool.filter((c) => !isCardDue(c.id) && prevSeen.has(c.id)));

        chosen = [...dueCards.slice(0, targetSize)];
        if (chosen.length < targetSize) {
          chosen.push(...unseen.slice(0, targetSize - chosen.length));
        }
        if (chosen.length < targetSize) {
          chosen.push(...rest.slice(0, targetSize - chosen.length));
          recallHistory[deckKey] = chosen.map((c) => c.id);
        } else {
          recallHistory[deckKey] = [...prevSeen, ...chosen.map((c) => c.id)];
        }
        saveJSON(RECALL_HISTORY_KEY, recallHistory);
        toastMsg = dueCards.length > 0
          ? `${Math.min(dueCards.length, targetSize)} due cards prioritized!`
          : `${chosen.length} fresh cards (no repeats)!`;
      }

      recallDeck = pool.length <= RECALL_SET_SIZE ? chosen : shuffleArray(chosen);
      lastRecallOrderKey = recallDeck.map((c) => c.id).join(",");
      recallIndex = 0;
      recallRevealed = false;
      recallResults = {};
      recallFinished = false;
      if (showNotice) showToast(toastMsg);
      render();
    }

    function generateChoicesForCard(card) {
      const sourcePool = String(card.level) === "kg" && activeLevel === "kg"
        ? getCardsForLevel("kg")
        : getAllCards().filter((c) => String(c.level) === String(card.level));
      const targetLoc = getLocalizedCard(card);
      const getLabel = (c) => (quizDirection === "en_kn" ? c.word : getLocalizedCard(c).translit);
      const targetLabel = quizDirection === "en_kn" ? card.word : targetLoc.translit;
      let uniquePool = sourcePool.filter((c) => c.id !== card.id && getLabel(c) !== targetLabel);
      if (uniquePool.length < 3) {
        uniquePool = [...uniquePool, ...getAllCards().filter((c) => c.id !== card.id && getLabel(c) !== targetLabel)];
      }
      const seen = new Set([targetLabel]);
      const wrongCards = [];
      for (const cand of shuffleArray(uniquePool)) {
        const lbl = getLabel(cand);
        if (!seen.has(lbl)) {
          seen.add(lbl);
          wrongCards.push(cand);
          if (wrongCards.length === 3) break;
        }
      }
      return shuffleArray([
        { text: targetLabel, isCorrect: true },
        ...wrongCards.map((c) => ({ text: getLabel(c), isCorrect: false }))
      ]);
    }

    const LEVEL_ORDER = ["v1", "v2", "kg", "1", "2", "3", "4", "5", "la", "ev", "all"];
    function getNextLevelMeta(levelId) {
      if (String(levelId) === "kg" && activeKgConsonant && activeKgConsonant !== "all") {
        const cIdx = KAGUNITA_CONSONANTS.findIndex((c) => c.id === activeKgConsonant);
        if (cIdx !== -1 && cIdx < KAGUNITA_CONSONANTS.length - 1) {
          const nextC = KAGUNITA_CONSONANTS[cIdx + 1];
          return { id: "kg", kgConsonant: nextC.id, short: `KG · ${nextC.ch}`, label: nextC.label };
        }
      }
      const idx = LEVEL_ORDER.indexOf(String(levelId));
      if (idx === -1 || idx >= LEVEL_ORDER.length - 1) return null;
      return LEVELS.find((l) => l.id === LEVEL_ORDER[idx + 1]) || null;
    }
    function advanceToNextLevel() {
      const next = getNextLevelMeta(activeLevel);
      if (!next) return;
      if (next.kgConsonant) {
        selectKgConsonant(next.kgConsonant);
        showToast(`Moved to KG · ${next.label}!`);
        return;
      }
      selectLevel(next.id);
      showToast(`Moved to ${next.short} · ${next.label}!`);
    }

    function setDrawerOpen(isOpen) {
      workspaceSidebar.classList.toggle("open", isOpen);
      levelToggleBtn.setAttribute("aria-expanded", String(isOpen));
      levelToggleBtn.classList.toggle("is-open", isOpen);
      levelToggleAction.textContent = isOpen ? "Hide menu" : "Change level";
      levelToggleArrow.textContent = isOpen ? "▴" : "▾";
    }

    function setStatusBadge(el, cardId) {
      const status = progress[cardId];
      if (status === "got_it") {
        el.textContent = "Mastered";
        el.className = "status-badge status-mastered";
      } else if (status === "practice") {
        el.textContent = "Practice";
        el.className = "status-badge status-practice";
      } else {
        el.className = "status-badge hidden";
      }
    }

    function renderHome() {
      syncDailyDate();
      const all = getAllCards();
      const mastered = all.filter((c) => progress[c.id] === "got_it").length;
      homeMasteryStat.textContent = "Mastered: ";
      const hmStrong = document.createElement("strong");
      hmStrong.textContent = `${mastered} / ${all.length}`;
      homeMasteryStat.appendChild(hmStrong);

      const target = goalState.target || 0;
      const done = goalState.todayCount || 0;
      const estDays = target > 0 ? Math.ceil(all.length / target) : 0;
      goalSummaryText.textContent = target > 0 ? `Today: ${done} / ${target} cards (~${estDays}d for ${all.length})` : `Daily goal: Off (${done} today)`;
      streakBadge.textContent = `Day ${goalState.streak || 0} streak`;
      goalProgressBar.style.width = target > 0 ? `${Math.min(100, (done / target) * 100)}%` : "0%";
      goalPills.forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.goal) === target);
      });

      const hasSession = ["learn", "recall", "practice"].includes(sessionState.mode);
      continueBanner.classList.toggle("hidden", !hasSession);
      if (hasSession) continueSubText.textContent = getSessionLabel();
    }

    function renderKgChips() {
      kgChips.textContent = "";
      const activeObj = KAGUNITA_CONSONANTS.find((c) => c.id === activeKgConsonant);
      kgActiveLabel.textContent = activeKgConsonant === "all" ? "All 34 (510)" : `${activeObj ? activeObj.label : "ಕ"} (15)`;

      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "kg-chip all-chip" + (activeKgConsonant === "all" ? " active" : "");
      allBtn.textContent = "All 34";
      allBtn.addEventListener("click", () => selectKgConsonant("all"));
      kgChips.appendChild(allBtn);

      KAGUNITA_CONSONANTS.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "kg-chip" + (activeKgConsonant === c.id ? " active" : "");
        btn.title = c.label;
        btn.textContent = c.ch;
        btn.addEventListener("click", () => selectKgConsonant(c.id));
        kgChips.appendChild(btn);
      });
    }

    function renderLevels() {
      levelsGrid.textContent = "";
      LEVELS.forEach((lvl) => {
        const lvlCards = getCardsForLevel(lvl.id);
        const mastered = lvlCards.filter((c) => progress[c.id] === "got_it").length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "level-btn" + (activeLevel === lvl.id ? " active" : "");
        const topRow = document.createElement("div");
        topRow.className = "level-btn-top";
        const shortSpan = document.createElement("span");
        shortSpan.textContent = lvl.short;
        const countSpan = document.createElement("span");
        countSpan.className = "level-count";
        countSpan.textContent = `${mastered}/${lvlCards.length}`;
        topRow.appendChild(shortSpan);
        topRow.appendChild(countSpan);
        const nameDiv = document.createElement("div");
        nameDiv.className = "level-name";
        nameDiv.textContent = lvl.label;
        btn.appendChild(topRow);
        btn.appendChild(nameDiv);
        btn.addEventListener("click", () => selectLevel(lvl.id));
        levelsGrid.appendChild(btn);
      });
      const meta = LEVELS.find((l) => l.id === activeLevel) || LEVELS[0];
      levelInfoTitle.textContent = meta.title;
      levelInfoDesc.textContent = meta.desc;
      levelToggleText.textContent = `${meta.short} · ${meta.label}`;
      kgBar.classList.toggle("hidden", activeLevel !== "kg");
      if (activeLevel === "kg") renderKgChips();
    }

    function render() {
      applyLanguageUI();
      bgLetters.classList.toggle("hidden", appMode !== "home");
      if (appMode === "home") {
        homeView.classList.remove("hidden");
        workspaceView.classList.add("hidden");
        mainEl.classList.remove("workspace-wide");
        setDrawerOpen(false);
        renderHome();
        return;
      }

      homeView.classList.add("hidden");
      workspaceView.classList.remove("hidden");
      mainEl.classList.add("workspace-wide");
      renderLevels();

      const levelCards = getCardsForLevel(activeLevel);
      gotItCount.textContent = `${levelCards.filter((c) => progress[c.id] === "got_it").length}/${levelCards.length}`;
      practiceCount.textContent = levelCards.filter((c) => progress[c.id] === "practice" || isCardDue(c.id)).length;

      modeIndicator.className = `mode-indicator ${appMode}`;
      const ui = getUI();
      modeIndicator.textContent = appMode === "learn" ? ui.learnLabel : appMode === "recall" ? ui.recallLabel : ui.practiceLabel;
      newRecallSetBtn.classList.toggle("hidden", appMode !== "recall");
      shuffleBtn.classList.toggle("hidden", appMode === "recall");
      practiceFilterRow.classList.toggle("hidden", appMode !== "practice");
      learnCardSection.classList.toggle("hidden", appMode !== "learn");
      recallCardSection.classList.toggle("hidden", appMode !== "recall");
      practiceCardSection.classList.toggle("hidden", appMode !== "practice");
      progressBar.className = `progress-fill ${appMode}`;

      applyHintToggleUI();
      if (appMode === "learn") renderLearn();
      else if (appMode === "recall") renderRecall();
      else renderPractice();
    }

    function renderLearn() {
      navRow.classList.remove("hidden");
      if (deckOrder.length === 0) return;
      currentIndex = Math.max(0, Math.min(currentIndex, deckOrder.length - 1));
      const card = deckOrder[currentIndex];
      const lvlMeta = LEVELS.find((l) => l.id === String(card.level));

      learnLevelTag.textContent = lvlMeta ? `${lvlMeta.short} · ${lvlMeta.label}` : "Custom";
      learnIdBadge.textContent = formatCardIndex(card);
      setBoxBadge(learnBoxBadge, card.id);
      setStatusBadge(learnStatusBadge, card.id);
      const loc = getLocalizedCard(card);
      learnWord.textContent = card.word;
      if (loc.bridge) {
        learnBridgeChip.textContent = loc.bridge;
        learnBridgeChip.setAttribute("lang", loc.scriptLang);
        learnBridgeChip.classList.remove("hidden");
      } else {
        learnBridgeChip.classList.add("hidden");
      }
      if (loc.note) {
        learnBridgeNote.textContent = loc.note;
        learnBridgeNote.setAttribute("lang", loc.scriptLang);
        learnBridgeNote.classList.remove("hidden");
      } else {
        learnBridgeNote.classList.add("hidden");
      }
      learnTranslit.textContent = loc.translit;
      learnTranslit.setAttribute("lang", loc.scriptLang);
      learnEnglish.textContent = loc.meaning;
      learnEnglish.setAttribute("lang", loc.scriptLang);
      learnTip.textContent = loc.tip;
      learnTip.setAttribute("lang", loc.scriptLang);

      cardCounter.textContent = `${currentIndex + 1} / ${deckOrder.length}`;
      progressBar.style.width = `${((currentIndex + 1) / deckOrder.length) * 100}%`;

      const isLast = currentIndex === deckOrder.length - 1;
      const nextMeta = getNextLevelMeta(activeLevel);
      prevBtn.disabled = currentIndex === 0;
      if (isLast && nextMeta) {
        nextBtn.disabled = false;
        nextBtn.classList.add("btn-next-level");
        nextBtn.textContent = `Next: ${nextMeta.short} →`;
        learnCompleteTitle.textContent = `Finished ${lvlMeta ? lvlMeta.short : "lesson"}! Ready for ${nextMeta.short} · ${nextMeta.label}?`;
        learnNextLevelBtn.textContent = `Go to ${nextMeta.short} →`;
        learnCompleteBanner.classList.remove("hidden");
      } else {
        nextBtn.disabled = isLast;
        nextBtn.classList.remove("btn-next-level");
        nextBtn.textContent = getUI().next;
        learnCompleteBanner.classList.add("hidden");
      }
    }

    function renderRecall() {
      if (recallFinished || recallDeck.length === 0) {
        recallActiveView.classList.add("hidden");
        recallSummaryView.classList.remove("hidden");
        navRow.classList.add("hidden");
        const good = Object.values(recallResults).filter((v) => v === "got_it").length;
        const bad = Object.values(recallResults).filter((v) => v === "practice").length;
        const pct = recallDeck.length ? Math.round((good / recallDeck.length) * 100) : 0;
        summaryGoodCount.textContent = good;
        summaryBadCount.textContent = bad;
        recallRingText.textContent = `${pct}%`;
        const circ = 289;
        recallRingCircle.style.strokeDashoffset = String(circ - (circ * pct) / 100);
        const nextMeta = getNextLevelMeta(activeLevel);
        summaryNextLevelBtn.classList.toggle("hidden", !nextMeta);
        if (nextMeta) summaryNextLevelBtn.textContent = `Next lesson: ${nextMeta.short} · ${nextMeta.label} →`;
        cardCounter.textContent = `${recallDeck.length} done`;
        progressBar.style.width = "100%";
        return;
      }

      recallActiveView.classList.remove("hidden");
      recallSummaryView.classList.add("hidden");
      navRow.classList.remove("hidden");
      recallIndex = Math.max(0, Math.min(recallIndex, recallDeck.length - 1));
      const card = recallDeck[recallIndex];
      const lvlMeta = LEVELS.find((l) => l.id === String(card.level));

      recallLevelTag.textContent = lvlMeta ? `Recall · ${lvlMeta.short}` : "Recall";
      recallIdBadge.textContent = formatCardIndex(card);
      setBoxBadge(recallBoxBadge, card.id);
      setStatusBadge(recallStatusBadge, card.id);
      const loc = getLocalizedCard(card);
      recallWord.textContent = card.word;
      if (loc.bridge) {
        recallBridgeChip.textContent = loc.bridge;
        recallBridgeChip.setAttribute("lang", loc.scriptLang);
        recallBridgeChip.classList.remove("hidden");
      } else {
        recallBridgeChip.classList.add("hidden");
      }
      if (loc.note) {
        recallBridgeNote.textContent = loc.note;
        recallBridgeNote.setAttribute("lang", loc.scriptLang);
        recallBridgeNote.classList.remove("hidden");
      } else {
        recallBridgeNote.classList.add("hidden");
      }
      recallTranslit.textContent = loc.translit;
      recallTranslit.setAttribute("lang", loc.scriptLang);
      recallEnglish.textContent = loc.meaning;
      recallEnglish.setAttribute("lang", loc.scriptLang);
      recallTip.textContent = loc.tip;
      recallTip.setAttribute("lang", loc.scriptLang);

      revealRecallBtn.classList.toggle("hidden", recallRevealed);
      recallPromptHint.classList.toggle("hidden", recallRevealed);
      recallAnswerBox.classList.toggle("hidden", !recallRevealed);
      recallRateRow.classList.toggle("hidden", !recallRevealed);

      cardCounter.textContent = `${recallIndex + 1} / ${recallDeck.length}`;
      progressBar.style.width = `${((recallIndex + 1) / recallDeck.length) * 100}%`;
      prevBtn.disabled = recallIndex === 0;
      nextBtn.disabled = recallIndex === recallDeck.length - 1;
      nextBtn.classList.remove("btn-next-level");
      nextBtn.textContent = getUI().next;
    }

    function renderPractice() {
      navRow.classList.remove("hidden");
      tabAll.classList.toggle("active", filterMode === "all");
      tabPractice.classList.toggle("active", filterMode === "practice");
      dirKnEnBtn.classList.toggle("active", quizDirection === "kn_en");
      dirEnKnBtn.classList.toggle("active", quizDirection === "en_kn");

      const deck = getActivePracticeDeck();
      if (deck.length === 0) {
        activeCardView.classList.add("hidden");
        emptyPracticeView.classList.remove("hidden");
        cardCounter.textContent = "0 cards";
        progressBar.style.width = "0%";
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
      }

      activeCardView.classList.remove("hidden");
      emptyPracticeView.classList.add("hidden");
      currentIndex = Math.max(0, Math.min(currentIndex, deck.length - 1));
      const card = deck[currentIndex];
      const lvlMeta = LEVELS.find((l) => l.id === String(card.level));

      cardLevelTag.textContent = lvlMeta ? `${lvlMeta.short} · ${lvlMeta.label}` : "Custom";
      practiceIdBadge.textContent = formatCardIndex(card);
      setStatusBadge(cardStatusBadge, card.id);

      const loc = getLocalizedCard(card);
      if (quizDirection === "en_kn") {
        frontWord.className = "word-display prompt-english";
        frontWord.setAttribute("lang", loc.scriptLang);
        frontWord.textContent = loc.translit;
      } else {
        frontWord.className = "kannada-text word-display";
        frontWord.setAttribute("lang", "kn");
        frontWord.textContent = card.word;
      }

      cardCounter.textContent = `${currentIndex + 1} / ${deck.length}`;
      progressBar.style.width = `${((currentIndex + 1) / deck.length) * 100}%`;

      optionsContainer.textContent = "";
      currentChoices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isAnswered = selectedChoiceIndex !== null;
        btn.className = "option-btn" + (quizDirection === "en_kn" ? " kannada-opt" : "");
        if (isAnswered) {
          if (choice.isCorrect) btn.classList.add("correct");
          else if (selectedChoiceIndex === idx) btn.classList.add("wrong");
          else btn.classList.add("dimmed");
        }
        btn.disabled = isAnswered;
        const optLeft = document.createElement("span");
        optLeft.className = "option-left";
        const optKey = document.createElement("span");
        optKey.className = "option-key";
        optKey.textContent = String(idx + 1);
        const optText = document.createElement("span");
        optText.textContent = choice.text;
        optLeft.appendChild(optKey);
        optLeft.appendChild(optText);
        btn.appendChild(optLeft);
        if (isAnswered && choice.isCorrect) {
          const mark = document.createElement("span");
          mark.textContent = "✓";
          btn.appendChild(mark);
        } else if (isAnswered && selectedChoiceIndex === idx) {
          const mark = document.createElement("span");
          mark.textContent = "✗";
          btn.appendChild(mark);
        }
        btn.addEventListener("click", () => handleMcqAnswer(idx));
        optionsContainer.appendChild(btn);
      });

      if (selectedChoiceIndex === null) {
        feedbackPanel.className = "feedback hidden";
      } else {
        const ok = currentChoices[selectedChoiceIndex].isCorrect;
        feedbackPanel.className = ok ? "feedback correct" : "feedback wrong";
        const meaningPart = loc.meaning ? ` (${loc.meaning})` : "";
        feedbackTitle.setAttribute("lang", loc.scriptLang);
        feedbackTitle.textContent = ok
          ? `✓ Correct! ${card.word} = "${loc.translit}"${meaningPart}.`
          : `Not quite — ${card.word} = "${loc.translit}"${meaningPart}.`;
        feedbackDetail.setAttribute("lang", loc.scriptLang);
        feedbackDetail.textContent = loc.tip || "Read each letter carefully.";
      }

      const isLast = currentIndex === deck.length - 1;
      const nextMeta = getNextLevelMeta(activeLevel);
      prevBtn.disabled = currentIndex === 0;
      if (isLast && filterMode === "all" && nextMeta) {
        nextBtn.disabled = false;
        nextBtn.classList.add("btn-next-level");
        nextBtn.textContent = `Next: ${nextMeta.short} →`;
        if (selectedChoiceIndex !== null) {
          practiceCompleteTitle.textContent = `Finished ${lvlMeta ? lvlMeta.short : "lesson"}! Move to ${nextMeta.short} · ${nextMeta.label}?`;
          practiceNextLevelBtn.textContent = `Go to ${nextMeta.short} →`;
          practiceCompleteBanner.classList.remove("hidden");
        } else {
          practiceCompleteBanner.classList.add("hidden");
        }
      } else {
        nextBtn.disabled = isLast;
        nextBtn.classList.remove("btn-next-level");
        nextBtn.textContent = getUI().next;
        practiceCompleteBanner.classList.add("hidden");
      }
    }

    function loadCardAt(index, dir = 1) {
      if (appMode === "practice") {
        const deck = getActivePracticeDeck();
        if (deck.length === 0) { render(); return; }
        currentIndex = Math.max(0, Math.min(index, deck.length - 1));
        selectedChoiceIndex = null;
        currentChoices = generateChoicesForCard(deck[currentIndex]);
        render();
        animateCard(practiceCardSection, dir);
      } else if (appMode === "learn") {
        currentIndex = Math.max(0, Math.min(index, Math.max(0, deckOrder.length - 1)));
        render();
        animateCard(learnCardSection, dir);
      } else if (appMode === "recall") {
        recallIndex = Math.max(0, Math.min(index, Math.max(0, recallDeck.length - 1)));
        recallRevealed = false;
        render();
        animateCard(recallCardSection, dir);
      }
      saveSession();
    }

    function enterMode(mode) {
      appMode = mode;
      filterMode = "all";
      practiceOnlyDeck = [];
      trackEvent("mode_selected", { mode, level: activeLevel });
      if (mode === "recall") {
        startNewRecallSet(false);
        saveSession();
      } else {
        rebuildDeckOrder(false);
        const startIdx = getSavedDeckIndex(getRecallDeckKey());
        loadCardAt(startIdx);
      }
    }

    function resumeLastSession() {
      const mode = ["learn", "recall", "practice"].includes(sessionState.mode) ? sessionState.mode : "learn";
      activeLevel = LEVELS.some((l) => l.id === sessionState.level) ? sessionState.level : "v1";
      activeKgConsonant = sessionState.kg || "all";
      quizDirection = sessionState.quizDirection === "en_kn" ? "en_kn" : "kn_en";
      appMode = mode;
      filterMode = "all";
      practiceOnlyDeck = [];
      trackEvent("mode_selected", { mode, level: activeLevel, resumed: true });
      if (mode === "recall") {
        startNewRecallSet(false);
        saveSession();
      } else {
        rebuildDeckOrder(false);
        loadCardAt(Number(sessionState.index) || 0);
      }
    }

    function selectLevel(levelId) {
      activeLevel = levelId;
      filterMode = "all";
      practiceOnlyDeck = [];
      trackEvent("level_selected", { level: levelId, mode: appMode });
      if (levelId !== "kg") setDrawerOpen(false);
      if (appMode === "recall") {
        startNewRecallSet(false);
        saveSession();
      } else {
        rebuildDeckOrder(false);
        const startIdx = getSavedDeckIndex(getRecallDeckKey());
        loadCardAt(startIdx);
      }
    }

    function selectKgConsonant(id) {
      activeKgConsonant = id;
      filterMode = "all";
      setDrawerOpen(false);
      if (appMode === "recall") {
        startNewRecallSet(false);
        saveSession();
      } else {
        rebuildDeckOrder(false);
        const startIdx = getSavedDeckIndex(getRecallDeckKey());
        loadCardAt(startIdx);
      }
    }

    function handleMcqAnswer(idx) {
      const deck = getActivePracticeDeck();
      if (selectedChoiceIndex !== null || !deck[currentIndex]) return;
      selectedChoiceIndex = idx;
      const card = deck[currentIndex];
      const ok = currentChoices[idx].isCorrect;
      progress[card.id] = ok ? "got_it" : "practice";
      streak = ok ? streak + 1 : 0;
      updateLeitner(card.id, ok);
      recordDailyActivity(card.id);
      saveJSON(PROGRESS_KEY, progress);
      render();
    }

    function rateLearnCard(status) {
      if (!deckOrder[currentIndex]) return;
      const card = deckOrder[currentIndex];
      progress[card.id] = status;
      const counted = recordDailyActivity(card.id);
      saveJSON(PROGRESS_KEY, progress);
      if (status === "got_it") {
        showToast(counted ? "Marked seen! Test in Recall/Practice to level up." : "Already counted today.");
      } else {
        updateLeitner(card.id, false);
        showToast("Flagged for review");
      }
      if (currentIndex < deckOrder.length - 1) loadCardAt(currentIndex + 1, 1);
      else render();
    }

    function rateRecallCard(status) {
      if (!recallDeck[recallIndex]) return;
      const card = recallDeck[recallIndex];
      progress[card.id] = status;
      recallResults[card.id] = status;
      updateLeitner(card.id, status === "got_it");
      recordDailyActivity(card.id);
      saveJSON(PROGRESS_KEY, progress);
      if (recallIndex < recallDeck.length - 1) {
        recallIndex += 1;
        recallRevealed = false;
        animateCard(recallCardSection, 1);
      } else {
        recallFinished = true;
        const good = Object.values(recallResults).filter((v) => v === "got_it").length;
        trackEvent("recall_completed", { level: activeLevel, got_it: good, total: recallDeck.length });
      }
      render();
    }

    function resetLevelProgress() {
      const meta = LEVELS.find((l) => l.id === activeLevel);
      const label = meta ? `${meta.short} · ${meta.label}` : activeLevel;
      const msg = activeLevel === "all"
        ? "WARNING: Reset ALL progress across every deck (all mastery marks, Leitner boxes, and Recall history)?\n\nThis cannot be undone."
        : `Reset progress for ${label}?\n\nThis clears mastery marks, Leitner boxes, and Recall history for this level only.`;
      if (!window.confirm(msg)) return;
      practiceOnlyDeck = [];
      getCardsForLevel(activeLevel).forEach((c) => {
        delete progress[c.id];
        delete leitner[c.id];
      });
      delete recallHistory[getRecallDeckKey()];
      streak = 0;
      filterMode = "all";
      saveJSON(PROGRESS_KEY, progress);
      saveJSON(LEITNER_KEY, leitner);
      saveJSON(RECALL_HISTORY_KEY, recallHistory);
      if (appMode === "recall") startNewRecallSet(false);
      else { rebuildDeckOrder(false); loadCardAt(0); }
      showToast(activeLevel === "all" ? "All progress reset." : `${meta ? meta.short : activeLevel} reset.`);
    }

    // Touch swipe navigation on flashcard surfaces
    function attachSwipe(el) {
      let startX = 0, startY = 0;
      el.addEventListener("touchstart", (e) => {
        if (!e.touches[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      el.addEventListener("touchend", (e) => {
        if (!e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        if (dx < 0) {
          if (appMode === "recall") loadCardAt(recallIndex + 1, 1);
          else loadCardAt(currentIndex + 1, 1);
        } else {
          if (appMode === "recall") loadCardAt(recallIndex - 1, -1);
          else loadCardAt(currentIndex - 1, -1);
        }
      }, { passive: true });
    }
    attachSwipe(learnCardSection);
    attachSwipe(recallCardSection);
    attachSwipe(practiceCardSection);

    // Feedback / Report Error modal
    function getActiveCardForReport() {
      if (appMode === "learn" && deckOrder[currentIndex]) return deckOrder[currentIndex];
      if (appMode === "recall" && !recallFinished && recallDeck[recallIndex]) return recallDeck[recallIndex];
      if (appMode === "practice") {
        const deck = getActivePracticeDeck();
        if (deck[currentIndex]) return deck[currentIndex];
      }
      return null;
    }
    function openFeedbackModal(fromCard = false) {
      fbError.classList.add("hidden");
      feedbackForm.reset();
      const card = fromCard ? getActiveCardForReport() : null;
      if (card) {
        currentFeedbackCardId = formatCardIndex(card);
        currentFeedbackContext = `Version: ${APP_VERSION} | Card ID: ${currentFeedbackCardId} | Mode: ${appMode.toUpperCase()} | Level: ${activeLevel.toUpperCase()} | Card: ${card.word} (${card.translit})${card.english ? " — " + card.english : ""}`;
      } else {
        currentFeedbackCardId = "";
        currentFeedbackContext = `Version: ${APP_VERSION} | General app feedback`;
      }
      fbContextBox.textContent = currentFeedbackContext;
      feedbackModalBackdrop.classList.remove("hidden");
      trackEvent("feedback_opened", { card_id: currentFeedbackCardId || "general" });
      fbMessage.focus();
    }
    function closeFeedbackModal() { feedbackModalBackdrop.classList.add("hidden"); }
    function copyTextFallback(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("Copied!")).catch(() => legacyCopy(text));
      } else { legacyCopy(text); }
    }
    function legacyCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast("Copied!"); } catch (e) {}
      document.body.removeChild(ta);
    }
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = fbMessage.value.trim();
      if (!msg) {
        fbError.textContent = "Please describe the error or suggestion.";
        fbError.classList.remove("hidden");
        return;
      }
      const type = fbType.value;
      const subject = currentFeedbackCardId
        ? `Kannada Flashcards Error ${currentFeedbackCardId}: ${type}`
        : `Kannada Flashcards Feedback: ${type}`;
      const body = `Type: ${type}\nContext: ${currentFeedbackContext}\n\nDetails:\n${msg}`;
      window.location.href = `mailto:${encodeURIComponent(FEEDBACK_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      closeFeedbackModal();
      showToast("Opening your email app...");
    });
    copyFeedbackBtn.addEventListener("click", () => {
      copyTextFallback(`${currentFeedbackContext}\nType: ${fbType.value}\n\n${fbMessage.value.trim()}`);
    });

    // Add Card modal
    function openModal() {
      formError.classList.add("hidden");
      addCardForm.reset();
      editCardId.value = "";
      modalTitleEl.textContent = "Add a Flashcard";
      if (activeLevel !== "all") newLevel.value = activeLevel;
      modalBackdrop.classList.remove("hidden");
      if (typeof renderCustomCardManager === "function") renderCustomCardManager();
      rememberAndFocus(modalBackdrop);
      setTimeout(() => newWord.focus(), 15);
    }
    function closeModal() {
      modalBackdrop.classList.add("hidden");
      editCardId.value = "";
      restoreFocus();
    }
    addCardForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawLevel = newLevel.value || "v1";
      const level = /^[1-5]$/.test(rawLevel) ? Number(rawLevel) : rawLevel;
      const word = newWord.value.trim();
      const translit = newTranslit.value.trim();
      const english = newEnglish.value.trim();
      const tip = newTip.value.trim();
      if (!word || !translit) {
        formError.textContent = "Please enter both Kannada and English transliteration.";
        formError.classList.remove("hidden");
        return;
      }
      const editingId = editCardId.value.trim();
      if (editingId) {
        const idx = customCards.findIndex((c) => c.id === editingId);
        if (idx !== -1) {
          customCards[idx] = { ...customCards[idx], level, word, translit, english, tip };
          saveJSON(CUSTOM_CARDS_KEY, customCards);
          editCardId.value = "";
          modalTitleEl.textContent = "Add a Flashcard";
          addCardForm.reset();
          formError.classList.add("hidden");
          if (typeof renderCustomCardManager === "function") renderCustomCardManager();
          rebuildDeckOrder(false);
          render();
          showToast("Custom card updated!");
        }
        return;
      }
      customCards.push({ id: "custom_" + Date.now(), level, word, translit, english, tip });
      saveJSON(CUSTOM_CARDS_KEY, customCards);
      addCardForm.reset();
      if (activeLevel !== "all") newLevel.value = activeLevel;
      formError.classList.add("hidden");
      if (typeof renderCustomCardManager === "function") renderCustomCardManager();
      if (appMode === "recall") startNewRecallSet(false);
      else if (appMode !== "home") { rebuildDeckOrder(false); render(); }
      else render();
      showToast("Card added!");
    });

    // Spotlight pill (localized for English, Tamil, Hindi)
    const SPOTLIGHT = [
      { ch: "ಧ", en: "Dha (aspirated)", ta: "த — மூச்சுடன் (dha)", hi: "ध (महाप्राण)" },
      { ch: "ಅ", en: "a (short)", ta: "அ (குறில்)", hi: "अ (ह्रस्व)" },
      { ch: "ಳ", en: "La (retroflex)", ta: "ள (வல்லினம்)", hi: "ळ (मूर्धन्य)" },
      { ch: "ಕ", en: "Ka", ta: "க (ka)", hi: "क" },
      { ch: "ಜ್ಞ", en: "Jna (cluster)", ta: "ஜ்ஞ (கூட்டெழுத்து)", hi: "ज्ञ (संयुक्ताक्षर)" },
      { ch: "ಣ", en: "Na (retroflex)", ta: "ண (வல்லினம்)", hi: "ण (मूर्धन्य)" },
      { ch: "ಭ", en: "Bha (aspirated)", ta: "ப — மூச்சுடன் (bha)", hi: "भ (महाप्राण)" }
    ];
    const SPOTLIGHT_PREFIX = {
      en: "Letter of the visit: ",
      ta: "இன்றைய எழுத்து: ",
      hi: "आज का अक्षर: "
    };
    let spotIdx = 0;
    function renderSpotlight() {
      const item = SPOTLIGHT[spotIdx];
      const prefix = SPOTLIGHT_PREFIX[activeLang] || SPOTLIGHT_PREFIX.en;
      const label = item[activeLang] || item.en;
      spotlightChar.textContent = item.ch;
      spotlightText.setAttribute("lang", activeLang);
      spotlightText.textContent = prefix;
      const spStrong = document.createElement("strong");
      spStrong.textContent = `${label} (${item.ch})`;
      spotlightText.appendChild(spStrong);
    }
    spotlightBtn.addEventListener("click", () => {
      spotIdx = (spotIdx + 1) % SPOTLIGHT.length;
      renderSpotlight();
    });

    // Event listeners
    continueBanner.addEventListener("click", resumeLastSession);
    goLearnBtn.addEventListener("click", () => enterMode("learn"));
    goRecallBtn.addEventListener("click", () => enterMode("recall"));
    goPracticeBtn.addEventListener("click", () => enterMode("practice"));
    homeBackBtn.addEventListener("click", () => { appMode = "home"; render(); });
    levelToggleBtn.addEventListener("click", () => setDrawerOpen(!workspaceSidebar.classList.contains("open")));
    closeDrawerBtn.addEventListener("click", () => setDrawerOpen(false));

    goalPills.forEach((btn) => {
      btn.addEventListener("click", () => {
        goalState.target = Number(btn.dataset.goal) || 0;
        saveJSON(GOAL_KEY, goalState);
        trackEvent("daily_goal_set", { target: goalState.target });
        renderHome();
      });
    });

    langPills.forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    homeShareBtn.addEventListener("click", () => {
      const shareUrl = getShareUrl();
      trackEvent("share_clicked", { lang: activeLang });
      const data = { title: "Kannada Flashcards", text: "Free, ad-free Kannada Flashcards app — works offline (English · தமிழ் · हिन्दी)!", url: shareUrl };
      if (navigator.share) navigator.share(data).catch(() => copyTextFallback(shareUrl));
      else copyTextFallback(shareUrl);
    });

    homeAboutBtn.addEventListener("click", () => aboutModalBackdrop.classList.remove("hidden"));
    closeAboutBtn.addEventListener("click", () => aboutModalBackdrop.classList.add("hidden"));
    closeAboutDoneBtn.addEventListener("click", () => aboutModalBackdrop.classList.add("hidden"));
    aboutModalBackdrop.addEventListener("click", (e) => { if (e.target === aboutModalBackdrop) aboutModalBackdrop.classList.add("hidden"); });

    homeFeedbackBtn.addEventListener("click", () => openFeedbackModal(false));
    learnReportBtn.addEventListener("click", () => openFeedbackModal(true));
    recallReportBtn.addEventListener("click", () => openFeedbackModal(true));
    practiceReportBtn.addEventListener("click", () => openFeedbackModal(true));
    closeFeedbackBtn.addEventListener("click", closeFeedbackModal);
    feedbackModalBackdrop.addEventListener("click", (e) => { if (e.target === feedbackModalBackdrop) closeFeedbackModal(); });

    homeAddCardBtn.addEventListener("click", openModal);
    addCardBtn.addEventListener("click", openModal);
    closeModalBtn.addEventListener("click", closeModal);
    cancelModalBtn.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });

    prevBtn.addEventListener("click", () => {
      if (appMode === "recall") loadCardAt(recallIndex - 1, -1);
      else loadCardAt(currentIndex - 1, -1);
    });
    nextBtn.addEventListener("click", () => {
      if (appMode === "recall") loadCardAt(recallIndex + 1, 1);
      else if (appMode === "learn") {
        if (currentIndex === deckOrder.length - 1 && getNextLevelMeta(activeLevel)) advanceToNextLevel();
        else loadCardAt(currentIndex + 1, 1);
      } else if (appMode === "practice") {
        const deck = getActivePracticeDeck();
        if (currentIndex === deck.length - 1 && filterMode === "all" && getNextLevelMeta(activeLevel)) advanceToNextLevel();
        else loadCardAt(currentIndex + 1, 1);
      }
    });

    newRecallSetBtn.addEventListener("click", () => startNewRecallSet(true));
    shuffleBtn.addEventListener("click", () => {
      if (filterMode === "practice") practiceOnlyDeck = shuffleArray(practiceOnlyDeck);
      else deckOrder = shuffleArray(deckOrder);
      loadCardAt(0);
      showToast("Deck shuffled!");
    });
    resetBtn.addEventListener("click", resetLevelProgress);
    tabAll.addEventListener("click", () => { filterMode = "all"; practiceOnlyDeck = []; loadCardAt(0); });
    tabPractice.addEventListener("click", () => { filterMode = "practice"; freezePracticeOnlyDeck(); loadCardAt(0); });
    backToAllBtn.addEventListener("click", () => { filterMode = "all"; practiceOnlyDeck = []; loadCardAt(0); });

    learnListenBtn.addEventListener("click", () => {
      const card = deckOrder[currentIndex];
      if (card) speakKannada(card.word);
    });
    recallListenBtn.addEventListener("click", () => {
      const card = recallDeck[recallIndex];
      if (card) speakKannada(card.word);
    });
    learnHintToggleBtn.addEventListener("click", toggleEnglishHint);
    recallHintToggleBtn.addEventListener("click", toggleEnglishHint);

    dirKnEnBtn.addEventListener("click", () => {
      quizDirection = "kn_en";
      trackEvent("quiz_mode_changed", { direction: "kn_en" });
      loadCardAt(currentIndex);
    });
    dirEnKnBtn.addEventListener("click", () => {
      quizDirection = "en_kn";
      trackEvent("quiz_mode_changed", { direction: "en_kn" });
      loadCardAt(currentIndex);
    });

    learnGotItBtn.addEventListener("click", () => rateLearnCard("got_it"));
    learnPracticeBtn.addEventListener("click", () => rateLearnCard("practice"));
    learnGoRecallBtn.addEventListener("click", () => enterMode("recall"));
    learnNextLevelBtn.addEventListener("click", advanceToNextLevel);

    function revealRecall() {
      if (!recallRevealed && !recallFinished) { recallRevealed = true; render(); }
    }
    revealRecallBtn.addEventListener("click", revealRecall);
    recallTapArea.addEventListener("click", revealRecall);
    recallTapArea.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); revealRecall(); } });
    recallGotItBtn.addEventListener("click", () => rateRecallCard("got_it"));
    recallNeedPracticeBtn.addEventListener("click", () => rateRecallCard("practice"));
    summaryNewSetBtn.addEventListener("click", () => startNewRecallSet(true));
    summaryPracticeBtn.addEventListener("click", () => enterMode("practice"));
    summaryNextLevelBtn.addEventListener("click", advanceToNextLevel);

    practiceGoRecallBtn.addEventListener("click", () => enterMode("recall"));
    practiceNextLevelBtn.addEventListener("click", advanceToNextLevel);

    document.addEventListener("keydown", (e) => {
      if (!aboutModalBackdrop.classList.contains("hidden")) { if (e.key === "Escape") aboutModalBackdrop.classList.add("hidden"); return; }
      if (!feedbackModalBackdrop.classList.contains("hidden")) { if (e.key === "Escape") closeFeedbackModal(); return; }
      if (!modalBackdrop.classList.contains("hidden")) { if (e.key === "Escape") closeModal(); return; }
      if (appMode === "home") return;
      if (appMode === "practice" && ["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx >= 0 && idx < currentChoices.length) handleMcqAnswer(idx);
      } else if (appMode === "recall" && e.key === " " && !recallFinished) {
        e.preventDefault(); revealRecall();
      } else if (e.key === "ArrowLeft") {
        if (appMode === "recall") loadCardAt(recallIndex - 1, -1); else loadCardAt(currentIndex - 1, -1);
      } else if (e.key === "ArrowRight") {
        if (appMode === "recall") loadCardAt(recallIndex + 1, 1); else loadCardAt(currentIndex + 1, 1);
      }
    });

    appVersionLabel.textContent = `Version ${APP_VERSION}`;
    render();
    // Register offline service worker for GitHub Pages / PWA installs
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }

  window.KannadaAppHelpers = { validateImportedCards, getActiveLang: () => activeLang, getShareUrl };
  document.querySelectorAll(".bg-glyph").forEach((el) => el.setAttribute("lang", "kn"));

  const customMgrTitle = document.getElementById("customMgrTitle");
  const customCardList = document.getElementById("customCardList");
  const exportCustomBtn = document.getElementById("exportCustomBtn");
  const importCustomBtn = document.getElementById("importCustomBtn");
  const importCustomFile = document.getElementById("importCustomFile");

  function renderCustomCardManager() {
    customMgrTitle.textContent = `Your custom cards (${customCards.length})`;
    customCardList.textContent = "";
    if (customCards.length === 0) {
      const empty = document.createElement("div");
      empty.className = "custom-item-meta";
      empty.textContent = "No custom cards yet. Add one above or import JSON.";
      customCardList.appendChild(empty);
      return;
    }
    customCards.forEach((c) => {
      const row = document.createElement("div");
      row.className = "custom-item";
      const txt = document.createElement("div");
      txt.className = "custom-item-text";
      const w = document.createElement("div");
      w.className = "custom-item-word";
      w.setAttribute("lang", "kn");
      w.textContent = c.word;
      const m = document.createElement("div");
      m.className = "custom-item-meta";
      const lvlShort = /^[1-5]$/.test(String(c.level)) ? `L${c.level}` : String(c.level).toUpperCase();
      m.textContent = `${c.translit}${c.english ? " · " + c.english : ""} · ${lvlShort}`;
      txt.appendChild(w);
      txt.appendChild(m);

      const btns = document.createElement("div");
      btns.className = "custom-item-btns";
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn-mini";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        editCardId.value = c.id;
        modalTitleEl.textContent = "Edit custom card";
        newWord.value = c.word;
        newTranslit.value = c.translit;
        newEnglish.value = c.english || "";
        newLevel.value = String(c.level);
        newTip.value = c.tip || "";
        formError.classList.add("hidden");
        newWord.focus();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-mini";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        if (!window.confirm(`Delete custom card "${c.word}"?`)) return;
        customCards = customCards.filter((item) => item.id !== c.id);
        delete progress[c.id];
        delete leitner[c.id];
        saveJSON(CUSTOM_CARDS_KEY, customCards);
        saveJSON(PROGRESS_KEY, progress);
        saveJSON(LEITNER_KEY, leitner);
        rebuildDeckOrder(false);
        renderCustomCardManager();
        render();
        showToast("Custom card deleted.");
      });

      btns.appendChild(editBtn);
      btns.appendChild(delBtn);
      row.appendChild(txt);
      row.appendChild(btns);
      customCardList.appendChild(row);
    });
  }

  exportCustomBtn.addEventListener("click", () => {
    if (customCards.length === 0) { showToast("No custom cards to export."); return; }
    const blob = new Blob([JSON.stringify(customCards, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kannada-custom-cards.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${customCards.length} custom card(s).`);
  });

  importCustomBtn.addEventListener("click", () => importCustomFile.click());
  importCustomFile.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 512 * 1024) { showToast("Import file too large (max 512 KB)."); importCustomFile.value = ""; return; }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const res = validateImportedCards(parsed, customCards);
        if (!res.ok) {
          formError.textContent = res.error;
          formError.classList.remove("hidden");
          return;
        }
        customCards = [...customCards, ...res.cards];
        saveJSON(CUSTOM_CARDS_KEY, customCards);
        rebuildDeckOrder(false);
        renderCustomCardManager();
        render();
        formError.classList.add("hidden");
        showToast(`Imported ${res.cards.length} custom card(s)!`);
      } catch (err) {
        formError.textContent = "Invalid JSON file.";
        formError.classList.remove("hidden");
      } finally {
        importCustomFile.value = "";
      }
    };
    reader.readAsText(file);
  });

  document.addEventListener("keydown", (e) => {
    if (!modalBackdrop.classList.contains("hidden")) trapModalKeydown(e, modalBackdrop);
    else if (!feedbackModalBackdrop.classList.contains("hidden")) trapModalKeydown(e, feedbackModalBackdrop);
    else if (!aboutModalBackdrop.classList.contains("hidden")) trapModalKeydown(e, aboutModalBackdrop);
  });

  const _origOpenFb = openFeedbackModal;
  openFeedbackModal = function (withCard) {
    _origOpenFb(withCard);
    rememberAndFocus(feedbackModalBackdrop);
  };
  const _origCloseFb = closeFeedbackModal;
  closeFeedbackModal = function () {
    _origCloseFb();
    restoreFocus();
  };
  homeAboutBtn.addEventListener("click", () => rememberAndFocus(aboutModalBackdrop));
  closeAboutBtn.addEventListener("click", restoreFocus);
  closeAboutDoneBtn.addEventListener("click", restoreFocus);

  const _origRenderPractice = renderPractice;
  renderPractice = function () {
    _origRenderPractice();
    const optLang = quizDirection === "en_kn" ? "kn" : activeLang;
    optionsContainer.querySelectorAll(".option-btn .option-left span:last-child").forEach((el) => el.setAttribute("lang", optLang));
  };
})();
