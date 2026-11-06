import type { BoxPlotSpec } from "@/data/visuals";
import { INK_HEX, TONE_HEX, TONE_SOFT_HEX, VisualCaption, fmtNum } from "./shared";

/* BoxPlot (Wave 6 W6-G4): a box from Q1 to Q3 with an interior median
 * line and whiskers to the two extreme values, over a number axis —
 * DotPlot's axis conventions, the family's ink strokes. The five
 * summary numbers are GIVEN in the spec (the data author computed them
 * under the median-of-halves convention); this renderer never computes
 * a quartile — it only positions what it is handed, prints each
 * landmark's value above it, and states all five in the aria, derived
 * from the same fields, so speech can never disagree with the drawing.
 *
 * R16 extension — comparison plots: when the spec carries `second`, two
 * datasets render as stacked rows on the SAME axis (first dataset maple,
 * second blue, each row headed by its dataset name), the axis widens to
 * cover both, and the aria states both five-number summaries under
 * their labels. The single-plot path below is the base build's,
 * untouched: a spec without `second` renders exactly as before. */

const X0 = 50;
const X1 = 550;
const BOX_TOP = 56;
const BOX_H = 46;
const WHISKER_Y = BOX_TOP + BOX_H / 2;

/** The five summary numbers of one dataset (the spec itself, or `second`). */
type FiveSummary = { min: number; q1: number; median: number; q3: number; max: number };

function axisBounds(spec: BoxPlotSpec): [number, number] {
  // With `second`, the shared axis must cover BOTH datasets; with one
  // dataset these are exactly the base build's values.
  const loData = spec.second ? Math.min(spec.min, spec.second.min) : spec.min;
  const hiData = spec.second ? Math.max(spec.max, spec.second.max) : spec.max;
  const span = hiData - loData;
  const pad = Math.max(1, span * 0.1);
  const lo = spec.axisMin ?? Math.floor(loData - pad);
  const hi = spec.axisMax ?? Math.ceil(hiData + pad);
  return [lo, hi > lo ? hi : lo + 1];
}

/** Smallest "nice" step giving at most ~12 intervals across the axis. */
function defaultStep(span: number): number {
  for (const s of [0.5, 1, 2, 5, 10, 25, 50, 100, 250]) {
    if (span / s <= 12) return s;
  }
  return 500;
}

function tickValues(lo: number, hi: number, step: number): number[] {
  const count = Math.round((hi - lo) / step);
  return Array.from({ length: count + 1 }, (_, i) =>
    Math.round((lo + i * step) * 1e6) / 1e6,
  );
}

function buildAria(spec: BoxPlotSpec): string {
  if (spec.second) {
    // Comparison aria: both datasets' five values, each under its own
    // label, then one box/whisker sentence per dataset — every number
    // read from the same spec fields the rows are drawn from.
    const s = spec.second;
    const name1 = spec.label ?? "First dataset";
    const five = (d: FiveSummary) =>
      `minimum ${fmtNum(d.min)}, first quartile Q1 ${fmtNum(d.q1)}, ` +
      `median ${fmtNum(d.median)}, third quartile Q3 ${fmtNum(d.q3)}, ` +
      `maximum ${fmtNum(d.max)}`;
    const boxSentence = (name: string, d: FiveSummary) =>
      `The ${name} box runs from Q1 ${fmtNum(d.q1)} to Q3 ${fmtNum(d.q3)}, ` +
      `with the median line at ${fmtNum(d.median)}; its whiskers reach ` +
      `from ${fmtNum(d.min)} to ${fmtNum(d.q1)} and from ` +
      `${fmtNum(d.q3)} to ${fmtNum(d.max)}.`;
    const parts = [
      `Box plot${spec.axisLabel ? ` of ${spec.axisLabel}` : ""} comparing ` +
        `${name1} and ${s.label}: ${name1}: ${five(spec)}. ` +
        `${s.label}: ${five(s)}.`,
      boxSentence(name1, spec),
      boxSentence(s.label, s),
      spec.caption,
    ];
    return parts.join(" ");
  }
  const parts = [
    `Box plot${spec.axisLabel ? ` of ${spec.axisLabel}` : ""}: ` +
      `minimum ${fmtNum(spec.min)}, first quartile Q1 ${fmtNum(spec.q1)}, ` +
      `median ${fmtNum(spec.median)}, third quartile Q3 ${fmtNum(spec.q3)}, ` +
      `maximum ${fmtNum(spec.max)}.`,
    `The box runs from Q1 ${fmtNum(spec.q1)} to Q3 ${fmtNum(spec.q3)}, ` +
      `with the median line at ${fmtNum(spec.median)}; the whiskers reach ` +
      `from ${fmtNum(spec.min)} to ${fmtNum(spec.q1)} and from ` +
      `${fmtNum(spec.q3)} to ${fmtNum(spec.max)}.`,
    spec.caption,
  ];
  return parts.join(" ");
}

