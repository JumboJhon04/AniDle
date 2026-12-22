import type { Anime, compare } from "../game.ts";
import { esWords } from "./Card.tsx";
export function GuessBoard({
  guesses,
  clues,
  en,
  done,
}: {
  guesses: Anime[];
  clues: (a: Anime) => ReturnType<typeof compare>;
  en: boolean;
  done: boolean;
}) {
  const t = (s: string, e: string) => (en ? e : s);
  return (
    <div className="board">
      <div className="row labels">
        {[
          "Anime",
          t("Año", "Year"),
          t("Géneros", "Genres"),
          t("Estudio", "Studio"),
          t("Episodios", "Episodes"),
          t("Temporada", "Season"),
        ].map((s) => (
          <div key={s}>{s}</div>
        ))}
      </div>
      {[...guesses].reverse().map((a) => (
        <div className="row reveal" key={a.id}>
          <div>{a.title}</div>
          {clues(a).map(({ value, mark, arrow }, i) => (
            <div
              className={
                mark === "🟩" ? "green" : mark === "🟧" ? "partial" : "miss"
              }
              key={i}
            >
              {!en && i !== 2
                ? String(value)
                    .split(" ")
                    .map((w) => esWords[w] || w)
                    .join(" · ")
                : value}{" "}
              {arrow || (mark === "🟩" ? "✓" : mark === "🟧" ? "≈" : "")}
            </div>
          ))}
        </div>
      ))}
      {!done &&
        Array.from({ length: 6 - guesses.length }, (_, i) => (
          <div key={i} className="row empty">
            <div>#{guesses.length + i + 1}</div>
            {[1, 2, 3, 4, 5].map((j) => (
              <div key={j}>·</div>
            ))}
          </div>
        ))}
    </div>
  );
}
