"use client";

import { useState, type FormEvent } from "react";
import { contact, profile } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import { ArrowUpRightIcon } from "./Icons";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

/* "linkedin.com/in/<handle>" shown as the handle itself. */
const linkedinHandle = new URL(profile.socials.linkedin).pathname.split("/").filter(Boolean).pop() ?? "LinkedIn";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
  { label: "LinkedIn", value: linkedinHandle, href: profile.socials.linkedin, external: true },
  { label: "WhatsApp", value: "Message on WhatsApp", href: profile.whatsapp, external: true },
  { label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phoneE164}`, external: false },
];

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
      const json = (await res.json().catch(() => ({ ok: false }))) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong sending your message.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <Section id="contact" index="06" label="Contact" title={contact.heading} lead={contact.text}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Channels table */}
        <Reveal as="ul" className="self-start border-t border-line lg:col-span-4">
          {channels.map(({ label, value, href, external }) => (
            <li key={label} className="border-b border-line">
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="group flex items-center gap-4 py-4 transition-colors hover:text-accent"
              >
                <span className="label w-20 shrink-0">{label}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-fg group-hover:text-accent">{value}</span>
                <ArrowUpRightIcon width={14} height={14} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            </li>
          ))}
          <li className="label py-4 leading-relaxed">
            Based in {profile.location}, working {profile.workMode.toLowerCase()}. {profile.availability}.
          </li>
        </Reveal>

        {/* Editorial form: underline fields only */}
        <Reveal as="form" delay={120} onSubmit={onSubmit} className="lg:col-span-7 lg:col-start-6">
          {/* Honeypot: bots fill it, humans never see it */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid gap-8 sm:grid-cols-2">
            <label className="block">
              <span className="label block">Name</span>
              <input name="name" required maxLength={100} autoComplete="name" className="field" placeholder="Your name" />
            </label>
            <label className="block">
              <span className="label block">Email</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" className="field" placeholder="you@company.com" />
            </label>
          </div>
          <label className="mt-8 block">
            <span className="label block">Project / message</span>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={3000}
              rows={5}
              className="field resize-y"
              placeholder="What are you building, and what does it need to do?"
            />
          </label>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary">
              {status.kind === "sending" ? "Sending…" : contact.cta}
            </button>
            <p role="status" aria-live="polite" className="font-mono text-xs">
              {status.kind === "sent" && <span className="text-accent">[ok] Thanks, your message was sent. I&apos;ll reply by email.</span>}
              {status.kind === "error" && (
                <span className="text-red-400">
                  [err] {status.message}{" "}
                  <a href={`mailto:${profile.email}`} className="underline">
                    Email me directly.
                  </a>
                </span>
              )}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
