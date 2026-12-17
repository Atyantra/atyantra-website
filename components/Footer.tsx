import Link from "next/link";
import { Logo } from "./Logo";
import { company, footerGroups } from "@/content/site";
import { CONTAINER, FOCUS, FRAME } from "@/lib/ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={`${FRAME} rule pt-16 pb-8`}>
      <div className={CONTAINER}>
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo className="text-lg text-ink" />
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink/70">
              Technology products for the people who keep networks running.
            </p>
            <p className="mt-4 text-sm text-ink/70">{company.locations}</p>
            <p className="mt-1 text-sm text-ink/70">
              <a
                href={`mailto:${company.email.sales}`}
                className={`underline-offset-4 hover:text-ink hover:underline ${FOCUS}`}
              >
                {company.email.sales}
              </a>
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerGroups.map((g) => (
              <div key={g.label}>
                <p className="text-[13px] font-medium text-ink/60">{g.label}</p>
                <ul className="mt-4 space-y-3">
                  {g.items.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className={`text-sm text-ink/75 transition-colors duration-150 hover:text-ink ${FOCUS}`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-14 border-t border-ink/10 pt-6 text-xs tracking-wide text-ink/65">
          © {year} {company.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
