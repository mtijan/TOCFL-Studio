/**
 * Prediction Exam Module (Ujian Prediksi Kamis — 時代華語 B1L1-L8)
 * Manages active Listening & Reading exam session, multi-speaker TTS playback, timer, and keyboard navigation.
 * Delegates diagnostics and 30-item review rendering to web/studio/prediction_review.mjs.
 */

window.PredictionExamModule = (function () {
    let currentSection = "listening"; // 'listening' or 'reading'
    let currentQIndex = 0;
    let userAnswers = { listening: {}, reading: {} };
    let flaggedQuestions = { listening: {}, reading: {} };
    let playCounts = {};

    let maxAudioPlays = 2; // 0 = unlimited, 1 = 1x, 2 = 2x
    let speechRate = 0.86;
    let configuredMinutes = 40;
    let remainingSeconds = 40 * 60;
    let elapsedSeconds = 0;
    let timerInterval = null;

    let isExamActive = false;
    let isExamFinished = false;
    let showStudyAssist = true;
    let reviewFilter = "all"; // 'all' | 'wrong' | 'listening' | 'reading'

    let activeSpeechToken = 0;
    let isPlayingAudio = false;
    let activeAudioLabel = "";

    function escapeHtml(str) {
        return window.Studio.text.escapeHtml(str);
    }

    function init() {
        renderIntroCoverageLedger();
        attachEvents();
        initKeyboardShortcuts();
    }

    function getExamData() {
        return window.PREDICTION_EXAM_DATA || { metadata: {}, listeningQuestions: [], readingQuestions: [] };
    }

    function getQuestions(section = currentSection) {
        const data = getExamData();
        return section === "listening" ? (data.listeningQuestions || []) : (data.readingQuestions || []);
    }

    function renderIntroCoverageLedger() {
        const ledgerEl = document.getElementById("predSyllabusLedgerBody");
        if (!ledgerEl) return;

        const data = getExamData();
        const lessonsMeta = data.metadata?.lessonsMeta || [];
        const listenQs = data.listeningQuestions || [];
        const readQs = data.readingQuestions || [];

        ledgerEl.innerHTML = lessonsMeta.map(lm => {
            const lCount = listenQs.filter(q => (q.lessonRefs || []).includes(lm.num)).length;
            const rCount = readQs.filter(q => (q.lessonRefs || []).includes(lm.num)).length;
            return `
                <tr>
                    <td class="pred-ledger-bab">Bab ${lm.num}</td>
                    <td>
                        <span class="font-hanzi pred-ledger-hanzi">${escapeHtml(lm.title)}</span>
                        <span class="pred-ledger-topic">${escapeHtml(lm.topic)}</span>
                    </td>
                    <td class="pred-num-col">${lCount} soal</td>
                    <td class="pred-num-col">${rCount} soal</td>
                </tr>
            `;
        }).join("");
    }

    function startExam() {
        stopAudio();

        const audioSel = document.getElementById("predAudioLimitSelect");
        const durSel = document.getElementById("predDurationSelect");
        const speedSel = document.getElementById("predSpeedSelect");

        maxAudioPlays = audioSel ? parseInt(audioSel.value, 10) : 2;
        configuredMinutes = durSel ? parseInt(durSel.value, 10) : 40;
        speechRate = speedSel ? parseFloat(speedSel.value) : 0.86;

        userAnswers = { listening: {}, reading: {} };
        flaggedQuestions = { listening: {}, reading: {} };
        playCounts = {};

        currentSection = "listening";
        currentQIndex = 0;
        elapsedSeconds = 0;
        remainingSeconds = configuredMinutes * 60;
        isExamActive = true;
        document.getElementById("tab-prediction").setAttribute("data-exam-active", "");
        isExamFinished = false;

        document.getElementById("predExamIntroPanel").style.display = "none";
        document.getElementById("predExamActivePanel").style.display = "block";
        document.getElementById("predExamResultPanel").style.display = "none";

        startTimer();
        syncSectionButtons();
        renderActiveQuestion();
        renderNavigatorPalette();
    }

    function returnToIntro() {
        stopAudio();
        clearInterval(timerInterval);
        isExamActive = false;
        window.App.cancelExamSubmission("tab-prediction");
        document.getElementById("tab-prediction").removeAttribute("data-exam-active");
        isExamFinished = false;

        document.getElementById("predExamIntroPanel").style.display = "block";
        document.getElementById("predExamActivePanel").style.display = "none";
        document.getElementById("predExamResultPanel").style.display = "none";
    }

    function startTimer() {
        clearInterval(timerInterval);
        updateTimerDisplay();

        timerInterval = setInterval(() => {
            elapsedSeconds++;
            if (configuredMinutes > 0) {
                if (remainingSeconds > 0) {
                    remainingSeconds--;
                    updateTimerDisplay();
                } else {
                    clearInterval(timerInterval);
                    finishExam(true);
                }
            } else {
                updateTimerDisplay();
            }
        }, 1000);
    }

    function formatClock(totalSecs) {
        const mins = Math.floor(totalSecs / 60);
        const secs = totalSecs % 60;
        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    function updateTimerDisplay() {
        const timerEl = document.getElementById("predExamTimerDisplay");
        const labelEl = document.getElementById("predExamTimerLabel");
        if (!timerEl) return;

        if (configuredMinutes > 0) {
            if (labelEl) labelEl.textContent = "Sisa Waktu:";
            timerEl.textContent = formatClock(remainingSeconds);
            timerEl.classList.toggle("pred-timer-urgent", remainingSeconds <= 300);
        } else {
            if (labelEl) labelEl.textContent = "Waktu Berjalan:";
            timerEl.textContent = formatClock(elapsedSeconds);
            timerEl.classList.remove("pred-timer-urgent");
        }
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function speakSingleUtterance(text, pitch, rate) {
        return new Promise(resolve => window.App.speakZh(text, {
            pitch,
            rate,
            onEnd: () => resolve(true),
            onError: () => resolve(false)
        }));
    }

    function stopAudio() {
        activeSpeechToken++;
        isPlayingAudio = false;
        activeAudioLabel = "";
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        updateAudioControlUI();
    }

    async function playCurrentListeningAudio() {
        if (currentSection !== "listening") return;
        const questions = getQuestions("listening");
        const q = questions[currentQIndex];
        if (!q) return;

        const qKey = q.id;
        const usedPlays = playCounts[qKey] || 0;
        if (maxAudioPlays > 0 && usedPlays >= maxAudioPlays) return;

        stopAudio();
        const myToken = ++activeSpeechToken;
        playCounts[qKey] = usedPlays + 1;
        isPlayingAudio = true;

        const turns = Array.isArray(q.dialogue) && q.dialogue.length > 0
            ? q.dialogue
            : [{ speaker: "問", text: q.audioText }];

        for (let i = 0; i < turns.length; i++) {
            if (myToken !== activeSpeechToken) return;
            const turn = turns[i];
            const speakerTag = turn.speaker === "男" ? "Penutur Pria (男)"
                : turn.speaker === "女" ? "Penutur Wanita (女)"
                : "Pertanyaan (問)";
            activeAudioLabel = `Memutar bagian ${i + 1}/${turns.length} · ${speakerTag}`;
            updateAudioControlUI();

            const pitch = turn.speaker === "男" ? 0.84 : turn.speaker === "女" ? 1.14 : 1.0;
            const played = await speakSingleUtterance(turn.text, pitch, speechRate);

            if (myToken !== activeSpeechToken) return;
            if (!played) {
                playCounts[qKey] = usedPlays;
                isPlayingAudio = false;
                activeAudioLabel = "Audio gagal diputar. Coba lagi.";
                updateAudioControlUI();
                return;
            }
            if (i < turns.length - 1) await sleep(340);
        }

        if (myToken === activeSpeechToken) {
            isPlayingAudio = false;
            activeAudioLabel = "Pemutaran selesai";
            updateAudioControlUI();
        }
    }

    async function playReviewDialogue(section, qIndex) {
        const questions = getQuestions(section);
        const q = questions[qIndex];
        if (!q) return;

        stopAudio();
        const myToken = ++activeSpeechToken;

        if (section === "listening" && Array.isArray(q.dialogue) && q.dialogue.length > 0) {
            for (let i = 0; i < q.dialogue.length; i++) {
                if (myToken !== activeSpeechToken) return;
                const turn = q.dialogue[i];
                const pitch = turn.speaker === "男" ? 0.84 : turn.speaker === "女" ? 1.14 : 1.0;
                const played = await speakSingleUtterance(turn.text, pitch, speechRate);
                if (!played || myToken !== activeSpeechToken) return;
                if (i < q.dialogue.length - 1) await sleep(300);
            }
        } else {
            const textToRead = q.passage || q.sentence || q.audioText || q.prompt;
            await speakSingleUtterance(textToRead, 1.0, speechRate);
        }
    }

    function updateAudioControlUI() {
        const statusEl = document.getElementById("predAudioStatusText");
        const quotaEl = document.getElementById("predAudioQuotaBadge");
        const playBtn = document.getElementById("btnPredPlayAudio");
        const stopBtn = document.getElementById("btnPredStopAudio");
        if (!playBtn) return;

        const questions = getQuestions("listening");
        const q = questions[currentQIndex];
        if (!q) return;

        const used = playCounts[q.id] || 0;
        const limitReached = maxAudioPlays > 0 && used >= maxAudioPlays;

        if (quotaEl) {
            if (maxAudioPlays > 0) {
                const left = Math.max(0, maxAudioPlays - used);
                quotaEl.textContent = `Diputar ${used}/${maxAudioPlays}x (Sisa ${left}x)`;
            } else {
                quotaEl.textContent = `Diputar ${used}x · Mode Bebas`;
            }
        }

        if (statusEl) {
            if (isPlayingAudio) {
                statusEl.textContent = activeAudioLabel || "Sedang memutar audio...";
            } else if (limitReached) {
                statusEl.textContent = `Batas pemutaran (${maxAudioPlays}x) untuk soal ini telah habis.`;
            } else {
                statusEl.textContent = activeAudioLabel || (used > 0
                    ? "Audio selesai diputar."
                    : "Klik Putar audio atau tekan R untuk mendengarkan.");
            }
        }

        playBtn.disabled = isPlayingAudio || limitReached;
        playBtn.title = limitReached && !isPlayingAudio
            ? `Batas pemutaran ${maxAudioPlays} kali telah tercapai`
            : "Putar audio soal ini (Pintasan: R)";

        if (stopBtn) {
            stopBtn.style.display = isPlayingAudio ? "inline-flex" : "none";
        }
    }

    function renderActiveQuestion() {
        const container = document.getElementById("predActiveQuestionCard");
        if (!container) return;

        const questions = getQuestions(currentSection);
        const q = questions[currentQIndex];
        if (!q) return;

        const isFlagged = !!flaggedQuestions[currentSection][currentQIndex];
        const selectedChoice = userAnswers[currentSection][currentQIndex];
        const globalNumber = currentSection === "listening" ? (currentQIndex + 1) : (15 + currentQIndex + 1);

        let stimulusHtml = "";
        if (currentSection === "listening") {
            const turnCount = Array.isArray(q.dialogue) ? q.dialogue.length : 1;
            const typeDesc = turnCount > 1
                ? `Percakapan ${turnCount - 1} giliran + 1 pertanyaan lisan`
                : "1 pertanyaan lisan singkat";

            const listenAssistHtml = showStudyAssist ? `
                <div class="pred-assist-box">
                    <div class="pred-assist-title">Naskah, Pinyin &amp; Arti Audio (Mode Bantuan Belajar):</div>
                    ${(q.dialogue || []).map(d => `
                        <div class="pred-assist-turn">
                            <span class="pred-speaker-tag">${escapeHtml(d.speaker)}</span>
                            <div class="pred-assist-hanzi">${window.App.renderInterlinearHanzi(d.text, d.pinyin || "")}</div>
                        </div>
                    `).join("")}
                    ${q.meaning ? `<div class="pred-assist-meaning">Arti: ${escapeHtml(q.meaning)}</div>` : ""}
                </div>
            ` : "";

            stimulusHtml = `
                <div class="audio-control-card pred-audio-box">
                    <div class="audio-info">
                        <div class="pred-audio-meta-top">
                            <span class="audio-badge" id="predAudioQuotaBadge">Siap</span>
                            <span class="pred-audio-format-tag">${typeDesc}</span>
                        </div>
                        <span class="audio-status-text" id="predAudioStatusText">Klik tombol Putar Audio untuk mendengarkan.</span>
                    </div>
                    <div class="pred-audio-actions">
                        <button type="button" class="btn-primary" id="btnPredPlayAudio" onclick="PredictionExamModule.playCurrentListeningAudio()">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                            </svg>
                            <span>Putar Audio</span>
                        </button>
                        <button type="button" class="btn-secondary" id="btnPredStopAudio" style="display: none;" onclick="PredictionExamModule.stopAudio()">
                            Hentikan
                        </button>
                    </div>
                </div>
                ${listenAssistHtml}
            `;
        } else if (q.passage) {
            stimulusHtml = `
                <div class="pred-reading-passage-box">
                    <div class="pred-passage-kicker">WACANA BACAAN · ${escapeHtml(q.passageTitle || "短文閱讀")}</div>
                    <div class="pred-passage-text">${showStudyAssist && q.pinyin ? window.App.renderInterlinearHanzi(q.passage, q.pinyin) : `<span class="font-hanzi">${escapeHtml(q.passage)}</span>`}</div>
                    ${showStudyAssist && q.meaning ? `
                        <div class="pred-assist-sub-block">
                            <div class="pred-assist-meaning">Arti: ${escapeHtml(q.meaning)}</div>
                        </div>
                    ` : ""}
                </div>
            `;
        } else if (q.sentence) {
            stimulusHtml = `
                <div class="question-prompt-sentence pred-sentence-stimulus" style="display: block;">
                    <div>${showStudyAssist && q.pinyin ? window.App.renderInterlinearHanzi(q.sentence, q.pinyin) : `<span class="font-hanzi">${escapeHtml(q.sentence)}</span>`}</div>
                    ${showStudyAssist && q.meaning ? `
                        <div class="pred-assist-sub-block">
                            <div class="pred-assist-meaning">Arti: ${escapeHtml(q.meaning)}</div>
                        </div>
                    ` : ""}
                </div>
            `;
        }

        container.innerHTML = `
            <div class="mock-q-header pred-q-header">
                <div class="pred-q-header-left">
                    <span class="q-badge-sec">${currentSection === "listening" ? "聽力 Listening" : "閱讀 Reading"}</span>
                    <span class="q-number">Soal ${currentQIndex + 1} / ${questions.length} <span class="pred-global-num">(No. Urut ${globalNumber}/30)</span></span>
                    <span class="pred-part-label">${escapeHtml(q.section)}</span>
                </div>
                <button type="button" class="btn-flag ${isFlagged ? "active" : ""}" onclick="PredictionExamModule.toggleFlag()" title="Tandai ragu-ragu (Pintasan: F)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFlagged ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                        <line x1="4" y1="22" x2="4" y2="15"></line>
                    </svg>
                    <span>${isFlagged ? "Ditandai Ragu" : "Tandai Ragu"}</span>
                </button>
            </div>

            ${stimulusHtml}

            <div class="question-title pred-question-prompt">
                <div>${showStudyAssist && q.promptPinyin ? window.App.renderInterlinearHanzi(q.prompt, q.promptPinyin) : `<span class="font-hanzi">${escapeHtml(q.prompt)}</span>`}</div>
                ${showStudyAssist && q.promptMeaning ? `
                    <div class="pred-prompt-assist">
                        <span class="pred-assist-meaning-inline">${escapeHtml(q.promptMeaning)}</span>
                    </div>
                ` : ""}
            </div>

            <div class="options-group" role="radiogroup" aria-label="Pilihan Jawaban Soal ${globalNumber}">
                ${q.options.map((opt, optIdx) => {
                    const meta = (q.optionsMeta && q.optionsMeta[optIdx]) || {};
                    return `
                        <label class="option-label pred-option-item ${selectedChoice === optIdx ? "selected" : ""}">
                            <input type="radio" name="pred-q-active" value="${optIdx}"
                                   ${selectedChoice === optIdx ? "checked" : ""}
                                   onchange="PredictionExamModule.recordAnswer(${optIdx})">
                            <div class="pred-opt-content">
                                <span class="opt-text">${showStudyAssist && meta.pinyin ? window.App.renderInterlinearHanzi(opt, meta.pinyin) : `<span class="font-hanzi">${escapeHtml(opt)}</span>`}</span>
                                ${showStudyAssist && meta.meaning ? `
                                    <span class="pred-opt-assist">
                                        <span class="pred-opt-meaning">Arti: ${escapeHtml(meta.meaning)}</span>
                                    </span>
                                ` : ""}
                            </div>
                            <span class="pred-key-hint" aria-hidden="true">[${optIdx + 1}]</span>
                        </label>
                    `;
                }).join("")}
            </div>
        `;

        if (currentSection === "listening") updateAudioControlUI();
        updateNavButtons();
        syncSectionButtons();
        renderNavigatorPalette();
    }

    function recordAnswer(choiceIdx) {
        const options = document.querySelectorAll("#predExamActivePanel input[name='pred-q-active']");
        if (!options[choiceIdx]) return;
        const restoreFocus = [...options].includes(document.activeElement);
        userAnswers[currentSection][currentQIndex] = choiceIdx;
        renderActiveQuestion();
        if (restoreFocus) {
            document.querySelector("#predExamActivePanel input[name='pred-q-active']:checked")?.focus({ preventScroll: true });
        }
    }

    function toggleFlag() {
        flaggedQuestions[currentSection][currentQIndex] = !flaggedQuestions[currentSection][currentQIndex];
        renderActiveQuestion();
    }

    function jumpTo(section, idx) {
        if (section !== currentSection || idx !== currentQIndex) stopAudio();
        currentSection = section;
        currentQIndex = idx;
        renderActiveQuestion();
    }

    function switchSection(section) {
        if (section === currentSection) return;
        stopAudio();
        currentSection = section;
        currentQIndex = 0;
        renderActiveQuestion();
    }

    function syncSectionButtons() {
        const lAns = Object.keys(userAnswers.listening).length;
        const rAns = Object.keys(userAnswers.reading).length;
        const lTotal = getQuestions("listening").length;
        const rTotal = getQuestions("reading").length;

        const btnL = document.getElementById("btnPredSecListen");
        const btnR = document.getElementById("btnPredSecRead");

        if (btnL) {
            btnL.classList.toggle("active", currentSection === "listening");
            btnL.textContent = `1. 聽力 Listening (${lAns}/${lTotal})`;
        }
        if (btnR) {
            btnR.classList.toggle("active", currentSection === "reading");
            btnR.textContent = `2. 閱讀 Reading (${rAns}/${rTotal})`;
        }
    }

    function updateNavButtons() {
        const questions = getQuestions(currentSection);
        const prevBtn = document.getElementById("btnPredPrev");
        const nextBtn = document.getElementById("btnPredNext");

        if (prevBtn) prevBtn.disabled = currentSection === "listening" && currentQIndex === 0;
        if (nextBtn) {
            if (currentQIndex === questions.length - 1) {
                nextBtn.textContent = currentSection === "listening"
                    ? "Lanjut ke Sesi Reading (Soal 16)"
                    : "Periksa & Kumpulkan Ujian";
            } else {
                nextBtn.textContent = "Soal Berikutnya";
            }
        }
    }

    function handlePrev() {
        stopAudio();
        if (currentQIndex > 0) {
            currentQIndex--;
            renderActiveQuestion();
        } else if (currentSection === "reading") {
            currentSection = "listening";
            currentQIndex = Math.max(0, getQuestions("listening").length - 1);
            renderActiveQuestion();
        }
    }

    function handleNext() {
        stopAudio();
        const questions = getQuestions(currentSection);
        if (currentQIndex < questions.length - 1) {
            currentQIndex++;
            renderActiveQuestion();
        } else if (currentSection === "listening") {
            currentSection = "reading";
            currentQIndex = 0;
            renderActiveQuestion();
        } else {
            requestSubmitExam();
        }
    }

    function renderNavigatorPalette() {
        const listenGrid = document.getElementById("predNavGridListen");
        const readGrid = document.getElementById("predNavGridRead");
        const progressText = document.getElementById("predAnsweredSummary");

        const listenQs = getQuestions("listening");
        const readQs = getQuestions("reading");
        const totalAnswered = Object.keys(userAnswers.listening).length + Object.keys(userAnswers.reading).length;
        const totalQs = listenQs.length + readQs.length;

        if (progressText) progressText.textContent = `Terjawab: ${totalAnswered} / ${totalQs} soal`;

        if (listenGrid) {
            listenGrid.innerHTML = listenQs.map((_, idx) => {
                const classes = ["nav-grid-btn"];
                if (currentSection === "listening" && idx === currentQIndex) classes.push("current");
                if (userAnswers.listening[idx] !== undefined) classes.push("answered");
                if (flaggedQuestions.listening[idx]) classes.push("flagged");
                return `<button type="button" class="${classes.join(" ")}" onclick="PredictionExamModule.jumpTo('listening', ${idx})" aria-label="Listening Soal ${idx + 1}">${idx + 1}</button>`;
            }).join("");
        }

        if (readGrid) {
            readGrid.innerHTML = readQs.map((_, idx) => {
                const classes = ["nav-grid-btn"];
                if (currentSection === "reading" && idx === currentQIndex) classes.push("current");
                if (userAnswers.reading[idx] !== undefined) classes.push("answered");
                if (flaggedQuestions.reading[idx]) classes.push("flagged");
                return `<button type="button" class="${classes.join(" ")}" onclick="PredictionExamModule.jumpTo('reading', ${idx})" aria-label="Reading Soal ${idx + 16}">${idx + 16}</button>`;
            }).join("");
        }
    }

    function requestSubmitExam() {
        stopAudio();
        const total = getQuestions("listening").length + getQuestions("reading").length;
        const answered = Object.keys(userAnswers.listening).length + Object.keys(userAnswers.reading).length;
        window.App.confirmExamSubmission("tab-prediction", total - answered, () => finishExam(false));
    }

    function finishExam(isTimeout = false) {
        stopAudio();
        clearInterval(timerInterval);
        isExamActive = false;
        window.App.cancelExamSubmission("tab-prediction");
        document.getElementById("tab-prediction").removeAttribute("data-exam-active");
        isExamFinished = true;
        reviewFilter = "all";

        document.getElementById("predExamActivePanel").style.display = "none";
        const resultPanel = document.getElementById("predExamResultPanel");
        resultPanel.style.display = "block";

        window.Studio.predictionReview.renderPredictionReport({
            resultPanel,
            listenQs: getQuestions("listening"),
            readQs: getQuestions("reading"),
            userAnswers,
            lessonsMeta: getExamData().metadata?.lessonsMeta || [],
            elapsedText: formatClock(elapsedSeconds),
            isTimeout,
            reviewFilter
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function setReviewFilter(filter) {
        reviewFilter = filter;
        const mapIdx = { all: 0, wrong: 1, listening: 2, reading: 3 };
        const btns = document.querySelectorAll(".pred-filter-btn");
        btns.forEach(btn => btn.classList.remove("active"));
        if (btns[mapIdx[filter]]) btns[mapIdx[filter]].classList.add("active");
        window.Studio.predictionReview.renderPredictionReviewItems({
            listenQs: getQuestions("listening"),
            readQs: getQuestions("reading"),
            userAnswers,
            reviewFilter
        });
    }

    function initKeyboardShortcuts() {
        document.addEventListener("keydown", e => {
            if (!isExamActive || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || document.querySelector(".studio-dialog[open]")) return;
            const predSection = document.getElementById("tab-prediction");
            if (!predSection || predSection.hidden) return;

            const tag = (e.target?.tagName || "").toLowerCase();
            if (tag === "input" || tag === "textarea" || tag === "select") {
                if (e.target?.type !== "radio") return;
            }

            if (e.key === "1" || e.key.toLowerCase() === "a") {
                e.preventDefault();
                recordAnswer(0);
            } else if (e.key === "2" || e.key.toLowerCase() === "b") {
                e.preventDefault();
                recordAnswer(1);
            } else if (e.key === "3" || e.key.toLowerCase() === "c") {
                e.preventDefault();
                recordAnswer(2);
            } else if (e.key.toLowerCase() === "r" && currentSection === "listening") {
                e.preventDefault();
                playCurrentListeningAudio();
            } else if (e.key.toLowerCase() === "f") {
                e.preventDefault();
                toggleFlag();
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                handleNext();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                handlePrev();
            }
        });
    }

    function attachEvents() {
        document.getElementById("btnStartPredExam")?.addEventListener("click", startExam);
        document.getElementById("btnPredPrev")?.addEventListener("click", handlePrev);
        document.getElementById("btnPredNext")?.addEventListener("click", handleNext);
        document.getElementById("btnFinishPredExam")?.addEventListener("click", requestSubmitExam);

        document.getElementById("btnPredSecListen")?.addEventListener("click", () => switchSection("listening"));
        document.getElementById("btnPredSecRead")?.addEventListener("click", () => switchSection("reading"));

        document.getElementById("predToggleAssist")?.addEventListener("change", e => {
            showStudyAssist = e.target.checked;
            if (isExamActive) renderActiveQuestion();
        });
    }

    return {
        init,
        startExam,
        returnToIntro,
        playCurrentListeningAudio,
        playReviewDialogue,
        stopAudio,
        recordAnswer,
        toggleFlag,
        jumpTo,
        switchSection,
        requestSubmitExam,
        finishExam,
        setReviewFilter
    };
})();
