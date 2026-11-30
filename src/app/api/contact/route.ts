import { NextResponse } from "next/server";

/*
  Contact form endpoint. Sends the message through Resend (https://resend.com).
  Needs two environment variables (see .env.example):
    RESEND_API_KEY   - from the Resend dashboard
    CONTACT_TO_EMAIL - where messages should land (your inbox)
*/

type Body = { name?: unknown; email?: unknown; message?: unknown; website?: unknown };

const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status });

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  // Honeypot: real users never fill this field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json(200, { ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 3000);

  if (!name || !email || !message) return json(400, { ok: false, error: "Please fill in every field." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(400, { ok: false, error: "That email doesn't look right." });
  if (message.length < 10) return json(400, { ok: false, error: "Message is a bit short." });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return json(503, { ok: false, error: "The contact form isn't set up yet." });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return json(502, { ok: false, error: "Couldn't send your message right now." });
  }

  return json(200, { ok: true });
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
