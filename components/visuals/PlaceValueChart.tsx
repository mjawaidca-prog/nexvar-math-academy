import { Fragment } from "react";
import type { PlaceName, PlaceValueChartSpec } from "@/data/visuals";
import { VisualCaption } from "./shared";

interface PlaceMeta {
  name: PlaceName;
  header: string;
  value: number;
  word: string;
  partWord: string;
}

const PLACES: PlaceMeta[] = [
  { name: "ones", header: "Ones", value: 1, word: "ones", partWord: "one" },
  { name: "tens", header: "Tens", value: 10, word: "tens", partWord: "ten" },
  { name: "hundreds", header: "Hundreds", value: 100, word: "hundreds", partWord: "hundred" },
  { name: "thousands", header: "Thousands", value: 1000, word: "thousands", partWord: "thousand" },
  { name: "tenThousands", header: "Ten-thousands", value: 10000, word: "ten-thousands", partWord: "ten-thousand" },
  { name: "hundredThousands", header: "Hundred-thousands", value: 100000, word: "hundred-thousands", partWord: "hundred-thousand" },
  // Wave 4 (W4-G5): appended LAST so every existing placeIndex() result
  // (0 = ones … 5 = hundred-thousands) is unchanged; only a 7-digit whole
  // part ever resolves index 6.
  { name: "millions", header: "Millions", value: 1000000, word: "millions", partWord: "million" },
];

// Wave 3 (G-6): the decimal places. Kept OUT of PLACES so every existing
// placeIndex() computation is untouched; decimal specs route to the
// decimal render paths below, which resolve places through this table.
const DECIMAL_PLACES: PlaceMeta[] = [
  { name: "tenths", header: "Tenths", value: 0.1, word: "tenths", partWord: "tenth" },
  { name: "hundredths", header: "Hundredths", value: 0.01, word: "hundredths", partWord: "hundredth" },
  // Wave 4 (W4-G5): appended LAST — indices 0/1 (tenths/hundredths) are
  // unchanged, so 1–2-decimal specs resolve exactly as before; only a
  // 3rd fraction digit ever resolves index 2.
  { name: "thousandths", header: "Thousandths", value: 0.001, word: "thousandths", partWord: "thousandth" },
];

function placeMeta(name: PlaceName): PlaceMeta {
  return (
    PLACES.find((p) => p.name === name) ??
    DECIMAL_PLACES.find((p) => p.name === name)!
  );
}

interface PvColumn {
  digit: string | null; // null = padding cell; "." = the point column
  meta: PlaceMeta | null; // null for the point column and padding
}

/** Parse a (possibly decimal) number string into chart columns: whole
 *  digits take PLACES metas by distance from the point; the point is
 *  its own column; fraction digits take tenths/hundredths metas. */
function parseColumns(numStr: string): PvColumn[] {
  const clean = numStr.replace(/,/g, "");
  const dot = clean.indexOf(".");
  const whole = dot < 0 ? clean : clean.slice(0, dot);
  const frac = dot < 0 ? "" : clean.slice(dot + 1);
  const cols: PvColumn[] = whole
    .split("")
    .map((ch, i) => ({ digit: ch, meta: PLACES[whole.length - 1 - i] }));
  if (dot >= 0) {
    cols.push({ digit: ".", meta: null });
    frac.split("").forEach((ch, i) => {
      cols.push({
        digit: ch,
        meta: DECIMAL_PLACES[i] ?? DECIMAL_PLACES[DECIMAL_PLACES.length - 1],
      });
    });
  }
  return cols;
}

/** The value one digit contributes in its column, as printed text.
 *  Whole places keep the fmt() form; decimal places print exactly
 *  ("0.3", "0.08") — string-built, never float-formatted. */
function colValueText(col: PvColumn): string {
  if (col.digit === null || col.digit === "." || !col.meta) return "";
  const d = Number(col.digit);
  if (d === 0) return "0";
  if (col.meta.name === "tenths") return `0.${d}`;
  if (col.meta.name === "hundredths") return `0.0${d}`;
  if (col.meta.name === "thousandths") return `0.00${d}`;
  return fmt(d * col.meta.value);
}

/** Compare rows aligned ON the decimal point (never on string length):
 *  whole parts left-pad, fraction parts right-pad, one shared point
 *  column. Returns the padded rows, the header per column, and each
 *  column's place meta (null at the point). */
