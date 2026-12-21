/* Kannada Flashcards v1.4.0 — Card Data & Curriculum Module */
(function (root) {
  "use strict";

    const LEVELS = [
      {
        id: "v1",
        short: "V1",
        label: "Vowels",
        title: "Alphabet 1 · Vowels (Swaras & Yogavahas)",
        desc: "1st FL Pt 1 Varnamala — Learn all 13 Swaras (ಅ–ಔ) and 2 Yogavahas (ಅಂ, ಅಃ)."
      },
      {
        id: "v2",
        short: "V2",
        label: "Consonants",
        title: "Alphabet 2 · Consonants (Vyanjanas)",
        desc: "1st FL Pt 1 Varnamala — All 25 Vargiya (ಕ–ಮ) and 9 Avargiya (ಯ–ಳ) consonants."
      },
      {
        id: "kg",
        short: "KG",
        label: "Ka Kaa Ki",
        title: "Kagunita · Ka Kaa Ki Kee (All 34 Consonants)",
        desc: "1st FL Pt 2 Lesson 10 — Tap any consonant below (or All 34) to practice all 510 forms."
      },
      {
        id: "1",
        short: "L1",
        label: "Starter",
        title: "Level 1 · Starter Words",
        desc: "1st FL Pt 1 & 2nd SL Pt 1 — Simple words with base letters, no vowel signs."
      },
      {
        id: "2",
        short: "L2",
        label: "Aspirated",
        title: "Level 2 · Aspirated & Anusvara",
        desc: "1st FL Pt 1 & 2nd SL Pt 2 — Aspirated letters (ಧ ಥ ಢ ಭ, ಘ ಠ ಫ ಝ, ಖ), ಣ, ಅಂ/ಅಃ."
      },
      {
        id: "3",
        short: "L3",
        label: "Vowel Signs",
        title: "Level 3 · Gunitakshara (Vowel Signs)",
        desc: "1st FL Pt 2 Lesson 10 & 2nd SL Pt 2 — Kagunita vowel signs (ಾ, ಿ, ೀ, ು, ೂ, ೃ, ೆ, ೇ, ೈ, ೊ, ೋ, ೌ)."
      },
      {
        id: "4",
        short: "L4",
        label: "Clusters",
        title: "Level 4 · Ottakshara (Clusters)",
        desc: "1st FL Pt 2 Lesson 12 — Same-consonant (Sajatiya) & mixed (Vijatiya) subscript clusters."
      },
      {
        id: "5",
        short: "L5",
        label: "Fluent",
        title: "Level 5 · Fluent Reading",
        desc: "2nd FL Pt 1 — Longer everyday & literary words from Class 2 stories and poems."
      },
      {
        id: "la",
        short: "LA",
        label: "Look-Alikes",
        title: "Look-Alike Pairs (Confusable Letters)",
        desc: "Side-by-side training for Kannada's trickiest similar letters: ಬ/ಭ, ಪ/ಫ, ದ/ಧ, ಘ/ಧ, ಮ/ಯ, ನ/ಣ, ಲ/ಳ, ಶ/ಷ, ಟ/ತ."
      },
      {
        id: "ev",
        short: "EV",
        label: "Everyday",
        title: "Everyday Words & Numbers (1–10)",
        desc: "Numbers 1–10 and 10 high-use greetings and daily words for quick real-world wins."
      },
      {
        id: "all",
        short: "ALL",
        label: "Mixed",
        title: "All Levels Mixed",
        desc: "Practice all 697 cards: 49 alphabets + 510 Kagunita + 100 KTBS words + Look-Alikes + Everyday + custom cards."
      }
    ];

    // Kagunita (Ka Kaa Ki Kee) data: 15 vowel signs × all 34 consonants
    const KAGUNITA_SIGNS = [
      { key: "a", matra: "", suffix: "a (short)", name: "Thalekattu (ತಲೆಕಟ್ಟು)", hint: "Base consonant with inherent short 'a'." },
      { key: "aa", matra: "\u0CBE", suffix: "aa (long)", name: "Ili (ಇಳಿ)", hint: "Right stroke stretches the sound into long 'aa'." },
      { key: "i", matra: "\u0CBF", suffix: "i (short)", name: "Gudisu (ಗುಡಿಸು)", hint: "Top curve gives the short 'i' sound." },
      { key: "ee", matra: "\u0CC0", suffix: "ee (long)", name: "Gudisina Deergha (ಗುಡಿಸಿನ ದೀರ್ಘ)", hint: "Curled top loop stretches it to long 'ee'." },
      { key: "u", matra: "\u0CC1", suffix: "u (short)", name: "Kombu (ಕೊಂಬು)", hint: "Side horn adds the short 'u' sound." },
      { key: "oo", matra: "\u0CC2", suffix: "oo (long)", name: "Kombinili (ಕೊಂಬಿನಿಳಿ)", hint: "Double horn stretches it into long 'oo'." },
      { key: "ru", matra: "\u0CC3", suffix: "ru", name: "Vatrasuli (ವಟ್ರಸುಳಿ)", hint: "Small hook underneath gives the 'ru' sound." },
      { key: "e", matra: "\u0CC6", suffix: "e (short)", name: "Etva (ಎತ್ವ)", hint: "Left tick gives the short 'e' sound." },
      { key: "ae", matra: "\u0CC7", suffix: "ē (long)", name: "Etva Deergha (ಏತ್ವ ದೀರ್ಘ)", hint: "Extended mark stretches it to long 'ē' (like 'say', not 'ee')." },
      { key: "ai", matra: "\u0CC8", suffix: "ai", name: "Aitva (ಐತ್ವ)", hint: "Two bottom/side strokes create the 'ai' diphthong." },
      { key: "o", matra: "\u0CCA", suffix: "o (short)", name: "Otva (ಒತ್ವ)", hint: "Left mark + right curve gives short 'o'." },
      { key: "o_long", matra: "\u0CCB", suffix: "ō (long)", name: "Otva Deergha (ಓತ್ವ ದೀರ್ಘ)", hint: "Extended mark stretches it into long 'ō' (like 'go', not 'oo')." },
      { key: "au", matra: "\u0CCC", suffix: "au", name: "Autva (ಔತ್ವ)", hint: "Curled crown on top adds the 'au' sound." },
      { key: "am", matra: "\u0C82", suffix: "am", name: "Anusvara (ಅನುಸ್ವಾರ)", hint: "Circle ಂ adds the nasal 'm/n' sound." },
      { key: "ah", matra: "\u0C83", suffix: "aha", name: "Visarga (ವಿಸರ್ಗ)", hint: "Two dots ಃ add a soft breathy 'h'." }
    ];

    const KAGUNITA_CONSONANTS = [
      { id: "ka", ch: "ಕ", stem: "K", label: "ಕ (ka)" },
      { id: "kha", ch: "ಖ", stem: "Kh", label: "ಖ (kha)" },
      { id: "ga", ch: "ಗ", stem: "G", label: "ಗ (ga)" },
      { id: "gha", ch: "ಘ", stem: "Gh", label: "ಘ (gha)" },
      { id: "nga", ch: "ಙ", stem: "Ng", label: "ಙ (nga)" },
      { id: "cha", ch: "ಚ", stem: "Ch", label: "ಚ (cha)" },
      { id: "chha", ch: "ಛ", stem: "Chh", label: "ಛ (chha)" },
      { id: "ja", ch: "ಜ", stem: "J", label: "ಜ (ja)" },
      { id: "jha", ch: "ಝ", stem: "Jh", label: "ಝ (jha)" },
      { id: "nya", ch: "ಞ", stem: "Ny", label: "ಞ (nya)" },
      { id: "tta", ch: "ಟ", stem: "T", tag: " [retroflex]", label: "ಟ (ṭa retroflex)" },
      { id: "ttha", ch: "ಠ", stem: "Th", tag: " [retroflex]", label: "ಠ (ṭha retroflex)" },
      { id: "dda", ch: "ಡ", stem: "D", tag: " [retroflex]", label: "ಡ (ḍa retroflex)" },
      { id: "ddha", ch: "ಢ", stem: "Dh", tag: " [retroflex]", label: "ಢ (ḍha retroflex)" },
      { id: "nna", ch: "ಣ", stem: "N", tag: " [retroflex]", label: "ಣ (ṇa retroflex)" },
      { id: "ta", ch: "ತ", stem: "T", tag: " [dental]", label: "ತ (ta dental)" },
      { id: "tha", ch: "ಥ", stem: "Th", tag: " [dental]", label: "ಥ (tha dental)" },
      { id: "da", ch: "ದ", stem: "D", tag: " [dental]", label: "ದ (da dental)" },
      { id: "dha", ch: "ಧ", stem: "Dh", tag: " [dental]", label: "ಧ (dha dental)" },
      { id: "na", ch: "ನ", stem: "N", tag: " [dental]", label: "ನ (na dental)" },
      { id: "pa", ch: "ಪ", stem: "P", label: "ಪ (pa)" },
      { id: "pha", ch: "ಫ", stem: "Ph", label: "ಫ (pha)" },
      { id: "ba", ch: "ಬ", stem: "B", label: "ಬ (ba)" },
      { id: "bha", ch: "ಭ", stem: "Bh", label: "ಭ (bha)" },
      { id: "ma", ch: "ಮ", stem: "M", label: "ಮ (ma)" },
      { id: "ya", ch: "ಯ", stem: "Y", label: "ಯ (ya)" },
      { id: "ra", ch: "ರ", stem: "R", label: "ರ (ra)" },
      { id: "la", ch: "ಲ", stem: "L", tag: " [soft]", label: "ಲ (la soft)" },
      { id: "va", ch: "ವ", stem: "V", label: "ವ (va)" },
      { id: "sha", ch: "ಶ", stem: "Sh", tag: " [palatal]", label: "ಶ (śa palatal)" },
      { id: "ssha", ch: "ಷ", stem: "Sh", tag: " [retroflex]", label: "ಷ (ṣa retroflex)" },
      { id: "sa", ch: "ಸ", stem: "S", label: "ಸ (sa)" },
      { id: "ha", ch: "ಹ", stem: "H", label: "ಹ (ha)" },
      { id: "lla", ch: "ಳ", stem: "L", tag: " [retroflex]", label: "ಳ (ḷa retroflex)" }
    ];

    function buildKagunitaCards(consonantId) {
      if (consonantId === "all") {
        return KAGUNITA_CONSONANTS.flatMap((c) =>
          KAGUNITA_SIGNS.map((sign) => ({
            id: `kg_${c.id}_${sign.key}`,
            level: "kg",
            word: c.ch + sign.matra,
            translit: c.stem + sign.suffix + (c.tag || ""),
            english: `${c.label} + ${sign.name}`,
            tip: sign.hint
          }))
        );
      }
      const c = KAGUNITA_CONSONANTS.find((item) => item.id === consonantId) || KAGUNITA_CONSONANTS[0];
      return KAGUNITA_SIGNS.map((sign) => ({
        id: `kg_${c.id}_${sign.key}`,
        level: "kg",
        word: c.ch + sign.matra,
        translit: c.stem + sign.suffix + (c.tag || ""),
        english: `${c.label} + ${sign.name}`,
        tip: sign.hint
      }));
    }

    // 49 Kannada Varnamala alphabet cards + 100 textbook word cards
    const defaultCards = [
      // ALPHABET 1: Swaras (13 Vowels) & Yogavahas (2)
      { id: "v1_1", level: "v1", word: "ಅ", translit: "A (short)", english: "Short vowel 'a' as in America", tip: "Swara 1 (ಹ್ರಸ್ವ ಸ್ವರ): base shape with an open top curl." },
      { id: "v1_2", level: "v1", word: "ಆ", translit: "Aa (long)", english: "Long vowel 'aa' as in father", tip: "Swara 2 (ದೀರ್ಘ ಸ್ವರ): adds an outward loop on the right of ಅ." },
      { id: "v1_3", level: "v1", word: "ಇ", translit: "i (short — like 'in')", english: "Short vowel 'i' as in 'in', 'it', or 'India' (not 'eye')", tip: "Swara 3 (ಹ್ರಸ್ವ ಸ್ವರ): short 'i' sound, two loops linked under a top wave." },
      { id: "v1_4", level: "v1", word: "ಈ", translit: "Ee (long)", english: "Long vowel 'ee' as in see", tip: "Swara 4 (ದೀರ್ಘ ಸ್ವರ): curved arch with a dot/loop inside." },
      { id: "v1_5", level: "v1", word: "ಉ", translit: "U (short)", english: "Short vowel 'u' as in put", tip: "Swara 5 (ಹ್ರಸ್ವ ಸ್ವರ): simple curved '3'-like base." },
      { id: "v1_6", level: "v1", word: "ಊ", translit: "Oo (long)", english: "Long vowel 'oo' as in boot", tip: "Swara 6 (ದೀರ್ಘ ಸ್ವರ): extends ಉ with a double wave on the right." },
      { id: "v1_7", level: "v1", word: "ಋ", translit: "Ru", english: "Vocalic 'ru' as in Rishi", tip: "Swara 7: rounded hook with a double tail on the right." },
      { id: "v1_8", level: "v1", word: "ಎ", translit: "e (short — like 'egg')", english: "Short vowel 'e' as in 'egg', 'end', or 'get' (not 'ee')", tip: "Swara 8 (ಹ್ರಸ್ವ ಸ್ವರ): crisp short 'e' sound, open right curve with a top tick." },
      { id: "v1_9", level: "v1", word: "ಏ", translit: "e (long — like 'say')", english: "Long vowel 'e' as in 'say', 'day', or 'gate' (not 'ai')", tip: "Swara 9 (ದೀರ್ಘ ಸ್ವರ): stretch the 'e' sound as in 'say' — longer upward tail than ಎ." },
      { id: "v1_10", level: "v1", word: "ಐ", translit: "Ai", english: "Diphthong 'ai' as in aisle", tip: "Swara 10: two joined curves flowing to the bottom right." },
      { id: "v1_11", level: "v1", word: "ಒ", translit: "O (short)", english: "Short vowel 'o' as in obey", tip: "Swara 11 (ಹ್ರಸ್ವ ಸ್ವರ): compact loop topped by a small bar." },
      { id: "v1_12", level: "v1", word: "ಓ", translit: "O (long)", english: "Long vowel 'o' as in go (not 'oo')", tip: "Swara 12 (ದೀರ್ಘ ಸ್ವರ): stretched rightward tail compared to ಒ." },
      { id: "v1_13", level: "v1", word: "ಔ", translit: "Au", english: "Diphthong 'au' as in cow", tip: "Swara 13: adds a curled crown (ಔತ್ವ) on top of ಒ." },
      { id: "v1_14", level: "v1", word: "ಅಂ", translit: "Am", english: "Anusvara — nasal 'm/n' sound", tip: "Yogavaha 1: vowel ಅ followed by the circle ಂ (anusvara)." },
      { id: "v1_15", level: "v1", word: "ಅಃ", translit: "Aha", english: "Visarga — soft breathy 'h'", tip: "Yogavaha 2: vowel ಅ followed by two dots ಃ (visarga)." },

      // ALPHABET 2: Vargiya Vyanjanas (25) & Avargiya Vyanjanas (9)
      // Ka-varga (Velar)
      { id: "v2_1", level: "v2", word: "ಕ", translit: "Ka", english: "Unaspirated 'ka' (throat)", tip: "Ka-varga 1 (ಅಲ್ಪಪ್ರಾಣ): plain 'k' sound with no extra breath." },
      { id: "v2_2", level: "v2", word: "ಖ", translit: "Kha", english: "Aspirated 'kha' (throat)", tip: "Ka-varga 2 (ಮಹಾಪ್ರಾಣ): breathy 'k-ha' with a closed bottom loop." },
      { id: "v2_3", level: "v2", word: "ಗ", translit: "Ga", english: "Unaspirated 'ga' (throat)", tip: "Ka-varga 3 (ಅಲ್ಪಪ್ರಾಣ): simple arch opening downward." },
      { id: "v2_4", level: "v2", word: "ಘ", translit: "Gha", english: "Aspirated 'gha' (throat)", tip: "Ka-varga 4 (ಮಹಾಪ್ರಾಣ): watch the extra lower-left loop vs. ಧ." },
      { id: "v2_5", level: "v2", word: "ಙ", translit: "Nga", english: "Velar nasal 'nga'", tip: "Ka-varga 5 (ಅನುನಾಸಿಕ): nasal 'ng' as in sing." },
      // Cha-varga (Palatal)
      { id: "v2_6", level: "v2", word: "ಚ", translit: "Cha", english: "Unaspirated 'cha' (palate)", tip: "Cha-varga 1 (ಅಲ್ಪಪ್ರಾಣ): rounded bowl with a small top hook." },
      { id: "v2_7", level: "v2", word: "ಛ", translit: "Chha", english: "Aspirated 'chha' (palate)", tip: "Cha-varga 2 (ಮಹಾಪ್ರಾಣ): adds a crisp stroke underneath ಚ." },
      { id: "v2_8", level: "v2", word: "ಜ", translit: "Ja", english: "Unaspirated 'ja' (palate)", tip: "Cha-varga 3 (ಅಲ್ಪಪ್ರಾಣ): distinctive wave across the middle." },
      { id: "v2_9", level: "v2", word: "ಝ", translit: "Jha", english: "Aspirated 'jha' (palate)", tip: "Cha-varga 4 (ಮಹಾಪ್ರಾಣ): look closely for the vertical stem + loop." },
      { id: "v2_10", level: "v2", word: "ಞ", translit: "Nya", english: "Palatal nasal 'nya'", tip: "Cha-varga 5 (ಅನುನಾಸಿಕ): nasal 'ny' as in canyon." },
      // Ta-varga (Retroflex — tongue curled back)
      { id: "v2_11", level: "v2", word: "ಟ", translit: "Ta (retroflex)", english: "Hard 'ṭa' (tongue curled back)", tip: "Retroflex Ta-varga 1: curl tongue tip up against the roof." },
      { id: "v2_12", level: "v2", word: "ಠ", translit: "Tha (retroflex)", english: "Aspirated hard 'ṭha'", tip: "Retroflex Ta-varga 2: round circle with a center dot." },
      { id: "v2_13", level: "v2", word: "ಡ", translit: "Da (retroflex)", english: "Hard 'ḍa' (tongue curled back)", tip: "Retroflex Ta-varga 3: sharp S-like curve opening right." },
      { id: "v2_14", level: "v2", word: "ಢ", translit: "Dha (retroflex)", english: "Aspirated hard 'ḍha'", tip: "Retroflex Ta-varga 4: adds a vertical stroke under ಡ." },
      { id: "v2_15", level: "v2", word: "ಣ", translit: "Na (retroflex)", english: "Hard 'ṇa' (tongue curled back)", tip: "Retroflex Ta-varga 5: curled-tongue 'n', different from dental ನ." },
      // Ta-varga (Dental — tongue behind teeth)
      { id: "v2_16", level: "v2", word: "ತ", translit: "Ta (dental)", english: "Soft 'ta' (tongue touches teeth)", tip: "Dental Ta-varga 1: soft 't' as in Italian." },
      { id: "v2_17", level: "v2", word: "ಥ", translit: "Tha (dental)", english: "Aspirated soft 'tha'", tip: "Dental Ta-varga 2: center dot + bottom vertical stroke." },
      { id: "v2_18", level: "v2", word: "ದ", translit: "Da (dental)", english: "Soft 'da' (tongue touches teeth)", tip: "Dental Ta-varga 3: smooth closed loop with a top bar." },
      { id: "v2_19", level: "v2", word: "ಧ", translit: "Dha (dental)", english: "Aspirated soft 'dha'", tip: "Dental Ta-varga 4: like ದ with a short stroke underneath." },
      { id: "v2_20", level: "v2", word: "ನ", translit: "Na (dental)", english: "Soft 'na' (tongue touches teeth)", tip: "Dental Ta-varga 5: everyday soft 'n' sound." },
      // Pa-varga (Labial — lips)
      { id: "v2_21", level: "v2", word: "ಪ", translit: "Pa", english: "Unaspirated 'pa' (lips)", tip: "Pa-varga 1 (ಅಲ್ಪಪ್ರಾಣ): clean rounded 'p' with no bottom stroke." },
      { id: "v2_22", level: "v2", word: "ಫ", translit: "Pha", english: "Aspirated 'pha' (lips)", tip: "Pa-varga 2 (ಮಹಾಪ್ರಾಣ): adds a crisp vertical stroke below ಪ." },
      { id: "v2_23", level: "v2", word: "ಬ", translit: "Ba", english: "Unaspirated 'ba' (lips)", tip: "Pa-varga 3 (ಅಲ್ಪಪ್ರಾಣ): plain 'b' without a bottom stroke." },
      { id: "v2_24", level: "v2", word: "ಭ", translit: "Bha", english: "Aspirated 'bha' (lips)", tip: "Pa-varga 4 (ಮಹಾಪ್ರಾಣ): adds a vertical stroke beneath ಬ." },
      { id: "v2_25", level: "v2", word: "ಮ", translit: "Ma", english: "Labial nasal 'ma' (lips)", tip: "Pa-varga 5 (ಅನುನಾಸಿಕ): small lower curl — compare with ಯ." },
      // Avargiya Vyanjanas (9)
      { id: "v2_26", level: "v2", word: "ಯ", translit: "Ya", english: "Approximant 'ya' as in yellow", tip: "Avargiya 1: wide loop on the left; don't confuse with ಮ." },
      { id: "v2_27", level: "v2", word: "ರ", translit: "Ra", english: "Flapped 'ra'", tip: "Avargiya 2: simple round circle with a top bar." },
      { id: "v2_28", level: "v2", word: "ಲ", translit: "La (soft)", english: "Dental/alveolar 'la'", tip: "Avargiya 3: soft 'l' — distinct from retroflex ಳ." },
      { id: "v2_29", level: "v2", word: "ವ", translit: "Va", english: "Labiodental 'va/wa'", tip: "Avargiya 4: open bottom curve — compare with ಪ." },
      { id: "v2_30", level: "v2", word: "ಶ", translit: "Sha (palatal)", english: "Soft palatal 'śa'", tip: "Avargiya 5: open bottom loop; soft 'sh' sound." },
      { id: "v2_31", level: "v2", word: "ಷ", translit: "Sha (retroflex)", english: "Hard retroflex 'ṣa'", tip: "Avargiya 6: diagonal cross-line inside makes it retroflex." },
      { id: "v2_32", level: "v2", word: "ಸ", translit: "Sa", english: "Dental 'sa'", tip: "Avargiya 7: clean open curve with top hook." },
      { id: "v2_33", level: "v2", word: "ಹ", translit: "Ha", english: "Glottal 'ha'", tip: "Avargiya 8: rounded loop opening upward on the right." },
      { id: "v2_34", level: "v2", word: "ಳ", translit: "La (retroflex)", english: "Hard retroflex 'ḷa'", tip: "Avargiya 9: curl your tongue tip back for the deep Kannada 'ḷ'." },
      // LEVEL 1: Starter Letters (Base Moolakshara, no vowel signs)
      { id: "l1_1", level: 1, word: "ರಸ", translit: "Rasa", english: "Juice / Essence", tip: "Aksharabhyasa 1: ರ (ra) + ಸ (sa)." },
      { id: "l1_2", level: 1, word: "ಗರಗಸ", translit: "Garagasa", english: "Saw (tool)", tip: "Note the repeated ಗ (ga) in positions 1 and 3." },
      { id: "l1_3", level: 1, word: "ಸರ", translit: "Sara", english: "Necklace / Chain", tip: "Exact reverse of ರಸ: ಸ (sa) first, then ರ (ra)." },
      { id: "l1_4", level: 1, word: "ದಸರ", translit: "Dasara", english: "Dasara festival", tip: "Three base letters: ದ (da) + ಸ (sa) + ರ (ra)." },
      { id: "l1_5", level: 1, word: "ಅರಸ", translit: "Arasa", english: "King", tip: "Starts with the first vowel ಅ (a)." },
      { id: "l1_6", level: 1, word: "ಜನ", translit: "Jana", english: "People", tip: "Aksharabhyasa 2: ಜ (ja) + ನ (na)." },
      { id: "l1_7", level: 1, word: "ವನ", translit: "Vana", english: "Forest", tip: "Open loop ವ (va) + ನ (na)." },
      { id: "l1_8", level: 1, word: "ಮರ", translit: "Mara", english: "Tree", tip: "ಮ (ma) has a bottom curl; don't mix it with ಯ (ya)." },
      { id: "l1_9", level: 1, word: "ಬಸವ", translit: "Basava", english: "Bull", tip: "Unaspirated ಬ (ba) + ಸ (sa) + ವ (va)." },
      { id: "l1_10", level: 1, word: "ನಗರ", translit: "Nagara", english: "City / Town", tip: "ನ (na) + ಗ (ga) + ರ (ra)." },
      { id: "l1_11", level: 1, word: "ಪಟ", translit: "Pata", english: "Kite", tip: "Aksharabhyasa 3: ಪ (pa) + ಟ (ta)." },
      { id: "l1_12", level: 1, word: "ಯಮ", translit: "Yama", english: "Lord of Dharma", tip: "Read left to right: ಯ (ya) comes first, then ಮ (ma)." },
      { id: "l1_13", level: 1, word: "ಉಡ", translit: "Uda", english: "Monitor lizard", tip: "Vowel ಉ (u) + retroflex ಡ (da)." },
      { id: "l1_14", level: 1, word: "ಚಮಚ", translit: "Chamacha", english: "Spoon", tip: "ಚ (cha) repeats at the start and end." },
      { id: "l1_15", level: 1, word: "ಕಡಗ", translit: "Kadaga", english: "Bangle / Bracelet", tip: "Aksharabhyasa 4: ಕ (ka) + ಡ (da) + ಗ (ga)." },
      { id: "l1_16", level: 1, word: "ತಬಲ", translit: "Tabala", english: "Tabla (drums)", tip: "ತ (ta) + ಬ (ba) + ಲ (la)." },
      { id: "l1_17", level: 1, word: "ನಳ", translit: "Nala", english: "Water tap", tip: "Retroflex ಳ (ḷa) curls the tongue back." },
      { id: "l1_18", level: 1, word: "ಓಟ", translit: "Ōta", english: "Race / Running", tip: "Long vowel ಓ (o) + ಟ (ta)." },
      { id: "l1_19", level: 1, word: "ಹಯ", translit: "Haya", english: "Horse", tip: "Aksharabhyasa 6: ಹ (ha) + ಯ (ya)." },
      { id: "l1_20", level: 1, word: "ಶರ", translit: "Shara", english: "Arrow", tip: "Palatal ಶ (śa) gives a soft 'sh' sound." },

      // LEVEL 2: Aspirated, Retroflex & Anusvara/Visarga
      { id: "l2_1", level: 2, word: "ಧನ", translit: "Dhana", english: "Wealth / Money", tip: "Aspirated ಧ (dha) has a vertical stroke below." },
      { id: "l2_2", level: 2, word: "ಘನ", translit: "Ghana", english: "Solid / Grand", tip: "ಘ (gha) has a lower left loop — compare carefully with ಧ (dha)." },
      { id: "l2_3", level: 2, word: "ಧವಳ", translit: "Dhavala", english: "Pure white / Bright", tip: "ಧ (dha) + ವ (va) + retroflex ಳ (ḷa)." },
      { id: "l2_4", level: 2, word: "ರಥ", translit: "Ratha", english: "Chariot", tip: "Aspirated ಥ (tha) adds a dot in the center + bottom stroke." },
      { id: "l2_5", level: 2, word: "ಭಟ", translit: "Bhata", english: "Soldier / Warrior", tip: "Aspirated ಭ (bha) adds a crisp vertical line under ಬ." },
      { id: "l2_6", level: 2, word: "ಭರ", translit: "Bhara", english: "Full / Speed / Rush", tip: "Read carefully: ಭ (bha), not plain ಬ (ba)." },
      { id: "l2_7", level: 2, word: "ಭವನ", translit: "Bhavana", english: "Building / Mansion", tip: "ಭ (bha) + ವ (va) + ನ (na)." },
      { id: "l2_8", level: 2, word: "ಕಥನ", translit: "Kathana", english: "Narration / Story", tip: "Middle letter is aspirated ಥ (tha)." },
      { id: "l2_9", level: 2, word: "ಥಳಥಳ", translit: "Thalathala", english: "Glittering / Shining", tip: "Repeated ಥ (tha) + ಳ (ḷa)." },
      { id: "l2_10", level: 2, word: "ಢಣಢಣ", translit: "Dhanadhana", english: "Clang of a bell", tip: "Aspirated retroflex ಢ (ḍha) + ಣ (ṇa)." },
      { id: "l2_11", level: 2, word: "ಘಟ", translit: "Ghata", english: "Pot / Vessel", tip: "Aksharabhyasa 9: aspirated ಘ (gha) + ಟ (ta)." },
      { id: "l2_12", level: 2, word: "ಜಠರ", translit: "Jathara", english: "Stomach / Belly", tip: "Middle letter is aspirated retroflex ಠ (ṭha) with a dot." },
      { id: "l2_13", level: 2, word: "ಫಲ", translit: "Phala", english: "Fruit / Result", tip: "Aspirated ಫ (pha) adds the bottom stroke to ಪ." },
      { id: "l2_14", level: 2, word: "ಖಗ", translit: "Khaga", english: "Bird", tip: "Aspirated ಖ (kha) + ಗ (ga)." },
      { id: "l2_15", level: 2, word: "ಋಣ", translit: "Runa", english: "Debt / Obligation", tip: "Vowel ಋ (ṛ) + retroflex ಣ (ṇa)." },
      { id: "l2_16", level: 2, word: "ಛಲ", translit: "Chhala", english: "Determination / Grudge", tip: "Aspirated ಛ (chha) + ಲ (la)." },
      { id: "l2_17", level: 2, word: "ಕಣ", translit: "Kana", english: "Threshing floor / Particle", tip: "Watch retroflex ಣ (ṇa) vs. dental ನ (na)." },
      { id: "l2_18", level: 2, word: "ಶಪಥ", translit: "Shapatha", english: "Oath / Vow", tip: "Ends with aspirated ಥ (tha)." },
      { id: "l2_19", level: 2, word: "ಅಂಕಣ", translit: "Ankana", english: "Courtyard / Column", tip: "The circle ಂ (anusvara) adds the 'n' nasal sound." },
      { id: "l2_20", level: 2, word: "ಅಂತಃಪುರ", translit: "Antahpura", english: "Inner palace", tip: "The two dots ಃ (visarga) add a soft 'h' breath." },

      // LEVEL 3: Gunitakshara (Kagunita vowel signs)
      { id: "l3_1", level: 3, word: "ಕಾಗೆ", translit: "Kaage", english: "Crow", tip: "ಇಳಿ (ಾ) stretches ಕ into 'kaa'; ಎತ್ವ (ೆ) makes ಗೆ 'ge'." },
      { id: "l3_2", level: 3, word: "ಕಿಟಕಿ", translit: "Kitaki", english: "Window", tip: "ಗುಡಿಸು (ಿ) gives the short 'i' sound in ಕಿ (ki)." },
      { id: "l3_3", level: 3, word: "ಕೀಟ", translit: "Keeta", english: "Insect", tip: "ಗುಡಿಸಿನ ದೀರ್ಘ (ೀ) stretches it into long 'kee'." },
      { id: "l3_4", level: 3, word: "ಕುರಿ", translit: "Kuri", english: "Sheep", tip: "ಕೊಂಬು (ು) adds the short 'u' sound to ಕ." },
      { id: "l3_5", level: 3, word: "ಕೂಸು", translit: "Koosu", english: "Baby / Child", tip: "ಕೊಂಬಿನಿಳಿ (ೂ) stretches into long 'koo'." },
      { id: "l3_6", level: 3, word: "ಕೃಷಿ", translit: "Krushi", english: "Agriculture / Farming", tip: "ವಟ್ರಸುಳಿ (ೃ) underneath gives the 'ru/ṛ' sound." },
      { id: "l3_7", level: 3, word: "ಕೆರೆ", translit: "Kere", english: "Lake / Tank", tip: "Short ಎತ್ವ (ೆ) gives 'ke' and 're'." },
      { id: "l3_8", level: 3, word: "ಕೇಸರಿ", translit: "Kēsari", english: "Lion / Saffron", tip: "Long ಏತ್ವ (ೇ) stretches 'ke' into long 'e' (like 'say', not 'ee')." },
      { id: "l3_9", level: 3, word: "ಕೈ", translit: "Kai", english: "Hand", tip: "ಐತ್ವ (ೈ) adds the 'ai' diphthong sound." },
      { id: "l3_10", level: 3, word: "ಕೊಡ", translit: "Koda", english: "Water pot", tip: "Short ಒತ್ವ (ೊ) gives 'ko'." },
      { id: "l3_11", level: 3, word: "ಕೋತಿ", translit: "Kōti", english: "Monkey", tip: "Long ಓತ್ವ (ೋ) stretches 'ko' into long 'o' (like 'go', not 'oo')." },
      { id: "l3_12", level: 3, word: "ಕೌದಿ", translit: "Kaudi", english: "Patchwork quilt", tip: "ಔತ್ವ (ೌ) gives the 'au' sound." },
      { id: "l3_13", level: 3, word: "ದೀಪ", translit: "Deepa", english: "Lamp", tip: "Long ದೀ (dee) + ಪ (pa)." },
      { id: "l3_14", level: 3, word: "ನಾಯಿ", translit: "Naayi", english: "Dog", tip: "Long ನಾ (naa) + short ಯಿ (yi)." },
      { id: "l3_15", level: 3, word: "ಗಿಳಿ", translit: "Gili", english: "Parrot", tip: "Short ಗಿ (gi) + retroflex ಳಿ (ḷi)." },
      { id: "l3_16", level: 3, word: "ಹುಲಿ", translit: "Huli", english: "Tiger", tip: "ಹು (hu) + ಲಿ (li)." },
      { id: "l3_17", level: 3, word: "ಗೃಹ", translit: "Gruha", english: "House / Home", tip: "Look for the small ೃ (vatrasuli) hook under ಗ." },
      { id: "l3_18", level: 3, word: "ಮೇಕೆ", translit: "Mēke", english: "Goat", tip: "Long ಮೇ (me) + short ಕೆ (ke)." },
      { id: "l3_19", level: 3, word: "ಸೈನಿಕ", translit: "Sainika", english: "Soldier", tip: "Starts with ಐತ್ವ: ಸೈ (sai)." },
      { id: "l3_20", level: 3, word: "ನೌಕೆ", translit: "Nauke", english: "Ship / Boat", tip: "Starts with ಔತ್ವ: ನೌ (nau)." },

      // LEVEL 4: Ottakshara (Consonant Clusters)
      { id: "l4_1", level: 4, word: "ಹಕ್ಕಿ", translit: "Hakki", english: "Bird", tip: "Sajatiya (same) cluster: ಕ + ಕ ottakshara (ಕ್ಕ)." },
      { id: "l4_2", level: 4, word: "ಮಗ್ಗ", translit: "Magga", english: "Loom", tip: "Doubled ಗ (ಗ್ಗ) — hold the 'gg' sound briefly." },
      { id: "l4_3", level: 4, word: "ಹಚ್ಚೆ", translit: "Hachche", english: "Tattoo", tip: "Doubled ಚ (ಚ್ಚೆ) gives a crisp 'chch' stop." },
      { id: "l4_4", level: 4, word: "ಅಜ್ಜ", translit: "Ajja", english: "Grandfather", tip: "Doubled ಜ (ಜ್ಜ)." },
      { id: "l4_5", level: 4, word: "ಬೊಟ್ಟು", translit: "Bottu", english: "Bindhi / Dot", tip: "Doubled ಟ (ಟ್ಟು) with short ಕೊಂಬು." },
      { id: "l4_6", level: 4, word: "ಗಡ್ಡ", translit: "Gadda", english: "Beard / Chin", tip: "Doubled ಡ (ಡ್ಡ)." },
      { id: "l4_7", level: 4, word: "ಕತ್ತೆ", translit: "Katte", english: "Donkey", tip: "Doubled ತ (ತ್ತೆ) — soft dental 'tt'." },
      { id: "l4_8", level: 4, word: "ಹದ್ದು", translit: "Haddu", english: "Eagle / Kite", tip: "Doubled ದ (ದ್ದು)." },
      { id: "l4_9", level: 4, word: "ಕನ್ನಡಿ", translit: "Kannadi", english: "Mirror", tip: "Doubled ನ (ನ್ನ) + retroflex ಡಿ (ḍi)." },
      { id: "l4_10", level: 4, word: "ಕಪ್ಪೆ", translit: "Kappe", english: "Frog", tip: "Doubled ಪ (ಪ್ಪೆ)." },
      { id: "l4_11", level: 4, word: "ಕಬ್ಬು", translit: "Kabbu", english: "Sugarcane", tip: "Doubled ಬ (ಬ್ಬು)." },
      { id: "l4_12", level: 4, word: "ಕಮ್ಮಾರ", translit: "Kammaara", english: "Blacksmith", tip: "Subscript ಮ (ಮ್ಮಾ) looks different from the top ಮ." },
      { id: "l4_13", level: 4, word: "ವಿಜ್ಞಾನ", translit: "Vijnaana", english: "Science", tip: "Vijatiya (mixed) cluster: ಜ + ಞ (ಜ್ಞಾ)." },
      { id: "l4_14", level: 4, word: "ಸತ್ಕಾರ", translit: "Satkaara", english: "Hospitality / Honor", tip: "Read top first (ತ), then bottom subscript (ಕ)." },
      { id: "l4_15", level: 4, word: "ಶಬ್ದ", translit: "Shabda", english: "Sound / Noise", tip: "Top letter ಬ (ba) + bottom subscript ದ (da) = ಬ್ದ." },
      { id: "l4_16", level: 4, word: "ಸ್ವಚ್ಛ", translit: "Swachchha", english: "Clean", tip: "Two clusters: ಸ್ವ (swa) + ಚ್ಛ (chchha)." },
      { id: "l4_17", level: 4, word: "ನಿಶ್ಚಯ", translit: "Nishchaya", english: "Decision", tip: "ಶ (sha) + ಚ subscript (ಶ್ಚ)." },
      { id: "l4_18", level: 4, word: "ಪುಸ್ತಕ", translit: "Pustaka", english: "Book", tip: "ಸ (sa) + ತ subscript (ಸ್ತ) = 'sta'." },
      { id: "l4_19", level: 4, word: "ಪ್ರತಿಭೆ", translit: "Pratibhe", english: "Talent", tip: "The curved ರ-ottakshara under ಪ makes 'pra'." },
      { id: "l4_20", level: 4, word: "ದ್ರಾಕ್ಷಿ", translit: "Draakshi", english: "Grapes", tip: "Two mixed clusters: ದ್ರಾ (draa) + ಕ್ಷಿ (kshi)." },

      // LEVEL 5: Fluent Reading (Class 2 First Language Part 1)
      { id: "l5_1", level: 5, word: "ಬೆಂಗಳೂರು", translit: "Bengaluru", english: "Bengaluru city", tip: "From Lesson 4: Kempegowdara Kanasu." },
      { id: "l5_2", level: 5, word: "ಕರ್ನಾಟಕ", translit: "Karnataka", english: "Karnataka state", tip: "Notice the arkavattu (ರ್ನಾ) sign on the right side." },
      { id: "l5_3", level: 5, word: "ರಾಜಧಾನಿ", translit: "Raajadhaani", english: "Capital city", tip: "Includes aspirated ಧಾ (dhaa) in the middle." },
      { id: "l5_4", level: 5, word: "ಸಾಮ್ರಾಜ್ಯ", translit: "Saamraajya", english: "Empire", tip: "Two clusters: ಮ್ರಾ (mraa) and ಜ್ಯ (jya)." },
      { id: "l5_5", level: 5, word: "ಬುದ್ಧಿವಂತಿಕೆ", translit: "Buddhivantike", english: "Intelligence / Wisdom", tip: "Break it down: ಬು + ದ್ಧಿ + ವಂ + ತಿ + ಕೆ." },
      { id: "l5_6", level: 5, word: "ಸಂತೋಷ", translit: "Santōsha", english: "Happiness", tip: "Ends with retroflex ಷ (ṣa) — look for the diagonal cross-line inside." },
      { id: "l5_7", level: 5, word: "ವ್ಯಾಪಾರ", translit: "Vyaapaara", english: "Trade / Business", tip: "From Lesson 6 (Sante): ವ + ಯ-ottakshara = ವ್ಯಾ." },
      { id: "l5_8", level: 5, word: "ಧಾನ್ಯ", translit: "Dhaanya", english: "Grains / Cereals", tip: "Aspirated ಧಾ (dhaa) + mixed cluster ನ್ಯ (nya)." },
      { id: "l5_9", level: 5, word: "ಸಲಕರಣೆ", translit: "Salakarane", english: "Tools / Equipment", tip: "Five clean syllables: ಸ-ಲ-ಕ-ರ-ಣೆ." },
      { id: "l5_10", level: 5, word: "ಮನೋರಂಜನೆ", translit: "Manōranjane", english: "Entertainment", tip: "Long ನೋ (no) + anusvara ರಂ (ram)." },
      { id: "l5_11", level: 5, word: "ತಣ್ಣನೆ", translit: "Tannane", english: "Cool / Chilly", tip: "From Lesson 5: doubled retroflex ಣ (ಣ್ಣ)." },
      { id: "l5_12", level: 5, word: "ಪರಿಮಳ", translit: "Parimala", english: "Fragrance", tip: "Watch the final retroflex ಳ (ḷa)." },
      { id: "l5_13", level: 5, word: "ಉಪಕಾರ", translit: "Upakaara", english: "Help / Favor", tip: "Four syllables: ಉ-ಪ-ಕಾ-ರ." },
      { id: "l5_14", level: 5, word: "ಅನಿವಾರ್ಯ", translit: "Anivaarya", english: "Inevitable / Essential", tip: "From Lesson 7 (Arive Guru): arkavattu on ಯ (ರ್ಯ)." },
      { id: "l5_15", level: 5, word: "ಸ್ಪರ್ಧೆ", translit: "Spardhe", english: "Competition", tip: "From Lesson 3 (Geletana): ಸ್ಪ (spa) + ರ್ಧೆ (rdhe)." },
      { id: "l5_16", level: 5, word: "ತೀರ್ಮಾನ", translit: "Teermaana", english: "Decision / Verdict", tip: "Long ತೀ (tee) + arkavattu ರ್ಮಾ (rmaa)." },
      { id: "l5_17", level: 5, word: "ಆಲೋಚನೆ", translit: "Aalōchane", english: "Thought / Idea", tip: "Long ಆ (aa) + long ಲೋ (lo)." },
      { id: "l5_18", level: 5, word: "ವಿಶೇಷತೆ", translit: "Vishēshate", english: "Speciality", tip: "First is palatal ಶೇ (śe), second is retroflex ಷ (sha)." },
      { id: "l5_19", level: 5, word: "ಧನ್ಯವಾದ", translit: "Dhanyavaada", english: "Thank you", tip: "Starts with aspirated ಧ (dha) + cluster ನ್ಯ (nya)." },
      { id: "l5_20", level: 5, word: "ಪ್ರಜಾಪ್ರೇಮ", translit: "Prajaaprēma", english: "Love for citizens", tip: "Two ರ-ottakshara clusters: ಪ್ರ (pra) and ಪ್ರೇ (pre)." },

      // LOOK-ALIKE PAIRS (LA — 18 cards)
      { id: "la_1", level: "la", word: "ಬ", translit: "Ba (plain)", english: "Unaspirated 'ba' — no bottom stroke", tip: "Compare with ಭ: plain ಬ is smooth underneath." },
      { id: "la_2", level: "la", word: "ಭ", translit: "Bha (aspirated)", english: "Aspirated 'bha' — vertical stroke below", tip: "Spot the short vertical stroke under ಬ to catch ಭ." },
      { id: "la_3", level: "la", word: "ಪ", translit: "Pa (plain)", english: "Unaspirated 'pa' — no bottom stroke", tip: "Compare with ಫ: plain ಪ has an open bottom." },
      { id: "la_4", level: "la", word: "ಫ", translit: "Pha (aspirated)", english: "Aspirated 'pha' — vertical stroke below", tip: "Spot the crisp stroke underneath ಪ to read ಫ." },
      { id: "la_5", level: "la", word: "ದ", translit: "Da (plain dental)", english: "Soft 'da' — no bottom stroke", tip: "Compare with ಧ: plain ದ stays clean underneath." },
      { id: "la_6", level: "la", word: "ಧ", translit: "Dha (aspirated dental)", english: "Breathy 'dha' — vertical stroke below", tip: "Compare with ದ (no stroke) and ಘ (lower-left loop)." },
      { id: "la_7", level: "la", word: "ಘ", translit: "Gha (aspirated velar)", english: "Breathy 'gha' — lower-left loop", tip: "Unlike ಧ, ಘ has an extra looping curve on the lower left." },
      { id: "la_8", level: "la", word: "ಮ", translit: "Ma", english: "Nasal 'ma' — small bottom curl", tip: "Compare with ಯ: ಮ is tighter with a compact loop." },
      { id: "la_9", level: "la", word: "ಯ", translit: "Ya", english: "Approximant 'ya' — wide open left loop", tip: "Look at the wider left curve compared to ಮ." },
      { id: "la_10", level: "la", word: "ನ", translit: "Na (dental)", english: "Soft 'n' — tongue touches teeth", tip: "Compare with retroflex ಣ (curled tongue)." },
      { id: "la_11", level: "la", word: "ಣ", translit: "Na (retroflex)", english: "Hard 'ṇa' — tongue curled back", tip: "Two tall rounded loops differentiate ಣ from ನ." },
      { id: "la_12", level: "la", word: "ಲ", translit: "La (soft)", english: "Soft dental/alveolar 'l'", tip: "Compare with deep retroflex ಳ." },
      { id: "la_13", level: "la", word: "ಳ", translit: "La (retroflex)", english: "Deep curled-tongue 'ḷ'", tip: "Curl the tongue tip back against the roof of the mouth." },
      { id: "la_14", level: "la", word: "ಶ", translit: "Sha (palatal)", english: "Soft 'sh' — open bottom loop", tip: "Compare with ಷ, which adds a diagonal slash inside." },
      { id: "la_15", level: "la", word: "ಷ", translit: "Sha (retroflex)", english: "Hard 'ṣh' — diagonal cross-line inside", tip: "That small line inside the loop marks retroflex ಷ." },
      { id: "la_16", level: "la", word: "ಟ", translit: "Ta (retroflex)", english: "Hard 'ṭa' — tongue curled back", tip: "Compare with soft dental ತ." },
      { id: "la_17", level: "la", word: "ತ", translit: "Ta (dental)", english: "Soft 'ta' — tongue behind teeth", tip: "Common in everyday words like ತಲೆ (head) and ತಾಯಿ (mother)." },
      { id: "la_18", level: "la", word: "ಠ", translit: "Tha (retroflex)", english: "Circle with center dot (no bottom stroke)", tip: "Compare with ಥ, which adds a bottom stroke underneath." },

      // EVERYDAY WORDS & NUMBERS 1-10 (EV — 20 cards)
      { id: "ev_1", level: "ev", word: "ಒಂದು", translit: "Ondu", english: "1 (One)", tip: "Number 1 — starts with vowel ಒ (o) + cluster ಂದು." },
      { id: "ev_2", level: "ev", word: "ಎರಡು", translit: "Eradu", english: "2 (Two)", tip: "Number 2 — short ಎ (e) + ರ + retroflex ಡು." },
      { id: "ev_3", level: "ev", word: "ಮೂರು", translit: "Mooru", english: "3 (Three)", tip: "Number 3 — long ಮೂ (moo) + ರು." },
      { id: "ev_4", level: "ev", word: "ನಾಲ್ಕು", translit: "Naalku", english: "4 (Four)", tip: "Number 4 — long ನಾ (naa) + mixed cluster ಲ್ಕು." },
      { id: "ev_5", level: "ev", word: "ಐದು", translit: "Aidu", english: "5 (Five)", tip: "Number 5 — starts with diphthong ಐ (ai)." },
      { id: "ev_6", level: "ev", word: "ಆರು", translit: "Aaru", english: "6 (Six)", tip: "Number 6 — long vowel ಆ (aa) + ರು." },
      { id: "ev_7", level: "ev", word: "ಏಳು", translit: "Ēlu", english: "7 (Seven)", tip: "Number 7 — long ಏ (ae/e) + retroflex ಳು." },
      { id: "ev_8", level: "ev", word: "ಎಂಟು", translit: "Entu", english: "8 (Eight)", tip: "Number 8 — short ಎ + anusvara ಎಂ + ಟು." },
      { id: "ev_9", level: "ev", word: "ಒಂಬತ್ತು", translit: "Ombattu", english: "9 (Nine)", tip: "Number 9 — doubled ತ (ತ್ತು) at the end." },
      { id: "ev_10", level: "ev", word: "ಹತ್ತು", translit: "Hattu", english: "10 (Ten)", tip: "Number 10 — ಹ + doubled ತ (ತ್ತು)." },
      { id: "ev_11", level: "ev", word: "ನಮಸ್ಕಾರ", translit: "Namaskaara", english: "Hello / Greetings", tip: "Mixed cluster ಸ್ಕಾ (skaa) in the middle." },
      { id: "ev_12", level: "ev", word: "ಧನ್ಯವಾದ", translit: "Dhanyavaada", english: "Thank you", tip: "Aspirated ಧ (dha) + cluster ನ್ಯ (nya)." },
      { id: "ev_13", level: "ev", word: "ಹೌದು", translit: "Haudu", english: "Yes", tip: "Starts with ಔತ್ವ: ಹೌ (hau)." },
      { id: "ev_14", level: "ev", word: "ಇಲ್ಲ", translit: "Illa", english: "No", tip: "Short ಇ (i) + doubled ಲ (ಲ್ಲ)." },
      { id: "ev_15", level: "ev", word: "ಶುಭೋದಯ", translit: "Shubhōdaya", english: "Good morning", tip: "Includes aspirated ಭೋ (bho)." },
      { id: "ev_16", level: "ev", word: "ನೀರು", translit: "Neeru", english: "Water", tip: "Long ನೀ (nee) + ರು." },
      { id: "ev_17", level: "ev", word: "ಮನೆ", translit: "Mane", english: "Home / House", tip: "Two crisp syllables: ಮ (ma) + ನೆ (ne)." },
      { id: "ev_18", level: "ev", word: "ಶಾಲೆ", translit: "Shaale", english: "School", tip: "Palatal ಶಾ (shaa) + ಲೆ (le)." },
      { id: "ev_19", level: "ev", word: "ಪುಸ್ತಕ", translit: "Pustaka", english: "Book", tip: "Mixed cluster ಸ್ತ (sta)." },
      { id: "ev_20", level: "ev", word: "ಗೆಳೆಯ", translit: "Geleya", english: "Friend", tip: "Watch the final ಯ (ya), not ಮ." }
    ];



  function buildKagunitaCards(consonantFilter = "all") {
    const list = consonantFilter === "all"
      ? KAGUNITA_CONSONANTS
      : KAGUNITA_CONSONANTS.filter((c) => c.id === consonantFilter);
    const out = [];
    list.forEach((c) => {
      KAGUNITA_SIGNS.forEach((s) => {
        out.push({
          id: `kg_${c.id}_${s.key}`,
          level: "kg",
          consonantId: c.id,
          word: c.ch + s.matra,
          translit: c.stem + s.suffix + (c.tag || ""),
          english: `${c.ch} + ${s.name}`,
          tip: `${c.label} combined with ${s.name}. ${s.hint}`
        });
      });
    });
    return out;
  }

  function formatCardIndex(card) {
    if (!card || !card.id) return "#CARD";
    const raw = String(card.id);
    if (raw.startsWith("custom_")) return `#CUSTOM-${raw.slice(-4)}`;
    const m = raw.match(/^(v1|v2|l[1-5]|la|ev)_(\d+)$/i);
    if (m) return `#${m[1].toUpperCase()}-${String(m[2]).padStart(2, "0")}`;
    return `#${raw.replace(/_/g, "-").toUpperCase()}`;
  }

  const api = {
    LEVELS,
    KAGUNITA_SIGNS,
    KAGUNITA_CONSONANTS,
    defaultCards,
    buildKagunitaCards,
    formatCardIndex
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.KANNADA_DATA = api;
  }
})(typeof window !== "undefined" ? window : null);
