"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cta, nav, profile } from "@/data/profile";
import { CloseIcon, MenuIcon } from "./Icons";
import Magnetic from "./Magnetic";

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
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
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
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled || open ? "border-line bg-canvas/95" : "border-transparent bg-transparent"
        }`}
      >
        <div className="frame flex h-14 items-center justify-between border-y-0 px-5 sm:px-8">
          <Link href="#top" className="flex items-center gap-3 text-sm font-medium text-fg" aria-label="Back to top">
            {profile.avatar ? (
              <Image src={profile.avatar} alt="" width={64} height={64} className="size-7 object-cover grayscale" />
            ) : (
              <span className="grid size-7 place-items-center bg-fg font-mono text-xs font-bold text-canvas">{profile.initials}</span>
            )}
            <span className="tracking-tight">{profile.name}</span>
            <span className="label hidden lg:inline">/ {profile.role}</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {nav.map((item, i) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`label py-2 transition-colors hover:text-fg ${isActive ? "text-fg" : ""}`}
                >
                  <span className={`mr-1.5 ${isActive ? "text-accent" : "text-line-strong"}`}>0{i + 1}</span>
                  <span className="swap">
                    <span>{item.label}</span>
                    <span aria-hidden="true">{item.label}</span>
                  </span>
                </a>
              );
            })}
            <Magnetic className="ml-2">
              <a href="#contact" className="btn btn-primary h-9 px-4">
                {cta.nav}
              </a>
            </Magnetic>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {/* Mobile menu: a sibling of the header so the header can never become its containing block. */}
      <div
        id="mobile-nav"
        data-open={open}
        inert={!open}
        className={`mobile-nav fixed inset-x-0 top-14 bottom-0 z-40 md:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav className="frame flex h-full flex-col border-y-0 px-5 py-4" aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line py-5 text-2xl font-medium tracking-tight text-fg"
            >
              <span className="index">0{i + 1}</span>
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-8 w-full">
            {cta.nav}
          </a>
          <p className="label mt-auto pt-8">
            {profile.email} · {profile.location} · {profile.workMode}
          </p>
        </nav>
      </div>
    </>
  );
}
