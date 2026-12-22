import { catalog } from "./game.ts";
export type Practice = {
  id: number;
  guesses: number[];
  unlocked: number[];
  round: number;
};
export function nextRound(prev?: Practice): Practice {
  const options = catalog.filter((a) => a.id !== prev?.id);
  return {
    id: options[Math.floor(Math.random() * options.length)].id,
    guesses: [],
    unlocked: prev?.unlocked ?? [],
    round: (prev?.round ?? 0) + 1,
  };
}
export function attempt(p: Practice, id: number) {
  return {
    ...p,
    guesses: [...p.guesses, id],
    unlocked: id === p.id ? [...new Set([...p.unlocked, id])] : p.unlocked,
  };
}
