export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden py-4">
      <div
        className={
          reverse
            ? "flex w-max gap-14 animate-marquee-reverse hover:[animation-play-state:paused]"
            : "flex w-max gap-14 animate-marquee hover:[animation-play-state:paused]"
        }
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="text-3xl font-medium tracking-[-0.03em] text-muted-foreground transition-colors hover:text-primary sm:text-5xl"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
