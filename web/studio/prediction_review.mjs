/**
 * Prediction Exam scoring diagnostics (pure) and full 30-item review report renderer.
 */

import { renderInterlinearHanzi } from "./pinyin.mjs";
import { escapeHtml } from "./text.mjs";

export function computePredictionSummary(listenQs, readQs, userAnswers, lessonsMeta) {
  let listenCorrect = 0;
  listenQs.forEach((q, idx) => {
    if (userAnswers.listening[idx] === q.answer) listenCorrect++;
  });

  let readCorrect = 0;
  readQs.forEach((q, idx) => {
    if (userAnswers.reading[idx] === q.answer) readCorrect++;
  });

  const totalQs = listenQs.length + readQs.length;
  const totalCorrect = listenCorrect + readCorrect;
  const wrongOrEmptyCount = totalQs - totalCorrect;
  const finalScore100 = Math.round((totalCorrect / (totalQs || 1)) * 100);
  const listenPct = Math.round((listenCorrect / (listenQs.length || 1)) * 100);
  const readPct = Math.round((readCorrect / (readQs.length || 1)) * 100);

  let readinessTitle = "Perlu Penguatan Sebelum Kamis";
  let readinessClass = "badge-danger";
  let readinessNote =
    "Fokus pelajari kembali bab yang akurasinya di bawah 75% pada tabel diagnostik di bawah, lalu ulangi soal yang salah.";

  if (finalScore100 >= 85) {
    readinessTitle = "Sangat Siap Menghadapi Ujian Kamis";
    readinessClass = "badge-success";
    readinessNote =
      "Penguasaan kosakata dan pola kalimat Bab 1–8 sudah matang. Tinjau kembali soal jebakan waktu atau angka jika masih ada yang meleset.";
  } else if (finalScore100 >= 70) {
    readinessTitle = "Cukup Siap · Perkuat Bab Tertentu";
    readinessClass = "badge-info";
    readinessNote =
      "Fondasi Bab 1–8 sudah baik, namun beberapa pola tata bahasa spesifik perlu ditinjau ulang agar tidak terjebak pengecoh ujian.";
  }

  const diagnostics = (lessonsMeta || []).map(lm => {
    let total = 0;
    let correct = 0;

    listenQs.forEach((q, idx) => {
      if ((q.lessonRefs || []).includes(lm.num)) {
        total++;
        if (userAnswers.listening[idx] === q.answer) correct++;
      }
    });

    readQs.forEach((q, idx) => {
      if ((q.lessonRefs || []).includes(lm.num)) {
        total++;
        if (userAnswers.reading[idx] === q.answer) correct++;
      }
    });

    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { ...lm, total, correct, pct };
  });

  return {
    listenCorrect,
    readCorrect,
    totalQs,
    totalCorrect,
    wrongOrEmptyCount,
    finalScore100,
    listenPct,
    readPct,
    readinessTitle,
    readinessClass,
    readinessNote,
    diagnostics,
  };
}

