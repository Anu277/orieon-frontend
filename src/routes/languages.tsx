import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import {
  TRANSCRIPTION_LANGUAGES,
  TRANSLATION_TARGETS,
  TRANSCRIPTION_COUNT,
  TRANSLATION_COUNT,
} from "@/lib/product-data";

export const Route = createFileRoute("/languages")({
  head: () => ({
    meta: [
      { title: "Languages · 99 Transcription, 21 Translation Targets" },
      {
        name: "description",
        content:
          "Orieon transcribes 99 spoken languages and translates into 21 targets, with English selected by default. Every model runs locally.",
      },
      { property: "og:title", content: "Orieon languages" },
      {
        property: "og:description",
        content: "99 languages in, 21 translation targets out, all processed on device.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/languages" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/languages" }],
  }),
  component: LanguagesPage,
});

function LanguagesPage() {
  const [q, setQ] = useState("");

  const filterFn = (list: string[]) =>
    list.filter((l) => l.toLowerCase().includes(q.trim().toLowerCase()));

  const transcription = useMemo(() => filterFn(TRANSCRIPTION_LANGUAGES), [q]);
  const translation = useMemo(() => filterFn(TRANSLATION_TARGETS), [q]);
  const hidden = Math.max(0, TRANSCRIPTION_COUNT - TRANSCRIPTION_LANGUAGES.length);

  return (
    <PageShell
      eyebrow="Languages"
      title={
        <>
          99 in.
          <span className="block text-primary">21 out.</span>
        </>
      }
      lead="Speech recognition covers 99 languages. Translation writes into 21 of them, and English is the target selected by default until you change it."
    >
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
        <Reveal>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search displayed languages"
            className="w-full max-w-md border border-border bg-transparent px-5 py-4 text-[15px] outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
          />
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <div className="flex items-baseline gap-4 border-b border-border pb-6">
                <span className="text-4xl font-medium tracking-[-0.04em] text-primary">
                  {TRANSCRIPTION_COUNT}
                </span>
                <span className="text-[12px] uppercase tracking-[0.2em] text-muted-foreground">
                  Supported transcription languages · {TRANSCRIPTION_LANGUAGES.length} shown
                </span>
              </div>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2">
              {transcription.map((l, i) => (
                <span
                  key={l}
                  style={{ animationDelay: `${Math.min(i, 20) * 20}ms` }}
                  className="animate-fade-up border border-border px-4 py-2.5 text-[14px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {l}
                </span>
              ))}
              {!q && hidden > 0 && (
                <span className="border border-primary/40 bg-primary/10 px-4 py-2.5 text-[14px] text-primary">
                  +{hidden} more
                </span>
              )}
              {q && transcription.length === 0 && (
                <p className="text-[15px] text-muted-foreground">No match in the displayed sample.</p>
              )}
            </div>
          </div>

          <div>
            <Reveal>
              <div className="flex items-baseline gap-4 border-b border-border pb-6">
                <span className="text-4xl font-medium tracking-[-0.04em] text-primary">
                  {TRANSLATION_COUNT}
                </span>
                <span className="text-[12px] uppercase tracking-[0.2em] text-muted-foreground">
                  Translation targets
                </span>
              </div>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2">
              {translation.map((l, i) => (
                <span
                  key={l}
                  style={{ animationDelay: `${Math.min(i, 20) * 20}ms` }}
                  className={`animate-fade-up border px-4 py-2.5 text-[14px] transition-colors ${
                    l === "English"
                      ? "border-primary/50 bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {l}
                  {l === "English" && (
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                      default
                    </span>
                  )}
                </span>
              ))}
              {q && translation.length === 0 && (
                <p className="text-[15px] text-muted-foreground">Not a translation target.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
