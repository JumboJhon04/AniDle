import { play } from "../daily.ts";
export function failure(status: number, error: string) {
  return Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
export async function scoreRequest(req: Request) {
  if (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return failure(415, "Expected JSON");
  const limit = 128 * 1024;
  if (Number(req.headers.get("content-length")) > limit)
    return failure(413, "Body too large");
  const reader = req.body?.getReader();
  if (!reader) return failure(400, "Missing guesses");
  const decoder = new TextDecoder();
  let raw = "",
    size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        void reader.cancel();
        return failure(413, "Body too large");
      }
      raw += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(raw + decoder.decode());
    const result = play(data);
    if (result)
      return Response.json(result, {
        headers: { "Cache-Control": "no-store" },
      });
    return failure(400, "Invalid guesses or stale UTC day");
  } catch {
    return failure(400, "Invalid request body");
  }
}
export async function titleRequest(
  id: number,
  lookup: (id: number) => Promise<string | null>,
) {
  try {
    const title = await lookup(id);
    return title ? Response.json({ title }) : failure(404, "Unknown series");
  } catch {
    return failure(503, "Japanese title unavailable");
  }
}
