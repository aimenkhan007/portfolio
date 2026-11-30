"use client";

import { useState, type FormEvent } from "react";
import { contact, profile } from "@/data/profile";
import Section from "./Section";
import { LinkedinIcon, MailIcon, PhoneIcon, WhatsappIcon } from "./Icons";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  const field =
    "w-full rounded-md border border-line bg-surface-2 px-3.5 py-2.5 text-fg placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";

  return (
    <Section id="contact" eyebrow="05 — Contact" title={contact.heading} lead={contact.text}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6" data-reveal>
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
              <MailIcon />
            </span>
            <span>
              <span className="block text-sm text-muted">Email me</span>
              <span className="block font-medium text-fg group-hover:text-accent">{profile.email}</span>
            </span>
          </a>
          <a
            href={`tel:${profile.phoneE164}`}
            className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
              <PhoneIcon />
            </span>
            <span>
              <span className="block text-sm text-muted">Call me</span>
              <span className="block font-medium text-fg group-hover:text-accent">{profile.phoneDisplay}</span>
            </span>
          </a>
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <WhatsappIcon width={18} height={18} /> WhatsApp
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon width={18} height={18} /> LinkedIn
            </a>
          </div>
          <p className="text-sm text-muted">
            Based in {profile.location}. {profile.availability}.
          </p>
        </div>

        <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-surface p-6 sm:p-8" data-reveal>
          {/* Honeypot: bots fill it, humans never see it */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1.5 block text-muted">Name</span>
              <input name="name" required maxLength={100} className={field} placeholder="Your name" />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block text-muted">Email</span>
              <input name="email" type="email" required maxLength={200} className={field} placeholder="you@company.com" />
            </label>
          </div>
          <label className="mt-5 block text-sm">
            <span className="mb-1.5 block text-muted">Message</span>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={3000}
              rows={5}
              className={field}
              placeholder="Tell me about your project…"
            />
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="rounded-md bg-accent px-5 py-3 font-medium text-on-accent transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status.kind === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status.kind === "sent" && <span className="text-accent">Thanks! I&apos;ll reply soon.</span>}
              {status.kind === "error" && (
                <span className="text-red-400">
                  {status.message}{" "}
                  <a href={`mailto:${profile.email}`} className="underline">
                    Email me directly.
                  </a>
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