export function renderPredictionReport({
  resultPanel,
  listenQs,
  readQs,
  userAnswers,
  lessonsMeta,
  elapsedText,
  isTimeout,
  reviewFilter,
}) {
  if (!resultPanel) return;
  const s = computePredictionSummary(listenQs, readQs, userAnswers, lessonsMeta);

  resultPanel.innerHTML = `
    <div class="result-report-card pred-report-shell">
      <div class="report-header pred-report-header">
        <div>
          <span class="pred-kicker-label">LAPORAN EVALUASI UJIAN PREDIKSI KAMIS · 時代華語 B1L1–L8</span>
          <h2>Hasil Latihan Mendengarkan &amp; Membaca</h2>
          <p class="report-subtitle">
            ${isTimeout ? "Waktu ujian habis secara otomatis · " : ""}Waktu pengerjaan: <strong class="pred-tabular">${escapeHtml(elapsedText)}</strong>
          </p>
        </div>
        <div class="pred-report-top-actions">
          <button type="button" class="btn-secondary" onclick="PredictionExamModule.returnToIntro()">Ubah Pengaturan</button>
          <button type="button" class="btn-primary" onclick="PredictionExamModule.startExam()">Kerjakan Ulang</button>
        </div>
      </div>

      <div class="pred-metrics-strip">
        <div class="pred-metric-tile primary-tile">
          <span class="score-label">Nilai Akhir Prediksi</span>
          <span class="score-value pred-tabular">${s.finalScore100} <small>/ 100</small></span>
          <span class="score-detail pred-tabular">${s.totalCorrect} dari ${s.totalQs} soal benar</span>
        </div>
        <div class="pred-metric-tile">
          <span class="score-label">Sesi 1 · 聽力 Listening</span>
          <span class="score-value pred-tabular" style="color: var(--secondary);">${s.listenCorrect} <small>/ ${listenQs.length}</small></span>
          <span class="score-detail pred-tabular">Akurasi ${s.listenPct}%</span>
        </div>
        <div class="pred-metric-tile">
          <span class="score-label">Sesi 2 · 閱讀 Reading</span>
          <span class="score-value pred-tabular" style="color: var(--text-main);">${s.readCorrect} <small>/ ${readQs.length}</small></span>
          <span class="score-detail pred-tabular">Akurasi ${s.readPct}%</span>
        </div>
        <div class="pred-metric-tile status-tile">
          <span class="score-label">Indikator Kesiapan</span>
          <span class="badge ${s.readinessClass}" style="margin-top: 0.45rem; font-size: 0.88rem;">${s.readinessTitle}</span>
          <p class="pred-readiness-note">${s.readinessNote}</p>
        </div>
      </div>

      <div class="pred-chapter-diag-section">
        <div class="pred-diag-header">
          <h3>Diagnostik Penguasaan Materi per Bab (Bab 1 s.d. Bab 8)</h3>
          <span>Skala mulai dari 0% · Klik bab untuk mengulang kosakata &amp; rumus</span>
        </div>
        <div class="pred-diag-table-wrap">
          <table class="pred-diag-table">
            <thead>
              <tr>
                <th>Bab</th>
                <th>Topik Materi</th>
                <th>Skor Bab</th>
                <th>Tingkat Penguasaan (0%–100%)</th>
                <th>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              ${s.diagnostics.map(d => {
                const stateLabel = d.pct >= 80 ? "Kuat" : d.pct >= 60 ? "Cukup" : "Perlu Ulang";
                const stateCls = d.pct >= 80 ? "diag-good" : d.pct >= 60 ? "diag-mid" : "diag-low";
                return `
                  <tr>
                    <td class="pred-tabular"><strong>Bab ${d.num}</strong></td>
                    <td>
                      <span class="font-hanzi" style="font-weight: 700;">${escapeHtml(d.title)}</span>
                      <span class="pred-diag-sub">${escapeHtml(d.topic)}</span>
                    </td>
                    <td class="pred-tabular">${d.correct} / ${d.total} (${d.pct}%)</td>
                    <td>
                      <div class="pred-bar-row">
                        <div class="pred-bar-track" aria-hidden="true">
                          <div class="pred-bar-fill ${stateCls}" style="width: ${d.pct}%;"></div>
                        </div>
                        <span class="pred-diag-pill ${stateCls}">${stateLabel}</span>
                      </div>
                    </td>
                    <td>
                      <button type="button" class="btn-secondary btn-sm" onclick="window.App.navigateTo('tab-lessons', 'lesson-${d.id}')">
                        Buka Bab ${d.num}
                      </button>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="pred-review-section">
        <div class="pred-review-toolbar">
          <h3>Pembahasan Lengkap &amp; Naskah Audio</h3>
          <div class="pred-filter-pills" role="group" aria-label="Filter Pembahasan Soal">
            <button type="button" class="pred-filter-btn ${reviewFilter === "all" ? "active" : ""}" onclick="PredictionExamModule.setReviewFilter('all')">Semua (${s.totalQs})</button>
            <button type="button" class="pred-filter-btn ${reviewFilter === "wrong" ? "active" : ""}" onclick="PredictionExamModule.setReviewFilter('wrong')">Salah / Kosong (${s.wrongOrEmptyCount})</button>
            <button type="button" class="pred-filter-btn ${reviewFilter === "listening" ? "active" : ""}" onclick="PredictionExamModule.setReviewFilter('listening')">Listening (${listenQs.length})</button>
            <button type="button" class="pred-filter-btn ${reviewFilter === "reading" ? "active" : ""}" onclick="PredictionExamModule.setReviewFilter('reading')">Reading (${readQs.length})</button>
          </div>
        </div>
        <div id="predReviewItemsContainer" class="pred-review-list"></div>
      </div>
    </div>
  `;

  renderPredictionReviewItems({ listenQs, readQs, userAnswers, reviewFilter });
}

export function renderPredictionReviewItems({ listenQs, readQs, userAnswers, reviewFilter }) {
  const container = document.getElementById("predReviewItemsContainer");
  if (!container) return;

  const listenItems = listenQs.map((q, idx) => ({
    ...q,
    secKey: "listening",
    secIdx: idx,
    displayNum: idx + 1,
    userChoice: userAnswers.listening[idx],
  }));

  const readItems = readQs.map((q, idx) => ({
    ...q,
    secKey: "reading",
    secIdx: idx,
    displayNum: listenQs.length + idx + 1,
    userChoice: userAnswers.reading[idx],
  }));

  let combined = [...listenItems, ...readItems];
  if (reviewFilter === "wrong") {
    combined = combined.filter(item => item.userChoice !== item.answer);
  } else if (reviewFilter === "listening") {
    combined = combined.filter(item => item.secKey === "listening");
  } else if (reviewFilter === "reading") {
    combined = combined.filter(item => item.secKey === "reading");
  }

  if (combined.length === 0) {
    container.innerHTML = `
      <div class="pred-empty-review">
        Semua soal pada kategori ini telah dijawab dengan benar.
      </div>
    `;
    return;
  }

  container.innerHTML = combined.map(item => {
    const isUnanswered = item.userChoice === undefined;
    const isCorrect = item.userChoice === item.answer;
    const statusText = isCorrect ? "BENAR" : isUnanswered ? "BELUM DIJAWAB" : "SALAH";
    const statusClass = isCorrect ? "rev-correct" : isUnanswered ? "rev-empty" : "rev-wrong";

    let scriptOrPassageHtml = "";
    if (item.secKey === "listening") {
      const dialogueRows = (item.dialogue || []).map(d => `
        <div class="pred-script-turn">
          <span class="pred-speaker-tag">${escapeHtml(d.speaker)}</span>
          <div class="pred-script-hanzi">${renderInterlinearHanzi(d.text, d.pinyin || "")}</div>
        </div>
      `).join("");

      scriptOrPassageHtml = `
        <div class="pred-review-stimulus">
          <div class="pred-stimulus-top">
            <strong>Naskah Audio Listening:</strong>
            <button type="button" class="btn-secondary btn-sm" onclick="PredictionExamModule.playReviewDialogue('listening', ${item.secIdx})">
              Putar Ulang Audio
            </button>
          </div>
          <div class="pred-script-list">${dialogueRows}</div>
          <div class="pred-script-meaning">Arti: ${escapeHtml(item.meaning || "")}</div>
        </div>
      `;
    } else {
      const stimText = item.passage || item.sentence || "";
      scriptOrPassageHtml = `
        <div class="pred-review-stimulus">
          <div class="pred-stimulus-top">
            <strong>${item.passage ? `Wacana: ${escapeHtml(item.passageTitle || "")}` : "Kalimat Soal:"}</strong>
            <button type="button" class="btn-secondary btn-sm" onclick="PredictionExamModule.playReviewDialogue('reading', ${item.secIdx})">
              Dengarkan Lafal
            </button>
          </div>
          <div class="pred-script-hanzi" style="margin-top: 0.4rem;">${item.pinyin ? renderInterlinearHanzi(stimText, item.pinyin) : `<span class="font-hanzi">${escapeHtml(stimText)}</span>`}</div>
          ${item.meaning ? `<div class="pred-script-meaning">Arti: ${escapeHtml(item.meaning)}</div>` : ""}
        </div>
      `;
    }

    const optionsHtml = item.options.map((opt, oIdx) => {
      const isKey = oIdx === item.answer;
      const isPicked = oIdx === item.userChoice;
      const meta = (item.optionsMeta && item.optionsMeta[oIdx]) || {};
      let cls = "pred-rev-opt";
      let tag = "";

      if (isKey && isPicked) {
        cls += " opt-key-correct";
        tag = `<span class="pred-opt-tag tag-ok">Jawaban Anda · Benar</span>`;
      } else if (isKey) {
        cls += " opt-key-correct";
        tag = `<span class="pred-opt-tag tag-ok">Kunci Jawaban</span>`;
      } else if (isPicked) {
        cls += " opt-user-wrong";
        tag = `<span class="pred-opt-tag tag-err">Pilihan Anda</span>`;
      }

      return `
        <div class="${cls}">
          <div class="pred-opt-content">
            <span>${meta.pinyin ? renderInterlinearHanzi(opt, meta.pinyin) : `<span class="font-hanzi">${escapeHtml(opt)}</span>`}</span>
            ${meta.meaning ? `
              <span class="pred-opt-assist">
                <span class="pred-opt-meaning">Arti: ${escapeHtml(meta.meaning)}</span>
              </span>
            ` : ""}
          </div>
          ${tag}
        </div>
      `;
    }).join("");

    return `
      <article class="pred-review-card ${statusClass}">
        <div class="pred-review-card-head">
          <div class="pred-rev-head-left">
            <span class="pred-rev-num pred-tabular">No. ${item.displayNum}</span>
            <span class="pred-rev-sec">${item.secKey === "listening" ? "聽力 Listening" : "閱讀 Reading"}</span>
            <span class="pred-rev-lesson">${escapeHtml(item.lessonLabel)}</span>
          </div>
          <span class="pred-rev-status ${statusClass}">${statusText}</span>
        </div>

        ${scriptOrPassageHtml}

        <div class="pred-rev-prompt">${item.promptPinyin ? renderInterlinearHanzi(item.prompt, item.promptPinyin) : `<span class="font-hanzi">${escapeHtml(item.prompt)}</span>`}</div>
        <div class="pred-rev-options">${optionsHtml}</div>

        <div class="pred-rev-explanation">
          <strong>Pembahasan:</strong> ${escapeHtml(item.explanation)}
        </div>
      </article>
    `;
  }).join("");
}
