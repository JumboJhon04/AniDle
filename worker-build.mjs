import { build } from "esbuild";
import { readFileSync, readdirSync } from "node:fs";
const files = {};
const types = {
  js: "text/javascript",
  json: "application/json",
  css: "text/css",
  woff2: "font/woff2",
  html: "text/html; charset=utf-8",
  svg: "image/svg+xml",
};
for (const name of readdirSync("dist", { recursive: true })) {
  const type = types[name.split(".").pop()];
  if (
    (type || name === "docs/LICENSE" || name === "docs/NOTICE") &&
    !name.startsWith("server/")
  )
    files["/" + name] = [
      type || "text/plain",
      readFileSync("dist/" + name).toString("base64"),
    ];
}
await build({
  entryPoints: ["worker.ts"],
  bundle: true,
  format: "esm",
  outfile: "dist/server/index.js",
  define: { files: JSON.stringify(files) },
});
