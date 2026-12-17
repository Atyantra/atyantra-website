import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { BrandText } from "./BrandText";
import { Reveal } from "./Reveal";
import {
  BODY,
  BTN_LIGHT,
  BTN_GHOST_LIGHT,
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
  TILE,
  TILE_DARK,
} from "@/lib/ui";

export type Cta = { label: string; href: string };

function Buttons({ primary, secondary }: { primary?: Cta; secondary?: Cta }) {
  if (!primary && !secondary) return null;
  return (
    <div className="flex flex-wrap gap-3">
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
    </div>
  );
}

/**
 * Top-of-page hero for inner pages. With `visual`, the hero splits: text on
 * the left, the visual (e.g. the wireframe switch) on the right.
 */
export function PageHero({
  label,
  title,
  lede,
  primary,
  secondary,
  visual,
  children,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  primary?: Cta;
  secondary?: Cta;
  visual?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div
        className={`${CONTAINER} ${visual ? "grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]" : ""}`}
      >
        <div>
          <Reveal className="mb-6 inline-block">
            <span className={CHIP}>
              <BrandText text={label} />
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h1 className={`max-w-4xl text-ink ${H1}`}>{title}</h1>
          </Reveal>
          {lede && (
            <Reveal delay={120} className="mt-6 max-w-[58ch]">
              <p className={`text-ink/75 ${SUB}`}>{lede}</p>
            </Reveal>
          )}
          <Reveal delay={180} className="mt-8">
            <Buttons primary={primary} secondary={secondary} />
          </Reveal>
          {children}
        </div>
        {visual}
      </div>
    </section>
  );
}

export function SectionHead({
  label,
  title,
  lede,
  center = false,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto text-center" : ""}>
      <Reveal className="inline-block">
        <span className={CHIP}>
          <BrandText text={label} />
        </span>
      </Reveal>
      <Reveal delay={60}>
        <h2 className={`mt-5 max-w-3xl text-ink ${H2} ${center ? "mx-auto" : ""}`}>{title}</h2>
      </Reveal>
      {lede && (
        <Reveal delay={120} className={`mt-5 max-w-[60ch] ${center ? "mx-auto" : ""}`}>
          <p className={`text-ink/75 ${SUB}`}>{lede}</p>
        </Reveal>
      )}
    </div>
  );
}

/** A section separated from the one above by a hairline rule with end markers. */
export function Section({
  id,
  label,
  title,
  lede,
  center,
  children,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`rule ${SECTION_PAD} scroll-mt-24`}>
      <div className={STACK}>
        <SectionHead label={label} title={title} lede={lede} center={center} />
        {children}
      </div>
    </section>
  );
}

/** Flighty-style copy: a bold lead sentence running into quieter detail. */
export function Lead({ lead, children, dark = false }: { lead: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <p className={`text-[clamp(16px,1.35vw,18px)] leading-relaxed ${dark ? "text-inkfg/70" : "text-ink/70"}`}>
      <strong className={`font-semibold ${dark ? "text-white" : "text-ink"}`}>{lead}</strong>
      {children && <> {children}</>}
    </p>
  );
}

/**
 * Hairline-divided cells with an icon, title and body (the Cloudflare
 * reference). 2, 3 or 4 columns on wide screens.
 */
export function Cells({
  items,
  cols = 3,
}: {
  items: { icon: LucideIcon; title: ReactNode; body: ReactNode }[];
  cols?: 2 | 3 | 4;
}) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <div className={`grid overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 gap-px ${grid}`}>
      {items.map(({ icon: Icon, title, body }, i) => (
        <Reveal key={i} delay={i * 50} className="bg-white/80 p-7 md:p-8">
          <Icon size={22} strokeWidth={1.6} aria-hidden="true" className="text-ink" />
          <h3 className={`mt-6 text-ink ${H3}`}>{title}</h3>
          <div className={`mt-2 text-ink/70 ${BODY}`}>{body}</div>
        </Reveal>
      ))}
    </div>
  );
}

