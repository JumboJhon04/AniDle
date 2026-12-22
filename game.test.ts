import test from "node:test";
import assert from "node:assert/strict";
import { answer, catalog, compare, stats } from "./game.ts";
test("each cycle covers the catalog", () =>
  assert.equal(
    new Set(catalog.map((_, i) => answer(i + 20808).id)).size,
    catalog.length,
  ));
test("direction and partial genre match", () => {
  const c = compare(catalog[0], catalog[2]);
  assert.equal(c[0].arrow, "↑");
  assert.equal(c[3].arrow, "↓");
  assert.equal(c[1].mark, "🟨");
  assert.ok(compare(answer(4), answer(4)).every((x) => x.mark === "🟩"));
});
test("unfinished day preserves streak and loss ends it", () => {
  const h = { 1: [answer(1).id], 2: [answer(2).id] };
  assert.equal(stats(h, 3).streak, 2);
  assert.equal(stats({ ...h, 3: [10, 11, 12, 13, 14, 15] }, 3).streak, 0);
});
test("legacy answers survive expansion", () => {
  assert.equal(answer(20807), catalog[(20807 * 17) % 24]);
  assert.ok(catalog.length > 100);
  assert.equal(new Set(catalog.map((a) => a.title)).size, catalog.length);
});
import { nextRound, attempt } from "./practice.ts";
test("practice wins carry forward without repeating the last title", () => {
  const p = nextRound(),
    win = attempt(p, p.id),
    next = nextRound(win);
  assert.deepEqual(next.unlocked, [p.id]);
  assert.notEqual(next.id, p.id);
  assert.deepEqual(next.guesses, []);
});
