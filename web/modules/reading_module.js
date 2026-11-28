/**
 * TOCFL Reading Practice Module (閱讀測驗)
 * Supports drills per lesson (時代華語 B1L1-L8) and authentic mock reading questions.
 */

window.ReadingModule = (function () {
    let currentMode = "lesson"; // 'lesson' or 'official'
    let selectedLessonId = "b1l1";
    let userAnswers = {};
    let isSubmitted = false;

    function init() {
        renderLessonSelector();
        loadQuestions();
        attachEvents();
    }

    function renderLessonSelector() {
        const select = document.getElementById("readingLessonSelect");
        if (!select) return;

        const lessons = window.TOCFL_LESSONS || [];
        select.innerHTML = lessons.map(l => `
            <option value="${l.id}">第${l.lessonNumber}課: ${l.title} (${l.meaning})</option>
        `).join("");

        select.value = selectedLessonId;
    }

    function loadQuestions() {
        const container = document.getElementById("readingQuestionsContainer");
        const passageBox = document.getElementById("readingPassageBox");
        if (!container) return;

        userAnswers = {};
        isSubmitted = false;

        if (currentMode === "lesson") {
            const lessons = window.TOCFL_LESSONS || [];
            const lesson = lessons.find(l => l.id === selectedLessonId) || lessons[0];

            if (passageBox) {
                passageBox.style.display = "block";
                passageBox.innerHTML = `
                    <div class="passage-card">
                        <div class="passage-header">
                            <div>
                                <span class="badge-tag">短文閱讀理解 (Reading Passage)</span>
                                <h3 class="passage-title font-hanzi">${lesson.passage.title}</h3>
                            </div>
                            <button type="button" class="btn-secondary btn-sm" onclick="window.App.speakZh('${lesson.passage.content.replace(/'/g, "\\'")}')">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                                </svg>
                                <span>Putar Audio Teks</span>
                            </button>
                        </div>
                        <div class="passage-body">${window.App.renderInterlinearHanzi(lesson.passage.content, lesson.passage.pinyin)}</div>
                        <div class="passage-trans translation-toggleable" style="margin-top: 0.85rem; display: none;">${lesson.passage.translation}</div>
                        <div class="passage-toggles">
                            <label class="toggle-pill"><input type="checkbox" checked onchange="window.App.togglePinyinInContext(this)"> Tampilkan Pinyin (di Bawah Hanzi)</label>
                            <label class="toggle-pill"><input type="checkbox" onchange="window.App.toggleTransInContext(this)"> Tampilkan Terjemahan</label>
                        </div>
                    </div>
                `;
            }

            const questions = lesson.passage.questions || [];
            renderQuestionsList(container, questions);
        } else {
            // Official mock questions
            if (passageBox) passageBox.style.display = "none";
            const mock = window.OFFICIAL_MOCK_DATA?.readingQuestions || [];
            renderQuestionsList(container, mock);
        }
    }

    function renderQuestionsList(container, questions) {
        if (!questions.length) {
            container.innerHTML = `<div class="empty-state">Belum ada butir soal untuk bagian ini.</div>`;
            return;
        }

        container.innerHTML = questions.map((q, idx) => `
            <div class="question-card" id="qcard-read-${idx}">
                <div class="question-header">
                    <span class="q-number">Soal ${idx + 1}</span>
                    <span class="q-section">${q.section || '閱讀理解'}</span>
                </div>
                ${q.sentence ? `
                    <div class="question-prompt-sentence">
                        <div style="flex: 1;">${q.pinyin ? window.App.renderInterlinearHanzi(q.sentence, q.pinyin) : `<span class="font-hanzi">${q.sentence}</span>`}</div>
                        <button type="button" class="btn-audio-mini" onclick="window.App.speakZh('${q.sentence.replace(/'/g, "\\'")}')">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                            </svg>
                        </button>
                    </div>
                ` : ''}
                <div class="question-title font-hanzi">${q.question || q.prompt}</div>
                <div class="options-group">
                    ${q.options.map((opt, optIdx) => `
                        <label class="option-label" id="opt-read-${idx}-${optIdx}">
                            <input type="radio" name="read-q-${idx}" value="${optIdx}" onchange="ReadingModule.onSelectOption(${idx}, ${optIdx})">
                            <span class="opt-text font-hanzi">${opt}</span>
                        </label>
                    `).join("")}
                </div>
                <div class="question-feedback" id="feedback-read-${idx}" style="display: none;"></div>
            </div>
        `).join("");
    }

    function onSelectOption(qIdx, optIdx) {
        userAnswers[qIdx] = optIdx;
    }

    function checkAnswers() {
        isSubmitted = true;
        let questions = [];
        if (currentMode === "lesson") {
            const lessons = window.TOCFL_LESSONS || [];
            const lesson = lessons.find(l => l.id === selectedLessonId);
            questions = lesson?.passage?.questions || [];
        } else {
            questions = window.OFFICIAL_MOCK_DATA?.readingQuestions || [];
        }

        let correctCount = 0;
        questions.forEach((q, idx) => {
            const userChoice = userAnswers[idx];
            const isCorrect = userChoice === q.answer;
            if (isCorrect) correctCount++;

            const feedbackEl = document.getElementById(`feedback-read-${idx}`);
            if (feedbackEl) {
                feedbackEl.style.display = "block";
                feedbackEl.className = `question-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
                feedbackEl.innerHTML = `
                    <div class="fb-status">${isCorrect ? '✓ Jawaban Benar' : '✗ Jawaban Belum Tepat'}</div>
                    <div class="fb-correct">Kunci Jawaban: <strong>${q.options[q.answer]}</strong></div>
                    <div class="fb-explanation">${q.explanation || ''}</div>
                `;
            }

            q.options.forEach((_, optIdx) => {
                const optLabel = document.getElementById(`opt-read-${idx}-${optIdx}`);
                if (optLabel) {
                    optLabel.classList.remove("opt-correct", "opt-incorrect");
                    if (optIdx === q.answer) {
                        optLabel.classList.add("opt-correct");
                    } else if (optIdx === userChoice && !isCorrect) {
                        optLabel.classList.add("opt-incorrect");
                    }
                }
            });
        });

        // Show Score Dialog / Banner
        const resultBanner = document.getElementById("readingResultBanner");
        if (resultBanner) {
            resultBanner.style.display = "block";
            const percent = Math.round((correctCount / questions.length) * 100);
            resultBanner.innerHTML = `
                <div class="result-box">
                    <h4>Hasil Evaluasi Reading</h4>
                    <p>Skor Anda: <strong>${correctCount} / ${questions.length}</strong> (${percent}%)</p>
                    <span class="badge ${percent >= 70 ? 'badge-success' : 'badge-warning'}">
                        ${percent >= 70 ? 'Lulus Tingkat Band A' : 'Perlu Pemantapan Kosakata'}
                    </span>
                </div>
            `;
        }
    }

    function resetAnswers() {
        loadQuestions();
        const resultBanner = document.getElementById("readingResultBanner");
        if (resultBanner) resultBanner.style.display = "none";
    }

    function attachEvents() {
        document.getElementById("readingLessonSelect")?.addEventListener("change", (e) => {
            selectedLessonId = e.target.value;
            loadQuestions();
        });

        document.getElementById("btnReadModeLesson")?.addEventListener("click", () => {
            currentMode = "lesson";
            document.getElementById("btnReadModeLesson").classList.add("active");
            document.getElementById("btnReadModeOfficial").classList.remove("active");
            document.getElementById("readingLessonSelectorWrap").style.display = "block";
            loadQuestions();
        });

        document.getElementById("btnReadModeOfficial")?.addEventListener("click", () => {
            currentMode = "official";
            document.getElementById("btnReadModeOfficial").classList.add("active");
            document.getElementById("btnReadModeLesson").classList.remove("active");
            document.getElementById("readingLessonSelectorWrap").style.display = "none";
            loadQuestions();
        });

        document.getElementById("btnSubmitReading")?.addEventListener("click", checkAnswers);
        document.getElementById("btnResetReading")?.addEventListener("click", resetAnswers);
    }

    return {
        init: init,
        onSelectOption: onSelectOption,
        checkAnswers: checkAnswers,
        resetAnswers: resetAnswers
    };
})();
