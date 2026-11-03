import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PageShell } from "./PageShell";

const legalLinks = [["Privacy","/privacy"],["Terms","/terms"],["Refunds","/refund"],["EULA","/eula"]] as const;

export function LegalPage({ title, updated, intro, children }: { title: string; updated: string; intro: string; children: ReactNode }) {
  return <PageShell eyebrow="Legal" title={title} lead={intro}>
    <section className="mx-auto grid max-w-[1400px] gap-14 px-6 py-24 lg:grid-cols-[240px_1fr] lg:px-12 lg:py-32">
      <aside><p className="text-[10px] uppercase tracking-[.24em] text-muted-foreground">Documents</p><nav className="mt-5 flex flex-col">{legalLinks.map(([label,to]) => <Link key={to} to={to} activeProps={{className:"border-primary text-primary"}} className="border-l border-border px-4 py-3 text-sm text-muted-foreground hover:text-foreground">{label}</Link>)}</nav></aside>
      <article className="max-w-3xl"><p className="mb-12 border-b border-border pb-6 font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">{updated}</p><div className="legal-copy space-y-12">{children}</div></article>
    </section>
  </PageShell>;
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2 className="text-xl font-medium tracking-[-.02em]">{title}</h2><div className="mt-4 space-y-4 text-[15px] leading-7 text-muted-foreground">{children}</div></section>;
}
