import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { FEATURES, ACCELERATION } from "@/lib/product-data";
import { ProductIcon } from "@/components/site/ProductIcon";
import { ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features · Transcription, Translation, Search & Summaries" },
      {
        name: "description",
        content:
          "Auto transcription in 99 languages, translation into 21, AI search with timestamps, summaries, GPU acceleration and a video library, with media processed locally.",
      },
      { property: "og:title", content: "Orieon features" },
      {
        property: "og:description",
        content: "Everything the offline player does: transcribe, translate, search, summarise.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/features" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/features" }],
  }),
  component: FeaturesPage,
});

function FeaturesPage() {
  return (
    <PageShell
      eyebrow="Features"
      title={
        <>
          A player that
          <span className="block text-primary">understands the file.</span>
        </>
      }
      lead="Orieon reads what is being said, renders it as subtitles, translates it, indexes it for search and condenses it, all with the models sitting on your own disk."
    >
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid gap-px bg-border sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 90}>
              <div className="group h-full p-10 transition-colors hover:bg-surface/60 lg:p-14">
                <ProductIcon name={f.title} className="mb-7 transition-transform duration-300 group-hover:-translate-y-1" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                  {f.kicker}
                </span>
                <h2 className="mt-7 text-3xl font-medium tracking-[-0.03em]">{f.title}</h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
                <span className="mt-9 block h-px w-10 bg-primary transition-all duration-500 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-px bg-border lg:grid-cols-2">
          {ACCELERATION.map((a, i) => (
            <Reveal key={a.tag} delay={i * 100}>
              <div className="h-full p-10 lg:p-14">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                    <ProductIcon name={a.tag} />
                    {a.tag}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    {a.vendor}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.02em]">{a.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{a.body}</p>
                <p className="mt-8 flex items-baseline gap-3">
                  <span className="text-4xl font-medium tracking-[-0.04em] text-primary">
                    {a.speed}
                  </span>
                  <span className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                    {a.speedNote}
                  </span>
                </p>
                <ul className="mt-8 space-y-3 border-t border-border pt-7">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[14px]">
                      <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Link
            to="/download"
            className="group mt-16 inline-flex items-center gap-3 text-sm uppercase tracking-[0.16em] text-primary"
          >
            Download Orieon
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </PageShell>
  );
}
