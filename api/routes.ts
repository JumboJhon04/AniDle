import { failure, scoreRequest, titleRequest } from "./controllers.ts";
import { titleService } from "./titles.ts";
import { today, catalog } from "../game.ts";
export function createApi(load?: typeof fetch) {
  const lookup = titleService(load);
  return async (req: Request) => {
    const path = new URL(req.url).pathname;
    if (path === "/api/play" && req.method === "POST") return scoreRequest(req);
    if (req.method === "GET") {
      if (path === "/api/daily")
        return Response.json(
          { day: today(), titles: catalog.length },
          { headers: { "Cache-Control": "no-store" } },
        );
      const match = path.match(/^\/api\/title\/(\d+)$/);
      if (match) return titleRequest(Number(match[1]), lookup);
    }
    return failure(404, "Unknown endpoint");
  };
}
