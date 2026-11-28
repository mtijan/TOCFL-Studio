import assert from "node:assert/strict";
import test from "node:test";
import {
  escapeHtml,
  escapeQuotes,
  isTypedMeaningMatch,
  isTypedPinyinMatch,
  normalizePinyin,
  splitHanziChars,
} from "../web/studio/text.mjs";
import {
  renderExampleSentenceWithPinyin,
  renderInterlinearHanzi,
  tokenizePinyinString,
} from "../web/studio/pinyin.mjs";
import { computePredictionSummary } from "../web/studio/prediction_review.mjs";

test("text helpers escape HTML and JS attribute quotes safely", () => {
  assert.equal(escapeHtml('<script>"a&b"</script>'), "&lt;script&gt;&quot;a&amp;b&quot;&lt;/script&gt;");
  assert.equal(escapeQuotes("a\\b'c\"d"), "a\\\\b\\'c&quot;d");
  assert.equal(normalizePinyin("Nǚ péngyou"), "nu pengyou");
  assert.deepEqual(splitHanziChars("新同學 / 同學"), ["新", "同", "學"]);
});

test("typed recall matching handles tones, variants, and Indonesian meanings", () => {
  assert.equal(isTypedPinyinMatch("riben", "Rìběn"), true);
  assert.equal(isTypedPinyinMatch("shui", "shéi / shuí"), true);
  assert.equal(isTypedPinyinMatch("nuer", "nǚ'ér"), true);
  assert.equal(isTypedPinyinMatch("nv", "nǚ"), true);
  assert.equal(isTypedPinyinMatch("zhongguo", "Rìběn"), false);

  assert.equal(isTypedMeaningMatch("teman sekelas", "teman sekelas (baru)"), true);
  assert.equal(isTypedMeaningMatch("minum", "minum / meneguk"), true);
  assert.equal(isTypedMeaningMatch("a", "air"), false);
});

test("interlinear Pinyin aligner splits syllables, erhua, headers, and escapes output", () => {
  const tokens = tokenizePinyinString("Tāmen shì xīn tóngxué.");
  assert.deepEqual(
    tokens.map(t => t.val),
    ["Tā", "men", "shì", "xīn", "tóng", "xué"],
  );

  const html = renderInterlinearHanzi("一點兒", "yìdiǎnr");
  assert.match(html, />一<\/span><span class="hz-ruby-py pinyin-toggleable">yì<\/span>/);
  assert.match(html, />點<\/span><span class="hz-ruby-py pinyin-toggleable">diǎn<\/span>/);
  assert.match(html, />兒<\/span><span class="hz-ruby-py pinyin-toggleable">r<\/span>/);

  const headerHtml = renderInterlinearHanzi("【通知】明天放假", "míngtiān fàngjià");
  assert.match(headerHtml, /【通知】/);
  assert.match(headerHtml, />明<\/span><span class="hz-ruby-py pinyin-toggleable">míng<\/span>/);

  const exampleHtml = renderExampleSentenceWithPinyin("我是學生 (Wǒ shì xuéshēng)");
  assert.match(exampleHtml, /hz-ruby-flow/);
  assert.match(exampleHtml, />學<\/span><span class="hz-ruby-py pinyin-toggleable">xué<\/span>/);

  const plainHtml = renderInterlinearHanzi("<b>測試</b>", "");
  assert.equal(plainHtml, '<span class="font-hanzi">&lt;b&gt;測試&lt;/b&gt;</span>');
});

test("prediction summary computes totals, readiness tier, and per-chapter diagnostics", () => {
  const listenQs = [
    { answer: 0, lessonRefs: [1] },
    { answer: 1, lessonRefs: [1, 2] },
  ];
  const readQs = [
    { answer: 2, lessonRefs: [2] },
    { answer: 0, lessonRefs: [3] },
  ];
  const lessonsMeta = [
    { id: "b1l1", num: 1, title: "新同學", topic: "Perkenalan" },
    { id: "b1l2", num: 2, title: "時間", topic: "Waktu" },
    { id: "b1l3", num: 3, title: "禮物", topic: "Hadiah" },
  ];

  const summary = computePredictionSummary(
    listenQs,
    readQs,
    { listening: { 0: 0, 1: 1 }, reading: { 0: 2, 1: 1 } },
    lessonsMeta,
  );
  assert.equal(summary.totalQs, 4);
  assert.equal(summary.totalCorrect, 3);
  assert.equal(summary.finalScore100, 75);
  assert.equal(summary.listenPct, 100);
  assert.equal(summary.readPct, 50);
  assert.equal(summary.readinessClass, "badge-info");
  assert.deepEqual(
    summary.diagnostics.map(d => ({ num: d.num, correct: d.correct, total: d.total, pct: d.pct })),
    [
      { num: 1, correct: 2, total: 2, pct: 100 },
      { num: 2, correct: 2, total: 2, pct: 100 },
      { num: 3, correct: 0, total: 1, pct: 0 },
    ],
  );
});
