/**
 * Shared Tianzige (田字格) character grid renderer and Hanzi Zoom Inspector modal.
 */

import { renderExampleSentenceWithPinyin } from "./pinyin.mjs";
import { escapeHtml, escapeQuotes, splitHanziChars } from "./text.mjs";

export function renderTianzigeBoxes(
  word,
  sizeClass = "tzg-xl",
  allowAudioOnCharClick = false,
  showGridLines = true,
) {
  const chars = splitHanziChars(word);
  const gridClass = showGridLines ? "tianzige-box" : "tianzige-box no-grid";
  return `
    <div class="tianzige-row">
      ${chars.map(ch => `
        <div class="${gridClass} ${sizeClass} font-hanzi"
             ${allowAudioOnCharClick
               ? `onclick="event.stopPropagation(); window.App.speakZh('${escapeQuotes(ch)}')" title="Klik karakter '${escapeHtml(ch)}' untuk mendengar lafal"`
               : `title="Tebak Pinyin dan artinya terlebih dahulu"`}>
          <span class="tzg-char">${escapeHtml(ch)}</span>
        </div>
      `).join("")}
    </div>
  `;
}

export function openHanziModal(word, pinyin, meaning, charNotes, example) {
  const modal = document.getElementById("hanziZoomModal");
  const body = document.getElementById("hanziZoomModalBody");
  if (!modal || !body) return;

  const chars = splitHanziChars(word);
  const exRendered = example ? renderExampleSentenceWithPinyin(example) : "";

  body.innerHTML = `
    <div class="hz-modal-top">
      <div class="tianzige-row">
        ${chars.map(ch => `
          <button type="button" class="tianzige-box tzg-jumbo font-hanzi" onclick="window.App.speakZh('${escapeQuotes(ch)}')" title="Klik untuk mendengar huruf '${escapeHtml(ch)}'">
            <span class="tzg-char">${escapeHtml(ch)}</span>
          </button>
        `).join("")}
      </div>
      <div class="hz-modal-pinyin">${escapeHtml(pinyin || "")}</div>
      <div class="hz-modal-meaning">${escapeHtml(meaning || "")}</div>
      ${charNotes ? `<div class="hz-modal-notes"><strong>Komponen / Ingatan Huruf:</strong> ${escapeHtml(charNotes)}</div>` : ""}
      ${example ? `<div class="hz-modal-example"><strong>Contoh:</strong> <div>${exRendered}</div></div>` : ""}
      <div class="hz-modal-actions">
        <button type="button" class="btn-primary" onclick="window.App.speakZh('${escapeQuotes(word)}')">
          Putar Suara Kata
        </button>
        <button type="button" class="btn-secondary" onclick="FlashcardModule.closeHanziModal()">
          Tutup
        </button>
      </div>
    </div>
  `;
  if (!modal.open) modal.showModal();
  window.App.speakZh(word);
}

export function closeHanziModal() {
  const modal = document.getElementById("hanziZoomModal");
  if (modal?.open) modal.close();
}
