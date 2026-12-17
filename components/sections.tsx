import Link from "next/link";
import type { ReactNode } from "react";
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

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Top-of-page hero for inner pages: the page's one entrance animation. With
 * `visual`, text and visual split the width and centre against each other.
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
    <section className="pt-36 pb-24 md:pt-44 md:pb-32">
      <div className={`${CONTAINER} ${visual ? "grid items-center gap-12 lg:grid-cols-2" : ""}`}>
        <div>
          <Reveal enter>
            <p className={CHIP}>
              <BrandText text={label} />
            </p>
          </Reveal>
          <Reveal enter delay={50}>
            <h1 className={`mt-6 max-w-[18ch] text-ink ${H1}`}>{title}</h1>
          </Reveal>
          {lede && (
            <Reveal enter delay={100} className="mt-6 max-w-[36rem]">
              <p className={`text-ink/70 ${SUB}`}>{lede}</p>
            </Reveal>
          )}
          <Reveal enter delay={150} className="mt-10">
            <Buttons primary={primary} secondary={secondary} />
          </Reveal>
          {children}
        </div>
        {visual}
      </div>
    </section>
  );
}

/** Section heading: mono marker on the left, title and lede on the right. */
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
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
      <p className={`${CHIP} lg:pt-3`}>
        <BrandText text={label} />
      </p>
      <div>
        <h2 className={`max-w-[22ch] text-ink ${H2}`}>{title}</h2>
        {lede && <p className={`mt-5 max-w-[40rem] text-ink/70 ${SUB}`}>{lede}</p>}
      </div>
    </div>
  );
}

/** A section separated from the one above by a hairline. */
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
    <section id={id} className={`rule ${SECTION_PAD} scroll-mt-24`}>
      <div className={STACK}>
        <SectionHead label={label} title={title} lede={lede} />
        {children}
      </div>
    </section>
  );
}

/** Bold lead sentence running into quieter detail. */
export function Lead({ lead, children, dark = false }: { lead: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <p className={`${SUB} ${dark ? "text-inkfg/70" : "text-ink/70"}`}>
      <span className={`font-medium ${dark ? "text-white" : "text-ink"}`}>{lead}</span>
      {children && <> {children}</>}
    </p>
  );
}

/**
 * Editorial columns: a mono index, a title and a few sentences, each column
 * opened by a hairline. No icons, no boxes.
 */
export function Columns({
  items,
  cols = 3,
}: {
  items: { title: ReactNode; body: ReactNode }[];
  cols?: 2 | 3 | 4;
}) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" }[cols];
  return (
    <ol className={`grid gap-x-8 gap-y-12 ${grid}`}>
      {items.map((it, i) => (
        <li key={i} className="border-t border-ink/15 pt-5">
          <span className={`${LABEL} text-ink/60`}>{pad(i + 1)}</span>
          <h3 className={`mt-4 text-ink ${H3}`}>{it.title}</h3>
          <div className={`mt-2 max-w-[38ch] text-ink/70 ${BODY}`}>{it.body}</div>
        </li>
      ))}
    </ol>
  );
}

/** Numbered rows, like a printed procedure: number, title, explanation. */
export function NumberedList({ items }: { items: { title: string; body: ReactNode; tag?: string }[] }) {
  return (
    <ol className="border-b border-ink/15">
      {items.map((d, i) => (
        <li
          key={d.title}
          className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 gap-y-2 border-t border-ink/15 py-6 lg:grid-cols-[40px_minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-x-12"
        >
          <span className={`${LABEL} pt-1 text-ink/60`}>{pad(i + 1)}</span>
          <h3 className={`text-ink ${H3}`}>
            <BrandText text={d.title} />
            {d.tag && <span className={`ml-3 ${LABEL} text-ink/60`}>{d.tag}</span>}
          </h3>
          <div className={`col-start-2 max-w-[60ch] text-ink/70 lg:col-start-3 ${BODY}`}>{d.body}</div>
        </li>
      ))}
    </ol>
  );
}

/** Links to related pages as rows: title, one-line note, arrow. */
export function LinkRows({ items }: { items: { title: string; note: ReactNode; href: string }[] }) {
  return (
    <ul className="border-b border-ink/15">
      {items.map((it) => (
        <li key={it.href} className="border-t border-ink/15">
          <Link
            href={it.href}
            className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] ${FOCUS}`}
          >
            <span className="col-start-1 row-start-1 text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.015em] text-ink">
              <BrandText text={it.title} />
            </span>
            <span className={`col-span-2 col-start-1 row-start-2 text-ink/70 md:col-span-1 md:col-start-2 md:row-start-1 ${BODY}`}>{it.note}</span>
            <ArrowRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="col-start-2 row-start-1 text-ink/60 transition-transform duration-150 ease-[var(--ease-out)] md:col-start-3 [@media(hover:hover)]:group-hover:translate-x-1 [@media(hover:hover)]:group-hover:text-ink"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Card. Put a visual in `children`; it sits under the copy. */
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
          <p className={`${LABEL} ${dark ? "text-inkfg/60" : "text-ink/60"}`}>
            <BrandText text={label} />
          </p>
        )}
        {title && (
          <h3 className="mt-3 text-[clamp(24px,2.2vw,30px)] font-medium leading-tight tracking-[-0.02em]">
            {title}
          </h3>
        )}
        {(lead || body) && (
          <div className={title || label ? "mt-3 max-w-[46ch]" : "max-w-[46ch]"}>
            {lead ? (
              <Lead lead={lead} dark={dark}>
                {body}
              </Lead>
            ) : (
              <p className={`${BODY} ${dark ? "text-inkfg/70" : "text-ink/70"}`}>{body}</p>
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
            strokeWidth={1.5}
            aria-hidden="true"
            className="transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:translate-x-1"
          />
        </span>
      )}
    </>
  );
  const surface = `flex h-full flex-col justify-between overflow-hidden p-6 md:p-8 ${dark ? TILE_DARK : `${TILE} text-ink`} ${className}`;
  if (href) {
    return (
      <Link href={href} className={`group ${surface} ${FOCUS}`}>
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

/** Closing call to action on a dark panel. */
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
    <section className="rule py-12 md:py-16">
      <div className="mx-auto grid w-[90%] gap-10 rounded-[20px] bg-ink px-8 py-16 md:px-12 md:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <h2 className={`max-w-[20ch] text-white ${H2}`}>{title}</h2>
          {lede && <p className={`mt-5 max-w-[40rem] text-inkfg/70 ${SUB}`}>{lede}</p>}
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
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
    </section>
  );
}

/** Small status line, e.g. "Pre-launch". */
export function StatusNote({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-[13px] leading-5 text-ink/70">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[2px] bg-ink/70" />
      {children}
    </p>
  );
}
