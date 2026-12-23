import { Duel } from "./components/Duel.tsx";
import { Swords } from "lucide-react";
import { Card } from "./components/Card.tsx";
import { AniDex } from "./components/AniDex.tsx";
import { GuessBoard } from "./components/GuessBoard.tsx";
import { matches } from "./search.ts";
import { Countdown, chime, downloadGrid } from "./rewards.tsx";
import type { Board } from "./daily.ts";
import { nextRound, attempt, type Practice } from "./practice.ts";
import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import {
  BookOpen,
  ChartNoAxesColumn,
  CircleHelp,
  X,
  Search,
  ArrowRight,
  Flame,
  Share2,
  Lock,
  Gamepad2,
  Trophy,
} from "lucide-react";
import {
  catalog,
  today,
  compare,
  stats,
  type History,
  type Anime,
} from "./game.ts";
import "@fontsource-variable/outfit";
import "./style.css";
function App() {
  const [duel, setDuel] = useState(false);
  const [en, lang] = useState(localStorage.lang === "en"),
    t = (s: string, e: string) => (en ? e : s);
  const [day, date] = useState(today),
    [h, save] = useState<History>(() =>
      JSON.parse(localStorage.anidle || "{}"),
    );
  const [q, query] = useState(""),
    [open, show] = useState(false),
    [index, select] = useState(0),
    [panel, set] = useState(0),
    [copy, msg] = useState("");
  useEffect(() => {
    const timer = setInterval(() => {
      if (today() !== day) {
        date(today());
        query("");
        msg("");
        show(false);
        select(0);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [day]);
  useEffect(() => {
    document.documentElement.lang = t("es", "en");
    localStorage.lang = t("es", "en");
  }, [en]);
  const [free, mode] = useState(localStorage.mode === "free");
  const [practice, update] = useState<Practice>(() =>
    localStorage.practice ? JSON.parse(localStorage.practice) : nextRound(),
  );
  useEffect(() => {
    localStorage.practice = JSON.stringify(practice);
  }, [practice]);
  function switchMode(value: boolean) {
    setDuel(false);
    mode(value);
    localStorage.mode = value ? "free" : "daily";
    query("");
    select(0);
    show(false);
    msg("");
  }
  const [board, setBoard] = useState<Board>();
  const [pending, busy] = useState(false);
  const [error, fail] = useState(false);
  const [sound, toggle] = useState(localStorage.sound === "on");
  const [rewards, award] = useState<Record<number, number>>(() =>
    JSON.parse(localStorage.rewards || "{}"),
  );
  async function request(ids: number[], legacy?: History) {
    busy(true);
    fail(false);
    try {
      const r = await fetch("/api/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ day, ids, legacy }),
        signal: AbortSignal.timeout(8000),
      });
      if (!r.ok) throw Error();
      const data = await r.json();
      if (day !== today()) return;
      setBoard(data);
      const earned = { ...rewards, ...data.rewards };
      if (data.won) earned[day] = data.solution;
      localStorage.rewards = JSON.stringify(earned);
      award(earned);
      return data as Board;
    } catch {
      fail(true);
    } finally {
      busy(false);
    }
  }
  useEffect(() => {
    void request(h[day] || [], localStorage.rewards ? undefined : h);
  }, [day]);
  const target = catalog.find(
    (a) => a.id === (free ? practice.id : board?.solution),
  );
  const guesses = (free ? practice.guesses : h[day] || []).map((id) =>
    catalog.find((a) => a.id === id)!,
  );
  const won = !!target && guesses.includes(target);
  const done = !!target && (won || guesses.length === 6);
  const clues = (a: Anime) =>
    free
      ? compare(a, target!)
      : board?.day === day
        ? (board.clues[guesses.indexOf(a)] ?? [])
        : [];
  const { wins, played, streak } = stats(h, day, rewards);
  const collection = catalog.filter(
    (a) =>
      practice.unlocked.includes(a.id) || wins.some((d) => rewards[d] === a.id),
  );
  const choices = catalog
    .filter((a) => !guesses.includes(a) && matches(a, q))
    .sort((a, b) => a.title.localeCompare(b.title));
  async function guess(a?: Anime) {
    if (!a || (!free && pending) || done || day !== today()) return;
    if (free) {
      update(attempt(practice, a.id));
      chime(a === target);
    } else {
      const next = { ...h, [day]: [...(h[day] || []), a.id] };
      const data = await request(next[day]);
      if (!data) return;
      chime(data.won);
      localStorage.anidle = JSON.stringify(next);
      save(next);
    }
    query("");
    show(false);
    select(0);
  }
  const label = free
      ? t("Modo infinito", "Infinite mode")
      : t("Desafío diario", "Daily challenge"),
    number = free ? practice.round : day - 19000;
  const result =
    (free ? "AniDle ∞ #" : "AniDle #") +
    number +
    " " +
    (won ? guesses.length : "X") +
    "/6\n" +
    guesses
      .map((a) =>
        clues(a)
          .map((c) => c.mark)
          .join(""),
      )
      .join("\n");
  const winDays = new Set(wins);
  const badges: [string, string, boolean][] = [
    [
      t("Primer episodio", "First episode"),
      t("Descubre una serie", "Discover one series"),
      collection.length > 0,
    ],
    [
      t("Ojo clínico", "Sharp eye"),
      t("Acierta el desafío diario a la primera", "Solve a daily in one guess"),
      wins.some((d) => h[d].length === 1),
    ],
    [
      t("Al límite", "Close call"),
      t(
        "Gana el desafío diario al sexto intento",
        "Solve a daily in six guesses",
      ),
      wins.some((d) => h[d].length === 6),
    ],
    [
      t("En racha", "On fire"),
      t("Gana tres días seguidos", "Win three days in a row"),
      wins.some((d) => winDays.has(d - 1) && winDays.has(d - 2)),
    ],
    [
      t("Maratón", "Marathon"),
      t(
        "Descubre cinco series en infinito",
        "Find five titles in infinite mode",
      ),
      practice.unlocked.length >= 5,
    ],
    [
      t("Coleccionista", "Collector"),
      t("Consigue diez fichas", "Collect ten entries"),
      collection.length >= 10,
    ],
  ];
  const earned = badges.filter((b) => b[2]).length;
  const titles = [
    "",
    "AniDex",
    t("Estadísticas", "Stats"),
    t("Cómo jugar", "How to play"),
    t("Logros", "Achievements"),
  ];
  const rules = (
    <div className="rules">
      🟩 {t("Exacto", "Exact")} 🟧 {t("Parcial", "Partial")} ⬛{" "}
      {t("Distinto", "Different")} ↑ ↓ {t("Mayor o menor", "Higher or lower")}
    </div>
  );
  return (
    <>
      <header>
        <nav>
          <strong>
            <i>ア</i>Ani<span>Dle</span>
          </strong>
          {[BookOpen, ChartNoAxesColumn, CircleHelp, Trophy].map((Icon, i) => (
            <button key={i} title={titles[i + 1]} onClick={() => set(i + 1)}>
              <Icon />
              {!i && "AniDex"}
            </button>
          ))}
          <button onClick={() => lang(!en)}>{en ? "ES" : "EN"}</button>
        </nav>
      </header>
      <main>
        <section className="hero">
          {duel ? (
            <>
              <small className="pill">
                {t("Duelo de estrenos", "Premiere duel")}
              </small>
              <h1>
                {t("¿Cuál se estrenó", "Which came")}{" "}
                <em>{t("primero?", "first?")}</em>
              </h1>
              {t("Dos series. Cinco rondas.", "Two shows. Five rounds.")}
            </>
          ) : (
            <>
              <small>
                <span className="pill">{label}</span> #{number}
              </small>
              <h1>
                {t("Adivina el", "Guess the")} <em>anime</em>
              </h1>
              {free
                ? t(
                    "Juega sin cambiar tu racha diaria.",
                    "Play without affecting your daily streak.",
                  )
                : t(
                    "Un anime por día. Seis intentos.",
                    "One anime per day. Six attempts.",
                  )}
            </>
          )}
        </section>
        <div className="modes">
          <button
            aria-pressed={!duel && !free}
            onClick={() => switchMode(false)}
          >
            {t("Diario", "Daily")}
          </button>
          <button aria-pressed={!duel && free} onClick={() => switchMode(true)}>
            ∞ {t("Infinito", "Infinite")}
          </button>
          <button
            aria-pressed={duel}
            onClick={() => {
              setDuel(true);
              show(false);
            }}
          >
            <Swords />
            {t("Duelo", "Duel")}
          </button>
        </div>
        <div hidden={!duel}>
          <Duel en={en} />
        </div>
        <div hidden={duel}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2 items-center">
              <Gamepad2 />
              {t("Intentos", "Attempts")} {guesses.length}/6{" "}
              {Array.from({ length: 6 }, (_, i) => (
                <u key={i} className={i < guesses.length ? "used" : ""} />
              ))}
            </div>
            <div className="flex gap-1">
              <Flame color="#ffa245" />
              {streak} {streak === 1 ? t("día", "day") : t("días", "days")}
            </div>
          </div>
          <div className="extras">
            {!free && <Countdown en={en} />}
            <button
              aria-pressed={sound}
              onClick={() => {
                localStorage.sound = sound ? "off" : "on";
                toggle(!sound);
              }}
            >
              {t("Sonido", "Sound")} · {sound ? t("Sí", "On") : t("No", "Off")}
            </button>
          </div>
          {!free && error && (
            <button role="alert" onClick={() => request(h[day] || [], h)}>
              {t("Sin conexión. Reintentar", "Connection failed. Retry")}
            </button>
          )}
          {!guesses.length && (
            <button className="tip" onClick={() => set(3)}>
              {t(
                "Elige una serie y sigue las flechas para ajustar el año y los episodios. Ver guía →",
                "Choose a show and follow the arrows for year and episodes. See guide →",
              )}
            </button>
          )}
          {done && target ? (
            <article className={won ? "finish victory" : "finish"}>
              <div className="medal">
                {won ? <Trophy /> : <Flame />}
                {guesses.length}/6
              </div>
              <small>
                {won
                  ? t("¡Acertaste! · AniDex", "Solved! · AniDex")
                  : t("La respuesta era", "The answer was")}
              </small>
              {won ? (
                <Card key={target.id} a={target} en={en} />
              ) : (
                <h2>{target.title}</h2>
              )}
              <button
                className="primary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(result);
                    msg(t("¡Copiado!", "Copied!"));
                  } catch {
                    msg(result);
                  }
                }}
              >
                <Share2 />
                {t("Compartir", "Share")}
              </button>
              <button onClick={() => downloadGrid(result)}>
                {t("Guardar imagen", "Save image")} ↓
              </button>
              <pre>{copy}</pre>
              <button className="challenge" onClick={() => setDuel(true)}>
                <Swords />
                {t("Prueba el duelo de estrenos", "Try the premiere duel")}
              </button>
              <button onClick={() => set(4)}>
                <Trophy />
                {titles[4]} · {earned}/{badges.length}
              </button>
              {free && (
                <button
                  className="primary"
                  onClick={() => {
                    update(nextRound(practice));
                    msg("");
                  }}
                >
                  {t("Otra partida", "Next round")} →
                </button>
              )}
            </article>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (open) guess(choices[index]);
                else show(true);
              }}
            >
              <Search />
              <input
                disabled={!free && (pending || board?.day !== day)}
                placeholder={t("Busca un anime…", "Search for an anime…")}
                value={q}
                onChange={(e) => {
                  query(e.target.value);
                  show(true);
                  select(0);
                }}
                onFocus={() => show(true)}
                onClick={() => show(true)}
                onBlur={(e) => {
                  if (!e.relatedTarget?.closest("aside")) show(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") show(false);
                  if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                    e.preventDefault();
                    show(true);
                    const n = Math.max(
                      0,
                      Math.min(
                        choices.length - 1,
                        index + (e.key === "ArrowDown" ? 1 : -1),
                      ),
                    );
                    select(n);
                    document
                      .getElementById("choice" + n)
                      ?.scrollIntoView({ block: "nearest" });
                  }
                }}
              />
              <button
                className="primary"
                onMouseDown={(e) => e.preventDefault()}
              >
                {t("Probar", "Guess")}
                <ArrowRight />
              </button>
              {open && (
                <aside>
                  {choices.map((a, i) => (
                    <button
                      type="button"
                      id={"choice" + i}
                      key={a.id}
                      className={index === i ? "active" : ""}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => guess(a)}
                    >
                      {a.title}
                    </button>
                  ))}
                  {!choices.length && t("Sin coincidencias", "No matches")}
                </aside>
              )}
            </form>
          )}
          <GuessBoard guesses={guesses} clues={clues} en={en} done={done} />
          {rules}
        </div>
      </main>
      {panel > 0 && (
        <dialog
          ref={(e) => {
            if (e && !e.open) e.showModal();
          }}
          onCancel={() => set(0)}
        >
          <button
            className="float-right"
            aria-label={t("Cerrar", "Close")}
            onClick={() => set(0)}
          >
            <X />
          </button>
          <h2>{titles[panel]}</h2>
          {panel === 4 ? (
            <>
              <p>
                {earned} / {badges.length}
              </p>
              {badges.map(([name, hint, active]) => (
                <article key={name} className="badge">
                  {active ? <Trophy color="#ffc167" /> : <Lock />}
                  <div>
                    <b>{name}</b>
                    <div>{hint}</div>
                  </div>
                </article>
              ))}
            </>
          ) : panel === 1 ? (
            <AniDex collection={collection} en={en} />
          ) : panel === 2 ? (
            <p>
              {t("Partidas", "Played")} {played} · {t("Victorias", "Wins")}{" "}
              {wins.length} · {t("Racha", "Streak")} {streak}
            </p>
          ) : (
            <>
              <p>
                {t(
                  "Elige un anime. Las pistas comparan su primera temporada con la serie oculta. Las flechas indican hacia dónde ajustar tu próximo intento. El naranja señala algún género en común.",
                  "Pick a series. Each guess compares its first series or season with the answer. Arrows point toward the target. Orange means a shared genre.",
                )}
              </p>
              {rules}
              <p>
                {t(
                  "Acierta en seis intentos para descubrir una curiosidad. Nuevo desafío a las 00:00 UTC.",
                  "Solve in six tries to earn trivia. New challenge at 00:00 UTC.",
                )}
              </p>
            </>
          )}
        </dialog>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
