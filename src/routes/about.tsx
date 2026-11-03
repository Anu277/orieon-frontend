import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { ProductIcon } from "@/components/site/ProductIcon";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Orieon · An offline AI video player" },
      {
        name: "description",
        content:
          "Orieon is a Windows video player with transcription, translation, AI search and summaries processed on your own CPU or supported GPU. Built by one person; media is not uploaded for AI processing.",
      },
      {
        property: "og:title",
        content: "About Orieon · An offline AI video player",
      },
      {
        property: "og:description",
        content:
          "Two years, three rewrites, one rule: your footage never leaves the machine.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/about" }],
  }),
  component: AboutPage,
});

const stats = [
  { n: 0, suffix: "", label: "media bytes uploaded for AI" },
  { n: 99, suffix: "", label: "transcription languages" },
  { n: 100, suffix: "%", label: "on device" },
  { n: 1, suffix: "", label: "person building it" },
];

const pillars = [
  [
    "Local AI processing",
    "Transcription, translation, chat and summarisation run on your hardware. Account access, licensing, updates and model downloads may still use the network.",
  ],
  [
    "Private by default",
    "Video and audio never leave the device. Nothing is uploaded to produce a transcript or a translation.",
  ],
  [
    "Hardware aware",
    "A first-run benchmark measures your CPU and GPU, then picks the fastest model the machine can actually carry.",
  ],
];

const timeline = [
  {
    when: "Apr 2024",
    build: "v1.0.0",
    name: "ZestSync Player",
    body: "A VLC plugin that generated subtitles in the background with OpenAI Whisper. Held together with hope, never meant to be a product.",
  },
  {
    when: "Sep 2025",
    build: "v2.0.0 / v2.1.0",
    name: "Standalone PyQt6 app",
    body: "Cut loose from VLC and rewritten as its own PyQt6 desktop app on faster-whisper with 14-language translation. v2.1.0 brought full CUDA acceleration, 5 to 10× faster processing and proper subtitle styling.",
  },
  {
    when: "Mar 2026",
    build: "v3.0.0",
    name: "Orieon",
    body: "The old codebase stopped earning its keep, so the whole thing was rebuilt for offline AI from the ground up: a native Tauri and Rust shell with a C++ inference engine underneath. New stack, new engine, new backend, new licensing. Nothing carried over.",
  },
];

const skills = [
  [
    "Full-stack product engineering",
    "React, TypeScript, C++ and Python. The interface, the systems layer and everything wiring them together, written in one place, with no handoffs.",
  ],
  [
    "On-device AI & inference",
    "Local inference across C++ and supported CUDA, Vulkan and CPU backends, built to keep media processing on the device.",
  ],
  [
    "LLM & retrieval",
    "Retrieval pipelines, local language models and semantic search grounded in local content: the layer behind Orin, Orieon’s AI assistant.",
  ],
  [
    "Backend & infrastructure",
    "APIs, relational data, authentication, licensing, payments and administration tooling built as one connected product.",
  ],
  [
    "Desktop app development",
    "Tauri for the shell, C++ for the engine and React for the interface, packaged as a Windows desktop application.",
  ],
];

const stack: Array<[string, string]> = [
  ["Languages", "Python, C++, JavaScript, TypeScript, SQL"],
  ["Machine learning", "PyTorch, scikit-learn, NumPy, pandas"],
  [
    "Vision",
    "YOLO, OpenCV, MediaPipe, SAM2, DINOv2, CLIP, V-JEPA, PaddleOCR",
  ],
  [
    "On-device inference",
    "whisper.cpp, llama.cpp, ONNX Runtime, TensorRT, CUDA, Vulkan",
  ],
  ["Generative AI", "RAG, LangChain, ChromaDB, Gemini SDK"],
  [
    "Backend & data",
    "FastAPI, Node.js, Kafka, PostgreSQL, MongoDB, MySQL, Redis",
  ],
  ["Platform", "GCP Cloud Run, Docker, NVIDIA DeepStream, NVIDIA Isaac Sim"],
  ["Shell & tooling", "Tauri, React, Git, Linux"],
];

const hiring = [
  ["Engagement", "Full-time or contract"],
  ["Focus", "Product engineering, AI/ML infrastructure, desktop or full-stack"],
  ["Location", "Remote-first, open to relocating for the right offer"],
  ["Availability", "Available now"],
];

const reasons = [
  [
    "Offline inference is the hard part",
    "Bolt a cloud API onto a player and you can ship within a week. Making transcription, translation and a local language model run quickly on an ordinary laptop is a different problem entirely, and it is the one this project chose.",
  ],
  [
    "Three independent layers",
    "Licensing is checked in the React front end, the Rust shell and the C++ engine, each verifying on its own. Getting past one does not open the other two.",
  ],
  [
    "Nothing billed per request",
    "Inference happens on your machine, so there is no compute bill that grows with usage. Those economics are what allow the Premium tier to remain affordable.",
  ],
];