function compareColumns(numbers: string[]): {
  rows: PvColumn[][];
  headers: string[];
  colMetas: (PlaceMeta | null)[];
} {
  const split = (s: string) => {
    const clean = s.replace(/,/g, "");
    const dot = clean.indexOf(".");
    return dot < 0
      ? { whole: clean, frac: null as string | null }
      : { whole: clean.slice(0, dot), frac: clean.slice(dot + 1) };
  };
  const parts = numbers.map(split);
  const anyPoint = parts.some((p) => p.frac !== null);
  const maxWhole = Math.max(...parts.map((p) => p.whole.length));
  const maxFrac = Math.max(...parts.map((p) => (p.frac ?? "").length));

  const headers: string[] = [];
  const colMetas: (PlaceMeta | null)[] = [];
  for (let i = 0; i < maxWhole; i++) {
    headers.push(PLACES[maxWhole - 1 - i].header);
    colMetas.push(PLACES[maxWhole - 1 - i]);
  }
  if (anyPoint) {
    headers.push("");
    colMetas.push(null);
  }
  for (let i = 0; i < maxFrac; i++) {
    const meta = DECIMAL_PLACES[i] ?? DECIMAL_PLACES[DECIMAL_PLACES.length - 1];
    headers.push(meta.header);
    colMetas.push(meta);
  }

  const rows = parts.map((p) => {
    const cols: PvColumn[] = [];
    for (let i = 0; i < maxWhole - p.whole.length; i++) {
      cols.push({ digit: null, meta: null });
    }
    p.whole.split("").forEach((ch, i) => {
      cols.push({ digit: ch, meta: PLACES[p.whole.length - 1 - i] });
    });
    if (anyPoint) cols.push({ digit: ".", meta: null });
    (p.frac ?? "").split("").forEach((ch, i) => {
      cols.push({
        digit: ch,
        meta: DECIMAL_PLACES[i] ?? DECIMAL_PLACES[DECIMAL_PLACES.length - 1],
      });
    });
    for (let i = 0; i < maxFrac - (p.frac ?? "").length; i++) {
      cols.push({ digit: null, meta: null });
    }
    return cols;
  });
  return { rows, headers, colMetas };
}

function placeIndex(name: PlaceName): number {
  return PLACES.findIndex((p) => p.name === name);
}

function digitsOf(num: string): number[] {
  return num.replace(/,/g, "").split("").map(Number);
}

function fmt(n: number): string {
  return n.toLocaleString("en-CA");
}

function DigitCell({
  digit,
  highlighted,
  small,
}: {
  digit: number | null;
  highlighted?: boolean;
  small?: boolean;
}) {
  if (digit === null) return <div />;
  return (
    <div
      className={`rounded-[10px] border text-center font-display font-bold ${
        small ? "py-2 text-[26px]" : "py-3 text-[30px]"
      } ${
        highlighted
          ? "bg-gold-soft ring-2 ring-gold border-gold text-ink"
          : `bg-white border-line3 ${digit === 0 ? "text-ink3" : "text-ink"}`
      }`}
    >
      {digit}
    </div>
  );
}

/** Split a hyphenated place header into two stacked lines ("Ten-" /
 *  "thousands"), so the longest line in any chart is a single word.
 *  Nothing is ever truncated: "Ten-thousands" stays whole and stays
 *  distinguishable from "Thousands". */
function headerLines(header: string): string[] {
  const i = header.indexOf("-");
  if (i < 0) return [header];
  return [header.slice(0, i + 1), header.slice(i + 1)];
}

/**
 * Place-name headers that can never touch, at any width. The chart root
 * is a CSS container (see the [container-type:inline-size] wrappers), and
 * the header font shrinks with the container: font ≤ column width /
 * (longest header line × 0.86), where 0.86em budgets a bold uppercase
 * glyph (≈0.69em incl. safety) + 0.12em tracking + margin — so the
 * longest line always fits its column with room to spare, down to a
 * 360px viewport. At ordinary widths the min() cap keeps the usual 11px.
 */
