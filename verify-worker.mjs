import assert from "node:assert/strict";
import worker from "./dist/server/index.js";
const request = (path, options) =>
  worker.fetch(new Request("https://anidle.test" + path, options));
for (const path of [
  "/",
  "/docs",
  "/docs/swagger-ui.css",
  "/docs/swagger-ui-bundle.js",
]) {
  const r = await request(path);
  assert.equal(r.status, 200, path);
  assert.ok((await r.text()).length > 100);
}
const spec = await (await request("/openapi.json")).json();
assert.ok(spec.paths["/api/play"]);
const { day, titles } = await (await request("/api/daily")).json();
assert.equal(titles, 150);
const response = await request("/api/play", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ day, ids: [] }),
});
assert.equal((await response.json()).solution, null);
assert.equal((await request("/server/index.js")).status, 404);
console.log("Worker assets, API contract and daily play passed");
