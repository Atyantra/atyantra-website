"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, earlyAccess } from "@/content/site";
import { CONTAINER, CTA_TEXT, FOCUS } from "@/lib/ui";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`hero-over fixed inset-x-0 top-0 z-50 border-b border-ink/15 transition-colors duration-300 ${
        scrolled || open ? "nav-blur backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className={`${CONTAINER} flex items-center justify-between py-4`}>
        <Link href="/" className={`text-ink ${FOCUS}`} onClick={() => setOpen(false)}>
          <Logo className="text-base sm:text-lg" />
          <span className="sr-only"> home</span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-ink/85 transition-colors duration-300 hover:text-ink ${CTA_TEXT} ${FOCUS} ${
                    active ? "text-ink" : ""
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 gap-[3px]"
                    >
                      <i className="h-[3px] w-[3px] rounded-full bg-ink" />
                      <i className="h-[3px] w-[3px] rounded-full bg-ink" />
                      <i className="h-[3px] w-[3px] rounded-full bg-ink" />
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href={earlyAccess.href}
            className={`rounded-md border border-ink/20 bg-ink/10 px-4 py-2 text-ink backdrop-blur-md transition-colors duration-300 hover:bg-ink/15 sm:px-5 ${CTA_TEXT} ${FOCUS}`}
          >
            {earlyAccess.label}
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className={`rounded-full border border-ink/20 bg-ink/10 p-2 text-ink backdrop-blur-md transition-colors duration-300 hover:bg-ink/15 lg:hidden ${FOCUS}`}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="nav-sheet absolute left-4 right-4 top-full mt-2 rounded-[28px] border border-ink/15 bg-ground p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className={`block rounded-full px-3 py-3 text-ink transition-colors duration-300 hover:bg-ink/10 ${CTA_TEXT} ${FOCUS}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
