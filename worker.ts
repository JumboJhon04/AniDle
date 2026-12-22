import { createApi } from "./api/routes.ts";
const api = createApi();
declare const files: Record<string, [string, string]>;
export default {
  async fetch(req: Request) {
    const path = new URL(req.url).pathname;
    if (path.startsWith("/api/")) return api(req);
    const key =
      path === "/docs" || path === "/docs/"
        ? "/docs/index.html"
        : path === "/"
          ? "/index.html"
          : path;
    const file = Object.hasOwn(files, key) ? files[key] : null;
    if (!file) return new Response(null, { status: 404 });
    const [type, data] = file;
    return new Response(
      Uint8Array.from(atob(data), (c) => c.charCodeAt(0)),
      { headers: { "Content-Type": type } },
    );
  },
};
