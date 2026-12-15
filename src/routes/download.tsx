import { createFileRoute, Link } from "@tanstack/react-router";
import { Apple, ArrowLeft, Check, Download, HardDrive, Monitor, Terminal, Bell, X, Users, ShieldOff, AlertTriangle, Lock } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { useState } from "react";
import { createPortal } from "react-dom";
import { apiRequest } from "@/lib/api";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download Orieon · Offline AI Video Player" },
      {
        name: "description",
        content:
          "Join the Orieon Windows beta. The player processes media locally with CPU, CUDA or Vulkan support where available.",
      },
      { property: "og:title", content: "Download Orieon" },
      {
        property: "og:description",
        content: "Windows beta testing is in progress. macOS and Linux builds are also in development.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/download" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/download" }],
  }),
  component: DownloadPage,
});

const builds = [
  {
    icon: Monitor,
    platform: "Windows",
    status: "Beta testing",
    ready: true,
    body: "Windows 10 and 11, with GPU acceleration on supported hardware and automatic CPU fallback.",
  },
  { icon: Apple, platform: "macOS", status: "In progress", ready: false, body: "Universal build for Apple Silicon and Intel." },
  { icon: Terminal, platform: "Linux", status: "In progress", ready: false, body: "AppImage and .deb packages." },
];

const requirements = [
  { label: "OS", value: "Windows 10 / 11", note: "64-bit" },
  { label: "Memory", value: "8 GB minimum", note: "16 GB recommended" },
  { label: "Storage", value: "4 GB free", note: "plus model files" },
  { label: "GPU", value: "Optional", note: "CUDA or Vulkan" },
  { label: "CPU", value: "4+ cores", note: "more cores, faster AI" },
];

const cpus = [
  "Intel Core i3 (10th gen or newer)",
  "Intel Core i5 (8th gen or newer)",
  "Intel Core i7 / i9 (7th gen or newer)",
  "AMD Ryzen 3 (3000 series or newer)",
  "AMD Ryzen 5 / 7 (2000 series or newer)",
  "AMD Ryzen 9 (any generation)",
];

const gpuSteps = [
  "Press Ctrl + Shift + Esc to open Task Manager.",
  "Open the Performance tab.",
  "Check the GPU name: a supported NVIDIA card can use the CUDA build. Supported AMD or Intel graphics may use Vulkan. A machine without a compatible GPU uses CPU fallback.",
];

function DownloadPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState<string | null>(null);
  const [notifyPlatform, setNotifyPlatform] = useState<"macos" | "linux" | null>(null);
  const [pendingDownload, setPendingDownload] = useState<"vulkan" | "cuda" | null>(null);
  async function confirmDownload() {
    if (!pendingDownload) return;
    const variant = pendingDownload;
    setPendingDownload(null);
    setLoading(variant); setError("");
    try {
      const data = await apiRequest<{url:string}>(`/api/download/${variant}-not-found`, { method:"POST" });
      window.location.href = data.url;
    } catch { setError("Not available now."); }
    finally { setLoading(null); }
  }
  return (
    <PageShell
      eyebrow="Download"
      title={
        <>
          Get Orieon.
          <span className="block text-primary">Join the beta.</span>
        </>
      }
      lead="The Windows build is in beta testing. Media processing stays local; account access, licensing, updates and model downloads may use the network."
    >
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
        <Reveal className="mb-14">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Back to overview
          </Link>
        </Reveal>

        <div className="grid gap-px bg-border lg:grid-cols-3">
          {builds.map((b, i) => (
            <Reveal key={b.platform} delay={i * 90}>
              <div
                className={`group flex h-full flex-col p-10 transition-colors ${
                  b.ready ? "hover:bg-surface/60" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-4">
                    <b.icon aria-hidden="true" strokeWidth={1.5} className="h-7 w-7 shrink-0 text-primary" />
                    <h2 className="text-2xl font-medium tracking-[-0.02em]">{b.platform}</h2>
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                      b.ready ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <p className="mt-7 text-[15px] leading-relaxed text-muted-foreground">{b.body}</p>
                <div className="flex-1" />
                <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8">
                  {b.ready ? (
                    <>
                      {/* Public downloads are hidden while the build is limited to beta testers.
                          To reopen them, restore these two buttons; confirmDownload() and the
                          rules modal below are still wired to the backend.
                      <button onClick={() => setPendingDownload("vulkan")} disabled={loading!==null} className="group/btn inline-flex w-fit items-center gap-3 whitespace-nowrap bg-primary px-8 py-4 text-sm uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:shadow-[0_0_40px_-8px_var(--primary)] disabled:opacity-50">
                        <Download aria-hidden="true" className="h-4 w-4 shrink-0" />
                        Beta testing · Vulkan build
                      </button>
                      <button onClick={() => setPendingDownload("cuda")} disabled={loading!==null} className="inline-flex w-fit items-center gap-3 whitespace-nowrap border border-border px-8 py-4 text-sm uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground disabled:opacity-50">
                        <Download aria-hidden="true" className="h-4 w-4 shrink-0" />
                        Beta testing · CUDA build
                      </button>
                      */}
                      <div className="flex items-start gap-4 border border-primary/30 bg-primary/[0.06] p-5">
                        <Lock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <div>
                          <p className="text-[15px] font-medium text-foreground">Beta testers only</p>
                          <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                            The Windows build is currently available to beta testers only, not to
                            everyone yet. Want to join the beta?{" "}
                            <Link to="/contact" className="text-primary underline-offset-4 hover:underline">
                              Get in touch
                            </Link>
                            .
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <button
                      onClick={() => setNotifyPlatform(b.platform === "macOS" ? "macos" : "linux")}
                      className="inline-flex w-fit items-center gap-3 border border-border px-8 py-4 text-sm uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <Bell className="h-4 w-4" />
                      Notify me
                    </button>
                  )}
                </div>
                {b.ready && error ? <p className="mt-4 text-sm text-red-400">{error}</p> : null}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-px bg-border lg:grid-cols-2">
          <Reveal>
            <div className="h-full p-10 lg:p-14">
              <h2 className="text-3xl font-medium tracking-[-0.03em]">Not sure which build?</h2>
              <div className="mt-10 divide-y divide-border border-y border-border">
                <div className="py-8">
                  <h3 className="text-sm uppercase tracking-[0.2em] text-primary">Pick Vulkan</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    Choose this for supported AMD or Intel graphics. Machines without a compatible
                    GPU use CPU fallback; compatible drivers are still required for Vulkan acceleration.
                  </p>
                </div>
                <div className="py-8">
                  <h3 className="text-sm uppercase tracking-[0.2em] text-foreground">Pick CUDA</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    Only when you are certain the machine has a dedicated NVIDIA card. It will not
                    run on AMD or Intel graphics.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="h-full p-10 lg:p-14">
              <h2 className="text-3xl font-medium tracking-[-0.03em]">Checking your GPU on Windows</h2>
              <div className="mt-10">
                {gpuSteps.map((s, i) => (
                  <div key={s} className="grid grid-cols-[auto_1fr] items-baseline gap-8 border-t border-border py-7 last:border-b">
                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                    <span className="text-[15px] leading-relaxed text-muted-foreground">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <div className="flex items-center gap-4">
              <HardDrive aria-hidden="true" strokeWidth={1.5} className="h-7 w-7 text-primary" />
              <h2 className="text-3xl font-medium tracking-[-0.03em]">System requirements</h2>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
            {requirements.map((r, i) => (
              <Reveal key={r.label} delay={i * 70}>
                <div className="h-full p-8 transition-colors hover:bg-surface/60">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    {r.label}
                  </span>
                  <p className="mt-5 text-lg font-medium tracking-[-0.02em]">{r.value}</p>
                  <p className="mt-1 text-[13px] text-muted-foreground">{r.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-px bg-surface/40 p-10 lg:p-12">
              <h3 className="text-xl font-medium tracking-[-0.02em]">
                Minimum CPU generations{" "}
                <span className="font-normal text-muted-foreground">(estimated)</span>
              </h3>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cpus.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[14px] text-muted-foreground">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      {pendingDownload ? <DownloadRulesModal variant={pendingDownload} onClose={() => setPendingDownload(null)} onConfirm={confirmDownload} /> : null}
      {notifyPlatform ? <NotifyModal platform={notifyPlatform} onClose={() => setNotifyPlatform(null)} /> : null}
    </PageShell>
  );
}

const downloadRules = [
  [Monitor, "Up to 5 devices per account"],
  [Users, "A device is linked to one account at a time; contact support when replacing hardware or changing ownership"],
  [ShieldOff, "Personal and commercial work are allowed; redistribution or resale of the software is not"],
  [AlertTriangle, "Do not crack, reverse engineer, or bypass licensing"],
] as const;

function DownloadRulesModal({ variant, onClose, onConfirm }: { variant: "vulkan" | "cuda"; onClose: () => void; onConfirm: () => void | Promise<void> }) {
  return createPortal(<div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/75 px-4 py-4 backdrop-blur-sm sm:items-center sm:px-6" onMouseDown={onClose}>
    <div className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto border border-border bg-background p-6 sm:p-10" onMouseDown={e => e.stopPropagation()}>
      <div className="absolute inset-x-0 top-0 h-px bg-primary" />
      <button onClick={onClose} className="absolute right-5 top-5 text-muted-foreground hover:text-foreground" aria-label="Close"><X className="h-4 w-4" /></button>
      <Download className="h-7 w-7 text-primary" strokeWidth={1.5} />
      <p className="mt-6 text-[10px] uppercase tracking-[.26em] text-primary">Before you download · {variant}</p>
      <h2 className="mt-4 text-3xl font-medium tracking-[-.03em]">A few quick rules.</h2>
      <div className="mt-7 divide-y divide-border border-y border-border">
        {downloadRules.map(([Icon, text]) => <div key={text} className="flex items-start gap-4 py-4"><Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary"/><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
      </div>
      <button onClick={onConfirm} className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-primary px-4 py-4 text-center text-[11px] uppercase tracking-[.13em] text-primary-foreground sm:px-7 sm:text-xs sm:tracking-[.16em]"><Download className="h-4 w-4 shrink-0"/>I understand, continue</button>
      <button onClick={onClose} className="mt-4 w-full text-center text-xs uppercase tracking-[.16em] text-muted-foreground hover:text-foreground">Cancel</button>
    </div>
  </div>, document.body);
}

function NotifyModal({ platform, onClose }: { platform: "macos" | "linux"; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const label = platform === "macos" ? "macOS" : "Linux";

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setStatus("sending"); setMessage("");
    try {
      await apiRequest("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, platform }),
      });
      setStatus("done");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not join the notification list.");
      setStatus("error");
    }
  }

  return createPortal(<div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/75 px-4 py-4 backdrop-blur-sm sm:items-center sm:px-6" onMouseDown={onClose}>
    <div className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto border border-border bg-background p-6 sm:p-10" onMouseDown={e => e.stopPropagation()}>
      <div className="absolute inset-x-0 top-0 h-px bg-primary" />
      <button onClick={onClose} className="absolute right-5 top-5 text-muted-foreground hover:text-foreground" aria-label="Close"><X className="h-4 w-4" /></button>
      <Bell className="h-7 w-7 text-primary" strokeWidth={1.5} />
      <p className="mt-6 text-[10px] uppercase tracking-[.26em] text-primary">{label} · Coming soon</p>
      {status === "done" ? <><h2 className="mt-4 text-3xl font-medium tracking-[-.03em]">You’re on the list.</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">I’ll email you when the {label} build is available.</p><button onClick={onClose} className="mt-8 bg-primary px-7 py-3 text-xs uppercase tracking-[.18em] text-primary-foreground">Done</button></> : <form onSubmit={submit}>
        <h2 className="mt-4 text-3xl font-medium tracking-[-.03em]">Get the release email.</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">One email when Orieon ships for {label}. No newsletters.</p>
        <label className="mt-7 block text-[10px] uppercase tracking-[.2em] text-muted-foreground">Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="mt-3 w-full border border-input bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-primary" /></label>
        {status === "error" ? <p className="mt-3 text-sm text-red-400">{message}</p> : null}
        <button disabled={status === "sending"} className="mt-6 inline-flex items-center gap-3 bg-primary px-7 py-3 text-xs uppercase tracking-[.18em] text-primary-foreground disabled:opacity-60"><Bell className="h-4 w-4" />{status === "sending" ? "Joining…" : "Notify me"}</button>
      </form>}
    </div>
  </div>, document.body);
}
