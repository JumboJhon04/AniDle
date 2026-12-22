import { useState, useEffect } from "react";
export function Countdown({ en }: { en: boolean }) {
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = 86400 - (Math.floor(now / 1000) % 86400);
  return (
    <div className="timer">
      {en ? "Next daily" : "Próximo desafío"} ·{" "}
      <time>
        {[
          Math.floor(seconds / 3600),
          Math.floor(seconds / 60) % 60,
          seconds % 60,
        ]
          .map((x) => String(x).padStart(2, "0"))
          .join(":")}
      </time>
    </div>
  );
}
export function chime(won: boolean) {
  if (localStorage.sound !== "on" || !window.AudioContext) return;
  const audio = new AudioContext();
  const gain = audio.createGain();
  gain.connect(audio.destination);
  gain.gain.setValueAtTime(0.045, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.55);
  const osc = audio.createOscillator();
  osc.connect(gain);
  osc.frequency.value = won ? 523 : 330;
  osc.frequency.setValueAtTime(won ? 784 : 294, audio.currentTime + 0.14);
  osc.start();
  osc.stop(audio.currentTime + 0.56);
  osc.onended = () => void audio.close();
}
export function downloadGrid(result: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#091410";
  ctx.fillRect(0, 0, 720, 800);
  ctx.fillStyle = "#66e69d";
  ctx.font = "bold 42px sans-serif";
  ctx.textAlign = "center";
  const [title, ...rows] = result.split("\n");
  ctx.fillText(title, 360, 95);
  rows.forEach((row, y) =>
    Array.from(row).forEach((mark, x) => {
      ctx.fillStyle =
        mark === "🟩" ? "#42c784" : mark === "🟧" ? "#ffa148" : "#475850";
      ctx.beginPath();
      ctx.roundRect(128 + 95 * x, 144 + 95 * y, 83, 83, 14);
      ctx.fill();
    }),
  );
  const a = document.createElement("a");
  a.href = canvas.toDataURL();
  a.download = "AniDle.png";
  a.click();
}
