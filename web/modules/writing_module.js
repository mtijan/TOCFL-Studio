/**
 * TOCFL Writing Practice Module (寫作測驗)
 * Features Sentence Rearrangement (句子重組), Dialogue Completion (完成對話),
 * and Short Letter Writing (書信寫作) with live character counter.
 */

window.WritingModule = (function () {
    let currentLessonId = "b1l1";
    let activeScrambleStates = {};

    function init() {
        renderLessonSelector();
        loadWritingTasks();
        attachEvents();
    }

    function renderLessonSelector() {
        const select = document.getElementById("writingLessonSelect");
        if (!select) return;

        const lessons = window.TOCFL_LESSONS || [];
        select.innerHTML = lessons.map(l => `
            <option value="${l.id}">第${l.lessonNumber}課: ${l.title}</option>
        `).join("");

        select.value = currentLessonId;
    }

    function getScrambleTasksForLesson(lesson) {
        if (!lesson) return [];
        const grammarTasks = [];
        (lesson.grammar || []).forEach(g => {
            (g.drills || []).forEach(d => {
                grammarTasks.push({
                    type: "scramble",
                    form: d.form || "Positif",
                    grammarPoint: g.point,
                    prompt: d.prompt,
                    words: d.words,
                    solution: d.solution,
                    pinyin: d.pinyin
                });
            });
        });
        return grammarTasks.length > 0 ? grammarTasks : (lesson.writingPractice || []);
    }

    function loadWritingTasks() {
        const lessons = window.TOCFL_LESSONS || [];
        const lesson = lessons.find(l => l.id === currentLessonId) || lessons[0];

        renderScrambleTasks(getScrambleTasksForLesson(lesson));
        setupLetterPrompt(lesson);
    }

    function renderScrambleTasks(tasks) {
        const container = document.getElementById("scrambleTasksContainer");
        if (!container) return;

        activeScrambleStates = {};

        container.innerHTML = tasks.map((t, idx) => {
            activeScrambleStates[idx] = {
                available: [...t.words],
                selected: [],
                solution: t.solution,
                pinyin: t.pinyin || ""
            };
            const formCls = t.form === "Negatif" ? "form-negatif" : t.form === "Tanya" ? "form-tanya" : "form-positif";

            return `
                <div class="writing-task-card" id="scramble-card-${idx}">
                    <div class="gb-variant-meta-row" style="margin-bottom: 0.5rem;">
                        <span class="task-badge" style="margin-bottom: 0;">句子重組 #${idx + 1} / ${tasks.length}</span>
                        ${t.form ? `<span class="gb-form-badge ${formCls}">${t.form}</span>` : ""}
                        ${t.grammarPoint ? `<span class="gb-variant-counter">${t.grammarPoint}</span>` : ""}
                    </div>
                    <div class="task-prompt">${t.prompt}</div>

                    <!-- Target Construction Area -->
                    <div class="scramble-target-area" id="scramble-target-${idx}">
                        <span class="placeholder-text">Klik kata di bawah untuk menyusun kalimat...</span>
                    </div>

                    <!-- Available Word Chips -->
                    <div class="scramble-pool-area" id="scramble-pool-${idx}">
                        ${t.words.map((w, wIdx) => `
                            <button type="button" class="word-chip font-hanzi" onclick="WritingModule.pickWord(${idx}, ${wIdx})">${w}</button>
                        `).join("")}
                    </div>

                    <div class="task-actions">
                        <button type="button" class="btn-secondary btn-sm" onclick="WritingModule.resetScramble(${idx})">Reset Susunan</button>
                        <button type="button" class="btn-primary btn-sm" onclick="WritingModule.checkScramble(${idx})">Periksa Kalimat</button>
                    </div>

                    <div class="question-feedback" id="scramble-feedback-${idx}" style="display: none;"></div>
                </div>
            `;
        }).join("");
    }

    function pickWord(taskIdx, wordIdx) {
        const state = activeScrambleStates[taskIdx];
        if (!state) return;

        const word = state.available[wordIdx];
        if (!word) return;

        state.selected.push(word);
        state.available.splice(wordIdx, 1);

        updateScrambleUI(taskIdx);
    }

    function removeWord(taskIdx, selectedIdx) {
        const state = activeScrambleStates[taskIdx];
        if (!state) return;

        const word = state.selected[selectedIdx];
        if (!word) return;

        state.available.push(word);
        state.selected.splice(selectedIdx, 1);

        updateScrambleUI(taskIdx);
    }

    function updateScrambleUI(taskIdx) {
        const state = activeScrambleStates[taskIdx];
        const target = document.getElementById(`scramble-target-${taskIdx}`);
        const pool = document.getElementById(`scramble-pool-${taskIdx}`);

        if (target) {
            if (state.selected.length === 0) {
                target.innerHTML = `<span class="placeholder-text">Klik kata di bawah untuk menyusun kalimat...</span>`;
            } else {
                target.innerHTML = state.selected.map((w, idx) => `
                    <button type="button" class="word-chip selected font-hanzi" onclick="WritingModule.removeWord(${taskIdx}, ${idx})" title="Klik untuk menghapus">${w}</button>
                `).join("");
            }
        }

        if (pool) {
            pool.innerHTML = state.available.map((w, idx) => `
                <button type="button" class="word-chip font-hanzi" onclick="WritingModule.pickWord(${taskIdx}, ${idx})">${w}</button>
            `).join("");
        }
    }

    function resetScramble(taskIdx) {
        const lessons = window.TOCFL_LESSONS || [];
        const lesson = lessons.find(l => l.id === currentLessonId) || lessons[0];
        const tasks = getScrambleTasksForLesson(lesson);
        const task = tasks[taskIdx];
        if (!task) return;

        activeScrambleStates[taskIdx] = {
            available: [...task.words],
            selected: [],
            solution: task.solution,
            pinyin: task.pinyin || ""
        };

        updateScrambleUI(taskIdx);

        const fb = document.getElementById(`scramble-feedback-${taskIdx}`);
        if (fb) fb.style.display = "none";
    }

    function checkScramble(taskIdx) {
        const state = activeScrambleStates[taskIdx];
        if (!state) return;

        const userString = state.selected.join("").replace(/[。！？，、\s]/g, "");
        const cleanSolution = state.solution.replace(/[。！？，、\s]/g, "");
        const isCorrect = userString === cleanSolution;
        if (isCorrect && window.App?.speakZh) window.App.speakZh(state.solution);

        const fb = document.getElementById(`scramble-feedback-${taskIdx}`);
        if (fb) {
            fb.style.display = "block";
            fb.className = `question-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
            fb.innerHTML = `
                <div class="fb-status">${isCorrect ? 'Susunan Kalimat Tepat!' : 'Susunan Kalimat Belum Tepat'}</div>
                <div class="fb-correct">Kalimat Benar: <div>${window.App?.renderInterlinearHanzi && state.pinyin ? window.App.renderInterlinearHanzi(state.solution, state.pinyin) : `<strong>${state.solution}</strong>`}</div></div>
            `;
        }
    }

    function setupLetterPrompt(lesson) {
        const promptEl = document.getElementById("letterPromptText");
        const guideEl = document.getElementById("letterGuideText");
        if (!promptEl) return;

        const prompts = {
            "b1l1": "請寫一封簡短的電子郵件（約70–100字），向你的中文老師自我介紹（說明你的姓名、國籍、為什麼想學中文，以及你喜歡的台灣事物）。",
            "b1l2": "你的朋友問你平常一天的生活。請寫一則便條（約70–100字），告訴他你平常幾點起床、上課、下課後做什麼，以及幾點睡覺。",
            "b1l3": "友美的生日快到了。請寫一張生日賀卡和簡短留言（約70–100字），祝她生日快樂，並告訴她你送了她什麼禮物以及為什麼選這個禮物。",
            "b1l4": "你要請同學喝下午茶。請寫一則簡訊（約70–100字），詢問他想去哪家飲料店、想喝咖啡還是茶，並說明這家店的特色與價位。",
            "b1l5": "朋友要來參觀你的新房間。請寫一段介紹（約70–100字），描述你的房間裡有什麼家具、它們放在什麼位置，以及你最喜歡房間的哪一個角落。",
            "b1l6": "這個週末天氣很好。請寫一封信邀請你的同學去運動（約70–100字），說明想約在什麼時間、地點、做什麼運動，運動之後打算做什麼。",
            "b1l7": "一位外國朋友要到你住的飯店找你。請寫一則指引訊息（約70–100字），告訴他可以坐什麼交通工具、在什麼站下車，以及出站後怎麼走到達飯店。",
            "b1l8": "你今天在百貨公司買到了非常滿意的新衣服。請寫一則日記或貼文（約70–100字），描述你買了什麼衣服、顏色、價錢，以及穿起來的感覺。"
        };

        promptEl.textContent = prompts[lesson.id] || prompts["b1l1"];
        if (guideEl) {
            guideEl.innerHTML = `
                <strong>Tips Standar SC-TOP Band A:</strong>
                <ul>
                    <li>Gunakan format pembuka (misal: <code>老師好！</code> atau <code>友美：</code>).</li>
                    <li>Gunakan kalimat lengkap dengan kata penghubung (<code>因為...所以...</code>, <code>先...再...</code>).</li>
                    <li>Gunakan tanda baca bahasa Mandarin: koma (<code>，</code>), titik (<code>。</code>), dan tanda tanya (<code>？</code>).</li>
                    <li>Target panjang karakter: <strong>70 s.d. 120 Hanzi</strong>.</li>
                </ul>
            `;
        }

        updateLetterCharCount();
    }

    function updateLetterCharCount() {
        const textarea = document.getElementById("letterInputText");
        const counter = document.getElementById("letterCharCount");
        const statusBadge = document.getElementById("letterStatusBadge");
        if (!textarea || !counter) return;

        // Count non-whitespace characters
        const text = textarea.value.replace(/\s/g, "");
        const len = text.length;
        counter.textContent = `${len} / 120 Hanzi`;

        if (statusBadge) {
            if (len === 0) {
                statusBadge.className = "badge badge-default";
                statusBadge.textContent = "Belum Menulis";
            } else if (len < 70) {
                statusBadge.className = "badge badge-warning";
                statusBadge.textContent = `Kurang ${70 - len} Hanzi untuk batas minimal (70)`;
            } else if (len <= 120) {
                statusBadge.className = "badge badge-success";
                statusBadge.textContent = "✓ Panjang Ideal Band A (70-120 Hanzi)";
            } else {
                statusBadge.className = "badge badge-danger";
                statusBadge.textContent = `Melebihi target (+${len - 120} Hanzi)`;
            }
        }
    }

    function attachEvents() {
        const modes = document.querySelectorAll("[data-writing-mode]");
        for (const mode of modes) {
            mode.addEventListener("click", () => {
                const isLetter = mode.dataset.writingMode === "letter";
                document.getElementById("writingLetterPanel").hidden = !isLetter;
                document.getElementById("writingScramblePanel").hidden = isLetter;
                for (const control of modes) {
                    const active = control === mode;
                    control.classList.toggle("active", active);
                    control.setAttribute("aria-pressed", String(active));
                }
            });
        }

        document.getElementById("writingLessonSelect")?.addEventListener("change", (e) => {
            currentLessonId = e.target.value;
            loadWritingTasks();
        });

        document.getElementById("letterInputText")?.addEventListener("input", updateLetterCharCount);

        document.getElementById("btnInsertPunctComma")?.addEventListener("click", () => insertPunct("，"));
        document.getElementById("btnInsertPunctPeriod")?.addEventListener("click", () => insertPunct("。"));
        document.getElementById("btnInsertPunctQuestion")?.addEventListener("click", () => insertPunct("？"));
        document.getElementById("btnInsertPunctExclam")?.addEventListener("click", () => insertPunct("！"));
    }

    function insertPunct(char) {
        const textarea = document.getElementById("letterInputText");
        if (!textarea) return;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0, start) + char + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 1;
        textarea.focus();
        updateLetterCharCount();
    }

    return {
        init: init,
        pickWord: pickWord,
        removeWord: removeWord,
        resetScramble: resetScramble,
        checkScramble: checkScramble
    };
})();