function PlaceHeaders({
  len,
  headers: given,
}: {
  len: number;
  headers?: string[];
}) {
  const headers =
    given ??
    Array.from({ length: len }, (_, ci) => PLACES[len - 1 - ci].header);
  const longest = Math.max(
    ...headers.flatMap((h) => headerLines(h).map((s) => s.length)),
  );
  const fontSize = `min(11px, calc((100cqw - ${(len - 1) * 8}px) / ${(len * longest * 0.86).toFixed(2)}))`;
  return (
    <>
      {headers.map((header, ci) => (
        <div
          key={`h${ci}`}
          className="text-center font-bold uppercase leading-tight tracking-[0.12em] text-ink2"
          style={{ fontSize }}
        >
          {headerLines(header).map((line, li) => (
            <span key={li} className="block">
              {line}
            </span>
          ))}
        </div>
      ))}
    </>
  );
}

function SingleChart({ spec }: { spec: PlaceValueChartSpec }) {
  const digits = digitsOf(spec.number ?? "0");
  const len = digits.length;
  const hl = spec.highlightPlace ? placeIndex(spec.highlightPlace) : -1;
  const splitIdx = spec.splitAfterPlace ? placeIndex(spec.splitAfterPlace) : -1;
  const num = parseInt(digits.join(""), 10);
  // The values row has the same centred-in-a-fixed-column squeeze as the
  // headers ("900,000" is 7 chars at 13px), so it gets the same
  // container-driven shrink: 0.64em budgets a semibold digit (≈0.58em)
  // plus margin. Capped at the usual 13px at ordinary widths.
  const values = digits.map((d, ci) => fmt(d * PLACES[len - 1 - ci].value));
  const longestValue = Math.max(...values.map((v) => v.length));
  const valueFontSize = `min(13px, calc((100cqw - ${(len - 1) * 8}px) / ${(len * longestValue * 0.64).toFixed(2)}))`;

  return (
    <div>
      <div className="relative [container-type:inline-size]">
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: `repeat(${len}, minmax(0, 1fr))` }}
        >
          <PlaceHeaders len={len} />
          {digits.map((d, ci) => (
            <DigitCell key={`d${ci}`} digit={d} highlighted={len - 1 - ci === hl} />
          ))}
          {spec.variant === "values" &&
            values.map((v, ci) => (
              <div
                key={`v${ci}`}
                className="text-center font-semibold text-ink2 pt-1"
                style={{ fontSize: valueFontSize }}
              >
                {v}
              </div>
            ))}
        </div>
        {splitIdx >= 0 && (
          <div
            className="absolute top-0 bottom-0 w-[3px] bg-gold rounded"
            style={{ left: `calc(${((len - splitIdx) / len) * 100}% - 1px)` }}
          />
        )}
      </div>
      {splitIdx >= 0 && (
        <div className="flex mt-2.5 text-[13.5px] font-bold text-ink">
          <div className="text-center" style={{ width: `${((len - splitIdx) / len) * 100}%` }}>
            {Math.floor(num / PLACES[splitIdx].value)} {PLACES[splitIdx].partWord}
          </div>
          <div className="flex-1 text-center">
            {String(num % PLACES[splitIdx].value).padStart(splitIdx, "0")}
          </div>
        </div>
      )}
      {spec.showExpanded && (
        <div className="mt-3 bg-mblue-soft rounded-[12px] px-4 py-3 text-center text-[14.5px] font-semibold text-ink">
          {digits.map((d, ci) => fmt(d * PLACES[len - 1 - ci].value)).join(" + ")}
        </div>
      )}
    </div>
  );
}

function CompareChart({ spec }: { spec: PlaceValueChartSpec }) {
  const rows = (spec.numbers ?? []).map(digitsOf);
  const len = Math.max(...rows.map((r) => r.length));
  const padded: (number | null)[][] = rows.map((r) => [
    ...Array.from({ length: len - r.length }, () => null),
    ...r,
  ]);
  let diffIdx = -1;
  if (spec.highlightFirstDifference) {
    for (let ci = 0; ci < len; ci++) {
      const vals = padded.map((r) => r[ci]);
      if (!vals.every((v) => v === vals[0])) {
        diffIdx = len - 1 - ci;
        break;
      }
    }
  }
  const hl = spec.highlightPlace ? placeIndex(spec.highlightPlace) : diffIdx;

  return (
    <div
      className="grid gap-2 [container-type:inline-size]"
      style={{ gridTemplateColumns: `repeat(${len}, minmax(0, 1fr))` }}
    >
      <PlaceHeaders len={len} />
      {padded.map((row, ri) => (
        <Fragment key={ri}>
          {row.map((d, ci) => (
            <DigitCell key={`${ri}-${ci}`} digit={d} highlighted={len - 1 - ci === hl} />
          ))}
        </Fragment>
      ))}
    </div>
  );
}

