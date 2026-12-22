import { catalog, compare, today, type History } from "./game.ts";

// Keep the original rotation for saved games before the first release.
export function answer(day: number) {
  if (day < 20810) return catalog[(day * 17) % (day < 20808 ? 24 : 105)];
  if (day === 20810) return catalog[31];
  const offset = day - 20811;
  return catalog[(offset * 43 + 105) % catalog.length];
}
export function score(day: number, ids: unknown) {
  if (!Array.isArray(ids) || ids.length > 6 || new Set(ids).size !== ids.length)
    return null;
  const target = answer(day);
  const picks = ids.map((id) => catalog.find((a) => a.id === id));
  if (picks.some((a) => !a) || picks.slice(0, -1).includes(target)) return null;
  const won = picks.includes(target);
  return {
    day,
    won,
    solution: won || ids.length === 6 ? target.id : null,
    clues: picks.map((a) => compare(a!, target)),
  };
}
export type Board = NonNullable<ReturnType<typeof score>>;
export function play(data: { day: number; ids: number[]; legacy?: History }) {
  const day = today();
  if (data?.day !== day) return null;
  const board = score(day, data.ids);
  if (!board) return null;
  const rewards: Record<number, number> = {};
  for (const [key, ids] of Object.entries(data.legacy ?? {})) {
    const d = Number(key);
    if (
      Number.isInteger(d) &&
      d >= 19000 &&
      d < day &&
      Array.isArray(ids) &&
      ids.at(-1) === answer(d).id
    )
      rewards[d] = answer(d).id;
  }
  return { ...board, rewards };
}
