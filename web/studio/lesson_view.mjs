/**
 * Shidai Huayu (時代華語) Book 1 Chapters 1-8 view controller and inline grammar drills.
 */

import { renderExampleSentenceWithPinyin, renderInterlinearHanzi } from "./pinyin.mjs";
import { escapeHtml, escapeQuotes } from "./text.mjs";

export function createLessonView({ speakZh, onSelectChapter }) {
  let displayedLessonId;
  let inlineGrammarStates = {};

  function selectPanel(panel) {
    for (const control of document.querySelectorAll("[data-lesson-panel]")) {
      const selected = control.dataset.lessonPanel === panel;
      control.classList.toggle("active", selected);
      control.setAttribute("aria-pressed", String(selected));
    }
    for (const section of document.querySelectorAll("[data-lesson-section]")) {
      section.hidden = section.dataset.lessonSection !== panel;
    }
  }

  function init() {
    const lessons = window.TOCFL_LESSONS || [];
    const select = document.getElementById("lessonDetailSelect");
    const chapters = document.getElementById("lessonChapters");
    const title = document.createElement("h3");
    title.textContent = "Daftar bab";
    chapters.replaceChildren(title);

    for (const lesson of lessons) {
      select.add(new Option("Bab " + lesson.lessonNumber + " · " + lesson.meaning, lesson.id));
      const link = document.createElement("a");
      link.href = "#pelajaran/bab-" + lesson.lessonNumber;
      link.dataset.tab = "tab-lessons";
      link.dataset.lesson = lesson.id;
      const number = document.createElement("span");
      number.className = "chapter-number";
      number.textContent = String(lesson.lessonNumber).padStart(2, "0");
      const label = document.createElement("span");
      label.textContent = lesson.meaning;
      const hanzi = document.createElement("small");
      hanzi.lang = "zh-Hant";
      hanzi.textContent = lesson.title;
      label.append(hanzi);
      link.append(number, label);
      chapters.append(link);
    }

    document.getElementById("btnListenLessonTitle").addEventListener("click", () => {
      const lesson = lessons.find(item => item.id === displayedLessonId);
      if (lesson) speakZh(lesson.title);
    });
    document.getElementById("btnOpenLessonDeck").addEventListener("click", () => {
      if (displayedLessonId) window.FlashcardModule.openLessonDeck(displayedLessonId);
    });

    select.addEventListener("change", event => {
      onSelectChapter(event.target.value);
    });
    for (const control of document.querySelectorAll("[data-lesson-panel]")) {
      control.addEventListener("click", () => selectPanel(control.dataset.lessonPanel));
    }

    render(lessons[0]?.id);
    selectPanel("vocab");
  }

  function showChapter(lessonId) {
    const chapter = lessonId ?? "b1l1";
    document.getElementById("lessonDetailSelect").value = chapter;
    if (chapter !== displayedLessonId) {
      render(chapter);
      selectPanel("vocab");
    }
  }

  function render(lessonId) {
    const lessons = window.TOCFL_LESSONS || [];
    const lesson = lessons.find(l => l.id === lessonId) || lessons[0];
    const container = document.getElementById("lessonDetailContent");
    if (!container || !lesson) return;

    displayedLessonId = lesson.id;
    inlineGrammarStates = {};

    document.getElementById("lessonChapterMeta").textContent =
      "Bab " + lesson.lessonNumber + " dari " + lessons.length + "  /  " + lesson.title;
    document.getElementById("lessonChapterTitle").textContent = lesson.meaning;
    document.getElementById("lessonChapterSummary").textContent = lesson.summary;
    document.getElementById("lessonChapterPinyin").textContent = lesson.pinyin;

    container.innerHTML = `
      <div class="content-section" data-lesson-section="vocab">
        <div class="section-title-bar">
          <div>
            <h3>Kosakata</h3>
            <p class="section-sub-hint">Klik huruf Hanzi untuk memperbesar di dalam kotak Tianzige (田字格) dan mendengar pelafalan.</p>
          </div>
          <div style="display: flex; gap: 0.75rem; align-items: center;">
            <span class="badge badge-info">${lesson.vocab.length} Kosakata</span>
            <button type="button" class="btn-secondary btn-sm" onclick="window.FlashcardModule.openLessonDeck('${lesson.id}')">
              Hafalkan dengan Flashcard
            </button>
          </div>
        </div>
        <div class="vocab-cards-grid">
          ${lesson.vocab.map(v => `
            <div class="vocab-card">
              <div class="vocab-card-top">
                <span class="badge-pos">${escapeHtml(v.pos)}</span>
                <div style="display: flex; gap: 0.35rem;">
                  <button type="button" class="btn-secondary btn-sm" onclick="window.FlashcardModule.openHanziModal('${escapeQuotes(v.word)}', '${escapeQuotes(v.pinyin)}', '${escapeQuotes(v.meaning)}', '${escapeQuotes(v.charNotes || "")}', '${escapeQuotes(v.example)}')" title="Perbesar Huruf Hanzi (Tianzige)">
                    Perbesar Huruf
                  </button>
                  <button type="button" class="btn-audio-mini" onclick="App.speakZh('${escapeQuotes(v.word)}')" title="Putar Suara">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    </svg>
                  </button>
                </div>
              </div>

              <button type="button" class="vocab-hanzi-showcase font-hanzi" onclick="window.FlashcardModule.openHanziModal('${escapeQuotes(v.word)}', '${escapeQuotes(v.pinyin)}', '${escapeQuotes(v.meaning)}', '${escapeQuotes(v.charNotes || "")}', '${escapeQuotes(v.example)}')">
                ${escapeHtml(v.word)}
              </button>

              <div class="vocab-card-pinyin pinyin-toggleable">${escapeHtml(v.pinyin)}</div>
              <div class="vocab-card-meaning">${escapeHtml(v.meaning)}</div>
              ${v.charNotes ? `<div class="vocab-char-note">Komponen: ${escapeHtml(v.charNotes)}</div>` : ""}
              <div class="vocab-card-example">
                <div style="flex: 1;">${renderExampleSentenceWithPinyin(v.example)}</div>
                <button type="button" class="btn-audio-mini" onclick="App.speakZh('${escapeQuotes(v.example)}')">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  </svg>
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="content-section" data-lesson-section="grammar">
        <div class="section-title-bar">
          <div>
            <h3>核心語法點與組句練習 (Tata Bahasa &amp; Latihan Menyusun Kata)</h3>
            <p class="section-sub-hint">Pelajari rumus struktur kalimat di bawah ini, lalu langsung susun blok kata Hanzi sesuai tata bahasa yang dibahas.</p>
          </div>
        </div>
        <div class="grammar-list">
          ${lesson.grammar.map((g, gIdx) => {
            const drills = g.drills || [];
            return `
              <div class="grammar-card">
                <div class="grammar-card-header">
                  <span class="grammar-idx">${gIdx + 1}</span>
                  <h4>${escapeHtml(g.point)}</h4>
                </div>
                <div class="grammar-structure font-mono">${escapeHtml(g.structure)}</div>
                <p class="grammar-explanation">${escapeHtml(g.explanation)}</p>
                <div class="grammar-example-box">
                  <div class="example-label">Contoh Kalimat:</div>
                  <div class="example-text">${renderExampleSentenceWithPinyin(g.example)}</div>
                  <button type="button" class="btn-audio-mini" onclick="App.speakZh('${escapeQuotes(g.example)}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    </svg>
                  </button>
                </div>

                ${drills.length > 0 ? `
                  <div class="inline-grammar-drills-wrap" id="inline-group-${lesson.id}-${gIdx}">
                    <div class="inline-drill-header">Latihan Menyusun Kata (${drills.length} Varian: Positif &amp; Negatif):</div>
                    <div class="gb-stepper-bar" style="margin-bottom: 0.85rem;">
                      ${drills.map((d, dIdx) => {
                        const stId = `inline_${lesson.id}_${gIdx}_${dIdx}`;
                        inlineGrammarStates[stId] = {
                          available: [...d.words],
                          selected: [],
                          solution: d.solution,
                          pinyin: d.pinyin,
                        };
                        const fCls = d.form === "Negatif" ? "form-negatif" : d.form === "Tanya" ? "form-tanya" : "form-positif";
                        const fShort = d.form === "Negatif" ? "Neg" : d.form === "Tanya" ? "Tanya" : "Pos";
                        return `
                          <button type="button" id="inline-pill-${lesson.id}-${gIdx}-${dIdx}"
                                  class="gb-step-pill ${fCls} ${dIdx === 0 ? "active" : ""}"
                                  onclick="App.selectInlineDrill('${lesson.id}', ${gIdx}, ${dIdx})">
                            <span>${dIdx + 1}</span>
                            <small>${fShort}</small>
                          </button>
                        `;
                      }).join("")}
                    </div>
                    ${drills.map((d, dIdx) => {
                      const stId = `inline_${lesson.id}_${gIdx}_${dIdx}`;
                      const fCls = d.form === "Negatif" ? "form-negatif" : d.form === "Tanya" ? "form-tanya" : "form-positif";
                      return `
                        <div class="inline-drill-item" id="inline-card-${lesson.id}-${gIdx}-${dIdx}" style="display: ${dIdx === 0 ? "block" : "none"};">
                          <div class="gb-variant-meta-row" style="margin-bottom: 0.5rem;">
                            <span class="gb-form-badge ${fCls}">${escapeHtml(d.form || "Positif")}</span>
                            <span class="gb-variant-counter">Varian ${dIdx + 1} dari ${drills.length}</span>
                          </div>
                          <div class="inline-drill-prompt">
                            <span>Susun kalimat untuk arti: <strong>"${escapeHtml(d.prompt)}"</strong></span>
                            ${d.slots ? `<div class="gb-slots-row" style="margin-top:0.35rem;">${d.slots.map((s, si) => `<span class="gb-slot-pill">${si + 1}. ${escapeHtml(s)}</span>`).join('<span class="gb-slot-arrow">+</span>')}</div>` : ""}
                          </div>
                          <div class="gb-sentence-box" id="inline-target-${stId}">
                            <span class="placeholder-text">Klik blok kata Hanzi di bawah secara berurutan...</span>
                          </div>
                          <div class="gb-word-pool" id="inline-pool-${stId}">
                            ${d.words.map((w, wIdx) => `
                              <button type="button" class="word-chip-lg font-hanzi" onclick="App.pickInlineWord('${stId}', ${wIdx})">${escapeHtml(w)}</button>
                            `).join("")}
                          </div>
                          <div class="gb-actions-bar">
                            <button type="button" class="btn-secondary btn-sm" onclick="App.resetInlineWord('${stId}')">Reset</button>
                            <button type="button" class="btn-primary btn-sm" onclick="App.checkInlineWord('${stId}', '${lesson.id}', ${gIdx}, ${dIdx})">Periksa Susunan</button>
                            ${drills.length > 1 ? `<button type="button" class="btn-secondary btn-sm" style="margin-left: auto;" onclick="App.selectInlineDrill('${lesson.id}', ${gIdx}, ${(dIdx + 1) % drills.length})">Varian Berikutnya</button>` : ""}
                          </div>
                          <div class="question-feedback" id="inline-fb-${stId}" style="display:none;"></div>
                        </div>
                      `;
                    }).join("")}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="content-section" data-lesson-section="reading">
        <div class="section-title-bar">
          <h3>短文速讀 (Latihan Membaca Cepat)</h3>
          <button type="button" class="btn-primary btn-sm" onclick="App.navigateTo('tab-reading')">
            Buka Latihan Soal Reading
          </button>
        </div>
        <div class="passage-card">
          <div class="passage-header">
            <h4 class="passage-title font-hanzi">${escapeHtml(lesson.passage.title)}</h4>
            <button type="button" class="btn-secondary btn-sm" onclick="App.speakZh('${escapeQuotes(lesson.passage.content)}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
              <span>Dengarkan Seluruh Teks</span>
            </button>
          </div>
          <div class="passage-body">${renderInterlinearHanzi(lesson.passage.content, lesson.passage.pinyin)}</div>
          <div class="passage-trans" style="margin-top: 0.75rem;">${escapeHtml(lesson.passage.translation)}</div>
        </div>
      </div>
    `;
  }

  function updateInlineGrammarUI(stId) {
    const st = inlineGrammarStates[stId];
    const target = document.getElementById(`inline-target-${stId}`);
    const pool = document.getElementById(`inline-pool-${stId}`);
    if (target) {
      if (st.selected.length === 0) {
        target.innerHTML = `<span class="placeholder-text">Klik blok kata Hanzi di bawah secara berurutan...</span>`;
      } else {
        target.innerHTML = st.selected.map((w, idx) => `
          <button type="button" class="word-chip-lg selected font-hanzi" onclick="App.removeInlineWord('${stId}', ${idx})">${escapeHtml(w)}</button>
        `).join("");
      }
    }
    if (pool) {
      pool.innerHTML = st.available.map((w, idx) => `
        <button type="button" class="word-chip-lg font-hanzi" onclick="App.pickInlineWord('${stId}', ${idx})">${escapeHtml(w)}</button>
      `).join("");
    }
  }

  function pickInlineWord(stId, wordIdx) {
    const st = inlineGrammarStates[stId];
    if (!st) return;
    const w = st.available[wordIdx];
    if (!w) return;
    st.selected.push(w);
    st.available.splice(wordIdx, 1);
    speakZh(w);
    updateInlineGrammarUI(stId);
  }

  function removeInlineWord(stId, selIdx) {
    const st = inlineGrammarStates[stId];
    if (!st) return;
    const w = st.selected[selIdx];
    if (!w) return;
    st.available.push(w);
    st.selected.splice(selIdx, 1);
    updateInlineGrammarUI(stId);
  }

  function resetInlineWord(stId) {
    const st = inlineGrammarStates[stId];
    if (!st) return;
    st.available = [...st.selected, ...st.available];
    st.selected = [];
    updateInlineGrammarUI(stId);
    const fb = document.getElementById(`inline-fb-${stId}`);
    if (fb) fb.style.display = "none";
  }

  function selectInlineDrill(lessonId, gIdx, dIdx) {
    const group = document.getElementById(`inline-group-${lessonId}-${gIdx}`);
    if (!group) return;
    group.querySelectorAll(".inline-drill-item").forEach((el, idx) => {
      el.style.display = idx === dIdx ? "block" : "none";
    });
    group.querySelectorAll(".gb-step-pill").forEach((el, idx) => {
      el.classList.toggle("active", idx === dIdx);
    });
  }

  function checkInlineWord(stId, lessonId, gIdx, dIdx) {
    const st = inlineGrammarStates[stId];
    if (!st) return;
    const userStr = st.selected.join("").replace(/[。！？，、\s]/g, "");
    const targetStr = st.solution.replace(/[。！？，、\s]/g, "");
    const isCorrect = userStr === targetStr;
    if (isCorrect) {
      speakZh(st.solution);
      if (lessonId !== undefined) {
        document.getElementById(`inline-pill-${lessonId}-${gIdx}-${dIdx}`)?.classList.add("solved");
      }
    }

    const fb = document.getElementById(`inline-fb-${stId}`);
    if (fb) {
      fb.style.display = "block";
      fb.className = `question-feedback ${isCorrect ? "correct" : "incorrect"}`;
      fb.innerHTML = `
        <div class="fb-status">${isCorrect ? "Susunan Kalimat Benar!" : "Urutan Kata Belum Tepat"}</div>
        <div class="fb-correct" style="font-size: 1.35rem; margin-top: 0.4rem;">
          Kalimat Benar: <div>${renderInterlinearHanzi(st.solution, st.pinyin)}</div>
        </div>
      `;
    }
  }

  return {
    init,
    showChapter,
    pickInlineWord,
    removeInlineWord,
    resetInlineWord,
    selectInlineDrill,
    checkInlineWord,
  };
}
