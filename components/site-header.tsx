"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SITE } from "@/lib/portfolio";

const NAV = [
  { href: "/what-we-do/", label: "What We Do" },
  { href: "/#lab", label: "Lab" },
  { href: "/companies/", label: "Software" },
  { href: "/approach/", label: "Approach" },
  { href: "/#about", label: "About" },
  { href: "/partnership/", label: "Partnership" },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  return pathname === href || pathname === href.replace(/\/$/, "");
}

export function SiteHeader() {
  const pathname = usePathname();

  const menu = useRef<HTMLDetailsElement>(null);

  // The native disclosure also works before hydration. Route changes remount
  // it, while same-page destinations need to close it explicitly.
  function closeMenu() {
    if (menu.current?.open) menu.current.open = false;
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu.current?.open) {
        closeMenu();
        menu.current.querySelector("summary")?.focus();
      }
    };
    const onOutside = (e: Event) => {
      if (e.target instanceof Node && !menu.current?.contains(e.target)) closeMenu();
    };
    desktop.addEventListener("change", closeMenu);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link href="/" className="brand" aria-label={`${SITE.name} — home`}>
          {/* Monogram from the approved brand assets. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/branding/mad-monogram-titanium.svg"
            alt=""
            width={40}
            height={27}
            className="brand__mark"
          />
          <span className="brand__text">
            <span className="brand__name">MAD Ventures</span>
            <span className="brand__sub">Holdings LLC</span>
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="site-header__link"
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/partnership/" className="text-link site-header__cta">
          Start a conversation <span className="arrow" aria-hidden="true">↗</span>
        </Link>

        <details key={pathname} className="site-header__menu" ref={menu}>
          <summary id="mobile-nav-trigger" className="site-header__toggle" aria-controls="mobile-nav">
            <span className="visually-hidden menu-open">Open menu</span>
            <span className="visually-hidden menu-close">Close menu</span>
            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path className="menu-open" d="M3 6h14M3 10h14M3 14h14" />
              <path className="menu-close" d="M5 5l10 10M15 5L5 15" />
            </svg>
          </summary>
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
            <div className="shell mobile-nav__inner">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mobile-nav__link"
                  onClick={closeMenu}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/partnership/" className="btn btn-primary mobile-nav__cta" onClick={closeMenu}>
                Start a conversation
              </Link>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