/** Numbered steps with large numerals, divided by hairlines. */
export function NumberedList({
  items,
  cols = 2,
}: {
  items: { title: string; body: ReactNode; tag?: string }[];
  cols?: 1 | 2;
}) {
  return (
    <ol className={`grid overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 gap-px ${cols === 2 ? "md:grid-cols-2" : ""}`}>
      {items.map((d, i) => (
        <Reveal as="li" key={d.title} delay={i * 50} className={`flex gap-6 bg-white/80 p-7 md:p-8 ${cols === 2 ? "md:[&:last-child:nth-child(odd)]:col-span-2" : ""}`}>
          <span
            aria-hidden="true"
            className="w-10 shrink-0 text-[28px] font-medium leading-none tracking-[-0.04em] text-accent"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex-1">
            <h3 className={`text-ink ${H3}`}>
              <BrandText text={d.title} />
              {d.tag && <span className={`ml-3 align-middle text-ink/65 ${LABEL} !text-[11px]`}>{d.tag}</span>}
            </h3>
            <div className={`mt-2 text-ink/70 ${BODY}`}>{d.body}</div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Bento tile. Put a visual in `children`; it sits under the copy. */
export function Tile({
  label,
  title,
  lead,
  body,
  href,
  cta,
  dark = false,
  className = "",
  children,
}: {
  label?: string;
  title?: ReactNode;
  lead?: ReactNode;
  body?: ReactNode;
  href?: string;
  cta?: string;
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const inner = (
    <>
      <div>
        {label && (
          <p className={`${LABEL} ${dark ? "text-inkfg/70" : "text-ink/60"}`}>
            <BrandText text={label} />
          </p>
        )}
        {title && (
          <h3 className="mt-3 text-[clamp(24px,2.4vw,32px)] font-medium leading-tight tracking-[-0.03em]">
            {title}
          </h3>
        )}
        {(lead || body) && (
          <div className={title ? "mt-3 max-w-[52ch]" : "max-w-[52ch]"}>
            {lead ? <Lead lead={lead} dark={dark}>{body}</Lead> : (
              <p className={`${BODY} ${dark ? "text-inkfg/75" : "text-ink/70"}`}>{body}</p>
            )}
          </div>
        )}
      </div>
      {children && <div className="mt-8">{children}</div>}
      {href && cta && (
        <span className={`mt-8 inline-flex items-center gap-2 font-medium ${BODY}`}>
          {cta}
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:translate-x-1"
          />
        </span>
      )}
    </>
  );
  const surface = `flex h-full flex-col justify-between overflow-hidden p-7 md:p-9 ${dark ? TILE_DARK : `${TILE} text-ink`} ${className}`;
  if (href) {
    return (
      <Link
        href={href}
        className={`group ${surface} transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.99] ${FOCUS}`}
      >
        {inner}
      </Link>
    );
  }
  return <div className={surface}>{inner}</div>;
}

/** Kept for pages that link to a path; a Tile with a call to action. */
export function PathCard(props: {
  label: string;
  title: string;
  body: ReactNode;
  href: string;
  cta: string;
  dark?: boolean;
}) {
  return <Tile {...props} />;
}

/** Closing call to action on a dark rounded panel. */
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
    <section className="rule py-10 md:py-14">
      <Reveal className="relative mx-auto w-[90vw] overflow-hidden rounded-[28px] bg-ink px-6 py-20 text-center md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-40 mx-auto h-80 w-[70%] rounded-full bg-accent/35 blur-[90px]"
        />
        <div className="relative mx-auto max-w-3xl">
          <h2 className={`text-white ${H2}`}>{title}</h2>
          {lede && <p className={`mx-auto mt-5 max-w-[56ch] text-inkfg/75 ${SUB}`}>{lede}</p>}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href={primary.href} className={BTN_LIGHT}>
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className={BTN_GHOST_LIGHT}>
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Small status note, e.g. "Planned" or "Built". */
export function StatusNote({ children }: { children: ReactNode }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-ink/75 ${LABEL}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}
