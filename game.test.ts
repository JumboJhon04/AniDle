import { deal } from "./duel.ts";
import { answer, score } from "./daily.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { catalog, compare, stats } from "./game.ts";
test("each cycle covers the catalog", () =>
  assert.equal(
    new Set(catalog.map((_, i) => answer(i + 20811).id)).size,
    catalog.length,
  ));
test("direction and partial genre match", () => {
  const c = compare(catalog[0], catalog[2]);
  assert.equal(c[0].arrow, "↑");
  assert.equal(c[3].arrow, "↓");
  assert.equal(c[1].mark, "🟧");
  assert.ok(compare(answer(4), answer(4)).every((x) => x.mark === "🟩"));
});
test("unfinished day preserves streak and loss ends it", () => {
  const h = { 1: [answer(1).id], 2: [answer(2).id] };
  assert.equal(stats(h, 3, { 1: h[1][0], 2: h[2][0] }).streak, 2);
  assert.equal(
    stats({ ...h, 3: [10, 11, 12, 13, 14, 15] }, 3, { 1: h[1][0], 2: h[2][0] })
      .streak,
    0,
  );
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
test("daily scoring withholds the solution until completion", () => {
  const day = 20811,
    id = answer(day).id;
  const misses = catalog
    .filter((a) => a.id !== id)
    .slice(0, 6)
    .map((a) => a.id);
  assert.equal(score(day, misses.slice(1))?.solution, null);
  assert.equal(score(day, misses)?.solution, id);
  assert.equal(score(day, [id])?.won, true);
  for (const bad of [
    [-1],
    [id, id],
    [id, ...misses.slice(0, 1)],
    [...misses, id],
  ])
    assert.equal(score(day, bad), null);
});
test("every discovery has bilingual trivia", () => {
  for (const a of catalog) assert.ok(a.es.length > 10 && a.en.length > 10);
});
import { matches } from "./search.ts";
test("catalog IDs, genres and dates are consistent", () => {
  assert.equal(catalog.length, 150);
  for (const a of catalog) {
    assert.ok(a.episodes > 0 && a.year >= 1960);
    assert.equal(new Set(a.genres.split(" ")).size, 2);
    const reversed = { ...a, genres: a.genres.split(" ").reverse().join(" ") };
    assert.equal(compare(a, reversed)[1].mark, "🟩");
  }
  for (let d = 20808; d <= 20810; d++)
    assert.equal(answer(d), catalog[d === 20810 ? 31 : (d * 17) % 105]);
});
test("search recognizes aliases and punctuation", () => {
  for (const [key, title] of [
    ["Kimetsu no Yaiba", "Demon Slayer"],
    ["Ao no Hako", "Blue Box"],
    ["kaiju  no 8", "Kaiju No. 8"],
  ]) {
    assert.ok(catalog.some((a) => a.title === title && matches(a, key)));
  }
});
test("duels offer five unambiguous pairs without repeats", () => {
  const pairs = deal();
  assert.equal(pairs.length, 5);
  assert.equal(new Set(pairs.flat().map((a) => a.id)).size, 10);
  for (const [a, b] of pairs) assert.notEqual(a.year, b.year);
});
