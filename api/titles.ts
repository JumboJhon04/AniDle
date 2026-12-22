import { catalog } from "../game.ts";
export function titleService(load: typeof fetch = fetch) {
  const cache = new Map<number, string>();
  return async (id: number) => {
    if (!catalog.some((a) => a.id === id)) return null;
    const hit = cache.get(id);
    if (hit) return hit;
    const response = await load("https://api.jikan.moe/v4/anime/" + id, {
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw Error("Metadata provider unavailable");
    const title = (await response.json()).data?.title_japanese;
    if (typeof title !== "string" || !title.trim())
      throw Error("Missing title");
    cache.set(id, title);
    return title;
  };
}
