import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Features", to: "/features" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Languages", to: "/languages" },
  { label: "Pricing", to: "/pricing" },
  // { label: "About", to: "/about" }, // hidden for now; the /about page still exists
  { label: "FAQ", to: "/faq" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass py-0" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-5 lg:px-12">
        <Link to="/" className="group flex items-center gap-3">
          <img src="/orieon-logo-white-200.png" alt="" className="h-8 w-8 object-contain transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105" />
          <span className="text-[15px] font-medium uppercase tracking-[0.22em]">Orieon</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeProps={{ className: "text-foreground" }}
              className="nav-link text-[13px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/download"
            className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-5 py-2.5 text-[13px] uppercase tracking-[0.14em] text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_-6px_var(--primary)]"
          >
            Download
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center border border-border lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="glass animate-fade-in px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.14em] text-muted-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/download"
              onClick={() => setOpen(false)}
              className="border border-primary/40 bg-primary/10 px-5 py-2.5 text-center text-[13px] uppercase tracking-[0.14em] text-primary"
            >
              Download
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
