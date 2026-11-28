/**
 * TOCFL Active-Recall Flashcard Deck Module
 * Delegates shared text/matching, Tianzige/Hanzi modal, and Grammar Pattern Builder to web/studio/*.mjs.
 */

window.FlashcardModule = (function () {
    let deckSource = "b1l1";
    let recallMode = "choice"; // 'choice' | 'type' | 'classic'
    let filterStatus = "ALL"; // 'ALL' | 'UNMASTERED' | 'MASTERED'
    let showGridLines = true;

    let currentDeck = [];
    let allPoolCards = [];
    let currentIndex = 0;
    let isFlipped = false;
    let masteredMap = {};
    let correctStreak = 0;

    let quizState = createEmptyQuizState();
    let grammarBuilder = null;

    const STORAGE_KEY = "tocfl_mastered_cards_v1";

    function createEmptyQuizState() {
        return {
            pinyinOptions: [],
            meaningOptions: [],
            pickedPinyin: null,
            pickedMeaning: null,
            wrongPinyinSet: new Set(),
            wrongMeaningSet: new Set(),
            pinyinSolved: false,
            meaningSolved: false,
            hadMistake: false,
            completed: false,
            typedPinyin: "",
            typedMeaning: "",
            typeChecked: false,
            typePinyinOk: false,
            typeMeaningOk: false
        };
    }

    function text() {
        return window.Studio.text;
    }

    function hanziModal() {
        return window.Studio.hanziModal;
    }

    function init() {
        grammarBuilder = window.Studio.createGrammarBuilder();
        loadMasteredFromStorage();
        buildDeck();
        renderFlashcard();
        grammarBuilder.renderSection();
        attachEvents();
        grammarBuilder.attachEvents();
    }

    function loadMasteredFromStorage() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) masteredMap = JSON.parse(raw) || {};
        } catch {
            masteredMap = {};
        }
    }

    function saveMasteredToStorage() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredMap));
        } catch {
            // ignore storage errors
        }
    }

    function getRawCardsBySource(source) {
        const lessons = window.TOCFL_LESSONS || [];
        const vocabDb = window.TOCFL_VOCAB_DATABASE || [];

        if (source === "all_lessons") {
            const cards = [];
            lessons.forEach(l => {
                (l.vocab || []).forEach(v => {
                    cards.push({
                        key: `${l.id}_${v.word}`,
                        word: v.word,
                        pinyin: v.pinyin,
                        pos: v.pos,
                        meaning: v.meaning,
                        charNotes: v.charNotes || "",
                        example: v.example || "",
                        tag: `Bab ${l.lessonNumber}: ${l.title}`
                    });
                });
            });
            return cards;
        }

        if (source.startsWith("b1l")) {
            const lesson = lessons.find(l => l.id === source) || lessons[0];
            if (!lesson) return [];
            return (lesson.vocab || []).map(v => ({
                key: `${lesson.id}_${v.word}`,
                word: v.word,
                pinyin: v.pinyin,
                pos: v.pos,
                meaning: v.meaning,
                charNotes: v.charNotes || "",
                example: v.example || "",
                tag: `Bab ${lesson.lessonNumber}: ${lesson.title}`
            }));
        }

        let levelMatch = "Novice 1";
        if (source === "tocfl_n2") levelMatch = "Novice 2";
        if (source === "tocfl_l1") levelMatch = "Band A - Level 1";
        if (source === "tocfl_l2") levelMatch = "Band A - Level 2";

        const lessonVocabLookup = {};
        lessons.forEach(l => {
            (l.vocab || []).forEach(v => {
                lessonVocabLookup[v.word] = v;
            });
        });

        return vocabDb
            .filter(item => item.level === levelMatch)
            .map((item, idx) => {
                const matched = lessonVocabLookup[item.word];
                return {
                    key: `official_${source}_${item.word}_${idx}`,
                    word: item.word,
                    pinyin: item.pinyin,
                    pos: item.pos || "-",
                    meaning: item.meaning || (matched ? matched.meaning : `Kategori Topik: ${item.category || "Umum"}`),
                    charNotes: matched ? matched.charNotes : `Kosakata Resmi ${item.level_zh} (${item.category})`,
                    example: matched ? matched.example : "",
                    tag: `${item.level} · ${item.category || "Umum"}`
                };
            });
    }

    function shuffleArray(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function buildDeck() {
        allPoolCards = getRawCardsBySource(deckSource);
        currentDeck = allPoolCards.filter(c => {
            const isMastered = !!masteredMap[c.key];
            if (filterStatus === "MASTERED") return isMastered;
            if (filterStatus === "UNMASTERED") return !isMastered;
            return true;
        });

        currentIndex = 0;
        isFlipped = false;
        prepareQuizForCurrentCard();
        updateStatsBar(allPoolCards);
    }

    function prepareQuizForCurrentCard() {
        const card = currentDeck[currentIndex];
        quizState = createEmptyQuizState();
        if (!card) return;

        const pool = allPoolCards.length >= 4 ? allPoolCards : getRawCardsBySource("all_lessons");
        const otherPinyins = Array.from(new Set(
            pool.filter(c => c.word !== card.word && c.pinyin && c.pinyin !== card.pinyin).map(c => c.pinyin)
        ));
        const otherMeanings = Array.from(new Set(
            pool.filter(c => c.word !== card.word && c.meaning && c.meaning !== card.meaning).map(c => c.meaning)
        ));

        const targetLen = text().splitHanziChars(card.word).length;
        otherPinyins.sort((a, b) => {
            const aDiff = Math.abs(a.split(/\s+/).length - targetLen);
            const bDiff = Math.abs(b.split(/\s+/).length - targetLen);
            return aDiff - bDiff + (Math.random() - 0.5);
        });

        const pyDistractors = shuffleArray(otherPinyins.slice(0, 8)).slice(0, 3);
        const mnDistractors = shuffleArray(otherMeanings).slice(0, 3);

        quizState.pinyinOptions = shuffleArray([card.pinyin, ...pyDistractors]);
        quizState.meaningOptions = shuffleArray([card.meaning, ...mnDistractors]);
    }

    function updateStatsBar(allRawCards) {
        const raw = allRawCards || getRawCardsBySource(deckSource);
        const total = raw.length;
        const masteredCount = raw.filter(c => !!masteredMap[c.key]).length;
        const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

        const progressEl = document.getElementById("fcMasteryProgressFill");
        const textEl = document.getElementById("fcMasteryStatsText");
        const streakEl = document.getElementById("fcStreakBadge");

        if (progressEl) progressEl.style.width = `${pct}%`;
        if (textEl) textEl.textContent = `Hafal: ${masteredCount} / ${total} Kata (${pct}%)`;
        if (streakEl) streakEl.textContent = `Streak Benar: ${correctStreak}`;
    }

    function renderTianzigeBoxes(word, sizeClass = "tzg-xl", allowAudioOnCharClick = false) {
        return hanziModal().renderTianzigeBoxes(word, sizeClass, allowAudioOnCharClick, showGridLines);
    }

    function requeueCurrentCardSoon() {
        if (currentDeck.length <= 1) return;
        const card = currentDeck[currentIndex];
        const aheadSlice = currentDeck.slice(currentIndex + 1, currentIndex + 5);
        if (aheadSlice.some(c => c.key === card.key)) return;

        const insertPos = Math.min(currentDeck.length, currentIndex + 4);
        currentDeck.splice(insertPos, 0, { ...card });
    }

    function onCompleteCardRecall(card) {
        if (quizState.completed) return;
        quizState.completed = true;

        if (!quizState.hadMistake) {
            correctStreak++;
        } else {
            correctStreak = 0;
            delete masteredMap[card.key];
            saveMasteredToStorage();
            requeueCurrentCardSoon();
        }

        updateStatsBar();
        window.App.speakZh(card.word);
    }

    function pickPinyinChoice(idx) {
        const card = currentDeck[currentIndex];
        if (!card || quizState.pinyinSolved) return;

        if (quizState.pinyinOptions[idx] === card.pinyin) {
            quizState.pinyinSolved = true;
            quizState.pickedPinyin = idx;
            if (quizState.meaningSolved) onCompleteCardRecall(card);
        } else {
            quizState.wrongPinyinSet.add(idx);
            quizState.hadMistake = true;
            correctStreak = 0;
            updateStatsBar();
        }
        renderFlashcard();
    }

    function pickMeaningChoice(idx) {
        const card = currentDeck[currentIndex];
        if (!card || quizState.meaningSolved) return;

        if (quizState.meaningOptions[idx] === card.meaning) {
            quizState.meaningSolved = true;
            quizState.pickedMeaning = idx;
            if (quizState.pinyinSolved) onCompleteCardRecall(card);
        } else {
            quizState.wrongMeaningSet.add(idx);
            quizState.hadMistake = true;
            correctStreak = 0;
            updateStatsBar();
        }
        renderFlashcard();
    }

    function checkTypedGuess() {
        const card = currentDeck[currentIndex];
        if (!card) return;

        const pyInput = document.getElementById("fcInputPinyin");
        const mnInput = document.getElementById("fcInputMeaning");
        quizState.typedPinyin = pyInput ? pyInput.value : "";
        quizState.typedMeaning = mnInput ? mnInput.value : "";
        quizState.typeChecked = true;

        quizState.typePinyinOk = text().isTypedPinyinMatch(quizState.typedPinyin, card.pinyin);
        quizState.typeMeaningOk = text().isTypedMeaningMatch(quizState.typedMeaning, card.meaning);

        if (quizState.typePinyinOk && quizState.typeMeaningOk) {
            quizState.pinyinSolved = true;
            quizState.meaningSolved = true;
            onCompleteCardRecall(card);
        } else {
            quizState.hadMistake = true;
            correctStreak = 0;
            updateStatsBar();
        }

        renderFlashcard();
    }

    function revealCurrentAnswer() {
        const card = currentDeck[currentIndex];
        if (!card) return;
        quizState.hadMistake = true;
        quizState.pinyinSolved = true;
        quizState.meaningSolved = true;
        onCompleteCardRecall(card);
        isFlipped = true;
        renderFlashcard();
    }

    function renderRecallZone(card) {
        const { escapeHtml } = text();
        if (recallMode === "classic") {
            return `
                <div class="fc-classic-prompt">
                    <p class="fc-classic-instruction">Sebutkan <strong>Pinyin</strong> dan <strong>arti</strong> kata di atas dalam hati, lalu balik kartu untuk memeriksa jawaban Anda.</p>
                    <button type="button" class="btn-primary" onclick="event.stopPropagation(); FlashcardModule.flipCard()">
                        Balik Kartu &amp; Lihat Jawaban [Spasi]
                    </button>
                </div>
            `;
        }

        if (recallMode === "type") {
            return `
                <div class="fc-recall-zone" onclick="event.stopPropagation();">
                    <div class="fc-type-grid">
                        <div class="fc-type-field">
                            <label for="fcInputPinyin" class="fc-quiz-col-title">1. Ketik Pinyin (tanpa tanda nada boleh):</label>
                            <input type="text" id="fcInputPinyin" class="form-input ${quizState.typeChecked ? (quizState.typePinyinOk ? "input-ok" : "input-err") : ""}"
                                   placeholder="Contoh: riben"
                                   value="${escapeHtml(quizState.typedPinyin)}"
                                   ${quizState.completed ? "disabled" : ""}
                                   onkeydown="if(event.key==='Enter'){ event.preventDefault(); ${quizState.completed ? "FlashcardModule.confirmAndAdvance()" : "FlashcardModule.checkTypedGuess()"}; }">
                            ${quizState.typeChecked ? `
                                <span class="fc-field-feedback ${quizState.typePinyinOk ? "ok" : "err"}">
                                    ${quizState.typePinyinOk ? `Benar: ${escapeHtml(card.pinyin)}` : `Kunci Pinyin: ${escapeHtml(card.pinyin)}`}
                                </span>
                            ` : ""}
                        </div>

                        <div class="fc-type-field">
                            <label for="fcInputMeaning" class="fc-quiz-col-title">2. Ketik Arti Bahasa Indonesia:</label>
                            <input type="text" id="fcInputMeaning" class="form-input ${quizState.typeChecked ? (quizState.typeMeaningOk ? "input-ok" : "input-err") : ""}"
                                   placeholder="Ketik arti kata..."
                                   value="${escapeHtml(quizState.typedMeaning)}"
                                   ${quizState.completed ? "disabled" : ""}
                                   onkeydown="if(event.key==='Enter'){ event.preventDefault(); ${quizState.completed ? "FlashcardModule.confirmAndAdvance()" : "FlashcardModule.checkTypedGuess()"}; }">
                            ${quizState.typeChecked ? `
                                <span class="fc-field-feedback ${quizState.typeMeaningOk ? "ok" : "err"}">
                                    ${quizState.typeMeaningOk ? `Benar: ${escapeHtml(card.meaning)}` : `Kunci Arti: ${escapeHtml(card.meaning)}`}
                                </span>
                            ` : ""}
                        </div>
                    </div>

                    <div class="fc-type-actions">
                        ${!quizState.completed ? `
                            <button type="button" class="btn-primary" onclick="FlashcardModule.checkTypedGuess()">Periksa Tebakan [Enter]</button>
                            <button type="button" class="btn-secondary btn-sm" onclick="FlashcardModule.revealCurrentAnswer()">Menyerah &amp; Lihat Jawaban</button>
                        ` : renderSolvedBanner(card)}
                    </div>
                </div>
            `;
        }

        return `
            <div class="fc-recall-zone" onclick="event.stopPropagation();">
                <div class="fc-quiz-columns">
                    <div class="fc-quiz-col">
                        <div class="fc-quiz-col-title">
                            <span>1. Tebak Pinyin</span>
                            ${quizState.pinyinSolved ? `<span class="fc-step-done">Terjawab</span>` : `<span class="fc-step-hint">Pilih 1</span>`}
                        </div>
                        <div class="fc-choice-list">
                            ${quizState.pinyinOptions.map((pyOpt, idx) => {
                                const isTarget = pyOpt === card.pinyin;
                                const isSolvedRight = quizState.pinyinSolved && isTarget;
                                const isWrongPicked = quizState.wrongPinyinSet.has(idx);
                                let cls = "fc-choice-btn";
                                if (isSolvedRight) cls += " choice-correct";
                                else if (isWrongPicked) cls += " choice-wrong";

                                return `
                                    <button type="button" class="${cls}"
                                            ${quizState.pinyinSolved || isWrongPicked ? "disabled" : ""}
                                            onclick="FlashcardModule.pickPinyinChoice(${idx})">
                                        <span class="fc-choice-key">[${idx + 1}]</span>
                                        <span class="fc-choice-label">${escapeHtml(pyOpt)}</span>
                                    </button>
                                `;
                            }).join("")}
                        </div>
                    </div>

                    <div class="fc-quiz-col">
                        <div class="fc-quiz-col-title">
                            <span>2. Tebak Arti</span>
                            ${quizState.meaningSolved ? `<span class="fc-step-done">Terjawab</span>` : `<span class="fc-step-hint">Pilih 1</span>`}
                        </div>
                        <div class="fc-choice-list">
                            ${quizState.meaningOptions.map((mnOpt, idx) => {
                                const isTarget = mnOpt === card.meaning;
                                const isSolvedRight = quizState.meaningSolved && isTarget;
                                const isWrongPicked = quizState.wrongMeaningSet.has(idx);
                                const keyLabels = ["Q", "W", "E", "R"];
                                let cls = "fc-choice-btn";
                                if (isSolvedRight) cls += " choice-correct";
                                else if (isWrongPicked) cls += " choice-wrong";

                                return `
                                    <button type="button" class="${cls}"
                                            ${quizState.meaningSolved || isWrongPicked ? "disabled" : ""}
                                            onclick="FlashcardModule.pickMeaningChoice(${idx})">
                                        <span class="fc-choice-key">[${keyLabels[idx] || idx + 1}]</span>
                                        <span class="fc-choice-label">${escapeHtml(mnOpt)}</span>
                                    </button>
                                `;
                            }).join("")}
                        </div>
                    </div>
                </div>

                ${quizState.completed ? renderSolvedBanner(card) : ""}
            </div>
        `;
    }

    function renderSolvedBanner(card) {
        const { escapeHtml } = text();
        const cleanFirstTry = !quizState.hadMistake;
        return `
            <div class="fc-solved-banner ${cleanFirstTry ? "perfect" : "retry"}">
                <div class="fc-solved-info">
                    <strong>${cleanFirstTry ? "Tepat Sekali (1x Percobaan)!" : "Terjawab — Kartu Akan Diulang Beberapa Nomor Lagi"}</strong>
                    <span><strong class="font-hanzi">${escapeHtml(card.word)}</strong> (${escapeHtml(card.pinyin)}) — ${escapeHtml(card.meaning)}</span>
                </div>
                <div class="fc-solved-actions">
                    <button type="button" class="btn-secondary btn-sm" onclick="FlashcardModule.flipCard()">Lihat Contoh &amp; Bedah Huruf [Spasi]</button>
                    <button type="button" class="${cleanFirstTry ? "btn-success" : "btn-primary"} btn-sm" onclick="FlashcardModule.confirmAndAdvance()">
                        ${cleanFirstTry ? "Tandai Hafal &amp; Lanjut [Enter]" : "Kartu Berikutnya [Enter]"}
                    </button>
                </div>
            </div>
        `;
    }

    function confirmAndAdvance() {
        const card = currentDeck[currentIndex];
        if (!card) return;
        if (quizState.completed && !quizState.hadMistake) {
            masteredMap[card.key] = true;
            saveMasteredToStorage();
            updateStatsBar();
            if (filterStatus === "UNMASTERED") {
                buildDeck();
                renderFlashcard();
                return;
            }
        }
        nextCard();
    }

    function renderFlashcard() {
        const { escapeHtml, escapeQuotes, splitHanziChars } = text();
        const stage = document.getElementById("flashcardStage");
        const counterEl = document.getElementById("fcCardCounter");
        if (!stage) return;

        if (currentDeck.length === 0) {
            if (counterEl) counterEl.textContent = "0 / 0";
            stage.innerHTML = `
                <div class="fc-empty-card">
                    <h3>Semua Kartu pada Filter Ini Sudah Hafal</h3>
                    <p>Anda telah menyelesaikan seluruh kartu pada filter ini. Ubah filter ke "Semua Kartu" untuk berlatih ulang.</p>
                    <button type="button" class="btn-primary" onclick="FlashcardModule.resetFilter()">Tampilkan Semua Kartu</button>
                </div>
            `;
            return;
        }

        if (currentIndex >= currentDeck.length) currentIndex = 0;
        if (currentIndex < 0) currentIndex = currentDeck.length - 1;

        const card = currentDeck[currentIndex];
        const isMastered = !!masteredMap[card.key];
        const chars = splitHanziChars(card.word);

        if (counterEl) {
            counterEl.textContent = `Kartu ${currentIndex + 1} dari ${currentDeck.length}`;
        }

        const exampleHtml = card.example && window.App?.renderExampleSentenceWithPinyin
            ? window.App.renderExampleSentenceWithPinyin(card.example)
            : `<span class="font-hanzi">${escapeHtml(card.example || "")}</span>`;

        stage.innerHTML = `
            <div class="flashcard-3d-wrapper ${isFlipped ? "is-flipped" : ""}" id="activeFlashcard3D" onclick="FlashcardModule.flipCard()">
                <div class="flashcard-face flashcard-front">
                    <div class="fc-top-meta">
                        <div class="fc-meta-badges">
                            <span class="badge badge-accent">${escapeHtml(card.tag)}</span>
                            ${card.pos ? `<span class="badge-pos">${escapeHtml(card.pos)}</span>` : ""}
                        </div>
                        <span class="badge ${isMastered ? "badge-success" : "badge-warning"}">
                            ${isMastered ? "Sudah Hafal" : "Belum Hafal"}
                        </span>
                    </div>

                    <div class="fc-main-hanzi-area fc-front-stack">
                        ${renderTianzigeBoxes(card.word, "tzg-jumbo", quizState.completed)}
                        ${card.word.includes("/") ? `<div class="fc-variant-note font-hanzi">Bentuk penuh: ${escapeHtml(card.word)}</div>` : ""}
                    </div>

                    ${renderRecallZone(card)}

                    <div class="fc-flip-hint">
                        Klik area kosong kartu atau tekan [Spasi] kapan saja untuk membalik kartu
                    </div>
                </div>

                <div class="flashcard-face flashcard-back">
                    <div class="fc-top-meta">
                        <div class="fc-meta-badges">
                            <span class="badge badge-info">Jenis Kata: ${escapeHtml(card.pos)}</span>
                            <span class="badge badge-default">${escapeHtml(card.tag)}</span>
                        </div>
                        <button type="button" class="btn-secondary btn-sm" onclick="event.stopPropagation(); window.App.speakZh('${escapeQuotes(card.word)}')">
                            Putar Lafal Kata [S]
                        </button>
                    </div>

                    <div class="fc-back-center">
                        <div class="fc-back-hanzi font-hanzi">${escapeHtml(card.word)}</div>
                        <div class="fc-back-pinyin">${escapeHtml(card.pinyin)}</div>
                        <div class="fc-back-meaning">${escapeHtml(card.meaning)}</div>

                        <div class="fc-char-breakdown-bar" style="margin: 0.85rem 0;" onclick="event.stopPropagation();">
                            <span class="fc-breakdown-label">Lafal per huruf:</span>
                            <div class="fc-char-pills">
                                ${chars.map((ch, i) => `
                                    <button type="button" class="btn-char-pill font-hanzi" onclick="window.App.speakZh('${escapeQuotes(ch)}')">
                                        Huruf ${i + 1}: <strong>${escapeHtml(ch)}</strong>
                                    </button>
                                `).join("")}
                            </div>
                        </div>

                        ${card.charNotes ? `
                            <div class="fc-char-notes-box">
                                <strong>Bedah Komponen &amp; Ingatan Huruf:</strong>
                                <span>${escapeHtml(card.charNotes)}</span>
                            </div>
                        ` : ""}

                        ${card.example ? `
                            <div class="fc-example-box" style="margin-top: 0.75rem;" onclick="event.stopPropagation();">
                                <div class="fc-example-header">
                                    <span>Contoh Penggunaan Kalimat:</span>
                                    <button type="button" class="btn-audio-mini" onclick="window.App.speakZh('${escapeQuotes(card.example)}')">
                                        Putar Kalimat
                                    </button>
                                </div>
                                <div class="fc-example-text">${exampleHtml}</div>
                            </div>
                        ` : ""}
                    </div>

                    <div class="fc-back-selfgrade" onclick="event.stopPropagation();">
                        <button type="button" class="btn-danger btn-sm" onclick="FlashcardModule.markCurrentCard(false)">
                            Belum Hafal · Ulangi Lagi
                        </button>
                        <button type="button" class="btn-success btn-sm" onclick="FlashcardModule.markCurrentCard(true)">
                            Sudah Hafal · Lanjut
                        </button>
                    </div>
                </div>
            </div>
        `;

        if (recallMode === "type" && !isFlipped && !quizState.completed) {
            const pyInput = document.getElementById("fcInputPinyin");
            if (pyInput && !quizState.typeChecked) {
                setTimeout(() => pyInput.focus(), 20);
            }
        }
    }

    function flipCard() {
        isFlipped = !isFlipped;
        const wrapper = document.getElementById("activeFlashcard3D");
        if (wrapper) wrapper.classList.toggle("is-flipped", isFlipped);
        if (isFlipped && currentDeck[currentIndex]) {
            window.App.speakZh(currentDeck[currentIndex].word);
        }
    }

    function nextCard() {
        if (!currentDeck.length) return;
        currentIndex = (currentIndex + 1) % currentDeck.length;
        isFlipped = false;
        prepareQuizForCurrentCard();
        renderFlashcard();
    }

    function prevCard() {
        if (!currentDeck.length) return;
        currentIndex = (currentIndex - 1 + currentDeck.length) % currentDeck.length;
        isFlipped = false;
        prepareQuizForCurrentCard();
        renderFlashcard();
    }

    function markCurrentCard(isMastered) {
        if (!currentDeck.length) return;
        const card = currentDeck[currentIndex];
        if (isMastered) {
            masteredMap[card.key] = true;
            correctStreak++;
        } else {
            delete masteredMap[card.key];
            correctStreak = 0;
            requeueCurrentCardSoon();
        }
        saveMasteredToStorage();
        updateStatsBar();

        if (filterStatus !== "ALL") {
            buildDeck();
            renderFlashcard();
        } else {
            nextCard();
        }
    }

    function shuffleDeck() {
        currentDeck = shuffleArray(currentDeck);
        currentIndex = 0;
        isFlipped = false;
        prepareQuizForCurrentCard();
        renderFlashcard();
    }

    function resetFilter() {
        filterStatus = "ALL";
        const filterEl = document.getElementById("fcFilterSelect");
        if (filterEl) filterEl.value = "ALL";
        buildDeck();
        renderFlashcard();
    }

    function openLessonDeck(lessonId) {
        deckSource = lessonId;
        const sourceSelect = document.getElementById("fcSourceSelect");
        if (sourceSelect) sourceSelect.value = lessonId;
        buildDeck();
        renderFlashcard();
        selectMode("flashcard");
        window.App.navigateTo("tab-flashcard");
    }

    function selectMode(mode) {
        const isFlashcard = mode === "flashcard";
        const flashcard = document.getElementById("btnSubModeFlashcard");
        const grammar = document.getElementById("btnSubModeGrammarBuilder");
        flashcard.classList.toggle("active", isFlashcard);
        grammar.classList.toggle("active", !isFlashcard);
        flashcard.setAttribute("aria-pressed", String(isFlashcard));
        grammar.setAttribute("aria-pressed", String(!isFlashcard));
        document.getElementById("subViewFlashcardDeck").style.display = isFlashcard ? "block" : "none";
        document.getElementById("subViewGrammarBuilder").style.display = isFlashcard ? "none" : "block";
    }

    function attachEvents() {
        document.getElementById("fcSourceSelect")?.addEventListener("change", e => {
            deckSource = e.target.value;
            buildDeck();
            renderFlashcard();
        });

        document.getElementById("fcRecallModeSelect")?.addEventListener("change", e => {
            recallMode = e.target.value;
            isFlipped = false;
            prepareQuizForCurrentCard();
            renderFlashcard();
        });

        document.getElementById("fcFilterSelect")?.addEventListener("change", e => {
            filterStatus = e.target.value;
            buildDeck();
            renderFlashcard();
        });

        document.getElementById("fcToggleGrid")?.addEventListener("change", e => {
            showGridLines = e.target.checked;
            renderFlashcard();
        });

        document.getElementById("btnFcPrev")?.addEventListener("click", prevCard);
        document.getElementById("btnFcNext")?.addEventListener("click", nextCard);
        document.getElementById("btnFcFlip")?.addEventListener("click", flipCard);
        document.getElementById("btnFcShuffle")?.addEventListener("click", shuffleDeck);

        document.getElementById("btnFcMarkUnmastered")?.addEventListener("click", () => markCurrentCard(false));
        document.getElementById("btnFcMarkMastered")?.addEventListener("click", () => markCurrentCard(true));

        document.getElementById("btnFcSpeakCurrent")?.addEventListener("click", () => {
            if (currentDeck[currentIndex]) window.App.speakZh(currentDeck[currentIndex].word);
        });

        document.getElementById("btnSubModeFlashcard").addEventListener("click", () => selectMode("flashcard"));
        document.getElementById("btnSubModeGrammarBuilder").addEventListener("click", () => selectMode("grammar"));

        document.addEventListener("keydown", e => {
            const fcTab = document.getElementById("tab-flashcard");
            if (!fcTab || fcTab.hidden || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey ||
                document.body.classList.contains("drawer-open") || document.querySelector(".studio-dialog[open]")) return;
            const deckView = document.getElementById("subViewFlashcardDeck");
            if (!deckView || deckView.style.display === "none") return;
            if (e.target.closest?.("input, textarea, select, button, a, [contenteditable]")) return;

            if (e.code === "Space") {
                e.preventDefault();
                flipCard();
            } else if (e.code === "Enter" && quizState.completed && !isFlipped) {
                e.preventDefault();
                confirmAndAdvance();
            } else if (e.code === "ArrowRight") {
                e.preventDefault();
                nextCard();
            } else if (e.code === "ArrowLeft") {
                e.preventDefault();
                prevCard();
            } else if (e.key === "s" || e.key === "S") {
                e.preventDefault();
                if (currentDeck[currentIndex]) window.App.speakZh(currentDeck[currentIndex].word);
            } else if (recallMode === "choice" && !isFlipped) {
                if (["1", "2", "3", "4"].includes(e.key)) {
                    const idx = parseInt(e.key, 10) - 1;
                    if (idx < quizState.pinyinOptions.length) {
                        e.preventDefault();
                        pickPinyinChoice(idx);
                    }
                } else if (["q", "w", "e", "r"].includes(e.key.toLowerCase())) {
                    const map = { q: 0, w: 1, e: 2, r: 3 };
                    const idx = map[e.key.toLowerCase()];
                    if (idx < quizState.meaningOptions.length) {
                        e.preventDefault();
                        pickMeaningChoice(idx);
                    }
                }
            }
        });
    }

    return {
        init,
        flipCard,
        nextCard,
        prevCard,
        markCurrentCard,
        pickPinyinChoice,
        pickMeaningChoice,
        checkTypedGuess,
        revealCurrentAnswer,
        confirmAndAdvance,
        resetFilter,
        openLessonDeck,
        openHanziModal: (...args) => hanziModal().openHanziModal(...args),
        closeHanziModal: () => hanziModal().closeHanziModal(),
        pickGrammarWord: (...args) => grammarBuilder.pickWord(...args),
        removeGrammarWord: (...args) => grammarBuilder.removeWord(...args),
        resetGrammarDrill: (...args) => grammarBuilder.resetDrill(...args),
        checkGrammarDrill: (...args) => grammarBuilder.checkDrill(...args),
        selectGrammarVariant: (...args) => grammarBuilder.selectVariant(...args),
        stepGrammarVariant: (...args) => grammarBuilder.stepVariant(...args),
        toggleExpandGrammarPattern: (...args) => grammarBuilder.toggleExpand(...args),
        renderTianzigeBoxes
    };
})();
