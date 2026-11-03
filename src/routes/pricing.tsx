import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { PLANS } from "@/lib/product-data";
import { Check, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { API_BASE } from "@/lib/api";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing · Orieon Player and Premium AI" },
      {
        name: "description",
        content:
          "The Orieon video player is free. Current trial eligibility, Premium pricing and plan duration are shown during signup.",
      },
      { property: "og:title", content: "Orieon pricing" },
      {
        property: "og:description",
        content: "Free playback with optional Premium AI features. Current pricing is shown during signup.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/pricing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/pricing" }],
  }),
  component: PricingPage,
});

const notes = [
  ["Nothing metered", "Processing happens on your machine, so there are no minutes to count."],
  ["Account required", "A free Orieon account is currently required for licensing and device access."],
  ["Clear plan duration", "The checkout flow shows the access period and whether renewal is automatic before payment."],
];

function PricingPage() {
  const [geo, setGeo] = useState<{monthly_display?:string;yearly_display?:string;features?:string;free_features?:string;free_trial_days?:number}|null>(null);
  useEffect(() => { fetch(`${API_BASE}/api/plans`).then(r=>r.ok?r.json():Promise.reject()).then(setGeo).catch(()=>{}); }, []);
  const plans = PLANS.map((p, i) => {
    if (i === 0 && geo?.free_features) return {...p, points:geo.free_features.split("|").filter(Boolean)};
    if (i === 1 && geo?.free_trial_days) return {...p, period:`${geo.free_trial_days} days`};
    if (i === 2 && geo?.monthly_display) return {...p, price:geo.monthly_display, points:geo.features?.split("|").filter(Boolean) || p.points};
    return p;
  });
  return (
    <PageShell
      eyebrow="Pricing"
      title={
        <>
          Free player.
          <span className="block text-primary">Optional AI.</span>
        </>
      }
      lead="Watching, organising and styling subtitles costs nothing. Only the AI layer, which needs the models and the engineering behind them, carries a price."
    >
      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid gap-px bg-border lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`flex h-full flex-col p-10 lg:p-12 ${
                  p.highlight ? "bg-surface/50" : "bg-transparent"
                }`}
              >
                <p
                  className={`text-[11px] uppercase tracking-[0.24em] ${
                    p.highlight ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {p.tag}
                </p>
                <h2 className="mt-6 text-xl font-medium tracking-[-0.02em]">{p.name}</h2>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="text-5xl font-medium tracking-[-0.05em]">{p.price}</span>
                  <span className="text-[13px] text-muted-foreground">{p.period}</span>
                </p>
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
                <ul className="mt-10 space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[14px]">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="flex-1" />
                <Link
                  to="/download"
                  className="group mt-12 inline-flex w-fit items-center gap-3 bg-primary px-8 py-4 text-sm uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:shadow-[0_0_40px_-8px_var(--primary)]"
                >
                  {p.cta}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-px bg-border lg:grid-cols-3">
          {notes.map(([t, b], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full p-10">
                <h3 className="text-xl font-medium tracking-[-0.02em]">{t}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
