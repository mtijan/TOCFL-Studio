/**
 * Interactive Grammar Pattern Sentence Builder (語法組句練習) extracted from FlashcardModule.
 */

import { renderInterlinearHanzi } from "./pinyin.mjs";
import { escapeHtml, escapeQuotes } from "./text.mjs";

function getFormBadgeClass(form) {
  if (form === "Negatif") return "form-negatif";
  if (form === "Tanya") return "form-tanya";
  return "form-positif";
}

export function createGrammarBuilder() {
  let selectedGrammarLessonId = "b1l1";
  let selectedGrammarForm = "ALL";
  const grammarBuilderStates = {};
  const gbActiveDrillIdx = {};
  const gbCollapsedPatterns = {};
  const gbSolvedSet = new Set();

  function updateProgressBadge() {
    const badge = document.getElementById("gbProgressBadge");
    if (!badge) return;
    const lessons = window.TOCFL_LESSONS || [];
    let total = 0;
    lessons.forEach(l => (l.grammar || []).forEach(g => { total += (g.drills || []).length; }));
    badge.textContent = `Selesai: ${gbSolvedSet.size} / ${total} Soal`;
  }

  function renderSection() {
    const lessonSelect = document.getElementById("gbLessonFilter");
    const lessons = window.TOCFL_LESSONS || [];

    if (lessonSelect && lessonSelect.options.length === 0) {
      let totalAll = 0;
      lessons.forEach(l => (l.grammar || []).forEach(g => { totalAll += (g.drills || []).length; }));
      lessonSelect.innerHTML = lessons.map(l => {
        const cnt = (l.grammar || []).reduce((acc, g) => acc + (g.drills || []).length, 0);
        return `<option value="${l.id}">Bab ${l.lessonNumber}: ${escapeHtml(l.title)} (${l.grammar.length} Pola · ${cnt} Soal)</option>`;
      }).join("") + `<option value="ALL">Semua Bab (${lessons.reduce((s, l) => s + (l.grammar || []).length, 0)} Pola · ${totalAll} Soal)</option>`;
      lessonSelect.value = selectedGrammarLessonId;
    }

    renderDrillsList();
    updateProgressBadge();
  }

  function renderSingleDrillBody(stateId, d, ordinal, totalInGroup, patternKey, groupLen) {
    const st = grammarBuilderStates[stateId];
    const form = d.form || "Positif";
    const isSolved = gbSolvedSet.has(stateId);

    const targetHtml = st.selected.length === 0
      ? `<span class="placeholder-text">Klik blok kata Hanzi di bawah secara berurutan sesuai rumus tata bahasa di atas...</span>`
      : st.selected.map((w, idx) => `
          <button type="button" class="word-chip-lg selected font-hanzi" onclick="FlashcardModule.removeGrammarWord('${stateId}', ${idx})" title="Klik untuk membatalkan kata ini">
            ${escapeHtml(w)}
          </button>
        `).join("");

    const poolHtml = st.available.map((w, wIdx) => `
      <button type="button" class="word-chip-lg font-hanzi" onclick="FlashcardModule.pickGrammarWord('${stateId}', ${wIdx})">
        ${escapeHtml(w)}
      </button>
    `).join("");

    return `
      <div class="gb-variant-body" id="gb-body-${stateId}">
        <div class="gb-variant-meta-row">
          <span class="gb-form-badge ${getFormBadgeClass(form)}">${escapeHtml(form)}</span>
          <span class="gb-variant-counter">Varian ${ordinal} dari ${totalInGroup}</span>
          ${isSolved ? `<span class="gb-solved-tag">Sudah Benar</span>` : ""}
        </div>

        ${d.slots ? `
          <div class="gb-slots-row" style="margin-bottom: 0.75rem;">
            ${d.slots.map((s, sIdx) => `
              <span class="gb-slot-pill">${sIdx + 1}. ${escapeHtml(s)}</span>
            `).join('<span class="gb-slot-arrow">+</span>')}
          </div>
        ` : ""}

        <div class="gb-prompt-row">
          <span class="gb-prompt-label">Kalimat Target:</span>
          <strong class="gb-prompt-meaning">"${escapeHtml(d.prompt)}"</strong>
        </div>

        <div class="gb-sentence-box" id="gb-target-${stateId}">
          ${targetHtml}
        </div>

        <div class="gb-word-pool" id="gb-pool-${stateId}">
          ${poolHtml}
        </div>

        <div class="gb-actions-bar">
          <button type="button" class="btn-secondary btn-sm" onclick="FlashcardModule.resetGrammarDrill('${stateId}')">
            Ulangi Susunan
          </button>
          <button type="button" class="btn-secondary btn-sm" onclick="window.App.speakZh('${escapeQuotes(d.solution)}')">
            Dengarkan Contoh Suara
          </button>
          <button type="button" class="btn-primary btn-sm" onclick="FlashcardModule.checkGrammarDrill('${stateId}', '${patternKey}')">
            Periksa Susunan Tata Bahasa
          </button>
          ${gbCollapsedPatterns[patternKey] && groupLen > 1 ? `
            <button type="button" class="btn-secondary btn-sm" style="margin-left: auto;" onclick="FlashcardModule.stepGrammarVariant('${patternKey}', 1)">
              Varian Berikutnya
            </button>
          ` : ""}
        </div>

        <div class="question-feedback" id="gb-feedback-${stateId}" style="display: none;"></div>
      </div>
    `;
  }

  function renderDrillsList() {
    const container = document.getElementById("grammarBuilderContainer");
    if (!container) return;

    const lessons = window.TOCFL_LESSONS || [];
    const filteredLessons = selectedGrammarLessonId === "ALL"
      ? lessons
      : lessons.filter(l => l.id === selectedGrammarLessonId);

    const htmlBlocks = [];

    filteredLessons.forEach(lesson => {
      (lesson.grammar || []).forEach((g, gIdx) => {
        const patternKey = `${lesson.id}_g${gIdx}`;
        const allDrills = (g.drills || []).map((d, origIdx) => ({ ...d, origIdx }));
        const visibleDrills = selectedGrammarForm === "ALL"
          ? allDrills
          : allDrills.filter(d => (d.form || "Positif") === selectedGrammarForm);

        if (visibleDrills.length === 0) return;

        visibleDrills.forEach(d => {
          const stateId = `${patternKey}_d${d.origIdx}`;
          if (!grammarBuilderStates[stateId]) {
            grammarBuilderStates[stateId] = {
              available: [...d.words],
              selected: [],
              solution: d.solution,
              pinyin: d.pinyin,
              structure: g.structure,
              explanation: g.explanation,
              form: d.form || "Positif",
            };
          }
        });

        const activePos = Math.min(gbActiveDrillIdx[patternKey] || 0, visibleDrills.length - 1);
        gbActiveDrillIdx[patternKey] = activePos;
        const isExpanded = !gbCollapsedPatterns[patternKey];

        const posCount = allDrills.filter(d => d.form === "Positif").length;
        const negCount = allDrills.filter(d => d.form === "Negatif").length;
        const askCount = allDrills.filter(d => d.form === "Tanya").length;
        const summaryBits = [];
        if (posCount) summaryBits.push(`${posCount} Positif`);
        if (negCount) summaryBits.push(`${negCount} Negatif`);
        if (askCount) summaryBits.push(`${askCount} Tanya`);

        const stepperHtml = `
          <div class="gb-stepper-bar" role="tablist" aria-label="Pilih varian soal untuk ${escapeHtml(g.point)}">
            ${visibleDrills.map((d, idx) => {
              const stId = `${patternKey}_d${d.origIdx}`;
              const isSolved = gbSolvedSet.has(stId);
              const isActive = !isExpanded && idx === activePos;
              const shortForm = d.form === "Negatif" ? "Neg" : d.form === "Tanya" ? "Tanya" : "Pos";
              return `
                <button type="button"
                        id="gb-pill-${stId}"
                        class="gb-step-pill ${getFormBadgeClass(d.form)} ${isActive ? "active" : ""} ${isSolved ? "solved" : ""}"
                        onclick="FlashcardModule.selectGrammarVariant('${patternKey}', ${idx}, '${stId}')"
                        title="Varian ${idx + 1} (${d.form || "Positif"}): ${escapeHtml(d.prompt)}">
                  <span>${idx + 1}</span>
                  <small>${shortForm}</small>
                </button>
              `;
            }).join("")}
            <button type="button" class="btn-secondary btn-sm gb-expand-toggle" onclick="FlashcardModule.toggleExpandGrammarPattern('${patternKey}')">
              ${isExpanded ? "Mode 1 per 1" : `Tampilkan Semua (${visibleDrills.length})`}
            </button>
          </div>
        `;

        const drillsToRender = isExpanded
          ? visibleDrills.map((d, idx) =>
              renderSingleDrillBody(`${patternKey}_d${d.origIdx}`, d, idx + 1, visibleDrills.length, patternKey, visibleDrills.length),
            ).join("")
          : renderSingleDrillBody(
              `${patternKey}_d${visibleDrills[activePos].origIdx}`,
              visibleDrills[activePos],
              activePos + 1,
              visibleDrills.length,
              patternKey,
              visibleDrills.length,
            );

        htmlBlocks.push(`
          <div class="gb-drill-card" id="gb-pattern-${patternKey}">
            <div class="gb-card-top">
              <div class="gb-card-top-left">
                <span class="badge badge-accent">Bab ${lesson.lessonNumber}: ${escapeHtml(lesson.title)}</span>
                <span class="gb-point-title">${escapeHtml(g.point)}</span>
              </div>
              <span class="badge badge-info">${allDrills.length} Varian · ${summaryBits.join(" · ")}</span>
            </div>

            <div class="gb-formula-banner">
              <div class="gb-formula-label">Rumus Tata Bahasa:</div>
              <div class="gb-formula-code font-mono">${escapeHtml(g.structure)}</div>
              <div class="gb-formula-exp">${escapeHtml(g.explanation)}</div>
            </div>

            ${stepperHtml}

            <div class="gb-variants-container ${isExpanded ? "expanded-stack" : ""}">
              ${drillsToRender}
            </div>
          </div>
        `);
      });
    });

    if (htmlBlocks.length === 0) {
      container.innerHTML = `<div class="fc-empty-card"><p>Tidak ada soal tata bahasa yang cocok dengan filter ini. Coba pilih "Semua (Positif &amp; Negatif)".</p></div>`;
      return;
    }

    container.innerHTML = htmlBlocks.join("");
  }

  function updateDrillUI(stateId) {
    const state = grammarBuilderStates[stateId];
    const targetEl = document.getElementById(`gb-target-${stateId}`);
    const poolEl = document.getElementById(`gb-pool-${stateId}`);

    if (targetEl) {
      if (state.selected.length === 0) {
        targetEl.innerHTML = `<span class="placeholder-text">Klik blok kata Hanzi di bawah secara berurutan sesuai rumus tata bahasa di atas...</span>`;
      } else {
        targetEl.innerHTML = state.selected.map((w, idx) => `
          <button type="button" class="word-chip-lg selected font-hanzi" onclick="FlashcardModule.removeGrammarWord('${stateId}', ${idx})" title="Klik untuk membatalkan kata ini">
            ${escapeHtml(w)}
          </button>
        `).join("");
      }
    }

    if (poolEl) {
      poolEl.innerHTML = state.available.map((w, idx) => `
        <button type="button" class="word-chip-lg font-hanzi" onclick="FlashcardModule.pickGrammarWord('${stateId}', ${idx})">
          ${escapeHtml(w)}
        </button>
      `).join("");
    }
  }

  function selectVariant(patternKey, idx, stateId) {
    if (!gbCollapsedPatterns[patternKey] && stateId) {
      const targetEl = document.getElementById(`gb-body-${stateId}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
    }
    gbActiveDrillIdx[patternKey] = idx;
    renderDrillsList();
  }

  function stepVariant(patternKey, delta) {
    const cur = gbActiveDrillIdx[patternKey] || 0;
    const patternEl = document.getElementById(`gb-pattern-${patternKey}`);
    const pillCount = patternEl ? patternEl.querySelectorAll(".gb-step-pill").length : 10;
    gbActiveDrillIdx[patternKey] = (cur + delta + pillCount) % pillCount;
    renderDrillsList();
  }

  function toggleExpand(patternKey) {
    gbCollapsedPatterns[patternKey] = !gbCollapsedPatterns[patternKey];
    renderDrillsList();
  }

  function pickWord(stateId, wordIdx) {
    const state = grammarBuilderStates[stateId];
    if (!state) return;
    const word = state.available[wordIdx];
    if (!word) return;

    state.selected.push(word);
    state.available.splice(wordIdx, 1);
    window.App.speakZh(word);
    updateDrillUI(stateId);
  }

  function removeWord(stateId, selectedIdx) {
    const state = grammarBuilderStates[stateId];
    if (!state) return;
    const word = state.selected[selectedIdx];
    if (!word) return;

    state.available.push(word);
    state.selected.splice(selectedIdx, 1);
    updateDrillUI(stateId);
  }

  function resetDrill(stateId) {
    const state = grammarBuilderStates[stateId];
    if (!state) return;
    state.available = [...state.selected, ...state.available];
    state.selected = [];
    updateDrillUI(stateId);
    const fb = document.getElementById(`gb-feedback-${stateId}`);
    if (fb) fb.style.display = "none";
  }

  function checkDrill(stateId) {
    const state = grammarBuilderStates[stateId];
    if (!state) return;

    const userStr = state.selected.join("").replace(/[。！？，、\s]/g, "");
    const targetStr = state.solution.replace(/[。！？，、\s]/g, "");
    const isCorrect = userStr === targetStr;

    if (isCorrect) {
      gbSolvedSet.add(stateId);
      updateProgressBadge();
      window.App.speakZh(state.solution);
      document.getElementById(`gb-pill-${stateId}`)?.classList.add("solved");
      const metaRow = document.querySelector(`#gb-body-${stateId} .gb-variant-meta-row`);
      if (metaRow && !metaRow.querySelector(".gb-solved-tag")) {
        const tag = document.createElement("span");
        tag.className = "gb-solved-tag";
        tag.textContent = "Sudah Benar";
        metaRow.appendChild(tag);
      }
    }

    const fb = document.getElementById(`gb-feedback-${stateId}`);
    if (fb) {
      fb.style.display = "block";
      fb.className = `question-feedback ${isCorrect ? "correct" : "incorrect"}`;
      fb.innerHTML = `
        <div class="fb-status">${isCorrect ? "Susunan Kalimat Sesuai Tata Bahasa!" : "Urutan Kata Belum Tepat"}</div>
        <div class="fb-correct" style="font-size: 1.35rem; margin-top: 0.45rem;">
          Kalimat Benar: <div>${renderInterlinearHanzi(state.solution, state.pinyin)}</div>
        </div>
        <div class="fb-explanation" style="margin-top: 0.4rem;">
          <strong>Pola Struktur:</strong> ${escapeHtml(state.structure)} — ${escapeHtml(state.explanation)}
        </div>
      `;
    }
  }

  function attachEvents() {
    document.getElementById("gbLessonFilter")?.addEventListener("change", e => {
      selectedGrammarLessonId = e.target.value;
      renderDrillsList();
    });

    document.getElementById("gbFormFilter")?.addEventListener("change", e => {
      selectedGrammarForm = e.target.value;
      renderDrillsList();
    });
  }

  return {
    renderSection,
    attachEvents,
    pickWord,
    removeWord,
    resetDrill,
    checkDrill,
    selectVariant,
    stepVariant,
    toggleExpand,
  };
}
