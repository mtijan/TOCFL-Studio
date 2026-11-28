/**
 * Shared text escaping, Pinyin normalization, Hanzi splitting, and recall matching helpers.
 */

const TONE_STRIP_MAP = {
  "ā": "a", "á": "a", "ǎ": "a", "ă": "a", "à": "a",
  "ē": "e", "é": "e", "ě": "e", "ĕ": "e", "è": "e",
  "ī": "i", "í": "i", "ǐ": "i", "ĭ": "i", "ì": "i",
  "ō": "o", "ó": "o", "ǒ": "o", "ŏ": "o", "ò": "o",
  "ū": "u", "ú": "u", "ǔ": "u", "ŭ": "u", "ù": "u",
  "ǖ": "u", "ǘ": "u", "ǚ": "u", "ǜ": "u", "ü": "u",
};

export function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function escapeQuotes(str) {
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/"/g, "&quot;");
}

export function normalizePinyin(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[üÜ]/g, "u")
    .toLowerCase();
}

export function normalizePinyinForCompare(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[āáǎăàēéěĕèīíǐĭìōóǒŏòūúǔŭùǖǘǚǜü]/g, ch => TONE_STRIP_MAP[ch] || ch)
    .replace(/v/g, "u")
    .replace(/[^a-z0-9]/g, "");
}

export function splitHanziChars(word) {
  const clean = String(word || "").split("/")[0].trim();
  return Array.from(clean).filter(ch => ch.trim() !== "");
}

export function isTypedPinyinMatch(userInput, targetPinyin) {
  const cleanUser = normalizePinyinForCompare(userInput);
  if (!cleanUser) return false;

  const variants = String(targetPinyin || "").split("/").map(v => v.trim());
  for (const variant of variants) {
    const fullNorm = normalizePinyinForCompare(variant);
    const withoutParens = normalizePinyinForCompare(variant.replace(/\([^)]*\)/g, ""));
    if (cleanUser === fullNorm || (withoutParens && cleanUser === withoutParens)) {
      return true;
    }
  }
  return false;
}

export function isTypedMeaningMatch(userInput, targetMeaning) {
  const cleanUser = String(userInput || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleanUser || cleanUser.length < 2) return false;

  const fullTarget = String(targetMeaning || "").toLowerCase();
  const rawParts = fullTarget
    .replace(/\([^)]*\)/g, "/")
    .split(/[\/,;]+/)
    .map(s => s.replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);

  for (const part of rawParts) {
    if (cleanUser === part) return true;
    if (cleanUser.length >= 3 && (part.includes(cleanUser) || cleanUser.includes(part))) {
      return true;
    }
  }
  return false;
}
