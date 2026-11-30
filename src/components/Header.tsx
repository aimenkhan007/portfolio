"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cta, nav, profile } from "@/data/profile";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Highlight the nav item for the section currently in the middle of the viewport. */
  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    /* Lock scrolling, make the page behind the menu inert so Tab stays inside it,
       close on Escape, and return focus to the toggle when the menu closes. */
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const toggle = toggleRef.current;
    const behind = [document.getElementById("main"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? "glass rounded-none border-x-0 border-t-0"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="#top"
            className="flex items-center gap-3 font-semibold text-fg"
            aria-label="Back to top"
          >
            {profile.avatar ? (
              <Image
                src={profile.avatar}
                alt=""
                width={64}
                height={64}
                className="size-8 rounded-full object-cover ring-1 ring-line-strong"
              />
            ) : (
              <span className="grid size-8 place-items-center rounded-md bg-gradient-to-br from-accent to-accent-2 font-mono text-sm font-bold text-white">
                {profile.initials}
              </span>
            )}
            <span className="tracking-tight">{profile.name}</span>
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-px after:bg-accent after:transition-opacity ${
                    isActive
                      ? "text-fg after:opacity-100"
                      : "text-muted after:opacity-0 hover:text-fg"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              className="btn btn-primary ml-3 px-4 py-2.5 text-sm"
            >
              {cta.nav}
            </a>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-md text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {/* Mobile menu: a sibling of the header, not a child, because the header's
          backdrop-filter would otherwise become this fixed panel's containing block. */}
      <div
        id="mobile-nav"
        data-open={open}
        inert={!open}
        className={`mobile-nav glass fixed inset-x-0 top-16 bottom-0 z-40 rounded-none border-x-0 border-b-0 md:hidden ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav
          className="mx-auto flex h-full max-w-6xl flex-col px-5 py-6"
          aria-label="Mobile"
        >
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-line py-4 text-lg text-fg transition-colors hover:text-accent"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {item.label}
              <ArrowRightIcon className="text-muted" width={18} height={18} />
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-8 w-full py-3.5"
          >
            {cta.nav}
          </a>
          <p className="mt-auto pt-8 font-mono text-xs text-muted">
            {profile.email} · {profile.location} · {profile.workMode}
          </p>
        </nav>
      </div>
    </>
  );
}
