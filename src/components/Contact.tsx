"use client";

import { useState, type FormEvent } from "react";
import { contact, profile } from "@/data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import { ArrowUpRightIcon, LinkedinIcon, MailIcon, PhoneIcon, WhatsappIcon } from "./Icons";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

/* "linkedin.com/in/<handle>" shown as the handle itself. */
const linkedinHandle = new URL(profile.socials.linkedin).pathname.split("/").filter(Boolean).pop() ?? "LinkedIn";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon, external: false },
  { label: "LinkedIn", value: linkedinHandle, href: profile.socials.linkedin, Icon: LinkedinIcon, external: true },
  { label: "WhatsApp", value: profile.phoneDisplay, href: profile.whatsapp, Icon: WhatsappIcon, external: true },
  { label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phoneE164}`, Icon: PhoneIcon, external: false },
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
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  const field =
    "w-full rounded-md border border-line bg-canvas/60 px-3.5 py-2.5 text-fg placeholder:text-muted/50 transition-colors focus:border-accent focus:outline-none";

  return (
    <Section id="contact" eyebrow="07 — Contact" title={contact.heading} lead={contact.text}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <Reveal as="ul" className="panel divide-y divide-line self-start rounded-xl">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="group flex items-center gap-4 p-5 transition-colors hover:bg-white/[0.02]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-accent/10 text-accent">
                  <Icon width={18} height={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] tracking-wide text-muted uppercase">{label}</span>
                  <span className="block truncate text-fg">{value}</span>
                </span>
                <ArrowUpRightIcon width={16} height={16} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            </li>
          ))}
          <li className="p-5 text-sm text-muted">
            Based in {profile.location}, working {profile.workMode.toLowerCase()}. {profile.availability}.
          </li>
        </Reveal>

        <Reveal as="form" delay={120} onSubmit={onSubmit} className="panel rounded-xl p-6 sm:p-8">
          {/* Honeypot: bots fill it, humans never see it */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1.5 block text-muted">Name</span>
              <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block text-muted">Email</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="you@company.com" />
            </label>
          </div>
          <label className="mt-5 block text-sm">
            <span className="mb-1.5 block text-muted">Project / message</span>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={3000}
              rows={6}
              className={field}
              placeholder="What are you building, and what does it need to do?"
            />
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary">
              {status.kind === "sending" ? "Sending…" : contact.cta}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status.kind === "sent" && <span className="text-emerald-400">Thanks! I&apos;ll reply within a day.</span>}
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
        </Reveal>
      </div>
    </Section>
  );
}
