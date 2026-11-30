/**
 * The answer grader — the matching rules every practice set and quiz
 * is scored by. Extracted from components/QuestionRunner.tsx (which
 * re-exports isCorrect) so the rules can be unit-tested directly;
 * behaviour is unchanged. The leniency is deliberate and documented
 * inline: spacing is not content, equivalent fractions/decimals/number
 * words match — UNLESS the question itself demands one specific form
 * ("simplest form", "as a decimal", "in words"…), because there the
 * form is the skill being assessed.
 */

/** The slice of a runner item the grader reads. */
export interface GradeItem {
  question: string;
  answer: string;
  accept?: string[];
}

function normalize(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/\u2212/g, "-") // unicode minus is a minus
    .replace(/(\d)\u2013(\d)/g, "$1-$2") // en dash between digits is a minus
    .replace(/([a-z])[-–]([a-z])/g, "$1 $2") // hyphen between letters is a space ("twenty-nine")
    .replace(/\s+/g, " ")
    .replace(/\.$/, "") // one trailing period is punctuation, not content
    .trim();
}

/** Spacing-insensitive form: spaces around operators and between a digit
 *  and a unit ("73 mm" = "73mm", "54 / 6 = 9" = "54/6=9") carry no meaning. */
function squeeze(s: string) {
  return s
    .replace(/\s*([/=+÷×-])\s*/g, "$1")
    .replace(/(\d)\s*x\s*(\d)/g, "$1x$2")
    .replace(/(\d)\s+([a-z%])/g, "$1$2");
}

/** Parse a pure number/money string ("$5.00", "1,000", ".25") to a value. */
function asNumber(s: string): number | null {
  const t = s.replace(/[$,\s]/g, "");
  if (!/^-?(\d+(\.\d+)?|\.\d+)$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Parse a fraction form ("3/2", "1 1/2", "0.5", "4") to [num, den]. */
function asFraction(s: string): [number, number] | null {
  const t = s.trim();
  let m = t.match(/^(-?\d+) (\d+)\/(\d+)$/);
  if (m) {
    const w = Number(m[1]), n = Number(m[2]), d = Number(m[3]);
    if (!d) return null;
    return [w * d + (w < 0 ? -n : n), d];
  }
  m = t.match(/^(-?\d+)\/(\d+)$/);
  if (m) {
    const d = Number(m[2]);
    if (!d) return null;
    return [Number(m[1]), d];
  }
  m = t.match(/^(-?)(\d*)\.(\d+)$/);
  if (m) {
    const den = 10 ** m[3].length;
    const num = (Number(m[2] || 0) * den + Number(m[3])) * (m[1] === "-" ? -1 : 1);
    return [num, den];
  }
  if (/^-?\d+$/.test(t)) return [Number(t), 1];
  return null;
}

/** Parse an English number phrase ("twenty three", "one hundred and
 *  five", "one thousand") to its integer value. The WHOLE string must be
 *  the phrase — "seven pens" and "twenty three four" return null. */
function asNumberWords(s: string): number | null {
  const ONES: Record<string, number> = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
    eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
    fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
    nineteen: 19,
  };
  const TENS: Record<string, number> = {
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70,
    eighty: 80, ninety: 90,
  };
  const has = (t: Record<string, number>, w: string) =>
    Object.prototype.hasOwnProperty.call(t, w);
  // a value below 100: a tens word with optional 1-9 ones word, or a 0-19 word
  const under100 = (toks: string[]): number | null => {
    if (toks.length === 1) {
      if (has(ONES, toks[0])) return ONES[toks[0]];
      if (has(TENS, toks[0])) return TENS[toks[0]];
      return null;
    }
    if (
      toks.length === 2 &&
      has(TENS, toks[0]) &&
      has(ONES, toks[1]) &&
      ONES[toks[1]] >= 1 &&
      ONES[toks[1]] <= 9
    ) {
      return TENS[toks[0]] + ONES[toks[1]];
    }
    return null;
  };
  // a value below 1000: optional "<1-9> hundred" then an optional under-100
  // tail, with one optional "and" between the hundred and the tail
  const under1000 = (toks: string[]): number | null => {
    if (!toks.length) return null;
    const h = toks.indexOf("hundred");
    if (h === -1) return under100(toks);
    if (h !== 1 || !has(ONES, toks[0]) || ONES[toks[0]] < 1) return null;
    let rest = toks.slice(2);
    if (rest[0] === "and") {
      rest = rest.slice(1);
      if (!rest.length) return null; // dangling "and" is not a phrase
    }
    if (!rest.length) return ONES[toks[0]] * 100;
    const tail = under100(rest);
    return tail === null ? null : ONES[toks[0]] * 100 + tail;
  };
  const tokens = s.split(" ").filter(Boolean);
  if (!tokens.length) return null;
  let body = tokens;
  let thousands = 0;
  const th = tokens.indexOf("thousand");
  if (th !== -1) {
    if (tokens.indexOf("thousand", th + 1) !== -1) return null;
    const head = under1000(tokens.slice(0, th));
    if (head === null || head < 1) return null;
    thousands = head * 1000;
    body = tokens.slice(th + 1);
    if (body[0] === "and") {
      body = body.slice(1);
      if (!body.length) return null;
    }
    if (!body.length) return thousands;
  }
  const tail = under1000(body);
  if (tail === null) return null;
  if (thousands && tail === 0) return null; // "one thousand zero" is not a phrase
  return thousands + tail;
}

export function isCorrect(item: GradeItem, given: string) {
  const g = normalize(given);
  if (!g) return false;
  const accepted = [item.answer, ...(item.accept ?? [])].map(normalize);
  if (accepted.includes(g)) return true;
  // Spacing is not content.
  const gs = squeeze(g);
  if (accepted.some((a) => squeeze(a) === gs)) return true;
  // Numeric equivalence for pure number/money answers.
  const gn = asNumber(g);
  if (gn !== null && accepted.some((a) => asNumber(a) === gn)) return true;
  // Number words for numeral answers — a young student who types the word
  // ("seven") for a numeral key ("7") knows the quantity. The typed text
  // must parse as a complete number phrase and match a plain-number
  // accepted form; questions that themselves demand a word answer stay
  // strict, because writing the words is the skill being assessed there.
  if (!/in words|write.*words|spell/i.test(item.question)) {
    const gw = asNumberWords(g);
    if (gw !== null && accepted.some((a) => asNumber(a) === gw)) return true;
  }
  // Fraction equivalence — the product's own promise ("1 1/2, 9/6 and 3/2
  // are all accepted where they're equal") — unless the question demands
  // one specific form. "Simplest form" / "lowest terms" are form demands
  // too: an unsimplified equivalent must NOT pass there, because reducing
  // is the skill being assessed (Wave 6 R17; corpus audit 2026-11-05: all
  // 74 single-fraction canonicals under such stems are fully reduced).
  if (!/as a decimal|as a fraction|in decimal form|in fraction form|simplest form|lowest terms/i.test(item.question)) {
    const gf = asFraction(g);
    if (gf) {
      const hit = accepted.some((a) => {
        const af = asFraction(a);
        return af !== null && gf[0] * af[1] === af[0] * gf[1];
      });
      if (hit) return true;
    }
  }
  // lenient: every accepted core token appears (handles "7/9 and 3 ÷ 8" style items)
  return accepted.some((a) => a.length >= 3 && g.replace(/[^a-z0-9/÷ ]/g, "") === a.replace(/[^a-z0-9/÷ ]/g, ""));
}
