import { chromium } from "playwright-core";
import { answer, today, catalog } from "./game.ts";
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
  page.setDefaultTimeout(3000);
  await page.goto("http://localhost:3000");
  const target = answer(today());
  async function pick(a) {
    await page.locator("input").fill(a.title);
    await page.locator("aside button").first().tap();
  }
  await pick(catalog.find((a) => a !== target));
  await page.reload();
  await page.getByText("Intentos 1/6").waitFor();
  await pick(target);
  await page.getByText("Compartir").click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(text.includes("2/6") && !text.includes(target.title));
  await page.reload();
  await page.getByText("AniDex", { exact: true }).click();
  await page.locator("dialog h2").last().waitFor();
  assert.ok((await page.locator("dialog").innerText()).includes(target.title));
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.keyboard.press("Escape");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByText("EN", { exact: true }).click();
  for (const a of catalog.filter((a) => a !== target).slice(0, 6))
    await pick(a);
  await page.getByText("The answer was").waitFor();
  console.log(
    "Mobile win, reload, spoiler-free share, AniDex and English loss passed",
  );
} finally {
  await browser.close();
}
