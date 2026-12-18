"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { BrandText } from "./BrandText";
import { nav, earlyAccess, type NavGroup } from "@/content/site";
import { BTN_PRIMARY, CTA_TEXT, FOCUS, WIDE } from "@/lib/ui";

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

  const solid = scrolled || sheet;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-[var(--ease-out)] ${
        solid ? "border-ink/10 bg-ground/90 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <nav ref={navRef} aria-label="Main" className={`${WIDE} flex h-16 items-center justify-between`}>
        <Link href="/" className={`text-ink ${FOCUS}`}>
          <Logo className="text-[15px] sm:text-base" />
          <span className="sr-only"> home</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((g) => {
            const active = groupActive(pathname, g);
            const base = `flex items-center gap-1 rounded-lg px-3 py-2 text-ink/70 transition-colors duration-150 hover:text-ink ${CTA_TEXT} ${FOCUS} ${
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
                    className={`menu-panel w-[320px] rounded-xl border border-ink/10 bg-white p-1.5 shadow-[0_8px_24px_rgb(0_0_0/0.08)] ${
                      open ? "visible scale-100 opacity-100" : "invisible scale-[0.97] opacity-0"
                    }`}
                  >
                    <ul>
                      {g.items?.map((i) => (
                        <li key={i.href}>
                          <Link
                            href={i.href}
                            aria-current={pathname === i.href ? "page" : undefined}
                            className={`block rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-ground ${FOCUS}`}
                          >
                            <span className="block text-[15px] font-medium text-ink">
                              <BrandText text={i.label} />
                            </span>
                            {i.note && (
                              <span className="mt-0.5 block text-[13px] text-ink/60">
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
          <Link href={earlyAccess.href} className={`${BTN_PRIMARY} !h-9 !px-4 !text-[14px]`}>
            {earlyAccess.label}
          </Link>
          <button
            type="button"
            aria-label={sheet ? "Close menu" : "Open menu"}
            aria-expanded={sheet}
            aria-controls="mobile-menu"
            onClick={() => setSheet((v) => !v)}
            className={`rounded-[10px] border border-ink/15 bg-white p-2 text-ink transition-transform duration-150 active:scale-[0.98] lg:hidden ${FOCUS}`}
          >
            {sheet ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {sheet && (
        <div
          id="mobile-menu"
          className="mx-auto mb-3 w-[90%] max-h-[calc(100svh-90px)] overflow-y-auto rounded-2xl border border-ink/10 bg-white p-4 shadow-[0_8px_24px_rgb(0_0_0/0.08)] lg:hidden"
        >
          {nav.map((g) => (
            <div key={g.label} className="border-b border-ink/10 py-3 last:border-0">
              {g.href ? (
                <Link
                  href={g.href}
                  aria-current={isActive(pathname, g.href) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2 text-[17px] font-medium text-ink ${FOCUS}`}
                >
                  {g.label}
                </Link>
              ) : (
                <>
                  <p className="px-3 pb-1 text-[13px] font-medium text-ink/60">{g.label}</p>
                  <ul>
                    {g.items?.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          aria-current={pathname === i.href ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2 text-[17px] font-medium text-ink active:bg-ground ${FOCUS}`}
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