export default function BoxPlot({ spec }: { spec: BoxPlotSpec }) {
  const [lo, hi] = axisBounds(spec);
  const step = spec.step ?? defaultStep(hi - lo);
  const ticks = tickValues(lo, hi, step);
  const axisY = BOX_TOP + BOX_H + 34;
  const H = axisY + (spec.axisLabel ? 58 : 36);
  const x = (v: number) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);

  if (spec.second) {
    // ---- R16 comparison plot: two labelled rows on the shared axis.
    // Each row repeats the single plot's drawing (landmark labels above,
    // median raised, whiskers with end caps, soft-filled box, solid
    // median line) in its dataset's tone, headed by the dataset's name.
    const ROW1_TOP = 74;
    const ROW2_TOP = 186;
    const cmpAxisY = ROW2_TOP + BOX_H + 34;
    const cmpH = cmpAxisY + (spec.axisLabel ? 58 : 36);
    const aria = buildAria(spec);

    const row = (d: FiveSummary, top: number, tone: "a" | "b", name?: string) => {
      const wy = top + BOX_H / 2;
      const marks: { v: number; raised?: boolean }[] = [
        { v: d.min },
        { v: d.q1 },
        { v: d.median, raised: true },
        { v: d.q3 },
        { v: d.max },
      ];
      return (
        <g key={tone}>
          {name && (
            <text
              x={X0}
              y={top - 52}
              textAnchor="start"
              fontSize="14"
              fontWeight="800"
              fill={TONE_HEX[tone]}
            >
              {name}
            </text>
          )}
          {marks.map((l, i) => (
            <text
              key={i}
              x={x(l.v)}
              y={l.raised ? top - 34 : top - 14}
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill={INK_HEX}
            >
              {fmtNum(l.v)}
            </text>
          ))}
          <line x1={x(d.min)} y1={wy} x2={x(d.q1)} y2={wy} stroke={INK_HEX} strokeWidth="2" />
          <line x1={x(d.q3)} y1={wy} x2={x(d.max)} y2={wy} stroke={INK_HEX} strokeWidth="2" />
          <line x1={x(d.min)} y1={wy - 11} x2={x(d.min)} y2={wy + 11} stroke={INK_HEX} strokeWidth="2" />
          <line x1={x(d.max)} y1={wy - 11} x2={x(d.max)} y2={wy + 11} stroke={INK_HEX} strokeWidth="2" />
          <rect
            x={x(d.q1)}
            y={top}
            width={Math.max(0, x(d.q3) - x(d.q1))}
            height={BOX_H}
            fill={TONE_SOFT_HEX[tone]}
            stroke={INK_HEX}
            strokeWidth="2"
          />
          <line
            x1={x(d.median)}
            y1={top}
            x2={x(d.median)}
            y2={top + BOX_H}
            stroke={TONE_HEX[tone]}
            strokeWidth="3.5"
          />
        </g>
      );
    };

    return (
      <div>
        <svg viewBox={`0 0 600 ${cmpH}`} className="w-full h-auto" role="img" aria-label={aria}>
          <title>{aria}</title>

          {row(spec, ROW1_TOP, "a", spec.label)}
          {row(spec.second, ROW2_TOP, "b", spec.second.label)}

          {/* axis + ticks — the single plot's axis block, shared by both rows */}
          <line x1={X0 - 8} y1={cmpAxisY} x2={X1 + 8} y2={cmpAxisY} stroke={INK_HEX} strokeWidth="2" />
          {ticks.map((v, i) => (
            <g key={i}>
              <line x1={x(v)} y1={cmpAxisY} x2={x(v)} y2={cmpAxisY + 6} stroke={INK_HEX} strokeWidth="1.5" />
              <text
                x={x(v)}
                y={cmpAxisY + 24}
                textAnchor="middle"
                fontSize="13"
                fontWeight="600"
                fill={INK_HEX}
              >
                {fmtNum(v)}
              </text>
            </g>
          ))}
          {spec.axisLabel && (
            <text
              x={(X0 + X1) / 2}
              y={cmpAxisY + 50}
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill={INK_HEX}
            >
              {spec.axisLabel}
            </text>
          )}
        </svg>
        <VisualCaption>{spec.caption}</VisualCaption>
      </div>
    );
  }

  // Landmark value labels: min / Q1 / Q3 / max on one row above the box,
  // the median raised above them — the median is the line being read.
  const landmarks: { v: number; raised?: boolean }[] = [
    { v: spec.min },
    { v: spec.q1 },
    { v: spec.median, raised: true },
    { v: spec.q3 },
    { v: spec.max },
  ];

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* landmark value labels */}
        {landmarks.map((l, i) => (
          <text
            key={i}
            x={x(l.v)}
            y={l.raised ? 22 : 42}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fill={INK_HEX}
          >
            {fmtNum(l.v)}
          </text>
        ))}

        {/* whiskers + end caps */}
        <line x1={x(spec.min)} y1={WHISKER_Y} x2={x(spec.q1)} y2={WHISKER_Y} stroke={INK_HEX} strokeWidth="2" />
        <line x1={x(spec.q3)} y1={WHISKER_Y} x2={x(spec.max)} y2={WHISKER_Y} stroke={INK_HEX} strokeWidth="2" />
        <line x1={x(spec.min)} y1={WHISKER_Y - 11} x2={x(spec.min)} y2={WHISKER_Y + 11} stroke={INK_HEX} strokeWidth="2" />
        <line x1={x(spec.max)} y1={WHISKER_Y - 11} x2={x(spec.max)} y2={WHISKER_Y + 11} stroke={INK_HEX} strokeWidth="2" />

        {/* the box: Q1 to Q3, maple-soft fill, ink outline */}
        <rect
          x={x(spec.q1)}
          y={BOX_TOP}
          width={Math.max(0, x(spec.q3) - x(spec.q1))}
          height={BOX_H}
          fill={TONE_SOFT_HEX.a}
          stroke={INK_HEX}
          strokeWidth="2"
        />
        {/* the median line inside the box */}
        <line
          x1={x(spec.median)}
          y1={BOX_TOP}
          x2={x(spec.median)}
          y2={BOX_TOP + BOX_H}
          stroke={TONE_HEX.a}
          strokeWidth="3.5"
        />

        {/* axis + ticks */}
        <line x1={X0 - 8} y1={axisY} x2={X1 + 8} y2={axisY} stroke={INK_HEX} strokeWidth="2" />
        {ticks.map((v, i) => (
          <g key={i}>
            <line x1={x(v)} y1={axisY} x2={x(v)} y2={axisY + 6} stroke={INK_HEX} strokeWidth="1.5" />
            <text
              x={x(v)}
              y={axisY + 24}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill={INK_HEX}
            >
              {fmtNum(v)}
            </text>
          </g>
        ))}
        {spec.axisLabel && (
          <text
            x={(X0 + X1) / 2}
            y={axisY + 50}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fill={INK_HEX}
          >
            {spec.axisLabel}
          </text>
        )}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
