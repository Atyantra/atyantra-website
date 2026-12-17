// Shared layout + type tokens.
//
// Unslopped 2026-12-17 (unslop skill by @heydamir, CC BY 4.0). Direction:
// exact, candid, unhurried; the world of the network cabinet and the printed
// fault report. Chrome stays quiet ink-on-blue-white; the evidence report and
// the switch wireframe are the only rich moments. Signature: label-tape tags
// (FACT, INFERENCE, ...) in IBM Plex Mono.
//
// Contrast floor: body text ink/70 or stronger, meta ink/60 (~5:1 on ground).
// Radius by size: controls 8-10, cards 12-16, panels 20.

/** Full-width page surface. */
export const FRAME = "w-full bg-ground";

/** Owner: content spans 90% of the page width, centred (2026-12-17). */
export const WIDE = "mx-auto w-[90%]";
export const CONTAINER = WIDE;

export const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink";

export const H1 =
  "text-[clamp(40px,5.4vw,72px)] font-medium leading-[1.04] tracking-[-0.03em] text-balance";
export const H2 =
  "text-[clamp(30px,3.4vw,48px)] font-medium leading-[1.08] tracking-[-0.025em] text-balance";
export const H3 = "text-[17px] font-medium leading-6";
export const SUB = "text-[clamp(17px,1.3vw,19px)] leading-[1.6]";
export const BODY = "text-[15px] leading-6";
/** Meta, captions, small labels: mono, sentence case, no tracking. */
export const LABEL = "font-mono text-[12px] leading-4";
export const CTA_TEXT = "text-[15px]";

/** Section marker: quiet mono text, not a pill. */
export const CHIP = `inline-block font-mono text-[13px] leading-5 text-ink/60`;

const PRESS =
  "transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.98]";

export const BTN_PRIMARY = `inline-flex h-11 items-center gap-2 rounded-[10px] bg-ink px-5 font-medium text-inkfg ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:bg-ink/85 disabled:pointer-events-none disabled:opacity-40 ${FOCUS}`;

export const BTN_SECONDARY = `inline-flex h-11 items-center gap-2 rounded-[10px] border border-ink/15 bg-white px-5 font-medium text-ink ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:border-ink/30 ${FOCUS}`;

/** Buttons on the dark hero and closing panels. */
const FOCUS_LIGHT =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white";
export const BTN_LIGHT = `inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 font-medium text-ink ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:bg-white/85 ${FOCUS_LIGHT}`;
export const BTN_GHOST_LIGHT = `inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/25 px-5 font-medium text-white ${CTA_TEXT} ${PRESS} [@media(hover:hover)]:hover:border-white/50 ${FOCUS_LIGHT}`;

export const SECTION_PAD = "py-24 md:py-32";
export const STACK = `${CONTAINER} flex flex-col gap-12 md:gap-16`;

/** Card surfaces. */
export const TILE = "rounded-2xl border border-ink/10 bg-white";
export const TILE_DARK = "rounded-2xl bg-ink text-inkfg";
