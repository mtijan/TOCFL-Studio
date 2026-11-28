/**
 * TOCFL Full Mock Exam Simulation Module (模擬考試系統)
 * Combines reading and listening with an estimated practice score.
 */

window.MockExamModule = (function () {
    let currentSection = "listening"; // 'listening' or 'reading'
    let currentQIndex = 0;
    let userAnswers = {
        listening: {},
        reading: {}
    };
    let flaggedQuestions = {
        listening: {},
        reading: {}
    };
    let examTimerInterval = null;
    let remainingExamSeconds = 60 * 60; // 60 minutes
    let isExamFinished = false;
    let listeningAudio = new Map();

    function init() {
        attachEvents();
    }

    function startMockExam() {
        userAnswers = { listening: {}, reading: {} };
        flaggedQuestions = { listening: {}, reading: {} };
        listeningAudio = new Map();
        currentSection = "listening";
        currentQIndex = 0;
        isExamFinished = false;
        document.getElementById("tab-mock").setAttribute("data-exam-active", "");
        remainingExamSeconds = 60 * 60;

        document.getElementById("mockExamIntroPanel").style.display = "none";
        document.getElementById("mockExamActivePanel").style.display = "block";
        document.getElementById("mockExamResultPanel").style.display = "none";

        startTimer();
        renderActiveQuestion();
        renderNavigatorGrid();
    }

    function startTimer() {
        clearInterval(examTimerInterval);
        examTimerInterval = setInterval(() => {
            if (remainingExamSeconds > 0) {
                remainingExamSeconds--;
                updateTimerDisplay();
            } else {
                clearInterval(examTimerInterval);
                finishMockExam(true);
            }
        }, 1000);
        updateTimerDisplay();
    }

    function updateTimerDisplay() {
        const timerEl = document.getElementById("mockExamTimerDisplay");
        if (!timerEl) return;
        const mins = Math.floor(remainingExamSeconds / 60);
        const secs = remainingExamSeconds % 60;
        timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function getQuestionsList() {
        const data = window.OFFICIAL_MOCK_DATA;
        if (!data) return [];
        return currentSection === "listening" ? data.listeningQuestions : data.readingQuestions;
    }

    function renderActiveQuestion() {
        const container = document.getElementById("mockActiveQuestionCard");
        if (!container) return;

        const questions = getQuestionsList();
        const q = questions[currentQIndex];
        if (!q) return;

        const isFlagged = !!flaggedQuestions[currentSection][currentQIndex];
        const selectedChoice = userAnswers[currentSection][currentQIndex];
        const audioState = listeningAudio.get(currentQIndex);
        const audioLabel = {
            playing: "Sedang memutar audio…",
            played: "Audio sudah diputar",
            failed: "Audio gagal diputar. Coba lagi."
        }[audioState] || "Maksimal 1 kali per soal";

        container.innerHTML = `
            <div class="mock-q-header">
                <div>
                    <span class="q-badge-sec">${currentSection === 'listening' ? '聽力測驗 (Listening)' : '閱讀測驗 (Reading)'}</span>
                    <span class="q-number">Soal ${currentQIndex + 1} dari ${questions.length}</span>
                </div>
                <button type="button" class="btn-flag ${isFlagged ? 'active' : ''}" onclick="MockExamModule.toggleFlag()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFlagged ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                        <line x1="4" y1="22" x2="4" y2="15"></line>
                    </svg>
                    <span>${isFlagged ? 'Ditandai (Ragu)' : 'Tandai Soal'}</span>
                </button>
            </div>

            ${currentSection === 'listening' ? `
                <div class="audio-control-card" style="margin: 1rem 0;">
                    <div class="audio-info">
                        <span class="audio-status-text" role="status">${audioLabel}</span>
                    </div>
                    <button type="button" class="btn-primary" id="btnMockPlayAudio" onclick="MockExamModule.playListeningAudio()"
                            ${audioState === "playing" || audioState === "played" ? "disabled" : ""}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        <span>Putar audio</span>
                    </button>
                </div>
            ` : `
                ${q.sentence ? `
                    <div class="question-prompt-sentence font-hanzi" style="margin: 1rem 0;">
                        ${q.sentence}
                    </div>
                ` : ''}
            `}

            <div class="question-title font-hanzi" style="font-size: 1.15rem; margin-bottom: 1.25rem;">
                ${q.prompt}
            </div>

            <div class="options-group">
                ${q.options.map((opt, optIdx) => `
                    <label class="option-label ${selectedChoice === optIdx ? 'selected' : ''}">
                        <input type="radio" name="mock-q-active" value="${optIdx}" 
                               ${selectedChoice === optIdx ? 'checked' : ''} 
                               onchange="MockExamModule.recordAnswer(${optIdx})">
                        <span class="opt-text font-hanzi">${opt}</span>
                    </label>
                `).join("")}
            </div>
        `;

        updateNavigationButtons();
        renderNavigatorGrid();
    }

    function playListeningAudio() {
        if (currentSection !== "listening" || isExamFinished) return;
        const index = currentQIndex;
        const states = listeningAudio;
        const state = states.get(index);
        const question = getQuestionsList()[index];
        if (!question || state === "playing" || state === "played") return;

        states.set(index, "playing");
        renderActiveQuestion();
        function settle(nextState) {
            states.set(index, nextState);
            if (states === listeningAudio && !isExamFinished && currentSection === "listening" && currentQIndex === index) {
                renderActiveQuestion();
            }
        }

        window.App.speakZh(question.audioText, {
            onEnd: () => settle("played"),
            onError: () => settle("failed")
        });
    }

    function recordAnswer(choiceIdx) {
        userAnswers[currentSection][currentQIndex] = choiceIdx;
        renderNavigatorGrid();
    }

    function toggleFlag() {
        const cur = !!flaggedQuestions[currentSection][currentQIndex];
        flaggedQuestions[currentSection][currentQIndex] = !cur;
        renderActiveQuestion();
    }

    function goToQuestion(idx) {
        currentQIndex = idx;
        renderActiveQuestion();
    }

    function switchSection(section) {
        currentSection = section;
        currentQIndex = 0;
        document.getElementById("btnMockSecListen")?.classList.toggle("active", section === "listening");
        document.getElementById("btnMockSecRead")?.classList.toggle("active", section === "reading");
        renderActiveQuestion();
    }

    function updateNavigationButtons() {
        const questions = getQuestionsList();
        const prevBtn = document.getElementById("btnMockPrev");
        const nextBtn = document.getElementById("btnMockNext");

        if (prevBtn) prevBtn.disabled = currentQIndex === 0;
        if (nextBtn) {
            if (currentQIndex === questions.length - 1) {
                if (currentSection === "listening") {
                    nextBtn.textContent = "Lanjut ke Reading →";
                } else {
                    nextBtn.textContent = "Selesai (Kirim Jawaban)";
                }
            } else {
                nextBtn.textContent = "Soal Berikutnya →";
            }
        }
    }

    function handleNext() {
        const questions = getQuestionsList();
        if (currentQIndex < questions.length - 1) {
            currentQIndex++;
            renderActiveQuestion();
        } else {
            if (currentSection === "listening") {
                switchSection("reading");
            } else {
                confirmFinishExam();
            }
        }
    }

    function handlePrev() {
        if (currentQIndex > 0) {
            currentQIndex--;
            renderActiveQuestion();
        }
    }

    function renderNavigatorGrid() {
        const grid = document.getElementById("mockNavGrid");
        if (!grid) return;

        const questions = getQuestionsList();
        grid.innerHTML = questions.map((_, idx) => {
            const isAnswered = userAnswers[currentSection][idx] !== undefined;
            const isFlagged = !!flaggedQuestions[currentSection][idx];
            const isCurrent = idx === currentQIndex;

            let classes = ["nav-grid-btn"];
            if (isCurrent) classes.push("current");
            if (isAnswered) classes.push("answered");
            if (isFlagged) classes.push("flagged");

            return `
                <button type="button" class="${classes.join(' ')}" onclick="MockExamModule.goToQuestion(${idx})">
                    ${idx + 1}
                </button>
            `;
        }).join("");
    }

    function confirmFinishExam() {
        const data = window.OFFICIAL_MOCK_DATA;
        const total = data.listeningQuestions.length + data.readingQuestions.length;
        const answered = Object.keys(userAnswers.listening).length + Object.keys(userAnswers.reading).length;
        window.App.confirmExamSubmission("tab-mock", total - answered, () => finishMockExam(false));
    }

    function finishMockExam(isTimeout = false) {
        clearInterval(examTimerInterval);
        isExamFinished = true;
        window.speechSynthesis?.cancel();
        window.App.cancelExamSubmission("tab-mock");
        document.getElementById("tab-mock").removeAttribute("data-exam-active");

        const mockData = window.OFFICIAL_MOCK_DATA;
        const listenQuestions = mockData?.listeningQuestions || [];
        const readQuestions = mockData?.readingQuestions || [];

        let listenCorrect = 0;
        listenQuestions.forEach((q, idx) => {
            if (userAnswers.listening[idx] === q.answer) listenCorrect++;
        });

        let readCorrect = 0;
        readQuestions.forEach((q, idx) => {
            if (userAnswers.reading[idx] === q.answer) readCorrect++;
        });

        // Scaled scores (0 to 80 each, based on SC-TOP scale tables)
        const listenScore = Math.round((listenCorrect / (listenQuestions.length || 1)) * 80);
        const readScore = Math.round((readCorrect / (readQuestions.length || 1)) * 80);
        const totalScore = listenScore + readScore;

        // SC-TOP Passing Thresholds for Band A:
        // Level 1 (A1): Listen >= 41, Read >= 42
        // Level 2 (A2): Listen >= 57, Read >= 60
        let passLevel = "Belum Mencapai Ambang Batas Kelulusan";
        let levelBadge = "badge-danger";

        if (listenScore >= 57 && readScore >= 60) {
            passLevel = "LULUS TOCFL LEVEL 2 / CEFR A2 (基礎級 - Basic)";
            levelBadge = "badge-success";
        } else if (listenScore >= 41 && readScore >= 42) {
            passLevel = "LULUS TOCFL LEVEL 1 / CEFR A1 (入門級 - Entry)";
            levelBadge = "badge-primary";
        }

        document.getElementById("mockExamActivePanel").style.display = "none";
        const resultPanel = document.getElementById("mockExamResultPanel");
        resultPanel.style.display = "block";

        resultPanel.innerHTML = `
            <div class="result-report-card">
                <div class="report-header">
                    <h2>HASIL LAPORAN RESMI SIMULASI TOCFL BAND A</h2>
                    <p class="report-subtitle">Steering Committee for the Test of Proficiency-Huayu (SC-TOP) Benchmark</p>
                </div>

                <div class="score-summary-grid">
                    <div class="score-box">
                        <span class="score-label">Skor Mendengarkan (聽力)</span>
                        <span class="score-value">${listenScore} <small>/ 80</small></span>
                        <span class="score-detail">${listenCorrect} dari ${listenQuestions.length} Soal Benar</span>
                    </div>
                    <div class="score-box">
                        <span class="score-label">Skor Membaca (閱讀)</span>
                        <span class="score-value">${readScore} <small>/ 80</small></span>
                        <span class="score-detail">${readCorrect} dari ${readQuestions.length} Soal Benar</span>
                    </div>
                    <div class="score-box highlight">
                        <span class="score-label">Status Evaluasi Resmi</span>
                        <div class="badge ${levelBadge}" style="font-size: 1rem; margin-top: 0.5rem;">${passLevel}</div>
                    </div>
                </div>

                <div class="threshold-reference-box">
                    <strong>Kriteria Ambang Batas Kelulusan Resmi SC-TOP:</strong>
                    <ul>
                        <li><strong>Level 1 (CEFR A1 - 入門級):</strong> Mendengarkan &ge; 41 poin DAN Membaca &ge; 42 poin.</li>
                        <li><strong>Level 2 (CEFR A2 - 基礎級):</strong> Mendengarkan &ge; 57 poin DAN Membaca &ge; 60 poin.</li>
                    </ul>
                </div>

                <div class="report-actions">
                    <button type="button" class="btn-primary" onclick="MockExamModule.startMockExam()">Ulangi Simulasi</button>
                    <button type="button" class="btn-secondary" onclick="window.App.navigateTo('tab-lessons')">Kembali ke Pelajaran</button>
                </div>
            </div>
        `;
    }

    function attachEvents() {
        document.getElementById("btnStartOfficialMock")?.addEventListener("click", startMockExam);
        document.getElementById("btnMockNext")?.addEventListener("click", handleNext);
        document.getElementById("btnMockPrev")?.addEventListener("click", handlePrev);
        document.getElementById("btnFinishExamDirect")?.addEventListener("click", confirmFinishExam);

        document.getElementById("btnMockSecListen")?.addEventListener("click", () => switchSection("listening"));
        document.getElementById("btnMockSecRead")?.addEventListener("click", () => switchSection("reading"));
    }

    return {
        init: init,
        startMockExam: startMockExam,
        goToQuestion: goToQuestion,
        playListeningAudio,
        recordAnswer: recordAnswer,
        toggleFlag: toggleFlag,
        switchSection: switchSection
    };
})();
