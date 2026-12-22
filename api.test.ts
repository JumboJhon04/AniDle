import test from "node:test";
import assert from "node:assert/strict";
import SwaggerParser from "@apidevtools/swagger-parser";
import { createApi } from "./api/routes.ts";
import { today } from "./game.ts";
import { app } from "./server.ts";
import { once } from "node:events";
const get = (path: string) => new Request("http://localhost/api/" + path);
const api = createApi();
const post = (body: string, type = "application/json") =>
  api(
    new Request(get("play"), {
      method: "POST",
      headers: { "Content-Type": type },
      body,
    }),
  );
test("OpenAPI document is valid", async () => {
  const spec = await SwaggerParser.validate("public/openapi.json");
  assert.deepEqual(Object.keys(spec.paths ?? {}).sort(), [
    "/api/daily",
    "/api/play",
    "/api/title/{id}",
  ]);
});
test("daily metadata is fresh and does not expose the answer", async () => {
  const res = await api(get("daily"));
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.deepEqual(await res.json(), { day: today(), titles: 150 });
});
test("invalid JSON, stale days, duplicates and oversized bodies are rejected", async () => {
  for (const data of [
    "{",
    "null",
    JSON.stringify({ day: today() - 1, ids: [] }),
    JSON.stringify({ day: today(), ids: [20, 20] }),
  ])
    assert.equal((await post(data)).status, 400);
  assert.equal((await post("{}", "text/plain")).status, 415);
  assert.equal((await post(" ".repeat(131073))).status, 413);
});
test("title lookup only fetches known IDs and caches successful results", async () => {
  let calls = 0;
  const route = createApi(async () => {
    calls++;
    return Response.json({ data: { title_japanese: "テスト" } });
  });
  assert.equal((await route(get("title/0"))).status, 404);
  for (let i = 0; i < 2; i++)
    assert.deepEqual(await (await route(get("title/20"))).json(), {
      title: "テスト",
    });
  assert.equal(calls, 1);
  const offline = createApi(async () => new Response(null, { status: 503 }));
  assert.equal((await offline(get("title/20"))).status, 503);
});
test("Express serves the game contract without exposing Worker sources", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  t.after(() => {
    server.close();
  });
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address === "object");
  const base = "http://127.0.0.1:" + address.port;
  const res = await fetch(base + "/api/play", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ day: today(), ids: [] }),
  });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).solution, null);
  assert.equal((await fetch(base + "/server/index.js")).status, 404);
});
test("migration restores only correct previous guesses", async () => {
  const { answer } = await import("./daily.ts");
  const day = today(),
    id = answer(day - 1).id;
  const response = await post(
    JSON.stringify({
      day,
      ids: [],
      legacy: { [day - 1]: [id], [day - 2]: [-1], [day + 1]: [id] },
    }),
  );
  assert.deepEqual((await response.json()).rewards, { [day - 1]: id });
});
