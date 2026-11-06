import type { DoubleNumberLineSpec } from "@/data/visuals";
import { INK_HEX, TONE_HEX, VisualCaption, fmtNum } from "./shared";

/* DoubleNumberLine (Phase 2 §3.4, decision P2-D1): two scales sharing one
 * plot span and one 0 point — alignment is the content, so the zeros are
 * always vertically aligned and aligned mark pairs are joined by a gold
 * connector (the alignment is the deciding feature). Top line counts the
 * first quantity (tone "a"), bottom line the second (tone "b"). */

const X0 = 70;
const X1 = 570;
const TOP_Y = 70;
const BOT_Y = 140;

type Mark = { value: number; text: string; emphasis?: boolean };

function alignedPairs(spec: DoubleNumberLineSpec): { top: Mark; bottom: Mark }[] {
  const out: { top: Mark; bottom: Mark }[] = [];
  for (const t of spec.top.marks) {
    const b = spec.bottom.marks.find(
      (m) => Math.abs(t.value / spec.top.max - m.value / spec.bottom.max) <= 0.001,
    );
    if (b) out.push({ top: t, bottom: b });
  }
  return out;
}

function markText(m: Mark): string {
  return m.text === fmtNum(m.value) ? m.text : `${m.text} at ${fmtNum(m.value)}`;
}

function buildAria(spec: DoubleNumberLineSpec): string {
  const list = (marks: Mark[]) => marks.map(markText).join(", ");
  const pairs = alignedPairs(spec)
    .map((p) => `${p.top.text} with ${p.bottom.text}`)
    .join(", ");
  return `Double number line. Top (${spec.top.label}): ${list(spec.top.marks)}. Bottom (${spec.bottom.label}): ${list(spec.bottom.marks)}. Aligned pairs: ${pairs}. ${spec.caption}`;
}

export default function DoubleNumberLine({ spec }: { spec: DoubleNumberLineSpec }) {
  const xTop = (v: number) => X0 + (v / spec.top.max) * (X1 - X0);
  const xBot = (v: number) => X0 + (v / spec.bottom.max) * (X1 - X0);
  const pairs = alignedPairs(spec);

  const renderMarks = (
    marks: Mark[],
    x: (v: number) => number,
    y: number,
    tone: "a" | "b",
    textAbove: boolean,
  ) =>
    marks.map((m, i) => (
      <g key={i}>
        <line x1={x(m.value)} y1={y - 4} x2={x(m.value)} y2={y + 4} stroke={INK_HEX} strokeWidth="1.5" />
        {m.emphasis && (
          <circle cx={x(m.value)} cy={y} r="8" fill="none" stroke={TONE_HEX.attention} strokeWidth="2" />
        )}
        <circle cx={x(m.value)} cy={y} r="4" fill={TONE_HEX[tone]} />
        <text
          x={x(m.value)}
          y={textAbove ? y - 14 : y + 24}
          textAnchor="middle"
          fontSize="13.5"
          fontWeight={m.emphasis ? 800 : 700}
          fill={INK_HEX}
        >
          {m.text}
        </text>
      </g>
    ));

  return (
    <div>
      <svg viewBox="0 0 600 190" className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* connectors first (under everything) */}
        {pairs.map((p, i) => (
          <line
            key={i}
            x1={xTop(p.top.value)}
            y1={TOP_Y}
            x2={xTop(p.top.value)}
            y2={BOT_Y}
            stroke={TONE_HEX.attention}
            strokeWidth="1.5"
          />
        ))}

        <line x1={X0} y1={TOP_Y} x2={X1} y2={TOP_Y} stroke={INK_HEX} strokeWidth="2" />
        <line x1={X0} y1={BOT_Y} x2={X1} y2={BOT_Y} stroke={INK_HEX} strokeWidth="2" />

        <text x={X0} y={36} fontSize="13.5" fontWeight="700" fill={INK_HEX}>
          {spec.top.label}
        </text>
        <text x={X0} y={118} fontSize="13.5" fontWeight="700" fill={INK_HEX}>
          {spec.bottom.label}
        </text>

        {renderMarks(spec.top.marks, xTop, TOP_Y, "a", true)}
        {renderMarks(spec.bottom.marks, xBot, BOT_Y, "b", false)}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