/** Wave 3 (G-6): the read/values chart for a number WITH a decimal
 *  point. A separate render path — whole-number specs never reach it,
 *  so their rendering is untouched. Mirrors SingleChart's cells,
 *  header treatment and value-strip; the point is a narrow column. */
function DecimalSingleChart({ spec }: { spec: PlaceValueChartSpec }) {
  const cols = parseColumns(spec.number ?? "0");
  const len = cols.length;
  const headers = cols.map((c) => (c.meta ? c.meta.header : ""));
  const template = cols
    .map((c) => (c.digit === "." ? "minmax(0, 0.34fr)" : "minmax(0, 1fr)"))
    .join(" ");
  const values = cols.map(colValueText);
  // The expanded-form strip is built from non-point columns only:
  // joining `values` directly left an empty term at the point column
  // (its value text is ""), rendering "2 +  + 0.5". The values ROW
  // below still renders every column — the empty cell under the
  // point is correct layout there.
  const expanded = cols
    .filter((c) => c.digit !== ".")
    .map(colValueText)
    .filter((v) => v !== "")
    .join(" + ");
  const longestValue = Math.max(...values.map((v) => v.length));
  const valueFontSize = `min(13px, calc((100cqw - ${(len - 1) * 8}px) / ${(len * longestValue * 0.64).toFixed(2)}))`;

  return (
    <div>
      <div className="relative [container-type:inline-size]">
        <div className="grid gap-2" style={{ gridTemplateColumns: template }}>
          <PlaceHeaders len={len} headers={headers} />
          {cols.map((c, ci) =>
            c.digit === "." ? (
              <div
                key={`d${ci}`}
                className="text-center font-display font-bold py-3 text-[30px] text-ink"
              >
                .
              </div>
            ) : (
              <DigitCell
                key={`d${ci}`}
                digit={c.digit === null ? null : Number(c.digit)}
                highlighted={c.meta?.name === spec.highlightPlace}
              />
            ),
          )}
          {spec.variant === "values" &&
            values.map((v, ci) => (
              <div
                key={`v${ci}`}
                className="text-center font-semibold text-ink2 pt-1"
                style={{ fontSize: valueFontSize }}
              >
                {v}
              </div>
            ))}
        </div>
      </div>
      {spec.showExpanded && (
        <div className="mt-3 bg-mblue-soft rounded-[12px] px-4 py-3 text-center text-[14.5px] font-semibold text-ink">
          {expanded}
        </div>
      )}
    </div>
  );
}

/** Wave 3 (G-6): the compare chart when any row carries a decimal
 *  point — rows align on the point, so 4,382.56 and 4,382.6 compare
 *  digit-by-digit in the same columns. */
function DecimalCompareChart({ spec }: { spec: PlaceValueChartSpec }) {
  const { rows, headers, colMetas } = compareColumns(spec.numbers ?? []);
  const len = headers.length;
  const template = colMetas
    .map((m) => (m === null ? "minmax(0, 0.34fr)" : "minmax(0, 1fr)"))
    .join(" ");
  let hlCol = -1;
  if (spec.highlightPlace) {
    hlCol = colMetas.findIndex((m) => m?.name === spec.highlightPlace);
  } else if (spec.highlightFirstDifference) {
    for (let ci = 0; ci < len; ci++) {
      if (rows.every((r) => r[ci].digit === ".")) continue;
      const vals = rows.map((r) => r[ci].digit);
      if (!vals.every((v) => v === vals[0])) {
        hlCol = ci;
        break;
      }
    }
  }

  return (
    <div
      className="grid gap-2 [container-type:inline-size]"
      style={{ gridTemplateColumns: template }}
    >
      <PlaceHeaders len={len} headers={headers} />
      {rows.map((row, ri) => (
        <Fragment key={ri}>
          {row.map((c, ci) =>
            c.digit === "." ? (
              <div
                key={`${ri}-${ci}`}
                className="text-center font-display font-bold py-3 text-[30px] text-ink"
              >
                .
              </div>
            ) : (
              <DigitCell
                key={`${ri}-${ci}`}
                digit={c.digit === null ? null : Number(c.digit)}
                highlighted={ci === hlCol}
              />
            ),
          )}
        </Fragment>
      ))}
    </div>
  );
}

