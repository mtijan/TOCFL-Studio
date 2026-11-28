import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { after, before, test } from "node:test";

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.TOCFL_PUPPETEER_PATH || "puppeteer-core");
const url = process.env.TOCFL_BASE_URL || "http://127.0.0.1:8088/index.html";
let browser;

before(async () => {
  browser = await puppeteer.launch({
    executablePath: process.env.TOCFL_CHROME_EXE,
    headless: true,
    pipe: true,
    args: ["--disable-gpu", "--disable-breakpad", "--disable-crash-reporter"],
    protocolTimeout: 10000,
  });
});
after(async () => browser?.close());

async function run(work, width = 1440, fragment = "") {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("response", response => { if (response.status() >= 400) errors.push(response.url()); });
  try {
    await page.setViewport({ width, height: 900 });
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.goto(url + fragment, { waitUntil: "load", timeout: 10000 });
    await page.waitForFunction(() => !!document.body.dataset.tab, { timeout: 5000 });
    await work(page);
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}

const visible = (page, selector) => page.waitForSelector(selector, { visible: true, timeout: 4000 });
const hidden = (page, selector) => page.waitForSelector(selector, { hidden: true, timeout: 4000 });
const text = (page, selector) => page.$eval(selector, node => node.textContent.trim());

async function go(page, tab) {
  if (await page.$eval("#appSidebar", sidebar => sidebar.inert)) {
    await page.click("#btnToggleSidebar");
    await page.waitForFunction(() => {
      const sidebar = document.getElementById("appSidebar");
      return !sidebar.inert && sidebar.getBoundingClientRect().left >= -1;
    }, { timeout: 4000 });
  }
  await page.click('.sidebar-nav [data-tab="tab-' + tab + '"]');
  await visible(page, "#tab-" + tab);
}

async function pick(page, scope) {
  await page.focus(scope + ' input[type="radio"]');
  await page.keyboard.press("Space");
}

async function capture(page, name) {
  const dir = process.env.TOCFL_SCREENSHOTS;
  if (!dir) return;
  await mkdir(dir, { recursive: true });
  await page.screenshot({ path: join(dir, name + ".png") });
}

test("TC-001 home, deep links, browser history and lesson panels", async () => run(async page => {
  assert.match(await text(page, "#home-title"), /Belajar Mandarin Taiwan/);
  await capture(page, "beranda-1440");
  await page.click('.studio-hero-actions [data-tab="tab-lessons"]');
  await visible(page, "#tab-lessons");
  assert.equal(new URL(page.url()).hash, "#pelajaran/bab-1");
  await page.click('.lesson-chapters [data-lesson="b1l2"]');
  assert.equal(await page.$eval("#lessonDetailSelect", input => input.value), "b1l2");
  await capture(page, "pelajaran-1440");
  await page.click('[data-lesson-panel="grammar"]');
  await visible(page, '[data-lesson-section="grammar"]');
  await hidden(page, '[data-lesson-section="vocab"]');
  assert.equal(new URL(page.url()).hash, "#pelajaran/bab-2");
  await page.goBack();
  await page.waitForFunction(() => document.getElementById("lessonDetailSelect").value === "b1l1");
  await page.goBack();
  await visible(page, "#tab-home");
  await page.goForward();
  await visible(page, "#tab-lessons");
  await page.goto(url + "#pelajaran/bab-8");
  await page.waitForFunction(() => document.getElementById("lessonDetailSelect").value === "b1l8");
  await page.goto(url + "#unknown");
  await visible(page, "#tab-home");
}));

test("TC-002 preserve flashcard progress and query the vocabulary", async () => run(async page => {
  assert.deepEqual(await page.evaluate(() => [TOCFL_LESSONS.length, TOCFL_VOCAB_DATABASE.length]), [8, 1226]);
  await go(page, "flashcard");
  await page.click("#btnFcFlip");
  await page.click("#btnFcMarkMastered");
  assert.match(await text(page, "#fcMasteryStatsText"), /Hafal: [1-9]/);
  assert.ok(await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("tocfl_mastered_cards_v1"))).some(Boolean)));
  await page.reload({ waitUntil: "load" });
  await visible(page, "#tab-flashcard");
  assert.match(await text(page, "#fcMasteryStatsText"), /Hafal: [1-9]/);
  await page.click("#btnSubModeGrammarBuilder");
  await visible(page, "#grammarBuilderContainer .gb-drill-card");
  await page.click("#btnSubModeFlashcard");

  await go(page, "vocab");
  await page.focus("#vocabSearchInput");
  await page.keyboard.sendCharacter("學生");
  await page.waitForFunction(() => document.querySelector("#vocabTableBody").textContent.includes("學生"));
}));

test("TC-003 reading, listening, writing and speaking", async () => run(async page => {
  await go(page, "reading");
  await pick(page, "#tab-reading");
  await page.click("#btnSubmitReading");
  await visible(page, "#readingResultBanner");
  await go(page, "listening");
  await pick(page, "#tab-listening");
  await page.click("#btnSubmitListening");
  await visible(page, "#tab-listening .question-feedback");
  await go(page, "writing");
  await page.click('[data-writing-mode="letter"]');
  await page.focus("#letterInputText");
  await page.keyboard.sendCharacter("我是學生");
  assert.match(await text(page, "#letterCharCount"), /^4 /);
  await page.click('[data-writing-mode="scramble"]');
  await visible(page, "#writingScramblePanel");
  await page.click('[data-writing-mode="letter"]');
  assert.match(await text(page, "#letterCharCount"), /^4 /);
  await go(page, "speaking");
  assert.doesNotMatch(await text(page, "#tab-speaking .speaking-rubric-box"), /\*initials\*|\*finals\*/);
  await page.click("#btnStartSpeakingPractice");
  assert.match(await text(page, "#speakingTimerDisplay"), /^00:(50|49)$/);
  await go(page, "home");
  await go(page, "speaking");
  assert.equal(await text(page, "#speakingTimerDisplay"), "00:00");
  await page.click("#btnStartSpeakingPractice");
  assert.match(await text(page, "#speakingTimerDisplay"), /^00:(50|49)$/);
  await page.click("#btnResetSpeakingTimer");
  assert.equal(await text(page, "#speakingTimerDisplay"), "00:00");
}));

