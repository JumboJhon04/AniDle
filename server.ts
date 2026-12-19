import express from "express";
import { catalog } from "./game.ts";
const app = express();
app.use(express.static("dist"));
const cache = new Map<number, string>();
app.get("/api/title/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!catalog.some((a) => a.id === id)) return res.sendStatus(404);
  try {
    if (!cache.has(id)) {
      const response = await fetch("https://api.jikan.moe/v4/anime/" + id, {
        signal: AbortSignal.timeout(4000),
      });
      const title = (await response.json()).data.title_japanese;
      if (typeof title !== "string") throw Error();
      cache.set(id, title);
    }
    res.json({ title: cache.get(id) });
  } catch {
    res.sendStatus(503);
  }
});
app.listen(3000, "0.0.0.0", () => console.log("AniDle http://localhost:3000"));
