import { useState, useEffect } from "react";
import type { Anime } from "../game.ts";
export const esWords: Record<string, string> = {
  Action: "Acción",
  Music: "Música",
  Horror: "Terror",
  Adventure: "Aventura",
  Fantasy: "Fantasía",
  Sports: "Deporte",
  Comedy: "Comedia",
  Mystery: "Misterio",
  Thriller: "Suspenso",
  Spring: "Primavera",
  Winter: "Invierno",
  Fall: "Otoño",
  Summer: "Verano",
};
export function Card({
  a,
  en,
  lookup = true,
}: {
  a: Anime;
  en: boolean;
  lookup?: boolean;
}) {
  const [jp, set] = useState("");
  useEffect(() => {
    if (!lookup) return;
    fetch("/api/title/" + a.id)
      .then((r) => r.json())
      .then((x) => set(x.title))
      .catch(() => {});
  }, []);
  return (
    <article>
      <h2>{a.title}</h2>
      <small>
        {jp && jp + " · "} {a.year} · {a.studio} · {a.episodes} ep.
      </small>
      <p>
        {a.genres
          .split(" ")
          .map((g) => (en ? g : esWords[g] || g))
          .join(" / ")}{" "}
        · {en ? a.season : esWords[a.season]}
      </p>
      <b>{en ? "Did you know?" : "¿Sabías que…?"}</b> {en ? a.en : a.es}
    </article>
  );
}