const tools = [
  [
    "Transcription",
    "Whisper models turn speech into timed subtitles on your CPU or GPU, across 99 languages.",
  ],
  [
    "Translation",
    "Render any transcript into 21 target languages with processing performed on the device.",
  ],
  [
    "Orin, Orieon’s AI assistant",
    "Ask questions about the video in front of you and get answers pointed at the exact moment.",
  ],
  [
    "Summary",
    "Structured highlights with navigable timestamps pulled out of long recordings.",
  ],
  [
    "Playback",
    "Subtitle styling, speed and resume behaviour tuned to how you actually watch.",
  ],
];

const useCases: Array<[string, string]> = [
  [
    "Research interviews",
    "Hours of recorded conversation turned into searchable text for coding and quotation, with consent never resting on a third-party server.",
  ],
  [
    "Legal review",
    "Depositions, hearings and client calls searched by phrase and timestamp instead of scrubbed by hand.",
  ],
  [
    "Newsroom material",
    "Raw footage and rough cuts read as text before the story is written, on a machine that stays in the building.",
  ],
  [
    "Lecture capture",
    "Recorded classes captioned, translated and searchable for the students who need them, without moving the file.",
  ],
  [
    "NDA teams",
    "Footage under agreement never leaves the drive it arrived on. Nothing to disclose to a vendor, nothing to log.",
  ],
  [
    "Archive footage",
    "Old tape and unlabelled reels catalogued by what is actually said in them.",
  ],
];

