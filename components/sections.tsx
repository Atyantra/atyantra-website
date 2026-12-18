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
export type Tone = "ground" | "white" | "dark";

const TONE: Record<Tone, string> = {
  ground: "bg-ground text-ink",
  white: "tone-white bg-white text-ink",
  dark: "bg-[#0b0e14] text-inkfg",
};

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

/** "Learn more" line inside a linked card: underline draws on hover. */
function CardCta({ children }: { children: ReactNode }) {
  return (
    <span className={`mt-8 inline-flex items-center gap-2 self-start font-medium ${BODY}`}>
      <span className="draw-line">{children}</span>
      <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className="nudge" />
    </span>
  );
}

/**
 * Top-of-page hero for inner pages: the page's one entrance animation. With
 * `visual`, text and visual split the width and centre against each other.
 * `label` names the product or audience in a quiet line above the h1.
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
            <p className="text-[15px] font-medium text-accent">
              <BrandText text={label} />
            </p>
          </Reveal>
          <Reveal enter delay={50}>
            <h1 className={`mt-5 max-w-[18ch] text-ink ${H1} ${visual ? "lg:text-[clamp(42px,4.2vw,64px)]" : ""}`}>{title}</h1>
          </Reveal>
          {lede && (
            <Reveal enter delay={100} className="mt-6 max-w-[38rem]">
              <p className={`text-ink/75 ${SUB}`}>{lede}</p>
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

/** Section heading: title and lede, left aligned. */
export function SectionHead({
  title,
  lede,
  actions,
  dark = false,
}: {
  label?: string;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
      <h2 className={`max-w-[20ch] ${dark ? "text-white" : "text-ink"} ${H2}`}>{title}</h2>
      {(lede || actions) && (
        <div className="max-w-[38rem]">
          {lede && <p className={`${dark ? "text-inkfg/75" : "text-ink/75"} ${SUB}`}>{lede}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      )}
    </div>
  );
}

/** A section on its own ground; neighbours are told apart by ground, not rules. */
export function Section({
  id,
  label,
  title,
  lede,
  tone = "ground",
  actions,
  children,
}: {
  id?: string;
  label?: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: Tone;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-label={label} className={`${TONE[tone]} ${SECTION_PAD} scroll-mt-16`}>
      <div className={STACK}>
        <SectionHead title={title} lede={lede} actions={actions} dark={tone === "dark"} />
        {children}
      </div>
    </section>
  );
}

/** Bold lead sentence running into quieter detail. */
export function Lead({ lead, children, dark = false }: { lead: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <p className={`${SUB} ${dark ? "text-inkfg/75" : "text-ink/75"}`}>
      <span className={`font-medium ${dark ? "text-white" : "text-ink"}`}>{lead}</span>
      {children && <> {children}</>}
    </p>
  );
}

/** Points as quiet cards: a title and a few sentences each. Not numbered. */
export function Columns({
  items,
  cols = 3,
  dark = false,
}: {
  items: { title: ReactNode; body: ReactNode }[];
  cols?: 1 | 2 | 3 | 4;
  dark?: boolean;
}) {
  const grid = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" }[cols];
  return (
    <ul className={`grid gap-4 ${grid}`}>
      {items.map((it, i) => (
        <li key={i} className={`p-8 ${dark ? TILE_DARK : TILE}`}>
          <h3 className={`${dark ? "text-white" : "text-ink"} ${H3}`}>{it.title}</h3>
          <div className={`mt-3 max-w-[40ch] ${dark ? "text-inkfg/75" : "text-ink/75"} ${BODY}`}>{it.body}</div>
        </li>
      ))}
    </ul>
  );
}

/** A real sequence: numbered rows, number, title, explanation. */
export function NumberedList({ items }: { items: { title: string; body: ReactNode; tag?: string }[] }) {
  return (
    <ol className="grid gap-4">
      {items.map((d, i) => (
        <li
          key={d.title}
          className={`grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 gap-y-2 p-6 md:p-8 lg:grid-cols-[48px_minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-x-10 ${TILE}`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ground text-[14px] font-medium text-ink tabular-nums">
            {i + 1}
          </span>
          <h3 className={`pt-0.5 text-ink ${H3}`}>
            <BrandText text={d.title} />
            {d.tag && <span className={`ml-3 ${LABEL} text-ink/60`}>{d.tag}</span>}
          </h3>
          <div className={`col-start-2 max-w-[60ch] text-ink/75 lg:col-start-3 ${BODY}`}>{d.body}</div>
        </li>
      ))}
    </ol>
  );
}

/** Links to related pages as cards: title, a line, a call to action. */
export function LinkRows({
  items,
  dark = false,
}: {
  items: { title: string; note: ReactNode; href: string; cta?: string }[];
  dark?: boolean;
}) {
  const cols = items.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <ul className={`grid gap-4 ${cols}`}>
      {items.map((it) => (
        <li key={it.href} className="flex">
          <Link
            href={it.href}
            className={`card-link flex w-full flex-col justify-between p-8 ${dark ? TILE_DARK : TILE} ${FOCUS}`}
          >
            <div>
              <h3 className={`${dark ? "text-white" : "text-ink"} ${H3}`}>
                <BrandText text={it.title} />
              </h3>
              <p className={`mt-3 max-w-[44ch] ${dark ? "text-inkfg/75" : "text-ink/75"} ${BODY}`}>{it.note}</p>
            </div>
            <CardCta>{it.cta ?? "Learn more"}</CardCta>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Card. Put a visual in `children`; it sits under the copy on a lit panel. */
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
          <p className={`text-[14px] font-medium ${dark ? "text-inkfg/70" : "text-ink/60"}`}>
            <BrandText text={label} />
          </p>
        )}
        {title && (
          <h3 className={`${label ? "mt-2" : ""} text-[clamp(22px,1.9vw,28px)] font-medium leading-tight tracking-[-0.02em]`}>
            {title}
          </h3>
        )}
        {(lead || body) && (
          <div className="mt-3 max-w-[46ch]">
            {lead ? (
              <Lead lead={lead} dark={dark}>
                {body}
              </Lead>
            ) : (
              <p className={`${BODY} ${dark ? "text-inkfg/75" : "text-ink/75"}`}>{body}</p>
            )}
          </div>
        )}
        {href && cta && <CardCta>{cta}</CardCta>}
      </div>
      {children && <div className="mt-8 flex flex-1 flex-col justify-end">{children}</div>}
    </>
  );
  const surface = `flex h-full flex-col overflow-hidden p-8 ${dark ? TILE_DARK : `${TILE} text-ink`} ${className}`;
  if (href) {
    return (
      <Link href={href} className={`card-link ${surface} ${FOCUS}`}>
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
    <section className="bg-ground pt-8 pb-24 md:pb-32">
      <div className="lit-dark mx-auto grid w-[90%] gap-10 overflow-hidden rounded-[20px] px-8 py-16 md:px-14 md:py-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <h2 className={`max-w-[20ch] text-white ${H2}`}>{title}</h2>
          {lede && <p className={`mt-5 max-w-[40rem] text-inkfg/80 ${SUB}`}>{lede}</p>}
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
    <p className="inline-flex items-center gap-2 text-[14px] font-medium leading-5 text-ink/75">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
      {children}
    </p>
  );
}
