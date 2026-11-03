import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ · Orieon Offline Video Transcription" },
      {
        name: "description",
        content:
          "Answers about hardware requirements, model downloads, accuracy, supported formats and what Orieon does with your files.",
      },
      { property: "og:title", content: "Orieon FAQ" },
      { property: "og:description", content: "Hardware, accuracy, formats and privacy questions answered." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/faq" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/faq" }],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "Does anything get uploaded?",
    a: "Your media is not uploaded for AI processing. Account access, licensing, updates, support and initial model downloads may still use the network.",
  },
  {
    q: "What hardware do I need?",
    a: "Windows 10 or 11 with 8 GB of RAM works. 16 GB and a discrete GPU make it comfortably faster than real time. Without a GPU it still runs, just slower.",
  },
  {
    q: "How large are the models?",
    a: "Between roughly 1 and 3 GB depending on the size you pick. Smaller models are faster and lighter; larger ones handle accents and noisy audio better.",
  },
  {
    q: "Which file formats work?",
    a: "MP4, MKV, MOV, AVI, WebM for video and WAV, MP3, FLAC, M4A for audio. Subtitles export as SRT, VTT, plain text, or burned into a new video.",
  },
  {
    q: "How accurate is it?",
    a: "Accuracy varies with the selected model, language, accent, overlapping speech and background noise. The transcript editor lets you correct the result when needed.",
  },
  {
    q: "Is there a macOS or Linux build?",
    a: "Both are in progress. The Windows build is currently in beta testing.",
  },
];

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <PageShell
      eyebrow="FAQ"
      title={
        <>
          Questions,
          <span className="block text-primary">answered plainly.</span>
        </>
      }
    >
      <section className="mx-auto max-w-[1000px] px-6 py-24 lg:px-12 lg:py-32">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 60}>
              <div className="border-t border-border last:border-b">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-8 py-8 text-left"
                >
                  <span className="text-xl font-medium tracking-[-0.02em] transition-colors group-hover:text-primary sm:text-2xl">
                    {f.q}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-8 text-[15px] leading-relaxed text-muted-foreground">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>
    </PageShell>
  );
}
