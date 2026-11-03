import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { HeroMock } from "@/components/site/HeroMock";
import { Marquee } from "@/components/site/Marquee";
import { Counter } from "@/components/site/Counter";
import { ProductIcon } from "@/components/site/ProductIcon";
import { ProductShowcase } from "@/components/site/ProductShowcase";
import { Download, Check } from "lucide-react";
import {
  ACCELERATION,
  FEATURES,
  TRANSCRIPTION_LANGUAGES,
  TRANSLATION_TARGETS,
} from "@/lib/product-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orieon · Private Offline Video Player with AI Subtitles" },
      {
        name: "description",
        content:
          "Orieon transcribes 99 languages and translates into 21 entirely on your machine. A free account is required, but media is never uploaded.",
      },
      { property: "og:title", content: "Orieon · private offline AI video player" },
      {
        property: "og:description",
        content:
          "Transcribe, translate, search and summarise media locally. Media is not uploaded for AI processing.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/" }],
  }),
  component: Home,
});

const workflow = [
  { step: "Open", body: "Drag in MP4, MKV, MOV, AVI or a plain audio file." },
  { step: "Listen", body: "A local model writes the transcript with timestamps." },
  { step: "Translate", body: "English is the default target; twenty more are one click away." },
  { step: "Ask", body: "Search the spoken content, summarise it, or export subtitles." },
];

const privacy = [
  ["Account required", "A free account currently handles access and licensing; your media still stays on your machine."],
  ["No uploads", "Media and transcripts are read and written on your own disk only."],
  ["Private processing", "Your media and AI content are not uploaded or used for telemetry."],
];

