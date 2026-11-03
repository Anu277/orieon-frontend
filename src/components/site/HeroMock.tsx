import { useEffect, useMemo, useState } from "react";
import { Minus, Square, X, Search, Play, Pause } from "lucide-react";

type Line = { t: string; src: string; tr: string };

const LINES: Line[] = [
  { t: "00:04", src: "Alors, on commence par le début.", tr: "So, we start from the beginning." },
  { t: "00:09", src: "Le modèle tourne sur ta machine.", tr: "The model runs on your machine." },
  { t: "00:14", src: "Aucune donnée ne quitte l'appareil.", tr: "No data leaves the device." },
  { t: "00:19", src: "Tu peux couper le réseau.", tr: "You can cut the network." },
  { t: "00:24", src: "Ça continue de fonctionner.", tr: "It keeps working." },
];

const TABS = ["Transcript", "Translate", "Search"] as const;

export function HeroMock() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Transcript");
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setActive((i) => (i + 1) % LINES.length), 2200);
    return () => clearInterval(id);
  }, [playing]);

  const progress = useMemo(() => ((active + 1) / LINES.length) * 100, [active]);
  const translated = tab === "Translate";

  return (
    <div className="glass relative w-full overflow-hidden rounded-lg shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] animate-float-slow">
      {/* windows title bar */}
      <div className="flex items-stretch justify-between border-b border-border bg-surface/70">
        <div className="flex items-center gap-3 px-4">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-primary" />
          <span className="text-[12px] text-muted-foreground">
            Orieon · interview_paris.mkv
          </span>
        </div>
        <div className="flex items-stretch">
          <button className="grid w-11 place-items-center text-muted-foreground transition-colors hover:bg-foreground/10">
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button className="grid w-11 place-items-center text-muted-foreground transition-colors hover:bg-foreground/10">
            <Square className="h-3 w-3" />
          </button>
          <button className="grid w-11 place-items-center text-muted-foreground transition-colors hover:bg-destructive hover:text-foreground">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* menu strip */}
      <div className="flex items-center justify-between border-b border-border px-4 py-1.5">
        <div className="flex gap-4 text-[11px] text-muted-foreground">
          {["File", "Playback", "Subtitles", "AI", "Help"].map((m) => (
            <span key={m} className="cursor-default transition-colors hover:text-foreground">
              {m}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping-slow" />
          offline
        </span>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
        {/* video pane */}
        <div className="relative aspect-video border-b border-border bg-black/70 lg:border-b-0 lg:border-r">
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_60%)]" />
          <div className="absolute inset-x-0 bottom-16 px-6 text-center">
            <p key={`${active}-${tab}`} className="animate-fade-up text-lg font-medium sm:text-2xl">
              {translated ? LINES[active]!.tr : LINES[active]!.src}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {translated ? "French → English" : "Source · French"}
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 px-4 pb-4">
            <div className="h-[3px] w-full bg-border">
              <div
                className="h-full bg-primary transition-all duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
              <button
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause" : "Play"}
                className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-70"
              >
                {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {playing ? "Pause" : "Play"}
              </button>
              <span>{LINES[active]!.t} / 00:28</span>
            </div>
          </div>
        </div>

        {/* side panel */}
        <div className="flex flex-col">
          <div className="flex border-b border-border">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative flex-1 px-4 py-3 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
                {tab === t && (
                  <span className="absolute inset-x-3 bottom-0 h-px bg-primary animate-fade-in" />
                )}
              </button>
            ))}
          </div>

          {tab === "Translate" && (
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-[11px]">
              <span className="text-muted-foreground">Target language</span>
              <span className="border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                English · default
              </span>
            </div>
          )}

          <div className="max-h-[19rem] flex-1 overflow-hidden p-4">
            {tab === "Search" ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 border border-border px-3 py-2.5 text-[13px] text-muted-foreground">
                  <Search className="h-3.5 w-3.5 text-primary" />
                  <span className="animate-fade-in">Where does he mention the network?</span>
                </div>
                {[
                  { t: "00:19", s: "You can cut the network." },
                  { t: "00:24", s: "It keeps working." },
                ].map((r, i) => (
                  <div
                    key={r.t}
                    style={{ animationDelay: `${i * 120}ms` }}
                    className="animate-fade-up flex gap-3 border-l-2 border-primary bg-primary/10 px-3 py-2.5 text-[13px]"
                  >
                    <span className="font-mono text-[10px] text-primary">◉{r.t}</span>
                    <span>{r.s}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-1">
                {LINES.map((l, i) => (
                  <button
                    key={l.t}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => {
                      setActive(i);
                      setPlaying(false);
                    }}
                    className={`flex w-full gap-3 border-l-2 px-3 py-2.5 text-left text-[13px] leading-relaxed transition-all ${
                      i === active
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-transparent text-muted-foreground hover:border-border hover:bg-surface/60"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-primary/80">{l.t}</span>
                    <span>{translated ? l.tr : l.src}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* status bar */}
          <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            <span>Local model · whisper</span>
            <span className="text-primary">Local GPU processing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
