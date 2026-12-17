"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { BrandText } from "./BrandText";
import { nav, earlyAccess, type NavGroup } from "@/content/site";
import { BTN_PRIMARY, CTA_TEXT, FOCUS, LABEL, WIDE } from "@/lib/ui";

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

function groupActive(pathname: string, g: NavGroup) {
  if (g.href) return isActive(pathname, g.href);
  return Boolean(g.items?.some((i) => pathname === i.href));
}

const canHover = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  // Moving from one open menu to another swaps instantly, with no fade (emil-design-eng).
  const [switching, setSwitching] = useState(false);
  const openTo = (label: string | null) => {
    setSwitching(label !== null && openMenu !== null && label !== openMenu);
    setOpenMenu(label);
  };
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // Close menus when the route changes (state adjusted during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    { setSwitching(false); setOpenMenu(null); }
    setSheet(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu && !sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openMenu) {
        document.getElementById(`trigger-${openMenu}`)?.focus();
        { setSwitching(false); setOpenMenu(null); }
      }
      setSheet(false);
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) { setSwitching(false); setOpenMenu(null); }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [openMenu, sheet]);

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };
  const hoverOpen = (label: string) => {
    if (!canHover()) return;
    cancelClose();
    openTo(label);
  };
  const hoverClose = () => {
    if (!canHover()) return;
    cancelClose();
    closeTimer.current = window.setTimeout(() => { setSwitching(false); setOpenMenu(null); }, 120);
  };

  const pill = scrolled || sheet;

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3">
      <nav
        ref={navRef}
        aria-label="Main"
        className={`${WIDE} flex items-center justify-between rounded-full border py-2 pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-out)] sm:pl-6 ${
          pill
            ? "border-ink/10 bg-white/80 shadow-[0_8px_30px_rgb(11_14_20/0.08)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className={`text-ink ${FOCUS}`}>
          <Logo className="text-[15px] sm:text-base" />
          <span className="sr-only"> home</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((g) => {
            const active = groupActive(pathname, g);
            const base = `flex items-center gap-1 rounded-full px-3.5 py-2 text-ink/80 transition-colors duration-150 hover:text-ink ${CTA_TEXT} ${FOCUS} ${
              active ? "text-ink" : ""
            }`;
            if (g.href) {
              return (
                <li key={g.label}>
                  <Link href={g.href} aria-current={active ? "page" : undefined} className={base}>
                    {g.label}
                  </Link>
                </li>
              );
            }
            const open = openMenu === g.label;
            const id = `menu-${g.label}`;
            return (
              <li
                key={g.label}
                className="relative"
                onPointerEnter={() => hoverOpen(g.label)}
                onPointerLeave={hoverClose}
              >
                <button
                  id={`trigger-${g.label}`}
                  type="button"
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => openTo(open ? null : g.label)}
                  className={base}
                >
                  {g.label}
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ease-[var(--ease-out)] ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {/* pt-3 bridges the gap so the pointer can travel into the panel. */}
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                  <div
                    id={id}
                    data-open={open}
                    data-instant={switching}
                    className={`menu-panel w-[340px] rounded-3xl border border-ink/10 bg-white p-2 shadow-[0_20px_50px_rgb(11_14_20/0.14)] ${
                      open ? "visible scale-100 opacity-100" : "invisible scale-[0.97] opacity-0"
                    }`}
                  >
                    <ul>
                      {g.items?.map((i) => (
                        <li key={i.href}>
                          <Link
                            href={i.href}
                            aria-current={pathname === i.href ? "page" : undefined}
                            className={`block rounded-2xl px-4 py-3 transition-colors duration-150 hover:bg-ground ${FOCUS}`}
                          >
                            <span className="block text-[15px] font-medium text-ink">
                              <BrandText text={i.label} />
                            </span>
                            {i.note && (
                              <span className="mt-0.5 block text-[13px] text-ink/65">
                                <BrandText text={i.note} />
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link href={earlyAccess.href} className={`${BTN_PRIMARY} !px-4 !py-2`}>
            {earlyAccess.label}
          </Link>
          <button
            type="button"
            aria-label={sheet ? "Close menu" : "Open menu"}
            aria-expanded={sheet}
            aria-controls="mobile-menu"
            onClick={() => setSheet((v) => !v)}
            className={`rounded-full border border-ink/15 bg-white/70 p-2 text-ink transition-transform duration-150 active:scale-[0.97] lg:hidden ${FOCUS}`}
          >
            {sheet ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {sheet && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 w-[90vw] max-h-[calc(100svh-90px)] overflow-y-auto rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_20px_60px_rgb(11_14_20/0.18)] lg:hidden"
        >
          {nav.map((g) => (
            <div key={g.label} className="border-b border-ink/10 py-3 last:border-0">
              {g.href ? (
                <Link
                  href={g.href}
                  aria-current={isActive(pathname, g.href) ? "page" : undefined}
                  className={`block rounded-2xl px-3 py-2 text-[17px] font-medium text-ink ${FOCUS}`}
                >
                  {g.label}
                </Link>
              ) : (
                <>
                  <p className={`px-3 pb-1 text-ink/60 ${LABEL}`}>{g.label}</p>
                  <ul>
                    {g.items?.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          aria-current={pathname === i.href ? "page" : undefined}
                          className={`block rounded-2xl px-3 py-2 text-[17px] font-medium text-ink active:bg-ground ${FOCUS}`}
                        >
                          <BrandText text={i.label} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
