import type { CoinKind, MoneySetSpec } from "@/data/visuals";
import { INK_HEX, TONE_HEX, VisualCaption } from "./shared";

/* MoneySet (Wave 2 §2; Wave 3 G-1 adds the nickel and the $5/$20
 * bills): same-kind Canadian coins (or bills) drawn schematically —
 * ink rim, neutral fill, the denomination printed on the face. Coins
 * are OBJECTS, not quantities: no palette tone ever colours a
 * denomination. Sizes are true relative diameters on one shared scale
 * per spec (P2-9 spirit). showCountUp is the worked-example
 * touch-and-count scaffold — the cumulative value under each piece;
 * items never set it, and the total is never printed as a total. */

const UNIT = 52; // the quarter's diameter in px (relative size 1.00)
const GAP_X = 10;
const ROW_GAP = 14;
const MAX_PER_ROW = 8; // spec: wrap to a second row only past 8 in a group
const MAX_ROW_W = 568;
const LABEL_H = 20; // room for the count-up value under a row's pieces
const GROUP_GAP_X = 28;
const GROUP_GAP_Y = 22;

interface KindInfo {
  plural: string;
  face: string;
  cents: number;
  rel: number; // diameter in units (bill10: width; its height is 1 unit)
  step: string; // aria count-up step name, e.g. "10s"
}

const KIND_INFO: Record<CoinKind, KindInfo> = {
  // Nickel: real diameter 21.2 mm vs the quarter's 23.88 mm → rel 0.89,
  // between the dime (0.80) and the quarter (1.00), as on the real coins.
  nickel: { plural: "nickels", face: "5¢", cents: 5, rel: 0.89, step: "5s" },
  dime: { plural: "dimes", face: "10¢", cents: 10, rel: 0.8, step: "10s" },
  quarter: { plural: "quarters", face: "25¢", cents: 25, rel: 1.0, step: "25s" },
  loonie: { plural: "loonies", face: "$1", cents: 100, rel: 1.1, step: "1s" },
  toonie: { plural: "toonies", face: "$2", cents: 200, rel: 1.18, step: "2s" },
  // Penny (US variants): real diameter 19.05 mm — between the dime
  // (17.91) and the nickel (21.2) on the shared scale, rel 0.83.
  penny: { plural: "pennies", face: "1¢", cents: 1, rel: 0.83, step: "1s" },
  // $1 bill (US variants): the US dollar is paper, not a coin; drawn
  // as a bill at the same size as the other bills.
  bill1: { plural: "one-dollar bills", face: "$1", cents: 100, rel: 2.2, step: "1s" },
  bill5: { plural: "five-dollar bills", face: "$5", cents: 500, rel: 2.2, step: "5s" },
  bill10: { plural: "ten-dollar bills", face: "$10", cents: 1000, rel: 2.2, step: "10s" },
  bill20: { plural: "twenty-dollar bills", face: "$20", cents: 2000, rel: 2.2, step: "20s" },
};

const BILL_KINDS: CoinKind[] = ["bill1", "bill5", "bill10", "bill20"];
const isBill = (kind: CoinKind) => BILL_KINDS.includes(kind);

const pieceW = (kind: CoinKind) => KIND_INFO[kind].rel * UNIT;
const pieceH = (kind: CoinKind) => (isBill(kind) ? UNIT : KIND_INFO[kind].rel * UNIT);

/** Short printed form for the count-up label under a piece: "10¢", "$1", "$1.25". */
function fmtCentsShort(cents: number): string {
  if (cents < 100) return `${cents}¢`;
  if (cents % 100 === 0) return `$${cents / 100}`;
  return `$${(cents / 100).toFixed(2)}`;
}

/** Spoken form for the aria count-up: "10 cents", "1 dollar", "1 dollar and 25 cents". */
function fmtCentsWords(cents: number): string {
  if (cents < 100) return cents === 1 ? "1 cent" : `${cents} cents`;
  const dollars = Math.floor(cents / 100);
  const rest = cents % 100;
  const dText = dollars === 1 ? "1 dollar" : `${dollars} dollars`;
  if (rest === 0) return dText;
  return `${dText} and ${rest} cents`;
}

interface Piece {
  kind: CoinKind;
  cumCents: number; // cumulative value including this piece (count-up)
}

interface Row {
  pieces: Piece[];
  width: number;
  height: number; // pieces only; the count-up label adds LABEL_H on top
}

interface Block {
  rows: Row[];
  width: number;
  height: number;
}

