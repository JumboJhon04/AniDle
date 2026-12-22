import { additions } from "./additions.ts";
import type { Anime } from "./game.ts";
const aliases = new Map<number, string>([
  [16498, "Shingeki no Kyojin"],
  [38000, "Kimetsu no Yaiba"],
  [31964, "Boku no Hero Academia"],
  [52991, "Sousou no Frieren"],
  [23273, "Shigatsu wa Kimi no Uso"],
  [54492, "Kusuriya no Hitorigoto"],
  [52701, "Dungeon Meshi"],
  [31043, "Boku dake ga Inai Machi"],
  [20583, "Haikyuu"],
  [5114, "Hagane no Renkinjutsushi FMA Brotherhood"],
]);
for (const entry of additions)
  if (entry.alias) aliases.set(entry.id, entry.alias);
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
export function matches(a: Anime, query: string) {
  const key = normalize(query);
  return (
    normalize(a.title).includes(key) ||
    normalize(aliases.get(a.id) ?? "").includes(key)
  );
}
