import { play } from "./daily.ts";
import { catalog } from "./game.ts";
declare const files: Record<string, [string, string]>;
export default {
  async fetch(req: Request) {
    const path = new URL(req.url).pathname;
    if (path === "/api/play" && req.method === "POST") {
      try {
        const raw = await req.text();
        if (raw.length > 131072) return new Response(null, { status: 413 });
        const result = play(JSON.parse(raw));
        if (result)
          return Response.json(result, {
            headers: { "Cache-Control": "no-store" },
          });
      } catch {}
      return new Response(null, { status: 400 });
    }
    if (path.startsWith("/api/title/")) {
      const id = Number(path.slice(11));
      if (catalog.some((a) => a.id === id)) {
        try {
          const r = await fetch("https://api.jikan.moe/v4/anime/" + id, {
            signal: AbortSignal.timeout(4000),
          });
          const data = (await r.json()) as { data: { title_japanese: string } };
          return Response.json({ title: data.data.title_japanese });
        } catch {
          return new Response(null, { status: 503 });
        }
      }
    }
    const file = files[path === "/" ? "/index.html" : path];
    if (!file) return new Response(null, { status: 404 });
    const [type, data] = file;
    return new Response(
      Uint8Array.from(atob(data), (c) => c.charCodeAt(0)),
      { headers: { "Content-Type": type } },
    );
  },
};
