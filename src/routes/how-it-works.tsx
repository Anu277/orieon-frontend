import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How Orieon Works · Local Models, No Network" },
      {
        name: "description",
        content:
          "From dragging in a file to exporting subtitles: the four stages Orieon runs locally, and what happens to your data at each one.",
      },
      { property: "og:title", content: "How Orieon works" },
      { property: "og:description", content: "The local pipeline, stage by stage." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/how-it-works" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/how-it-works" }],
  }),
  component: HowPage,
});

const stages = [
  {
    step: "Open",
    body: "Drag in MP4, MKV, MOV, AVI, WAV or MP3. Orieon reads the container directly and pulls the audio track without making a copy of your video.",
    detail: "No media upload. Temporary working data stays on the device.",
  },
  {
    step: "Listen",
    body: "The speech model runs on your GPU when one is available and falls back to CPU otherwise. You get a timed transcript building up line by line as it works.",
    detail: "Typical speed: faster than real time on a mid-range GPU.",
  },
  {
    step: "Translate",
    body: "Pick a target language and the translation model rewrites each cue in place, keeping the original timings so nothing drifts out of sync.",
    detail: "Source and target can be viewed side by side.",
  },
  {
    step: "Export",
    body: "Write SRT or VTT next to the video, or burn the subtitles into a new file with your own styling. The player keeps working the whole time.",
    detail: "Everything stays on the same disk it started on.",
  },
];

function HowPage() {
  return (
    <PageShell
      eyebrow="How it works"
      title={
        <>
          Four stages,
          <span className="block text-muted-foreground">local processing.</span>
        </>
      }
      lead="Every media-processing stage below runs locally. Internet access may still be used for account access, licensing, updates and initial model downloads."
    >
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                The pipeline
              </p>
              <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
                Your media is not queued on a server. Account access, licensing, updates and initial
                model downloads may use the network, but the workflow itself runs on your device.
              </p>
            </div>
          </Reveal>

          <div>
            {stages.map((s, i) => (
              <Reveal key={s.step} delay={i * 80}>
                <div className="group grid grid-cols-[auto_1fr] items-start gap-8 border-t border-border py-12 last:border-b">
                  <span className="font-mono text-xs text-primary transition-transform duration-300 group-hover:-translate-y-1">
                    0{i + 1}
                  </span>
                  <div>
                    <h2 className="text-3xl font-medium tracking-[-0.03em] transition-colors group-hover:text-primary sm:text-5xl">
                      {s.step}
                    </h2>
                    <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                      {s.body}
                    </p>
                    <p className="mt-4 font-mono text-[12px] text-primary/80">{s.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
