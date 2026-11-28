/**
 * TOCFL Speaking Practice Module (口語測驗)
 * Simulates SC-TOP CBT Speaking test with timed preparation and response intervals.
 */

window.SpeakingModule = (function () {
    let timerInterval = null;
    let currentPhase = "idle"; // 'prep', 'speaking', 'done'
    let remainingTime = 0;
    let selectedLessonId = "b1l1";

    function init() {
        renderLessonSelector();
        loadSpeakingPrompt();
        attachEvents();
    }

    function renderLessonSelector() {
        const select = document.getElementById("speakingLessonSelect");
        if (!select) return;

        const lessons = window.TOCFL_LESSONS || [];
        select.innerHTML = lessons.map(l => `
            <option value="${l.id}">第${l.lessonNumber}課: ${l.title}</option>
        `).join("");

        select.value = selectedLessonId;
    }

    function loadSpeakingPrompt() {
        const lessons = window.TOCFL_LESSONS || [];
        const lesson = lessons.find(l => l.id === selectedLessonId) || lessons[0];

        const promptBox = document.getElementById("speakingPromptBox");
        const guideBox = document.getElementById("speakingGuideBox");

        if (promptBox && lesson.speakingPrompt) {
            promptBox.innerHTML = `
                <div class="prompt-text-zh font-hanzi">${lesson.speakingPrompt.prompt}</div>
                <div class="prompt-text-pinyin">${lesson.speakingPrompt.pinyin}</div>
            `;
        }

        if (guideBox && lesson.speakingPrompt) {
            guideBox.innerHTML = `
                <div class="speaking-guide-tip">
                    <strong>Petunjuk Menjawab:</strong> ${lesson.speakingPrompt.guide}
                </div>
            `;
        }

        resetTimer();
    }

    function startPractice(prepSeconds = 50, speakSeconds = 60) {
        clearInterval(timerInterval);
        currentPhase = "prep";
        remainingTime = prepSeconds;
        updateTimerDisplay();

        const statusEl = document.getElementById("speakingPhaseStatus");
        if (statusEl) {
            statusEl.className = "phase-badge phase-prep";
            statusEl.textContent = "WAKTU PERSIAPAN (準備時間)";
        }

        // Read out prompt automatically
        const lessons = window.TOCFL_LESSONS || [];
        const lesson = lessons.find(l => l.id === selectedLessonId);
        if (lesson?.speakingPrompt) {
            window.App.speakZh(lesson.speakingPrompt.prompt);
        }

        timerInterval = setInterval(() => {
            remainingTime--;
            updateTimerDisplay();

            if (remainingTime <= 0) {
                if (currentPhase === "prep") {
                    // Switch to speaking phase
                    currentPhase = "speaking";
                    remainingTime = speakSeconds;
                    if (statusEl) {
                        statusEl.className = "phase-badge phase-speaking";
                        statusEl.textContent = "WAKTU BERBICARA (請開始回答)";
                    }
                    // Audio beep or audio alert
                    window.App.playBeep();
                } else if (currentPhase === "speaking") {
                    // Finished
                    clearInterval(timerInterval);
                    currentPhase = "done";
                    if (statusEl) {
                        statusEl.className = "phase-badge phase-done";
                        statusEl.textContent = "WAKTU HABIS (回答結束)";
                    }
                    window.App.playBeep();
                }
            }
        }, 1000);
    }

    function resetTimer() {
        clearInterval(timerInterval);
        currentPhase = "idle";
        remainingTime = 0;
        updateTimerDisplay();
        const statusEl = document.getElementById("speakingPhaseStatus");
        if (statusEl) {
            statusEl.className = "phase-badge phase-idle";
            statusEl.textContent = "Siap untuk Memulai Simulasi";
        }
    }

    function updateTimerDisplay() {
        const timerEl = document.getElementById("speakingTimerDisplay");
        if (!timerEl) return;

        const mins = Math.floor(remainingTime / 60);
        const secs = remainingTime % 60;
        timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function attachEvents() {
        document.getElementById("speakingLessonSelect")?.addEventListener("change", (e) => {
            selectedLessonId = e.target.value;
            loadSpeakingPrompt();
        });

        document.getElementById("btnStartSpeakingPractice")?.addEventListener("click", () => {
            startPractice(50, 60);
        });

        document.getElementById("btnResetSpeakingTimer")?.addEventListener("click", resetTimer);

        document.getElementById("btnReadSpeakingPromptAudio")?.addEventListener("click", () => {
            const lessons = window.TOCFL_LESSONS || [];
            const lesson = lessons.find(l => l.id === selectedLessonId);
            if (lesson?.speakingPrompt) {
                window.App.speakZh(lesson.speakingPrompt.prompt);
            }
        });
    }

    return {
        init: init,
        startPractice: startPractice,
        resetTimer: resetTimer
    };
})();
