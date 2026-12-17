// Shared layout + type tokens.
// Contrast floor: text uses ink/70 or stronger for body copy and ink/60 for
// small labels (ink/60 on the ground colour is ~5:1, which passes WCAG AA).
// Motion follows emil-design-eng: exact properties, ease-out, press scale 0.97,
// hover effects only on devices that can hover.

/** Full-width page surface (owner asked for the whole width, 2026-12-17). */
export const FRAME = "w-full bg-ground";

/** Owner: content spans 90% of the screen width, centred (2026-12-17). */
export const WIDE = "mx-auto w-[90vw]";
export const CONTAINER = WIDE;

export const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink";

export const H1 =
  "text-[clamp(34px,6vw,76px)] font-medium leading-[1.02] tracking-[-0.04em]";
export const H2 =
  "text-[clamp(28px,4vw,52px)] font-medium leading-[1.06] tracking-[-0.035em]";
export const H3 = "text-[clamp(17px,1.5vw,19px)] font-semibold tracking-[-0.01em]";
export const SUB = "text-[clamp(16px,calc(1.4vw+2pt),19px)] leading-relaxed";
export const BODY = "text-[clamp(14.5px,1.2vw,16px)] leading-relaxed";
export const LABEL =
  "font-mono text-[clamp(11px,0.9vw,12px)] font-medium uppercase tracking-[0.14em]";
export const CTA_TEXT = "text-[clamp(13.5px,1.1vw,15px)]";

export const CHIP = `inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-3 py-1 text-ink/75 ${LABEL}`;

const PRESS =
  "transition-[transform,background-color,opacity] duration-150 ease-[var(--ease-out)] active:scale-[0.97]";

export const BTN_PRIMARY = `inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-medium text-inkfg ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:bg-ink/85 disabled:pointer-events-none disabled:opacity-40 ${FOCUS}`;

export const BTN_SECONDARY = `inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/70 px-5 py-2.5 font-medium text-ink ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:bg-white ${FOCUS}`;

/** Buttons on dark panels. */
export const BTN_LIGHT = `inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-medium text-ink ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white`;
export const BTN_GHOST_LIGHT = `inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 font-medium text-white backdrop-blur-md ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white`;

export const SECTION_PAD = "py-20 md:py-28";
export const STACK = `${CONTAINER} flex flex-col gap-12`;

/** Bento tile surfaces (Flighty reference). */
export const TILE = "rounded-[28px] border border-ink/10 bg-white/75";
export const TILE_DARK = "rounded-[28px] bg-ink text-inkfg";