function AlgorithmChart({ spec }: { spec: PlaceValueChartSpec }) {
  const alg = spec.algorithm!;
  // Wave 3 (G-7): when any row carries a decimal point, the rows align
  // ON the point and the point renders as its own narrow column. With
  // no point anywhere this reduces exactly to the original pad.
  const splitNum = (s: string) => {
    const i = s.indexOf(".");
    return i < 0
      ? { whole: s, frac: "" }
      : { whole: s.slice(0, i), frac: s.slice(i + 1) };
  };
  const anyPoint = [alg.top, alg.bottom, alg.result].some((s) =>
    s.includes("."),
  );
  const maxWhole = Math.max(
    ...[alg.top, alg.bottom, alg.result].map((s) => splitNum(s).whole.length),
  );
  const maxFrac = Math.max(
    ...[alg.top, alg.bottom, alg.result].map((s) => splitNum(s).frac.length),
  );
  const cols = maxWhole + (anyPoint ? 1 : 0) + maxFrac;
  const pad = (s: string): (string | null)[] => {
    const { whole, frac } = splitNum(s);
    return [
      ...Array.from({ length: maxWhole - whole.length }, () => null),
      ...whole.split(""),
      ...(anyPoint ? ["."] : []),
      ...frac.split(""),
      ...Array.from({ length: maxFrac - frac.length }, () => null),
    ];
  };
  const top = pad(alg.top);
  const bottom = pad(alg.bottom);
  const result = pad(alg.result);
  // Place index per column — the power of ten (0 = ones, 1 = tens,
  // 6 = millions, −1 = tenths, −2 = hundredths, −3 = thousandths).
  // The formula is distance-from-the-point only, so the Wave 4 places
  // (W4-G5) resolve with no new code. Depends only on distance from
  // the point, never on padding. Identical to cols - 1 - ci when there
  // is no point; the point column itself is NaN (never keyed).
  const colPlaceIdx: number[] = Array.from({ length: cols }, (_, ci) => {
    if (!anyPoint) return cols - 1 - ci;
    if (ci < maxWhole) return maxWhole - 1 - ci;
    if (ci === maxWhole) return Number.NaN;
    return -(ci - maxWhole);
  });
  const gridStyle = {
    gridTemplateColumns: anyPoint
      ? `2.25rem ${Array.from({ length: cols }, (_, ci) =>
          ci === maxWhole ? "minmax(0, 0.34fr)" : "minmax(0, 1fr)",
        ).join(" ")}`
      : `2.25rem repeat(${cols}, minmax(0, 1fr))`,
  };

  const digitCell = (ch: string | null, ci: number, row: "top" | "plain") => {
    if (ch === null) return <div key={ci} />;
    if (ch === ".") {
      return (
        <div
          key={ci}
          className="text-center font-display text-[26px] font-bold text-ink"
        >
          .
        </div>
      );
    }
    const placeIdx = colPlaceIdx[ci];
    const override = row === "top" ? alg.digitOverrides?.[placeIdx] : undefined;
    return (
      <div
        key={ci}
        className={`rounded-[10px] border border-line3 bg-white py-2 text-center font-display text-[26px] font-bold ${
          override ? "text-ink" : ch === "0" ? "text-ink3" : "text-ink"
        }`}
      >
        {override ? (
          <span className="inline-flex items-center justify-center gap-1.5">
            <span className="rounded-md bg-gold-soft px-1.5 py-0.5 text-[13px] font-extrabold leading-none text-ink">
              {override}
            </span>
            <span className="text-ink3 line-through">{ch}</span>
          </span>
        ) : (
          ch
        )}
      </div>
    );
  };

  return (
    <div className="grid gap-2 items-center max-w-[440px]" style={gridStyle}>
      {/* carries row */}
      <div />
      {Array.from({ length: cols }).map((_, ci) => {
        const carry = alg.carriesAbove?.[colPlaceIdx[ci]];
        return (
          <div key={`c${ci}`} className="flex justify-center">
            {carry !== undefined && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-soft ring-1 ring-gold text-[12px] font-extrabold text-ink">
                {carry}
              </span>
            )}
          </div>
        );
      })}
      {/* top row */}
      <div />
      {top.map((ch, ci) => digitCell(ch, ci, "top"))}
      {/* bottom row, with the operator sign */}
      <div className="text-center text-[20px] font-extrabold text-ink">
        {alg.op === "add" ? "+" : alg.op === "mul" ? "×" : "−"}
      </div>
      {bottom.map((ch, ci) => digitCell(ch, ci, "plain"))}
      {/* rule */}
      <div className="border-t-2 border-ink" style={{ gridColumn: "1 / -1" }} />
      {/* result row */}
      <div />
      {result.map((ch, ci) => digitCell(ch, ci, "plain"))}
    </div>
  );
}