function buildBlocks(spec: MoneySetSpec): Block[] {
  let cum = 0;
  return spec.groups.map((g) => {
    const info = KIND_INFO[g.kind];
    const w = pieceW(g.kind);
    const h = pieceH(g.kind);
    const rows: Row[] = [];
    let row: Piece[] = [];
    let rowW = 0;
    const flush = () => {
      if (row.length > 0) rows.push({ pieces: row, width: rowW, height: h });
      row = [];
      rowW = 0;
    };
    for (let i = 0; i < g.count; i++) {
      cum += info.cents;
      const nextW = row.length === 0 ? w : rowW + GAP_X + w;
      if (row.length >= MAX_PER_ROW || nextW > MAX_ROW_W) flush();
      row.push({ kind: g.kind, cumCents: cum });
      rowW = row.length === 1 ? w : rowW + GAP_X + w;
    }
    flush();
    const labelH = spec.showCountUp ? LABEL_H : 0;
    return {
      rows,
      width: Math.max(...rows.map((r) => r.width)),
      height: rows.reduce((s, r) => s + r.height + labelH, 0) + ROW_GAP * (rows.length - 1),
    };
  });
}

function buildAria(spec: MoneySetSpec): string {
  const parts = spec.groups.map(
    (g) => `${g.count} ${KIND_INFO[g.kind].plural}.`,
  );
  if (spec.showCountUp) {
    if (spec.groups.length === 1) {
      const info = KIND_INFO[spec.groups[0].kind];
      const values: string[] = [];
      let cum = 0;
      for (let i = 0; i < spec.groups[0].count; i++) {
        cum += info.cents;
        values.push(fmtCentsWords(cum));
      }
      parts.push(`Counting by ${info.step}: ${values.join(", ")}.`);
    } else {
      // General case (no Wave 2 assignment mixes groups with the scaffold):
      // one count-up sentence per group, cumulative within the group.
      for (const g of spec.groups) {
        const info = KIND_INFO[g.kind];
        const values: string[] = [];
        let cum = 0;
        for (let i = 0; i < g.count; i++) {
          cum += info.cents;
          values.push(fmtCentsWords(cum));
        }
        parts.push(`Counting the ${info.plural} by ${info.step}: ${values.join(", ")}.`);
      }
    }
  }
  return `Money. ${parts.join(" ")} ${spec.caption}`;
}

export default function MoneySet({ spec }: { spec: MoneySetSpec }) {
  const blocks = buildBlocks(spec);
  const sideBySide =
    blocks.length > 1 &&
    blocks.reduce((s, b) => s + b.width, 0) + GROUP_GAP_X * (blocks.length - 1) <=
      MAX_ROW_W;
  const contentW = sideBySide
    ? blocks.reduce((s, b) => s + b.width, 0) + GROUP_GAP_X * (blocks.length - 1)
    : Math.max(...blocks.map((b) => b.width));
  const contentH = sideBySide
    ? Math.max(...blocks.map((b) => b.height))
    : blocks.reduce((s, b) => s + b.height, 0) + GROUP_GAP_Y * (blocks.length - 1);
  const H = 14 + contentH + 10;
  const startX = (600 - contentW) / 2;

  // Flatten blocks into placed pieces with absolute coordinates.
  const placed: { piece: Piece; cx: number; top: number }[] = [];
  let bx = startX;
  let by = 14;
  for (const block of blocks) {
    if (!sideBySide) bx = (600 - block.width) / 2;
    let ry = by;
    for (const row of block.rows) {
      let px = bx + (block.width - row.width) / 2;
      for (const piece of row.pieces) {
        const w = pieceW(piece.kind);
        placed.push({ piece, cx: px + w / 2, top: ry });
        px += w + GAP_X;
      }
      ry += row.height + (spec.showCountUp ? LABEL_H : 0) + ROW_GAP;
    }
    if (sideBySide) bx += block.width + GROUP_GAP_X;
    else by += block.height + GROUP_GAP_Y;
  }

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>
        {placed.map(({ piece, cx, top }, i) => {
          const info = KIND_INFO[piece.kind];
          const w = pieceW(piece.kind);
          const h = pieceH(piece.kind);
          const cy = top + h / 2;
          const fs = Math.max(13, Math.min(19, w * 0.32));
          return (
            <g key={i}>
              {isBill(piece.kind) ? (
                <g>
                  <rect x={cx - w / 2} y={top} width={w} height={h} rx="6" fill={TONE_HEX.neutral} stroke={INK_HEX} strokeWidth="2.5" />
                  <rect x={cx - w / 2 + 4.5} y={top + 4.5} width={w - 9} height={h - 9} rx="4" fill="none" stroke={INK_HEX} strokeWidth="1" />
                </g>
              ) : (
                <g>
                  <circle cx={cx} cy={cy} r={w / 2} fill={TONE_HEX.neutral} stroke={INK_HEX} strokeWidth="2.5" />
                  {piece.kind === "toonie" && (
                    <circle cx={cx} cy={cy} r={w * 0.34} fill="none" stroke={INK_HEX} strokeWidth="1.5" />
                  )}
                </g>
              )}
              <text x={cx} y={cy + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight="800" fill={INK_HEX}>
                {info.face}
              </text>
              {spec.showCountUp && (
                <text x={cx} y={top + h + 16} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
                  {fmtCentsShort(piece.cumCents)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