function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title={
        <>
          An offline AI
          <span className="block text-muted-foreground">video player.</span>
        </>
      }
      lead="Built to keep media processing on your machine. Your files are not uploaded for AI processing."
    >
      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12 lg:py-24">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
            <Reveal>
              <p className="text-xl leading-relaxed tracking-[-0.01em] text-foreground sm:text-2xl">
                Orieon is a desktop video player for Windows with transcription,
                translation, AI search and summarisation built in, every one of
                them running locally with models stored on your device and processed
                by your CPU or supported GPU. There is no cloud media-processing step, and no
                frame of your media ever leaves the device.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-[15px] leading-relaxed text-muted-foreground lg:mt-2">
                It is made for people who work with footage they cannot upload:
                researchers, legal professionals, journalists, educators, and teams
                sitting on material under NDA. If a recording cannot leave the
                building, it should not have to leave your laptop either.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-border px-6 lg:grid-cols-4 lg:divide-x lg:px-12">
          {stats.map((f, i) => (
            <Reveal
              key={f.label}
              delay={i * 90}
              className="flex flex-col gap-4 py-12 lg:px-10 lg:first:pl-0"
            >
              <Counter
                to={f.n}
                suffix={f.suffix}
                className="text-4xl font-medium tracking-[-0.04em] text-primary sm:text-5xl"
              />
              <span className="text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
                {f.label}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12 lg:py-24">
          <div className="grid gap-px bg-border lg:grid-cols-3">
            {pillars.map(([t, b], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full p-10 transition-colors hover:bg-surface/60 lg:p-12">
                  <ProductIcon name={t} />
                  <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em]">
                    {t}
                  </h3>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
                    {b}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
              Where it came from
            </p>
            <h2 className="mt-8 max-w-[14ch] text-4xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl">
              Two years.
              <span className="block text-muted-foreground">Three rewrites.</span>
            </h2>
          </Reveal>

          <div className="mt-20 border-t border-border">
            {timeline.map((t, i) => (
              <Reveal key={t.build} delay={i * 110}>
                <div className="group grid gap-6 border-b border-border py-12 transition-colors hover:bg-surface/40 lg:grid-cols-[16rem_1fr] lg:gap-16 lg:px-8">
                  <div>
                    <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-foreground">
                      {t.when}
                    </p>
                    <p className="mt-3 font-mono text-[12px] tracking-[0.12em] text-primary">
                      {t.build}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-primary sm:text-3xl">
                      {t.name}
                    </h3>
                    <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                      {t.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="max-w-xl">
              <Reveal>
                <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
                  Who's behind this
                </p>
                <h2 className="mt-8 text-4xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-5xl">
                  One person.
                  <span className="block text-muted-foreground">
                    No team. No funding.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={110}>
                <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-muted-foreground">
                  <p>
                    Orieon is built by me, Anurag, a solo developer. The desktop
                    app, the AI engine, the backend and this website are all built
                    and maintained by me. I got tired of "AI video tools" that quietly
                    mean uploading your footage to somebody else's server.
                  </p>
                  <p>
                    I would rather ship something slower and genuinely private than
                    something fast that depends on the cloud in the background. A
                    bug report, a feature request or a complaint reaches me
                    directly, not a ticket queue.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:justify-self-end lg:w-full lg:max-w-[560px]">
              <Reveal>
                <figure className="overflow-hidden border border-border bg-surface">
                  <img
                    src="/founder.webp"
                    alt="Anurag, founder and developer of Orieon"
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="flex items-center justify-between border-t border-border px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    <span>Anurag</span>
                    <span>Founder / Developer</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          <div className="mt-20 lg:mt-28">
            <Reveal>
              <p className="border-b border-border pb-6 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                What I bring
              </p>
            </Reveal>
            <div className="grid md:grid-cols-2">
              {skills.map(([t, b], i) => (
                <Reveal key={t} delay={i * 70}>
                  <div className={`group h-full border-b border-border py-8 transition-colors hover:bg-surface/40 md:px-8 ${
                    i % 2 === 0 ? "md:border-r md:pl-0" : "md:pr-0"
                  }`}>
                    <h3 className="text-lg font-medium tracking-[-0.01em] transition-colors group-hover:text-primary">
                      {t}
                    </h3>
                    <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                      {b}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12 lg:py-24">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
              Broader technical experience
            </p>
          </Reveal>
          <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            {stack.map(([cat, items], i) => (
              <Reveal key={cat} delay={i * 60}>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    {cat}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {items.split(", ").map((s) => (
                      <span
                        key={s}
                        className="border border-border px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
                Available for hire
              </p>
              <h2 className="mt-8 max-w-[16ch] text-3xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl">
                I built this whole product alone.
                <span className="text-muted-foreground">
                  {" "}
                  Picture it with a team.
                </span>
              </h2>
            </Reveal>
            <div>
              <Reveal delay={100}>
                <p className="border-b border-border pb-6 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  What I'm looking for
                </p>
              </Reveal>
              <div>
                {hiring.map(([k, v], i) => (
                  <Reveal key={k} delay={i * 80}>
                    <div className="flex flex-col gap-2 border-b border-border py-7 sm:flex-row sm:items-baseline sm:gap-10">
                      <span className="w-32 shrink-0 text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
                        {k}
                      </span>
                      <span className="text-lg font-medium tracking-[-0.02em] text-foreground">
                        {v}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
              Why it's built this way
            </p>
            <h2 className="mt-8 max-w-[20ch] text-3xl font-medium leading-[1.1] tracking-[-0.04em] sm:text-5xl">
              Shipping AI that calls an API is the
              <span className="text-muted-foreground"> easy path.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              Running the whole thing on a user's own hardware is a harder problem,
              and one most products never bother solving. This one does.
            </p>
          </Reveal>

          <div className="mt-20 grid gap-px bg-border lg:grid-cols-3">
            {reasons.map(([t, b], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full p-10 transition-colors hover:bg-surface/60 lg:p-12">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-primary">
                    0{i + 1}
                  </p>
                  <h3 className="mt-6 text-xl font-medium tracking-[-0.02em]">
                    {t}
                  </h3>
                  <p className="mt-5 text-[14px] leading-relaxed text-muted-foreground">
                    {b}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
                What's inside
              </p>
              <h2 className="mt-8 text-4xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl">
                Five tools.
                <span className="block text-muted-foreground">One player.</span>
              </h2>
            </Reveal>
            <div>
              {tools.map(([t, b], i) => (
                <Reveal key={t} delay={i * 70}>
                  <div className="group flex items-start gap-8 border-b border-border py-8 transition-colors hover:bg-surface/40">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-primary">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.02em] transition-colors group-hover:text-primary">
                        {t}
                      </h3>
                      <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                        {b}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
                Who it's for
              </p>
              <h2 className="mt-8 text-4xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl">
                Footage that
                <span className="block text-muted-foreground">
                  cannot leave.
                </span>
              </h2>
              <p className="mt-8 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                The people who need subtitles most are usually the ones least
                permitted to upload the file. That constraint comes first here,
                which is why there is no upload path to begin with.
              </p>
            </Reveal>
            <div className="grid gap-px bg-border sm:grid-cols-2">
              {useCases.map(([t, b], i) => (
                <Reveal key={t} delay={(i % 2) * 80}>
                  <div className="group h-full p-8 transition-colors hover:bg-surface/60 lg:p-9">
                    <ProductIcon
                      name={t}
                      className="transition-transform duration-300 group-hover:-translate-y-1"
                    />
                    <h3 className="mt-6 text-lg font-medium tracking-[-0.01em] transition-colors group-hover:text-primary">
                      {t}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                      {b}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
