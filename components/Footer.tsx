import Link from "next/link";
import { Logo } from "./Logo";
import { company, footerLinks } from "@/content/site";
import { CONTAINER, FOCUS } from "@/lib/ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-ink/15 bg-white/60 pt-16 pb-8">
      <div className={CONTAINER}>
        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
          <div>
            <Logo className="text-lg text-ink" />
            <p className="mt-3 text-sm text-ink/70">{company.locations}</p>
            <p className="mt-1 text-sm text-ink/70">
              <a
                href={`mailto:${company.email.sales}`}
                className={`underline-offset-4 hover:text-ink hover:underline ${FOCUS}`}
              >
                {company.email.sales}
              </a>
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`text-sm text-ink/70 transition-colors duration-300 hover:text-ink ${FOCUS}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-12 border-t border-ink/15 pt-6 text-xs tracking-wide text-ink/65">
          © {year} {company.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
