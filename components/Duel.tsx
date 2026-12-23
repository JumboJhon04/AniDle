import { useState } from "react";
import { Trophy, RotateCcw, ArrowRight } from "lucide-react";
import { deal } from "../duel.ts";
import { chime } from "../rewards.tsx";
export function Duel({ en }: { en: boolean }) {
  const t = (es: string, english: string) => (en ? english : es);
  const [pairs, setPairs] = useState(deal);
  const [round, next] = useState(0);
  const [picks, save] = useState<number[]>([]);
  const [best, record] = useState(() => Number(localStorage.duelBest || 0));
  const pair = pairs[round];
  const revealed = picks.length > round;
  const final = picks.length === pairs.length;
  const earlier = (i: number) => (pairs[i][0].year < pairs[i][1].year ? 0 : 1);
  const score = picks.filter((v, i) => earlier(i) === v).length;
  function choose(i: number) {
    if (revealed) return;
    const correct = i === earlier(round);
    save([...picks, i]);
    if (round === pairs.length - 1 && score + Number(correct) > best) {
      const total = score + Number(correct);
      record(total);
      localStorage.duelBest = String(total);
    }
    chime(correct);
  }
  return (
    <section className="duel">
      <div className="duelMeta">
        <b>
          {t("Ronda", "Round")} {round + 1}/5
        </b>
        <div>
          {pairs.map((_, i) => (
            <span key={i}>
              {picks[i] === undefined
                ? "○"
                : picks[i] === earlier(i)
                  ? "✓"
                  : "×"}
            </span>
          ))}
        </div>
        <span>
          <Trophy />
          {t("Récord", "Best")} {best}/5
        </span>
      </div>
      <div className="versus">
        {pair.map((a, i) => (
          <button
            key={a.id}
            disabled={revealed}
            className={
              revealed ? (i === earlier(round) ? "rightPick" : "wrongPick") : ""
            }
            onClick={() => choose(i)}
          >
            <strong>{a.title}</strong>
            <span>{revealed ? a.year : t("Elegir", "Select")}</span>
          </button>
        ))}
      </div>
      <div className="feedback" aria-live="polite">
        {revealed ? (
          <>
            <h2>
              {picks[round] === earlier(round)
                ? t("¡Correcto!", "Correct!")
                : t("Se estrenó antes", "Earlier release")}{" "}
              · {pair[earlier(round)].title}
            </h2>
            <p>{en ? pair[earlier(round)].en : pair[earlier(round)].es}</p>
            {final ? (
              <>
                <b>
                  {t("Puntuación final", "Final score")} · {score}/5
                </b>
                <button
                  className="primary"
                  onClick={() => {
                    setPairs(deal());
                    next(0);
                    save([]);
                  }}
                >
                  <RotateCcw />
                  {t("Jugar de nuevo", "Play again")}
                </button>
              </>
            ) : (
              <button className="primary" onClick={() => next(round + 1)}>
                {t("Siguiente ronda", "Next round")}
                <ArrowRight />
              </button>
            )}
          </>
        ) : (
          t(
            "Elige la serie que debutó antes. Cada acierto vale un punto.",
            "Choose the show that premiered first. Each hit earns one point.",
          )
        )}
      </div>
    </section>
  );
}
