import type { VennDiagramSpec } from "@/data/visuals";
import {
  INK_HEX,
  TONE_HEX,
  TONE_SOFT_HEX,
  VisualCaption,
  estTextWidth,
} from "./shared";

/* VennDiagram (Wave 6 W6-G1): two overlapping circles inside a
 * universal-set frame. The left circle is set A (tone "a"), the right
 * is set B (tone "b") — the family's two-quantity convention; the soft
 * fills are translucent so the overlap lens reads as shared ground,
 * never as a third quantity. Region texts (counts or element lists)
 * are data, printed in ink at each region's centre and read back
 * verbatim in the aria, so speech can never disagree with the drawing.
 * Overlap only: a nested containment chain is not this kind. */

const FRAME = { x: 24, y: 18, w: 552, h: 252 };
const CY = 150;
const R = 105;
const LEFT_CX = 232;
const RIGHT_CX = 368;
const H = FRAME.y + FRAME.h + 18;

/** Region text shrinks in steps until it fits its region's safe width. */
function fitFont(text: string, safeWidth: number): number {
  for (const fs of [16, 14, 12.5, 11]) {
    if (estTextWidth(text, fs) <= safeWidth) return fs;
  }
  return 11;
}

function buildAria(spec: VennDiagramSpec): string {
  const parts = [
    `Venn diagram${spec.frameLabel ? ` inside the universal set, ${spec.frameLabel}` : ""}: ` +
      `two overlapping sets, ${spec.leftLabel} and ${spec.rightLabel}.`,
  ];
  if (spec.leftOnly !== undefined)
    parts.push(`${spec.leftLabel} only: ${spec.leftOnly}.`);
  if (spec.overlap !== undefined)
    parts.push(
      `In both ${spec.leftLabel} and ${spec.rightLabel} (the overlap): ${spec.overlap}.`,
    );
  if (spec.rightOnly !== undefined)
    parts.push(`${spec.rightLabel} only: ${spec.rightOnly}.`);
  if (spec.outside !== undefined)
    parts.push(`Outside both sets: ${spec.outside}.`);
  parts.push(spec.caption);
  return parts.join(" ");
}

export default function VennDiagram({ spec }: { spec: VennDiagramSpec }) {
  // Region centres at mid-height: the A-only crescent centres near
  // x=195 (rim 127, lens edge 263), the lens on x=300, B-only near 405.
  const regions: {
    text?: string;
    x: number;
    safeWidth: number;
  }[] = [
    { text: spec.leftOnly, x: 195, safeWidth: 118 },
    { text: spec.overlap, x: 300, safeWidth: 62 },
    { text: spec.rightOnly, x: 405, safeWidth: 118 },
  ];

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* the universal-set frame */}
        <rect
          x={FRAME.x}
          y={FRAME.y}
          width={FRAME.w}
          height={FRAME.h}
          fill="#fff"
          stroke={INK_HEX}
          strokeWidth="2"
        />
        {spec.frameLabel && (
          <text x={FRAME.x + 16} y={FRAME.y + 28} fontSize="14" fontWeight="800" fill={INK_HEX}>
            {spec.frameLabel}
          </text>
        )}

        {/* the two sets: soft translucent fills, tone rims */}
        <circle cx={LEFT_CX} cy={CY} r={R} fill={TONE_SOFT_HEX.a} fillOpacity="0.75" stroke={TONE_HEX.a} strokeWidth="2.5" />
        <circle cx={RIGHT_CX} cy={CY} r={R} fill={TONE_SOFT_HEX.b} fillOpacity="0.75" stroke={TONE_HEX.b} strokeWidth="2.5" />

        {/* set labels, in their set's tone, over each circle's top */}
        <text
          x={188}
          y={84}
          textAnchor="middle"
          fontSize="14.5"
          fontWeight="800"
          fill={TONE_HEX.a}
        >
          {spec.leftLabel}
        </text>
        <text
          x={412}
          y={84}
          textAnchor="middle"
          fontSize="14.5"
          fontWeight="800"
          fill={TONE_HEX.b}
        >
          {spec.rightLabel}
        </text>

        {/* region texts, in ink at each region's centre */}
        {regions.map(
          (r, i) =>
            r.text !== undefined && (
              <text
                key={i}
                x={r.x}
                y={CY + 6}
                textAnchor="middle"
                fontSize={fitFont(r.text, r.safeWidth)}
                fontWeight="700"
                fill={INK_HEX}
              >
                {r.text}
              </text>
            ),
        )}

        {/* outside both sets, inside the frame's bottom-right corner */}
        {spec.outside !== undefined && (
          <text
            x={FRAME.x + FRAME.w - 16}
            y={FRAME.y + FRAME.h - 18}
            textAnchor="end"
            fontSize={fitFont(spec.outside, 120)}
            fontWeight="700"
            fill={INK_HEX}
          >
            {spec.outside}
          </text>
        )}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
