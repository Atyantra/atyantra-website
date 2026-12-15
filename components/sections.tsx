import Link from "next/link";
import type { ReactNode } from "react";
import { BrandText } from "./BrandText";
import { Reveal } from "./Reveal";
import {
  BODY,
  BTN_PRIMARY,
  BTN_SECONDARY,
  CHIP,
  CONTAINER,
  FOCUS,
  H1,
  H2,
  H3,
  LABEL,
  SECTION_PAD,
  STACK,
  SUB,
} from "@/lib/ui";

export type Cta = { label: string; href: string };

/** Top-of-page hero for inner pages (home has its own full-screen hero). */
export function PageHero({
  label,
  title,
  lede,
  primary,
  secondary,
  children,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  primary?: Cta;
  secondary?: Cta;
  children?: ReactNode;
}) {
  return (
    <section className="pt-36 pb-20 md:pt-44 md:pb-28">
      <div className={CONTAINER}>
        <Reveal delay={100} className="mb-5 inline-block">
          <span className={CHIP}><BrandText text={label} /></span>
        </Reveal>
        <Reveal delay={200}>
          <h1 className={`max-w-4xl text-ink ${H1}`}>{title}</h1>
        </Reveal>
        {lede && (
          <Reveal delay={300} className="mt-6 max-w-[62ch]">
            <p className={`text-ink/80 ${SUB}`}>{lede}</p>
          </Reveal>
        )}
        {(primary || secondary) && (
          <Reveal delay={400} className="mt-8 flex flex-wrap gap-3">
            {primary && (
              <Link href={primary.href} className={BTN_PRIMARY}>
                {primary.label}
              </Link>
            )}
            {secondary && (
              <Link href={secondary.href} className={BTN_SECONDARY}>
                {secondary.label}
              </Link>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({
  label,
  title,
  lede,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <div>
      <Reveal delay={100} className="inline-block">
        <span className={CHIP}><BrandText text={label} /></span>
      </Reveal>
      <Reveal delay={200}>
        <h2 className={`mt-5 max-w-3xl text-ink ${H2}`}>{title}</h2>
      </Reveal>
      {lede && (
        <Reveal delay={300} className="mt-5 max-w-[62ch]">
          <p className={`text-ink/80 ${SUB}`}>{lede}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Section({
  id,
  label,
  title,
  lede,
  children,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`${SECTION_PAD} scroll-mt-20`}>
      <div className={STACK}>
        <SectionHead label={label} title={title} lede={lede} />
        {children}
      </div>
    </section>
  );
}

/** Numbered list with large mono numerals (the landing "disciplines" style). */
export function NumberedList({
  items,
}: {
  items: { title: string; body: ReactNode; tag?: string }[];
}) {
  return (
    <ol className="max-w-4xl border-t border-ink/15">
      {items.map((d, i) => (
        <Reveal
          as="li"
          key={d.title}
          delay={100 + i * 80}
          className="flex items-baseline gap-6 border-b border-ink/15 py-8 sm:gap-10"
        >
          <span
            aria-hidden="true"
            className="w-12 shrink-0 font-mono text-[clamp(24px,3vw,36px)] tracking-tight text-ink/60"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex-1">
            <h3 className={`text-ink ${H3}`}>
              {d.title}
              {d.tag && (
                <span className={`ml-3 align-middle text-ink/70 ${LABEL} !text-[11px]`}>
                  {d.tag}
                </span>
              )}
            </h3>
            <div className={`mt-2 max-w-[62ch] text-ink/75 ${BODY}`}>{d.body}</div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Large clickable card that links somewhere. */
export function PathCard({
  label,
  title,
  body,
  href,
  cta,
  dark = false,
}: {
  label: string;
  title: string;
  body: ReactNode;
  href: string;
  cta: string;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex h-full flex-col justify-between rounded-2xl border p-7 transition-[transform,background-color] duration-300 hover:-translate-y-1 md:p-9 ${FOCUS} ${
        dark
          ? "border-ink bg-ink text-inkfg"
          : "border-ink/15 bg-white/55 text-ink backdrop-blur-md hover:bg-white/80"
      }`}
    >
      <div>
        <p className={`${LABEL} ${dark ? "text-inkfg/75" : "text-ink/65"}`}><BrandText text={label} /></p>
        <h3 className="mt-4 text-[clamp(24px,2.6vw,34px)] font-normal leading-tight tracking-[-0.02em]">
          {title}
        </h3>
        <div className={`mt-4 max-w-[48ch] ${BODY} ${dark ? "text-inkfg/85" : "text-ink/75"}`}>
          {body}
        </div>
      </div>
      <span className={`mt-8 inline-flex items-center gap-2 font-medium ${BODY}`}>
        {cta}
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}

/** Closing band with a headline and buttons. */
export function CtaBand({
  title,
  lede,
  primary,
  secondary,
}: {
  title: ReactNode;
  lede?: ReactNode;
  primary: Cta;
  secondary?: Cta;
}) {
  return (
    <section className={SECTION_PAD}>
      <div className={CONTAINER}>
        <Reveal delay={100}>
          <h2 className={`max-w-3xl text-ink ${H2}`}>{title}</h2>
        </Reveal>
        {lede && (
          <Reveal delay={200} className="mt-5 max-w-[62ch]">
            <p className={`text-ink/80 ${SUB}`}>{lede}</p>
          </Reveal>
        )}
        <Reveal delay={300} className="mt-8 flex flex-wrap gap-3">
          <Link href={primary.href} className={BTN_PRIMARY}>
            {primary.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className={BTN_SECONDARY}>
              {secondary.label}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/** Small status note, e.g. "Planned" or "Built". */
export function StatusNote({ children }: { children: ReactNode }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/50 px-3 py-1.5 text-ink/75 ${LABEL}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink/70" />
      {children}
    </p>
  );
}
