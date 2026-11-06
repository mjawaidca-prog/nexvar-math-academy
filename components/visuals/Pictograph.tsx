import type { PictographSpec } from "@/data/visuals";
import {
  INK_HEX,
  TONE_HEX,
  VisualCaption,
  estTextWidth,
} from "./shared";

/* Pictograph (Wave 3 G-5): rows of one repeated symbol glyph, scaled by
 * a printed key — the many-to-one reading IS the lesson, so the key is
 * part of the figure, never just the caption. Wave 3 band: whole
 * symbols only. Symbols are counters (tone per row, default maple);
 * labels and the key are ink. */

const GLYPH_FS = 27;
const GLYPH_STEP = 36;
const ROW_H = 42;
const TOP = 34;

function buildAria(spec: PictographSpec): string {
  const name = spec.symbolName ?? "symbol";
  const rows = spec.rows.map(
    (r) =>
      `${r.label}: ${r.count} ${name} symbol${r.count === 1 ? "" : "s"}`,
  );
  return `Pictograph. Key: ${spec.keyText}. ${rows.join(". ")}. ${spec.caption}`;
}

export default function Pictograph({ spec }: { spec: PictographSpec }) {
  const labelW = Math.min(
    210,
    Math.max(...spec.rows.map((r) => estTextWidth(r.label, 14.5))) + 26,
  );
  const rowsBottom = TOP + spec.rows.length * ROW_H;
  const H = rowsBottom + 44;

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* divider between the label column and the symbol field */}
        <line
          x1={labelW}
          y1={TOP - 16}
          x2={labelW}
          y2={rowsBottom - 8}
          stroke={TONE_HEX.neutral}
          strokeWidth="2"
        />

        {spec.rows.map((r, i) => {
          const cy = TOP + i * ROW_H + ROW_H / 2;
          return (
            <g key={i}>
              <text
                x={labelW - 14}
                y={cy + 5}
                textAnchor="end"
                fontSize="14.5"
                fontWeight="700"
                fill={INK_HEX}
              >
                {r.label}
              </text>
              {Array.from({ length: r.count }, (_, j) => (
                <text
                  key={j}
                  x={labelW + 16 + j * GLYPH_STEP}
                  y={cy + GLYPH_FS * 0.36}
                  fontSize={GLYPH_FS}
                  fill={TONE_HEX[r.tone ?? "a"]}
                >
                  {spec.symbol}
                </text>
              ))}
            </g>
          );
        })}

        {/* the key: one symbol, then its stated value */}
        <line
          x1={6}
          y1={rowsBottom + 2}
          x2={594}
          y2={rowsBottom + 2}
          stroke={TONE_HEX.neutral}
          strokeWidth="2"
        />
        <text
          x={6}
          y={rowsBottom + 32}
          fontSize={GLYPH_FS * 0.8}
          fill={TONE_HEX[spec.rows[0]?.tone ?? "a"]}
          aria-hidden="true"
        >
          {spec.symbol}
        </text>
        <text
          x={6 + GLYPH_FS * 0.8 + 10}
          y={rowsBottom + 30}
          fontSize="14"
          fontWeight="700"
          fill={INK_HEX}
        >
          {`Key: ${spec.keyText}`}
        </text>
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
