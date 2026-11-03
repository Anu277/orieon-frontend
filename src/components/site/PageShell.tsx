import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";

export function PageShell({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen page-enter">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="pointer-events-none absolute left-1/2 top-[-12rem] h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[150px] animate-glow-pulse" />
          <div className="relative mx-auto max-w-[1400px] px-6 pb-20 pt-40 lg:px-12 lg:pb-28 lg:pt-48">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.34em] text-primary">{eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-7 max-w-[16ch] text-[2.8rem] font-medium leading-[0.95] tracking-[-0.05em] sm:text-[4.5rem] lg:text-[6rem]">
                {title}
              </h1>
            </Reveal>
            {lead ? (
              <Reveal delay={150}>
                <p className="mt-10 max-w-2xl border-t border-border pt-8 text-lg leading-relaxed text-muted-foreground">
                  {lead}
                </p>
              </Reveal>
            ) : null}
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