test("TC-004 both exams preserve answers on cancel and reach results", async () => run(async page => {
  await go(page, "mock");
  await page.click("#btnStartOfficialMock");
  await visible(page, "#mockExamActivePanel");
  await page.click("#btnMockSecRead");
  await pick(page, "#mockActiveQuestionCard");
  assert.ok(await page.$('#mockActiveQuestionCard input:checked'));
  await capture(page, "simulasi-1440");
  await page.click("#btnFinishExamDirect");
  await visible(page, "#examSubmitDialog[open]");
  await page.keyboard.press("Escape");
  await hidden(page, "#examSubmitDialog[open]");
  assert.ok(await page.$('#mockActiveQuestionCard input:checked'));
  await page.click("#btnFinishExamDirect");
  await page.click('#examSubmitDialog [value="submit"]');
  await visible(page, "#mockExamResultPanel");
  assert.doesNotMatch(await text(page, "#mockExamResultPanel"), /\$\\ge\$/);
  await go(page, "prediction");
  await page.click("#btnStartPredExam");
  await visible(page, "#predExamActivePanel");
  await page.click("#btnPredSecRead");
  const predBefore = await text(page, "#predActiveQuestionCard .q-number");
  await page.keyboard.down("Control");
  await page.keyboard.press("KeyF");
  await page.keyboard.up("Control");
  await page.keyboard.down("Alt");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.up("Alt");
  assert.equal(await text(page, "#predActiveQuestionCard .q-number"), predBefore);
  assert.equal(await page.$eval("#predActiveQuestionCard .btn-flag", button => button.classList.contains("active")), false);
  await pick(page, "#predExamActivePanel");
  await page.click("#btnFinishPredExam");
  await visible(page, "#examSubmitDialog[open]");
  await page.click('#examSubmitDialog [value="cancel"]');
  await hidden(page, "#examSubmitDialog[open]");
  assert.ok(await page.$('#predExamActivePanel input:checked'));
  await page.click("#btnFinishPredExam");
  await page.click('#examSubmitDialog [value="submit"]');
  await visible(page, "#predExamResultPanel");
  await page.click(".pred-filter-btn:nth-child(3)");
  assert.equal(await page.$$eval("#predReviewItemsContainer .pred-review-card", nodes => nodes.length), 15);
}));

test("TC-005 Hanzi details close with Escape and return focus", async () => run(async page => {
  await go(page, "vocab");
  const trigger = '#vocabTableBody button[title="Klik untuk memperbesar huruf di dalam kotak Tianzige"]';
  await page.focus(trigger);
  await page.keyboard.press("Enter");
  await visible(page, "#hanziZoomModal[open]");
  await page.keyboard.press("Escape");
  await hidden(page, "#hanziZoomModal[open]");
  assert.ok(await page.$eval(trigger, button => document.activeElement === button));
}));

test("TC-004 failed speech is retryable, completed Band A playback is limited", async () => run(async page => {
  // Stub only the platform audio output to exercise both outcomes deterministically.
  await page.evaluate(() => {
    window.speechSynthesis.speak = utterance => {
      setTimeout(() => {
        if (window.testSpeechSucceeds) utterance.onend();
        else utterance.onerror({ error: "voice-unavailable" });
      }, 5);
    };
  });
  await go(page, "mock");
  await page.click("#btnStartOfficialMock");
  await page.click("#btnMockPlayAudio");
  await page.waitForFunction(() => document.querySelector("#mockActiveQuestionCard [role=status]").textContent.includes("gagal"));
  assert.equal(await page.$eval("#btnMockPlayAudio", button => button.disabled), false);
  await page.evaluate(() => { window.testSpeechSucceeds = true; });
  await page.click("#btnMockPlayAudio");
  await page.waitForFunction(() => document.querySelector("#mockActiveQuestionCard [role=status]").textContent.includes("sudah diputar"));
  assert.equal(await page.$eval("#btnMockPlayAudio", button => button.disabled), true);
  await page.click("#btnMockNext");
  assert.equal(await page.$eval("#btnMockPlayAudio", button => button.disabled), false);
}));

for (const width of [375, 768, 1440]) {
  test("TC-005 responsive navigation at " + width, async () => run(async page => {
    await capture(page, "beranda-" + width);
    if (width < 960) {
      await page.click("#btnToggleSidebar");
      assert.equal(await page.$eval("#btnToggleSidebar", button => button.getAttribute("aria-expanded")), "true");
      await page.keyboard.press("Escape");
      assert.equal(await page.$eval("#btnToggleSidebar", button => button.getAttribute("aria-expanded")), "false");
      assert.ok(await page.$eval("#btnToggleSidebar", button => document.activeElement === button));
    }
    for (const tab of ["lessons", "flashcard", "vocab", "reading", "listening", "writing", "speaking", "mock", "prediction"]) {
      await go(page, tab);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, tab);
    }
  }, width));
}