function Home() {
  return (
    <div className="min-h-screen page-enter">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[70rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[160px] animate-glow-pulse" />
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-[1400px] px-6 pb-20 pt-40 lg:px-12 lg:pb-28 lg:pt-52">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.34em] text-primary">
                Desktop application · Privacy first
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-8 max-w-[16ch] text-[3.2rem] font-medium leading-[0.95] tracking-[-0.05em] sm:text-[5.5rem] lg:text-[7rem]">
                Your videos.
                <span className="block text-muted-foreground">Your machine.</span>
                <span className="block text-primary">Nobody else.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-14 grid gap-10 border-t border-border pt-10 lg:grid-cols-[1.1fr_auto] lg:items-end">
                <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Orieon is a video player that listens, translates, searches and summarises what it
                  plays, with every model sitting on your own drive. A free account is currently
                  required for access, but your videos and AI processing never leave the machine.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/download"
                    className="group inline-flex items-center gap-3 bg-primary px-8 py-4 text-sm uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:shadow-[0_0_40px_-8px_var(--primary)]"
                  >
                    Join the beta
                    <Download aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </Link>
                  <Link
                    to="/features"
                    className="border border-border px-8 py-4 text-sm uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    Explore features
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-20">
                <HeroMock />
                <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Interactive preview · switch tabs, select a line
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Facts */}
        <section className="border-y border-border">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 divide-y divide-border px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-12">
            {[
              { to: 99, suffix: "", label: "Transcription languages" },
              { to: 21, suffix: "", label: "Translation targets" },
              { to: 0, suffix: "", label: "Cloud processing jobs" },
              { to: 0, suffix: "", label: "Bytes uploaded" },
            ].map((f) => (
              <div key={f.label} className="flex items-baseline gap-4 py-10 lg:px-8 lg:first:pl-0">
                <Counter
                  to={f.to}
                  suffix={f.suffix}
                  className="text-5xl font-medium tracking-[-0.04em] text-primary"
                />
                <span className="text-[12px] uppercase tracking-[0.2em] text-muted-foreground">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <ProductShowcase />

        {/* Privacy */}
        <section className="mx-auto max-w-[1400px] px-6 py-28 lg:px-12 lg:py-40">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Why it exists
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 max-w-[20ch] text-4xl font-medium tracking-[-0.04em] sm:text-6xl">
              Built for privacy, not for a data pipeline.
            </h2>
          </Reveal>
          <div className="mt-20 grid gap-px bg-border lg:grid-cols-3">
            {privacy.map(([t, b], i) => (
              <Reveal key={t} delay={i * 90}>
                <div className="group h-full p-10 transition-colors hover:bg-surface/60 lg:p-12">
                  <ProductIcon name={t} className="mb-7" />
                  <h3 className="text-2xl font-medium tracking-[-0.02em]">{t}</h3>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{b}</p>
                  <span className="mt-8 block h-px w-10 bg-primary transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-28 lg:px-12 lg:py-40">
            <Reveal>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="max-w-[18ch] text-4xl font-medium tracking-[-0.04em] sm:text-6xl">
                  Everything the player can do.
                </h2>
                <Link
                  to="/features"
                  className="group inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.16em] text-primary"
                >
                  All features
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
            <div className="mt-20 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.slice(0, 4).map((f, i) => (
                <Reveal key={f.title} delay={(i % 4) * 70}>
                  <div className="group h-full p-8 transition-colors hover:bg-surface/60">
                    <ProductIcon name={f.title} className="mb-6 transition-transform duration-300 group-hover:-translate-y-1" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                      {f.kicker}
                    </span>
                    <h3 className="mt-6 text-xl font-medium tracking-[-0.02em]">{f.title}</h3>
                    <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                      {f.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              + 4 more, including the smart player and playlist tools
            </p>
          </div>
        </section>

        {/* Workflow */}
        <section className="border-t border-border">
          <div className="mx-auto grid max-w-[1400px] gap-16 px-6 py-28 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-40">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  Workflow
                </p>
                <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                  Four steps,
                  <br />
                  one window.
                </h2>
                <Link
                  to="/how-it-works"
                  className="group mt-10 inline-flex items-center gap-3 text-sm uppercase tracking-[0.16em] text-primary"
                >
                  How it works
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
            <div>
              {workflow.map((w, i) => (
                <Reveal key={w.step} delay={i * 80}>
                  <div className="group grid grid-cols-[auto_1fr] items-baseline gap-8 border-t border-border py-10 last:border-b">
                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                    <div>
                      <h3 className="text-3xl font-medium tracking-[-0.03em] transition-colors group-hover:text-primary sm:text-4xl">
                        {w.step}
                      </h3>
                      <p className="mt-3 text-[15px] text-muted-foreground">{w.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Performance */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-28 lg:px-12 lg:py-40">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                Performance
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-6 max-w-[18ch] text-4xl font-medium tracking-[-0.04em] sm:text-6xl">
                As fast as your hardware allows.
              </h2>
            </Reveal>
            <div className="mt-20 grid gap-px bg-border lg:grid-cols-2">
              {ACCELERATION.map((a, i) => (
                <Reveal key={a.tag} delay={i * 100}>
                  <div className="flex h-full flex-col p-10 lg:p-12">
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
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                      {a.body}
                    </p>
                    <p className="mt-10 flex items-baseline gap-3">
                      <span className="text-5xl font-medium tracking-[-0.04em] text-primary">
                        {a.speed}
                      </span>
                      <span className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                        {a.speedNote}
                      </span>
                    </p>
                    <ul className="mt-10 space-y-3 border-t border-border pt-8">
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
              <div className="mt-px flex flex-col gap-4 bg-surface/40 p-10 sm:flex-row sm:items-center sm:justify-between lg:p-12">
                <h3 className="flex items-center gap-3 text-xl font-medium tracking-[-0.02em]"><ProductIcon name="CPU fallback" />CPU fallback</h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  A dedicated GPU is optional. Orieon can fall back to CPU processing on supported
                  systems; compatible graphics hardware makes the same work finish sooner.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Languages */}
        <section className="border-t border-border py-28 lg:py-40">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <Reveal>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <h2 className="text-4xl font-medium sm:text-6xl">
                    Language support.
                  </h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                    Transcribe in 99 languages. Translate into 21, with English as the default. All on your device.
                  </p>
                </div>
                <Link
                  to="/languages"
                  className="group inline-flex w-fit items-center gap-3 text-sm uppercase tracking-[0.16em] text-primary"
                >
                  All languages
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="mt-16 space-y-2">
            <Marquee items={TRANSCRIPTION_LANGUAGES.slice(0, 14)} />
            <Marquee items={TRANSLATION_TARGETS.slice(0, 14)} reverse />
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-28 lg:px-12 lg:py-40">
            <Reveal>
              <h2 className="text-4xl font-medium tracking-[-0.04em] sm:text-6xl">
                The player is free. Always.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10 flex flex-col gap-8 border-t border-border pt-10 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Playback, playlists and subtitles cost nothing and never will. The AI layer
                  (transcription, translation, search and summaries) can be tried before moving to
                  the Premium plan. Current duration and pricing are shown during signup.
                </p>
                <Link
                  to="/pricing"
                  className="inline-flex w-fit border border-border px-8 py-4 text-sm uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  See plans
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
