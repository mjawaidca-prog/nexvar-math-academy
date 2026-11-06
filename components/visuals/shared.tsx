import type { Rational, Tone } from "@/data/visuals";

/**
 * Shared building blocks for the visual component family (panel spec §2).
 * Colours are roles: components resolve a semantic Tone through these maps
 * and never hardcode per-lesson colours.
 */

export const TONE_HEX: Record<Tone, string> = {
  a: "#C8392B", // maple
  b: "#3E7BC9", // mblue
  result: "#3FAE6E", // mgreen
  attention: "#E0A23C", // gold
  ink: "#2A2520",
  neutral: "#E4DCD1", // line3
};

export const TONE_BG: Record<Tone, string> = {
  a: "bg-maple",
  b: "bg-mblue",
  result: "bg-mgreen",
  attention: "bg-gold",
  ink: "bg-ink",
  neutral: "bg-line3",
};

// The tone's soft tint (the globals .text-maple/.bg-*-soft family) for the
// SVG surfaces Tailwind can't reach (polygon fills, triangle side-squares).
export const TONE_SOFT_HEX: Record<Tone, string> = {
  a: "#FBEAE7",
  b: "#E8F1FB",
  result: "#E4F4EC",
  attention: "#FFF6E6",
  ink: "#ECE5DC",
  neutral: "#F0E9E0",
};

export const EMPTY_HEX = "#F0E9E0"; // line2 — the family standard for "empty"
export const INK_HEX = "#2A2520";
export const INK2_HEX = "#6B6259";

/** Plain colour words for screen-reader descriptions (never colour-alone in
 *  the picture itself — the aria text names what the eye sees). */
export const TONE_COLOUR_NAME: Record<Tone, string> = {
  a: "red",
  b: "blue",
  result: "green",
  attention: "gold",
  ink: "dark",
  neutral: "pale grey",
};

/** The caption every visual carries (spec §2.4): the takeaway sentence. */
export function VisualCaption({ children }: { children: string }) {
  return <p className="text-[13.5px] leading-relaxed text-ink2 mt-2">{children}</p>;
}

export function rationalValue(r: Rational): number {
  return r.n / r.d;
}

export function rationalText(r: Rational): string {
  // Whole-number rationals read as plain integers in aria text
  // ("a jump goes from 0 to 2/4", never "from 0/1"; 4/4 → "1").
  // Aria-only helper — FractionModel's buildAria is its sole caller,
  // so no visible rendering changes.
  if (r.d !== 0 && r.n % r.d === 0) return fmtNum(r.n / r.d);
  return `${r.n}/${r.d}`;
}

/** "4" -> "quarters", "2" -> "halves" — for aria sentences about a line. */
export function divisionsName(d: number): string {
  if (d === 2) return "halves";
  if (d === 3) return "thirds";
  if (d === 4) return "quarters";
  return `${d}ths`;
}

/** Format a plain number for a generated label: commas in thousands,
 *  a true minus sign, no trailing-zero noise. */
export function fmtNum(v: number): string {
  const rounded = Math.round(v * 1e6) / 1e6;
  const s = Number.isInteger(rounded)
    ? rounded.toLocaleString("en-CA")
    : String(rounded);
  return s.replace(/-/g, "−");
}

/** Deterministic estimate of rendered text width (px) for SVG <text> at a
 *  given font size, from per-character em widths for a bold sans face, with
 *  a 5% safety margin. Used ONLY for layout decisions — keeping labels from
 *  overlapping each other and from running off the canvas — never rendered. */
const CHAR_EM: Record<string, number> = {
  "−": 0.62, "-": 0.62, "+": 0.6, "°": 0.45, "—": 1.0, "–": 0.55,
  " ": 0.3, ".": 0.3, ",": 0.3, ":": 0.3, "$": 0.58, "/": 0.35,
  "(": 0.36, ")": 0.36, "%": 0.92,
  i: 0.26, l: 0.26, f: 0.32, t: 0.36, j: 0.28, m: 0.86, w: 0.86,
  M: 0.88, W: 0.96,
};

export function estTextWidth(text: string, fontSize: number): number {
  let em = 0;
  for (const ch of text) {
    const known = CHAR_EM[ch];
    if (known !== undefined) em += known;
    else if (ch >= "0" && ch <= "9") em += 0.58;
    else if (ch >= "A" && ch <= "Z") em += 0.66;
    else em += 0.56;
  }
  return em * fontSize * 1.05;
}