function buildAria(spec: PlaceValueChartSpec): string {
  if (spec.variant === "algorithm" && spec.algorithm) {
    const a = spec.algorithm;
    const opWord =
      a.op === "add" ? "addition" : a.op === "mul" ? "multiplication" : "subtraction";
    const opSym = a.op === "add" ? "+" : a.op === "mul" ? "×" : "−";
    return `Column ${opWord}: ${a.top} ${opSym} ${a.bottom} = ${a.result}. ${spec.caption}`;
  }
  if (spec.variant === "compare" && (spec.numbers ?? []).some((n) => n.includes("."))) {
    const { rows, colMetas } = compareColumns(spec.numbers ?? []);
    let diffWord: string | null = null;
    if (spec.highlightFirstDifference) {
      for (let ci = 0; ci < colMetas.length; ci++) {
        if (rows.every((r) => r[ci].digit === ".")) continue;
        const vals = rows.map((r) => r[ci].digit);
        if (!vals.every((v) => v === vals[0])) {
          diffWord = colMetas[ci]?.word ?? null;
          break;
        }
      }
    }
    const place = spec.highlightPlace
      ? placeMeta(spec.highlightPlace).word
      : diffWord;
    return `Comparing ${(spec.numbers ?? []).join(" and ")}${place ? `: the first place where they differ is the ${place} place` : ""}. ${spec.caption}`;
  }
  if (spec.variant === "compare") {
    const rows = (spec.numbers ?? []).map(digitsOf);
    const len = Math.max(...rows.map((r) => r.length));
    let diffWord: string | null = null;
    if (spec.highlightFirstDifference) {
      const padded = rows.map((r) => [
        ...Array.from({ length: len - r.length }, () => null as number | null),
        ...r,
      ]);
      for (let ci = 0; ci < len; ci++) {
        const vals = padded.map((r) => r[ci]);
        if (!vals.every((v) => v === vals[0])) {
          diffWord = PLACES[len - 1 - ci].word;
          break;
        }
      }
    }
    const place = spec.highlightPlace
      ? PLACES[placeIndex(spec.highlightPlace)].word
      : diffWord;
    return `Comparing ${(spec.numbers ?? []).join(" and ")}${place ? `: the first place where they differ is the ${place} place` : ""}. ${spec.caption}`;
  }
  if ((spec.number ?? "").includes(".")) {
    const clauses: string[] = [];
    for (const c of parseColumns(spec.number ?? "0")) {
      if (c.meta && c.digit !== null && c.digit !== ".") {
        clauses.push(
          `${c.digit} is in the ${c.meta.word} place, worth ${colValueText(c)}`,
        );
      }
    }
    return `Place-value chart for ${spec.number}: ${clauses.join("; ")}. ${spec.caption}`;
  }
  const digits = digitsOf(spec.number ?? "0");
  const len = digits.length;
  const clauses = digits.map(
    (d, ci) =>
      `${d} is in the ${PLACES[len - 1 - ci].word} place, worth ${fmt(d * PLACES[len - 1 - ci].value)}`,
  );
  return `Place-value chart for ${spec.number}: ${clauses.join("; ")}. ${spec.caption}`;
}

export default function PlaceValueChart({ spec }: { spec: PlaceValueChartSpec }) {
  return (
    <div>
      <div role="img" aria-label={buildAria(spec)}>
        <div aria-hidden="true">
          {spec.variant === "algorithm" ? (
            <AlgorithmChart spec={spec} />
          ) : spec.variant === "compare" ? (
            (spec.numbers ?? []).some((n) => n.includes(".")) ? (
              <DecimalCompareChart spec={spec} />
            ) : (
              <CompareChart spec={spec} />
            )
          ) : (spec.number ?? "").includes(".") ? (
            <DecimalSingleChart spec={spec} />
          ) : (
            <SingleChart spec={spec} />
          )}
        </div>
      </div>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
