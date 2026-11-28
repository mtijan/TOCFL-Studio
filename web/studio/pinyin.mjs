/**
 * Pure per-character interlinear Pinyin aligner (renders Pinyin underneath each Hanzi).
 */

import { escapeHtml } from "./text.mjs";

const PY_TONE_MAP = {
  "ā": "a", "á": "a", "ǎ": "a", "à": "a",
  "ē": "e", "é": "e", "ě": "e", "è": "e",
  "ī": "i", "í": "i", "ǐ": "i", "ì": "i",
  "ō": "o", "ó": "o", "ǒ": "o", "ò": "o",
  "ū": "u", "ú": "u", "ǔ": "u", "ù": "u",
  "ǖ": "ü", "ǘ": "ü", "ǚ": "ü", "ǜ": "ü",
};

const PY_INITIALS = [
  "zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l",
  "g", "k", "h", "j", "q", "x", "r", "z", "c", "s", "y", "w", "",
];

const PY_FINALS = new Set([
  "a", "o", "e", "i", "u", "ü", "v",
  "ai", "ei", "ao", "ou", "an", "en", "in", "un", "ün", "vn", "er",
  "ia", "ie", "iao", "iu", "iou", "ian", "iang", "iong",
  "ua", "uo", "uai", "ui", "uei", "uan", "uang", "ueng",
  "üe", "ue", "üan", "van",
  "ang", "eng", "ing", "ong",
]);

const BARE_FINALS = new Set([
  "a", "o", "e", "ai", "ei", "ao", "ou", "an", "en", "ang", "eng", "er",
]);

function stripPyTone(str) {
  return str.toLowerCase().replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, c => PY_TONE_MAP[c] || c);
}

function countPyTones(str) {
  const matches = str.toLowerCase().match(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g);
  return matches ? matches.length : 0;
}

function isValidPySyllable(raw, allowErhua) {
  if (!raw || countPyTones(raw) > 1) return false;
  const base = stripPyTone(raw);
  if (base === "r" || base === "m" || base === "n" || base === "ng") return false;
  for (const init of PY_INITIALS) {
    if (!base.startsWith(init)) continue;
    const fin = base.slice(init.length);
    if (PY_FINALS.has(fin)) {
      if (init === "" && !BARE_FINALS.has(fin)) continue;
      return true;
    }
    if (allowErhua && fin.endsWith("r") && fin.length > 1 && PY_FINALS.has(fin.slice(0, -1))) {
      if (init === "" && !BARE_FINALS.has(fin.slice(0, -1))) continue;
      return true;
    }
  }
  return false;
}

function splitPyAlphaChunk(chunk) {
  const n = chunk.length;
  const memo = new Map();

  function solve(idx) {
    if (idx === n) return [];
    if (memo.has(idx)) return memo.get(idx);
    let best = null;
    for (let end = Math.min(n, idx + 7); end > idx; end--) {
      const sub = chunk.slice(idx, end);
      if (isValidPySyllable(sub, end === n)) {
        const rest = solve(end);
        if (rest !== null) {
          const cand = [sub, ...rest];
          if (!best || cand.length < best.length) best = cand;
        }
      }
    }
    memo.set(idx, best);
    return best;
  }

  return solve(0) || [chunk];
}

