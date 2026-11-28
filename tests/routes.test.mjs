import assert from "node:assert/strict";
import test from "node:test";
import { HOME_TAB, parseRoute, routeFor } from "../web/studio/routes.mjs";

test("empty and unknown fragments open the study home", () => {
  for (const hash of ["", "#", "#unknown", "#__proto__", "#pelajaran/bab-9", "#%zz"]) {
    assert.equal(parseRoute(hash).tab, HOME_TAB, hash);
  }
});

test("all nine modules round-trip through public URL fragments", () => {
  for (const [tab, hash] of [
    ["lessons", "pelajaran"],
    ["flashcard", "flashcard"],
    ["vocab", "kosakata"],
    ["reading", "membaca"],
    ["listening", "mendengar"],
    ["writing", "menulis"],
    ["speaking", "berbicara"],
    ["mock", "simulasi-band-a"],
    ["prediction", "prediksi"],
  ]) {
    const route = routeFor("tab-" + tab);
    assert.equal(route.href, "#" + hash);
    assert.deepEqual(parseRoute(route.href), route);
  }
});

test("direct lesson links preserve only valid chapter IDs", () => {
  for (let i = 1; i <= 8; i++) {
    const route = routeFor("tab-lessons", "b1l" + i);
    assert.equal(route.href, "#pelajaran/bab-" + i);
    assert.equal(parseRoute(route.href).lesson, "b1l" + i);
  }
  assert.equal(routeFor("tab-lessons", "b1l9").lesson, null);
  assert.equal(routeFor("tab-flashcard", "b1l2").lesson, null);
  assert.equal(parseRoute("#tab-prediction").tab, "tab-prediction");
});
