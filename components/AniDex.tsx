import { Card } from "./Card.tsx";
import { catalog, type Anime } from "../game.ts";
import { matches } from "../search.ts";
import { useState } from "react";
import { Lock } from "lucide-react";
export function AniDex({
  collection,
  en,
}: {
  collection: Anime[];
  en: boolean;
}) {
  const t = (s: string, e: string) => (en ? e : s);
  const [filter, find] = useState("");
  const [favorites, favorite] = useState<number[]>(() =>
    JSON.parse(localStorage.favorites || "[]"),
  );
  const [stars, onlyStars] = useState(false);
  const entries = collection
    .filter((a) => (!stars || favorites.includes(a.id)) && matches(a, filter))
    .sort((a, b) => a.title.localeCompare(b.title));
  return (
    <>
      <p>
        {collection.length} / {catalog.length}
      </p>
      <progress value={collection.length} max={catalog.length} />
      {collection.length > 0 && (
        <>
          <div className="tools">
            <input
              placeholder={t("Buscar en AniDex", "Search AniDex")}
              value={filter}
              onChange={(e) => find(e.target.value)}
            />
            <button aria-pressed={stars} onClick={() => onlyStars(!stars)}>
              ★ {t("Favoritos", "Favorites")}
            </button>
          </div>
          {!entries.length && <p>{t("Sin coincidencias", "No matches")}</p>}
          {entries.map((a) => (
            <div key={a.id} className="entry">
              <button
                aria-label={t("Favorito", "Favorite") + " " + a.title}
                aria-pressed={favorites.includes(a.id)}
                onClick={() => {
                  const ids = favorites.includes(a.id)
                    ? favorites.filter((id) => id !== a.id)
                    : [...favorites, a.id];
                  localStorage.favorites = JSON.stringify(ids);
                  favorite(ids);
                }}
              >
                {favorites.includes(a.id) ? "★" : "☆"}
              </button>
              <Card a={a} en={en} lookup={false} />
            </div>
          ))}
        </>
      )}
      {!collection.length && (
        <p>
          <Lock />
          {t(
            "Acierta para desbloquear tu primera ficha.",
            "Solve a challenge to unlock your first entry.",
          )}
        </p>
      )}
    </>
  );
}
