import { copyFileSync } from "node:fs";
for (const file of [
  "swagger-ui.css",
  "swagger-ui-bundle.js",
  "NOTICE",
  "LICENSE",
]) {
  copyFileSync("node_modules/swagger-ui-dist/" + file, "dist/docs/" + file);
}
