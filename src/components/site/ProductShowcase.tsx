import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

const shots = [
  ["Video player", "/screenshots/_videoplayer.webp"],
  ["Transcription", "/screenshots/_transcription.webp"],
  ["Translation", "/screenshots/_translation.webp"],
  ["AI summary", "/screenshots/_summary.webp"],
  ["Orin chat", "/screenshots/_orinchat.webp"],
  ["Settings", "/screenshots/_settings.webp"],
] as const;

export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = (direction: number) => setActive(i => (i + direction + shots.length) % shots.length);
  const offsetFor = (index: number) => {
    let offset = index - active;
    if (offset > shots.length / 2) offset -= shots.length;
    if (offset < -shots.length / 2) offset += shots.length;
    return offset;
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return <section className="border-b border-border">
    <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-12 lg:py-40">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Inside the app</p>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-[18ch] text-4xl font-medium tracking-[-0.04em] sm:text-6xl">The real interface, not a mockup.</h2>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">Playback, transcription, translation, summaries, chat, and settings from the current desktop build.</p>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-14 sm:mt-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="coverflow-stage">
            {shots.map(([label, src], index) => {
              const offset = offsetFor(index);
              return <button key={src} onClick={() => offset === 0 ? undefined : setActive(index)} aria-label={offset === 0 ? `${label}, selected` : `Show ${label}`} className="coverflow-card" data-offset={offset} aria-current={offset === 0}>
                <img src={src} alt={`Orieon ${label} interface`} draggable={false}/>
                <span className="coverflow-shade" />
                <span className="coverflow-caption"><b>0{index + 1}</b>{label}</span>
              </button>;
            })}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3 sm:mt-7 sm:gap-5">
            <button onClick={() => move(-1)} aria-label="Previous screenshot" className="grid h-11 w-14 place-items-center border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary sm:h-12 sm:w-16"><ChevronLeft className="h-5 w-5"/></button>
            <div className="flex items-center gap-2">{shots.map(([, src], index) => <button key={src} onClick={() => setActive(index)} aria-label={`Show screenshot ${index + 1}`} className={`h-1 transition-all duration-300 ${index === active ? "w-8 bg-primary" : "w-3 bg-border hover:bg-muted-foreground"}`}/>)}</div>
            <button onClick={() => move(1)} aria-label="Next screenshot" className="grid h-11 w-14 place-items-center border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary sm:h-12 sm:w-16"><ChevronRight className="h-5 w-5"/></button>
          </div>

          <div className="mx-auto mt-5 h-px max-w-3xl overflow-hidden bg-border"><div key={active} className="h-full bg-primary animate-[showcase-progress_5s_linear_forwards]" style={{ animationPlayState: paused ? "paused" : "running" }}/></div>
        </div>
      </Reveal>
    </div>
  </section>;
}
