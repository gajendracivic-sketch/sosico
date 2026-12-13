import { NextResponse } from "next/server";

type Inquiry = {
  role: string;
  interests: string[];
  products: string[];
  area?: string;
  destination: string;
  timeline: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  message?: string;
  website?: string; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: Inquiry;
  try {
    body = (await req.json()) as Inquiry;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Silently accept bot submissions that fill the hidden honeypot field.
  if (body.website) return NextResponse.json({ ok: true });

  const missing = (["role", "destination", "name", "company", "email"] as const).filter((k) => !String(body[k] ?? "").trim());
  if (missing.length) return NextResponse.json({ ok: false, error: `Missing: ${missing.join(", ")}` }, { status: 422 });
  if (!EMAIL_RE.test(body.email)) return NextResponse.json({ ok: false, error: "Please provide a valid email address." }, { status: 422 });

  const payload = { ...body, receivedAt: new Date().toISOString(), source: "sosicoindia.com/about#inquiry" };

  // Forward to any webhook (Zapier, Make, Formspree, Google Apps Script, CRM) when configured.
  const hook = process.env.INQUIRY_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!res.ok) return NextResponse.json({ ok: false, error: "Could not deliver inquiry. Please email us directly." }, { status: 502 });
  } else {
    console.info("[inquiry]", JSON.stringify(payload));
  }

  return NextResponse.json({ ok: true });
}
