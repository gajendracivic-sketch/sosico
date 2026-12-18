"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Factory, HardHat, Landmark, Loader2, PencilRuler, Send, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { products } from "@/lib/products";
import { systems } from "@/lib/systems";
import { company } from "@/lib/company";

const roles = [
  { id: "contractor", label: "Sports Contractor", icon: HardHat },
  { id: "distributor", label: "Export Distributor", icon: Truck },
  { id: "architect", label: "Architect / Consultant", icon: PencilRuler },
  { id: "government", label: "Government / Tender Body", icon: Landmark },
  { id: "oem", label: "OEM / Private Label", icon: Factory },
  { id: "club", label: "School / Club / Owner", icon: Building2 },
];

const steps = ["Profile", "Project", "Contact", "Review"];

type Form = {
  role: string;
  interests: string[];
  products: string[];
  area: string;
  destination: string;
  timeline: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  website: string;
};

const initial: Form = { role: "", interests: [], products: [], area: "", destination: "", timeline: "1 – 3 months", name: "", company: "", email: "", phone: "", message: "", website: "" };

export default function InquiryForm() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [f, setF] = useState<Form>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const slug = q.get("product");
    const message = q.get("message")?.slice(0, 600);
    // Prefill from ?product= / ?message= deep links (only readable after hydration).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (slug && products.some((p) => p.slug === slug)) setF((x) => ({ ...x, products: [slug] }));
    if (message) setF((x) => ({ ...x, message }));
  }, []);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));
  const toggle = (k: "interests" | "products", v: string) => setF((x) => ({ ...x, [k]: x[k].includes(v) ? x[k].filter((y) => y !== v) : [...x[k], v] }));

  const valid = [
    !!f.role,
    !!f.destination.trim() && (f.interests.length > 0 || f.products.length > 0),
    !!f.name.trim() && !!f.company.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email),
    true,
  ];

  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  const submit = async () => {
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Submission failed");
      setStatus("done");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Submission failed");
    }
  };

  const field = "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-court focus:ring-4 focus:ring-court/10";

  if (status === "done") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-line bg-white p-10 text-center">
        <CheckCircle2 size={56} className="mx-auto text-green-600" />
        <h3 className="mt-5 text-2xl font-bold text-navy">Inquiry received</h3>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          Thank you, {f.name.split(" ")[0]}. Our export desk will reply to {f.email} with pricing, TDS and logistics options. For urgent requirements write to{" "}
          <a className="font-semibold text-court" href={`mailto:${company.email}`}>{company.email}</a>, call{" "}
          <a className="font-semibold text-court" href={company.phoneHref}>{company.phone}</a> or WhatsApp{" "}
          <a className="font-semibold text-court" href={company.whatsappHref} target="_blank" rel="noopener noreferrer">{company.whatsapp}</a>.
        </p>
        <button onClick={() => { setF(initial); setStep(0); setStatus("idle"); }} className="mt-6 rounded-full border border-line px-5 py-2 text-sm font-semibold text-navy">
          Send another inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,19,43,0.35)]">
      {/* progress */}
      <div className="border-b border-line bg-offwhite px-6 py-5">
        <ol className="flex items-center gap-2">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2">
              <button
                disabled={i > step && !valid.slice(0, i).every(Boolean)}
                onClick={() => go(i)}
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-xs font-bold transition ${i < step ? "bg-court text-white" : i === step ? "bg-terra text-white" : "bg-white text-slate-400 ring-1 ring-line"}`}
              >
                {i + 1}
              </button>
              <span className={`hidden text-sm font-semibold sm:block ${i === step ? "text-navy" : "text-slate-400"}`}>{s}</span>
              {i < steps.length - 1 && (
                <span className="relative h-0.5 flex-1 overflow-hidden rounded bg-line">
                  <motion.span className="absolute inset-y-0 left-0 bg-court" animate={{ width: i < step ? "100%" : "0%" }} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="relative min-h-[380px] overflow-hidden p-6 sm:p-8">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <div>
                <h3 className="text-xl font-bold text-navy">Which best describes you?</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {roles.map((r) => (
                    <button key={r.id} onClick={() => set("role", r.id)} className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${f.role === r.id ? "border-court bg-court/5 ring-4 ring-court/10" : "border-line hover:border-slate-300"}`}>
                      <span className={`grid h-10 w-10 place-items-center rounded-xl ${f.role === r.id ? "bg-court text-white" : "bg-offwhite text-court"}`}>
                        <r.icon size={20} />
                      </span>
                      <span className="text-sm font-semibold text-navy">{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-navy">Systems of interest</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {systems.map((s) => (
                      <button key={s.id} onClick={() => toggle("interests", s.id)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${f.interests.includes(s.id) ? "bg-navy text-white" : "bg-offwhite text-slate-600 ring-1 ring-line"}`}>
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy">Specific products <span className="font-normal text-slate-400">(optional)</span></p>
                  <div className="mt-2 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto">
                    {products.map((p) => (
                      <button key={p.slug} onClick={() => toggle("products", p.slug)} className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${f.products.includes(p.slug) ? "bg-terra text-white" : "bg-offwhite text-slate-600 ring-1 ring-line"}`}>
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="text-xs font-medium text-slate-500">
                    Destination country *
                    <input value={f.destination} onChange={(e) => set("destination", e.target.value)} placeholder="e.g. United Arab Emirates" className={`mt-1 ${field}`} />
                  </label>
                  <label className="text-xs font-medium text-slate-500">
                    Area / annual volume
                    <input value={f.area} onChange={(e) => set("area", e.target.value)} placeholder="e.g. 4 tennis courts / 2 × 20′ FCL" className={`mt-1 ${field}`} />
                  </label>
                  <label className="text-xs font-medium text-slate-500">
                    Timeline
                    <select value={f.timeline} onChange={(e) => set("timeline", e.target.value)} className={`mt-1 ${field}`}>
                      {["Immediate", "1 – 3 months", "3 – 6 months", "Tender stage / budgeting"].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-3 sm:grid-cols-2">
                <h3 className="text-xl font-bold text-navy sm:col-span-2">How do we reach you?</h3>
                <label className="text-xs font-medium text-slate-500">
                  Full name *
                  <input value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={`mt-1 ${field}`} />
                </label>
                <label className="text-xs font-medium text-slate-500">
                  Company *
                  <input value={f.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" className={`mt-1 ${field}`} />
                </label>
                <label className="text-xs font-medium text-slate-500">
                  Business email *
                  <input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" className={`mt-1 ${field}`} />
                </label>
                <label className="text-xs font-medium text-slate-500">
                  Phone / WhatsApp
                  <input value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" className={`mt-1 ${field}`} />
                </label>
                <label className="text-xs font-medium text-slate-500 sm:col-span-2">
                  Message
                  <textarea value={f.message} onChange={(e) => set("message", e.target.value)} rows={3} placeholder="Site conditions, required certifications, Incoterms (FOB Mundra / CIF), private-label needs…" className={`mt-1 ${field}`} />
                </label>
                <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} className="hidden" aria-hidden />
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="text-xl font-bold text-navy">Review & send</h3>
                <dl className="mt-4 grid gap-px overflow-hidden rounded-2xl bg-line text-sm sm:grid-cols-2">
                  {[
                    ["Profile", roles.find((r) => r.id === f.role)?.label ?? "—"],
                    ["Destination", f.destination || "—"],
                    ["Systems", f.interests.map((i) => systems.find((s) => s.id === i)?.short).join(", ") || "—"],
                    ["Products", f.products.map((p) => products.find((x) => x.slug === p)?.name).join(", ") || "—"],
                    ["Volume", f.area || "—"],
                    ["Timeline", f.timeline],
                    ["Contact", `${f.name} · ${f.company}`],
                    ["Email / phone", `${f.email}${f.phone ? " · " + f.phone : ""}`],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-white p-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{k}</dt>
                      <dd className="mt-0.5 text-navy">{v}</dd>
                    </div>
                  ))}
                </dl>
                {status === "error" && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-line bg-offwhite px-6 py-4">
        <button onClick={() => go(step - 1)} disabled={step === 0} className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 disabled:opacity-30">
          <ArrowLeft size={16} /> Back
        </button>
        {step < 3 ? (
          <button onClick={() => go(step + 1)} disabled={!valid[step]} className="flex items-center gap-1.5 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-court disabled:cursor-not-allowed disabled:opacity-40">
            Continue <ArrowRight size={16} />
          </button>
        ) : (
          <button onClick={submit} disabled={status === "sending"} className="flex items-center gap-2 rounded-full bg-terra px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-terra/25 hover:bg-terra-dark">
            {status === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Send inquiry
          </button>
        )}
      </div>
    </div>
  );
}
