import { answer } from "./daily.ts";
import { chromium } from "playwright-core";
import { today, catalog } from "./game.ts";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
});
try {
  const page = await browser.newPage({
    viewport: { width: 375, height: 800 },
    hasTouch: true,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  await page.route("**/api/title/*", (r) =>
    r.fulfill({ json: { title: "テスト" } }),
  );
  page.setDefaultTimeout(10000);
  await page.goto("http://localhost:3000");
  const target = answer(today());
  async function pick(a) {
    await page.locator("form input").fill(a.title);
    await page.getByRole("button", { name: a.title, exact: true }).tap();
  }
  await pick(catalog.find((a) => a !== target));
  await page.getByText("Intentos 1/6").waitFor();
  await page.reload();
  await page.locator("form input:enabled, article.finish").first().waitFor();
  await page.getByText("Intentos 1/6").waitFor();
  await pick(target);
  await page.getByText("Compartir").click();
  const download = page.waitForEvent("download");
  await page.getByText("Guardar imagen").click();
  assert.equal((await download).suggestedFilename(), "AniDle.png");
  const text = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(text.includes("2/6") && !text.includes(target.title));
  await page.reload();
  await page.locator("form input:enabled, article.finish").first().waitFor();
  await page.getByText("AniDex", { exact: true }).click();
  await page.locator("dialog h2").last().waitFor();
  assert.ok((await page.locator("dialog").innerText()).includes(target.title));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() =>
    Promise.all(
      document.getAnimations().map((a) => a.finished.catch(() => {})),
    ),
  );
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.keyboard.press("Escape");
  await page.getByText("∞ Infinito").click();
  const id = await page.evaluate(() => JSON.parse(localStorage.practice).id);
  await pick(catalog.find((a) => a.id === id));
  await page.getByText("Otra partida", { exact: false }).click();
  await page.reload();
  await page.locator("form input:enabled, article.finish").first().waitFor();
  await page.getByText("Intentos 0/6").waitFor();
  await page.getByTitle("Logros").click();
  await page.locator("dialog .badge").first().waitFor();
  await page.keyboard.press("Escape");
  await page.getByTitle("AniDex").click();
  await page.locator(".entry button").first().click();
  await page.locator(".tools button").click();
  assert.equal(await page.locator(".entry").count(), 1);
  await page.keyboard.press("Escape");
  await page.getByText("Diario", { exact: true }).click();
  await page.getByText("Compartir").waitFor();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("form input:enabled, article.finish").first().waitFor();
  await page.getByText("EN", { exact: true }).click();
  for (const a of catalog.filter((a) => a !== target).slice(0, 6))
    await pick(a);
  await page.getByText("The answer was").waitFor();
  console.log(
    "Mobile win, reload, spoiler-free share, AniDex and English loss passed",
  );
  const before = await page.evaluate(() => localStorage.anidle);
  await page.getByRole("button", { name: "Duel", exact: true }).click();
  for (let i = 0; i < 5; i++) {
    await page.locator(".versus button").first().click();
    await page.locator(".rightPick").waitFor();
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (i < 4) await page.getByRole("button", { name: "Next round" }).click();
  }
  await page.getByText("Final score").waitFor();
  await page.getByRole("button", { name: "Play again" }).click();
  await page.getByText("Round 1/5").waitFor();
  assert.equal(await page.evaluate(() => localStorage.anidle), before);
  await page.goto("http://localhost:3000/docs/");
  await page.locator(".swagger-ui .opblock").first().waitFor();
  assert.equal(await page.locator(".swagger-ui .opblock").count(), 3);
} finally {
  await browser.close();
}
