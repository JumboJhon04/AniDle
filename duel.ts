import { catalog, type Anime } from "./game.ts";
export function deal() {
  const pool = [...catalog];
  const pairs: [Anime, Anime][] = [];
  for (let n = 0; n < 5; n++) {
    const [left] = pool.splice(Math.floor(Math.random() * pool.length), 1);
    const candidates = pool.filter((a) => a.year !== left.year);
    const right = candidates[Math.floor(Math.random() * candidates.length)];
    pool.splice(pool.indexOf(right), 1);
    pairs.push([left, right]);
  }
  return pairs;
}
