import { Link } from "@tanstack/react-router";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", to: "/features" },
      { label: "How it works", to: "/how-it-works" },
      { label: "Languages", to: "/languages" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      // { label: "About", to: "/about" }, // hidden for now; the /about page still exists
      { label: "FAQ", to: "/faq" },
      { label: "Contact", to: "/contact" },
      { label: "Download", to: "/download" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
      { label: "Refunds", to: "/refund" },
      { label: "EULA", to: "/eula" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Runs on your machine
            </p>
            <h2 className="mt-5 max-w-xl text-4xl font-medium tracking-[-0.04em] sm:text-6xl">
              Watch anything.<br />
              Understand everything.
            </h2>
          </div>
          <Link
            to="/download"
            className="group inline-flex w-fit items-center gap-3 bg-primary px-8 py-4 text-sm uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:shadow-[0_0_40px_-8px_var(--primary)]"
          >
            Get Orieon
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-20 grid gap-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-5">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {c.title}
              </p>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="nav-link text-[14px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Principles
            </p>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              AI processing happens locally. An account is currently required for access and licensing,
              while your files stay exactly where you put them.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-[12px] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Orieon</span>
          <span>Account required · No media-processing uploads · Local AI</span>
        </div>
      </div>
    </footer>
  );
}
