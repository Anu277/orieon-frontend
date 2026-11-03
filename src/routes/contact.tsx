import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { apiRequest } from "@/lib/api";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Orieon · Support, Feedback and Licensing" },
      { name: "description", content: "Contact Anurag directly for Orieon support, feedback, licensing questions or product enquiries." },
      { property: "og:title", content: "Contact Orieon" },
      { property: "og:description", content: "Support, feedback and licensing questions go directly to Orieon’s solo developer." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://orieon.in/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://orieon.in/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [state, setState] = useState<"idle"|"sending"|"sent"|"error">("idle");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState("sending");
    try { await apiRequest("/api/contact", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form) }); setState("sent"); setForm({name:"",email:"",message:""}); }
    catch { setState("error"); }
  }
  return <PageShell eyebrow="Contact" title={<>Talk to me.<span className="block text-primary">I read everything.</span></>} lead="Questions, feedback, licensing or support—send a note directly to Anurag.">
    <section className="mx-auto grid max-w-[1200px] gap-px bg-border px-6 py-24 lg:grid-cols-[.7fr_1.3fr] lg:px-12 lg:py-32">
      <div className="bg-background p-10"><Mail className="h-7 w-7 text-primary"/><h2 className="mt-7 text-2xl font-medium">Email directly</h2><a href="mailto:hello@orieon.in" className="mt-4 block text-muted-foreground hover:text-primary">hello@orieon.in</a></div>
      <form onSubmit={submit} className="bg-background p-10 lg:p-14"><div className="grid gap-6 sm:grid-cols-2"><Field label="Name"><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></Field><Field label="Email"><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></Field></div><Field label="Message"><textarea required rows={7} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></Field>{state==="sent"&&<p className="mt-5 text-sm text-emerald-400">Message sent. I’ll get back to you soon.</p>}{state==="error"&&<p className="mt-5 text-sm text-red-400">Could not send the message. Email me directly instead.</p>}<button disabled={state==="sending"} className="mt-7 inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs uppercase tracking-[.18em] text-primary-foreground disabled:opacity-60">{state==="sending"?"Sending…":"Send message"}<Send className="h-4 w-4"/></button></form>
    </section>
  </PageShell>;
}
function Field({label,children}:{label:string;children:React.ReactNode}) { return <label className="mt-6 block text-[10px] uppercase tracking-[.2em] text-muted-foreground">{label}<div className="mt-3 [&_input]:w-full [&_input]:border [&_input]:border-input [&_input]:bg-surface [&_input]:px-4 [&_input]:py-3 [&_input]:text-foreground [&_textarea]:w-full [&_textarea]:border [&_textarea]:border-input [&_textarea]:bg-surface [&_textarea]:px-4 [&_textarea]:py-3 [&_textarea]:text-foreground">{children}</div></label> }
