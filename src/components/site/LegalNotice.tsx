import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Shield, X } from "lucide-react";

const KEY = "orieon_legal_notice_v1";

export function LegalNotice() {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(localStorage.getItem(KEY) !== "1"); }, []);
  const close = () => { localStorage.setItem(KEY, "1"); setOpen(false); };
  if (!open) return null;
  return <div className="fixed inset-0 z-[100] grid place-items-center bg-black/75 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="legal-notice-title">
    <div className="relative w-full max-w-2xl border border-border bg-background p-7 shadow-2xl sm:p-10">
      <div className="absolute inset-x-0 top-0 h-px bg-primary" />
      <button onClick={close} className="absolute right-5 top-5 text-muted-foreground hover:text-foreground" aria-label="Close"><X className="h-4 w-4"/></button>
      <Shield className="h-7 w-7 text-primary" strokeWidth={1.5}/>
      <p className="mt-6 text-[10px] uppercase tracking-[.28em] text-primary">Legal notice</p>
      <h2 id="legal-notice-title" className="mt-3 text-3xl font-medium tracking-[-.03em]">Original work. Protected code.</h2>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>Orieon’s source code, design, backend, and integration layer are proprietary works protected under the Indian Copyright Act, 1957.</p>
        <p>Unauthorised resale, redistribution, licence tampering and cracked builds are prohibited under the applicable licence and law. Third-party AI models remain governed by their own licences.</p>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <Link to="/eula" onClick={close} className="text-xs uppercase tracking-[.18em] text-primary hover:text-foreground">Read the EULA →</Link>
        <button onClick={close} className="bg-primary px-6 py-3 text-xs uppercase tracking-[.18em] text-primary-foreground">I understand</button>
      </div>
    </div>
  </div>;
}