export function tokenizePinyinString(py) {
  if (!py) return [];
  const withoutNote = py.replace(/\s*=.*$/, "").trim();
  const rawTokens = withoutNote.split(/[\s'’]+/).filter(Boolean);
  const out = [];

  for (const tok of rawTokens) {
    const cleaned = tok.replace(
      /^[^A-Za-z0-9āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ]+|[^A-Za-z0-9āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ]+$/gi,
      "",
    );
    if (!cleaned) continue;
    if (/^\d+([.,:]\d+)*$/.test(cleaned)) {
      out.push({ type: "num", val: cleaned });
    } else if (/^[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ]+$/i.test(cleaned)) {
      for (const s of splitPyAlphaChunk(cleaned)) out.push({ type: "syl", val: s });
    } else {
      const parts = cleaned.match(/\d+([.,:]\d+)*|[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ]+/gi) || [cleaned];
      for (const p of parts) {
        if (/^\d/.test(p)) out.push({ type: "num", val: p });
        else for (const s of splitPyAlphaChunk(p)) out.push({ type: "syl", val: s });
      }
    }
  }
  return out;
}

export function segmentHanziInput(hz) {
  const segs = [];
  let i = 0;
  const optMatch = hz.match(/^\([A-D]\)\s*/);
  if (optMatch) {
    segs.push({ kind: "plain", text: optMatch[0].trim() });
    i += optMatch[0].length;
  }
  while (i < hz.length) {
    const rest = hz.slice(i);
    if (i === 0 && /^【[^】]+】/.test(rest)) {
      const m = rest.match(/^【([^】]+)】/);
      segs.push({ kind: "header", raw: m[0], inner: m[1] });
      i += m[0].length;
      continue;
    }
    const blankM = rest.match(/^_{2,}/);
    if (blankM) {
      segs.push({ kind: "plain", text: blankM[0] });
      i += blankM[0].length;
      continue;
    }
    const numM = rest.match(/^\d+([.,:]\d+)*/);
    if (numM) {
      segs.push({ kind: "num", text: numM[0] });
      i += numM[0].length;
      continue;
    }
    const ch = hz[i];
    if (/[\u4e00-\u9fff\u3400-\u4dbf]/.test(ch)) {
      segs.push({ kind: "hanzi", text: ch });
    } else if (!/\s/.test(ch)) {
      segs.push({ kind: "punct", text: ch });
    }
    i++;
  }
  return segs;
}

export function renderInterlinearHanzi(hanziStr, pinyinStr) {
  const hz = String(hanziStr || "").trim();
  const py = String(pinyinStr || "").trim();
  if (!hz) return "";
  if (!py) return `<span class="font-hanzi">${escapeHtml(hz)}</span>`;

  const pyHasBracketHeader = /^\[[^\]]+\]/.test(py);
  const rawSegs = segmentHanziInput(hz);
  const segs = [];
  for (const s of rawSegs) {
    if (s.kind === "header") {
      if (pyHasBracketHeader) {
        segs.push({ kind: "punct", text: "【" });
        for (const ch of s.inner) {
          segs.push({ kind: /[\u4e00-\u9fff\u3400-\u4dbf]/.test(ch) ? "hanzi" : "punct", text: ch });
        }
        segs.push({ kind: "punct", text: "】" });
      } else {
        segs.push({ kind: "plain", text: s.raw });
      }
    } else {
      segs.push(s);
    }
  }

  const tokens = tokenizePinyinString(py);
  let ti = 0;
  const units = [];

  for (let si = 0; si < segs.length; si++) {
    const seg = segs[si];
    if (seg.kind === "hanzi") {
      while (ti < tokens.length && tokens[ti].type === "num") ti++;
      const tok = tokens[ti];
      if (!tok) {
        units.push({ kind: "hanzi", text: seg.text, py: "" });
      } else {
        const nextSeg = segs[si + 1];
        const sval = tok.val;
        const isErhua =
          sval.length > 1 &&
          sval.toLowerCase().endsWith("r") &&
          sval.toLowerCase() !== "ér" &&
          sval.toLowerCase() !== "er" &&
          nextSeg &&
          nextSeg.kind === "hanzi" &&
          nextSeg.text === "兒";
        if (isErhua) {
          units.push({ kind: "hanzi", text: seg.text, py: sval.slice(0, -1) });
          units.push({ kind: "hanzi", text: "兒", py: "r" });
          si++;
          ti++;
        } else {
          units.push({ kind: "hanzi", text: seg.text, py: sval });
          ti++;
        }
      }
    } else if (seg.kind === "num") {
      const tok = tokens[ti];
      if (tok && tok.type === "num") {
        units.push({ kind: "plain", text: seg.text, py: "" });
        ti++;
      } else if (tok && tok.type === "syl") {
        units.push({ kind: "hanzi", text: seg.text, py: tok.val });
        ti++;
      } else {
        units.push({ kind: "plain", text: seg.text, py: "" });
      }
    } else {
      units.push({ kind: seg.kind, text: seg.text, py: "" });
    }
  }

  return `<span class="hz-ruby-flow">${units.map(u => {
    const unitCls = u.kind === "punct"
      ? "hz-ruby-unit hz-ruby-punct"
      : u.kind === "plain"
        ? "hz-ruby-unit hz-ruby-plain"
        : "hz-ruby-unit";
    const pyCell = u.py
      ? `<span class="hz-ruby-py pinyin-toggleable">${escapeHtml(u.py)}</span>`
      : `<span class="hz-ruby-py hz-ruby-py-empty pinyin-toggleable" aria-hidden="true">&nbsp;</span>`;
    return `<span class="${unitCls}"><span class="hz-ruby-char font-hanzi">${escapeHtml(u.text)}</span>${pyCell}</span>`;
  }).join("")}</span>`;
}

export function renderExampleSentenceWithPinyin(exampleStr) {
  const raw = String(exampleStr || "").trim();
  const match = raw.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  if (match) {
    return renderInterlinearHanzi(match[1], match[2]);
  }
  return `<span class="font-hanzi">${escapeHtml(raw)}</span>`;
}
