/**
 * TOCFL Listening Practice Module (聽力測驗)
 * Simulates official TOCFL Band A listening tasks with Taiwan Mandarin speech synthesis.
 */

window.ListeningModule = (function () {
    let userAnswers = {};
    let playCounts = {};
    let isPracticeMode = true; // if true, allows replay

    function init() {
        loadQuestions();
        attachEvents();
    }

    function loadQuestions() {
        const container = document.getElementById("listeningQuestionsContainer");
        if (!container) return;

        userAnswers = {};
        playCounts = {};

        const mockData = window.OFFICIAL_MOCK_DATA?.listeningQuestions || [];
        if (!mockData.length) {
            container.innerHTML = `<div class="empty-state">Data soal listening tidak ditemukan.</div>`;
            return;
        }

        container.innerHTML = mockData.map((q, idx) => `
            <div class="question-card" id="qcard-listen-${idx}">
                <div class="question-header">
                    <span class="q-number">Soal ${idx + 1}</span>
                    <span class="q-section">${q.section}</span>
                </div>

                <div class="audio-control-card">
                    <div class="audio-info">
                        <span class="audio-status-text" id="audio-status-${idx}">Audio Siap Diputar</span>
                        <span class="audio-badge" id="audio-count-${idx}">Belum diputar</span>
                    </div>
                    <button type="button" class="btn-primary btn-play-audio" id="btn-play-${idx}" onclick="ListeningModule.playQuestionAudio(${idx})">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        <span>Putar Audio Pertanyaan</span>
                    </button>
                </div>

                <div class="question-title font-hanzi" style="margin-top: 1rem;">${q.prompt}</div>

                <div class="options-group">
                    ${q.options.map((opt, optIdx) => `
                        <label class="option-label" id="opt-listen-${idx}-${optIdx}">
                            <input type="radio" name="listen-q-${idx}" value="${optIdx}" onchange="ListeningModule.onSelectOption(${idx}, ${optIdx})">
                            <span class="opt-text font-hanzi">${opt}</span>
                        </label>
                    `).join("")}
                </div>

                <div class="transcript-box" id="transcript-listen-${idx}" style="display: none;">
                    <div class="transcript-header">Naskah Teks Audio (Listening Script):</div>
                    ${Array.isArray(q.dialogue) && q.dialogue.length > 0 ? `
                        <div class="pred-script-list">
                            ${q.dialogue.map(d => `
                                <div class="pred-script-turn">
                                    <span class="pred-speaker-tag">${d.speaker}</span>
                                    <div>${window.App.renderInterlinearHanzi(d.text, d.pinyin || "")}</div>
                                </div>
                            `).join("")}
                        </div>
                    ` : `
                        <div class="transcript-content">${q.pinyin ? window.App.renderInterlinearHanzi(q.audioText, q.pinyin) : `<span class="font-hanzi">${q.audioText}</span>`}</div>
                    `}
                </div>

                <div class="question-feedback" id="feedback-listen-${idx}" style="display: none;"></div>
            </div>
        `).join("");
    }

    function playQuestionAudio(idx) {
        const mockData = window.OFFICIAL_MOCK_DATA?.listeningQuestions || [];
        const q = mockData[idx];
        if (!q) return;

        const countBadge = document.getElementById(`audio-count-${idx}`);
        const statusText = document.getElementById(`audio-status-${idx}`);
        const playBtn = document.getElementById(`btn-play-${idx}`);
        if (!playBtn || playBtn.disabled) return;
        const counts = playCounts;

        if (statusText) statusText.textContent = "Sedang memutar audio…";
        playBtn.classList.add("btn-playing");
        playBtn.disabled = true;

        function settle(played, label) {
            if (counts !== playCounts) return;
            if (played) counts[idx] = (counts[idx] || 0) + 1;
            if (countBadge) countBadge.textContent = `Diputar ${counts[idx] || 0}x`;
            if (statusText) statusText.textContent = label;
            playBtn.classList.remove("btn-playing");
            playBtn.disabled = !isPracticeMode && (playCounts[idx] || 0) >= 1;
        }

        window.App.speakZh(q.audioText, {
            onEnd: () => settle(true, "Audio selesai"),
            onError: reason => settle(false, ["canceled", "interrupted"].includes(reason) ? "Pemutaran dihentikan" : "Audio gagal diputar. Coba lagi.")
        });
    }

    function onSelectOption(qIdx, optIdx) {
        userAnswers[qIdx] = optIdx;
    }

    function checkAnswers() {
        const mockData = window.OFFICIAL_MOCK_DATA?.listeningQuestions || [];
        let correctCount = 0;

        mockData.forEach((q, idx) => {
            const userChoice = userAnswers[idx];
            const isCorrect = userChoice === q.answer;
            if (isCorrect) correctCount++;

            // Reveal transcript
            const transBox = document.getElementById(`transcript-listen-${idx}`);
            if (transBox) transBox.style.display = "block";

            // Feedback
            const feedbackEl = document.getElementById(`feedback-listen-${idx}`);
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
                const optLabel = document.getElementById(`opt-listen-${idx}-${optIdx}`);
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

        // Banner result
        const resultBanner = document.getElementById("listeningResultBanner");
        if (resultBanner) {
            resultBanner.style.display = "block";
            const percent = Math.round((correctCount / mockData.length) * 100);
            resultBanner.innerHTML = `
                <div class="result-box">
                    <h4>Hasil Evaluasi Listening</h4>
                    <p>Skor Anda: <strong>${correctCount} / ${mockData.length}</strong> (${percent}%)</p>
                    <span class="badge ${percent >= 70 ? 'badge-success' : 'badge-warning'}">
                        ${percent >= 70 ? 'Lulus Tingkat Band A' : 'Perlu Meningkatkan Latihan Mendengar'}
                    </span>
                </div>
            `;
        }
    }

    function resetAnswers() {
        loadQuestions();
        const resultBanner = document.getElementById("listeningResultBanner");
        if (resultBanner) resultBanner.style.display = "none";
    }

    function attachEvents() {
        document.getElementById("btnSubmitListening")?.addEventListener("click", checkAnswers);
        document.getElementById("btnResetListening")?.addEventListener("click", resetAnswers);

        document.getElementById("toggleListeningLimit")?.addEventListener("change", (e) => {
            isPracticeMode = !e.target.checked;
            for (const [idx, button] of document.querySelectorAll(".btn-play-audio").entries()) {
                button.disabled = button.classList.contains("btn-playing") || (!isPracticeMode && (playCounts[idx] || 0) >= 1);
            }
        });
    }

    return {
        init: init,
        playQuestionAudio: playQuestionAudio,
        onSelectOption: onSelectOption,
        checkAnswers: checkAnswers,
        resetAnswers: resetAnswers
    };
})();
