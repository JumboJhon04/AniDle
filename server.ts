import express from "express";
import { Readable } from "node:stream";
import { createApi } from "./api/routes.ts";
const api = createApi();
export const app = express();
app.disable("x-powered-by");
app.use("/api", async (req, res) => {
  const body = ["GET", "HEAD"].includes(req.method)
    ? undefined
    : (Readable.toWeb(req) as ReadableStream<Uint8Array>);
  const init: RequestInit & { duplex: string } = {
    method: req.method,
    headers: new Headers({ "content-type": req.get("content-type") || "" }),
    body,
    duplex: "half",
  };
  const result = await api(
    new Request("http://localhost" + req.originalUrl, init),
  );
  res
    .status(result.status)
    .set(Object.fromEntries(result.headers))
    .send(await result.text());
});
app.use("/server", (_req, res) => res.sendStatus(404));
app.use(express.static("dist"));
if (import.meta.main)
  app.listen(
    Number(
      process.env.PORT ||
        (process.argv.includes("--port")
          ? process.argv[process.argv.indexOf("--port") + 1]
          : 3000),
    ),
    "0.0.0.0",
    () => console.log("AniDle ready"),
  );
