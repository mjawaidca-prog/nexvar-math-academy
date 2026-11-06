import type { DotPlotSpec } from "@/data/visuals";
import { INK_HEX, TONE_HEX, VisualCaption, fmtNum } from "./shared";

/* DotPlot (Wave 3 G-4): dots stacked above a number line — one dot per
 * answer, so individual values stay visible instead of being aggregated
 * into bars. Dots are the family's counters (maple fill, ink rim, as in
 * ArrayGrid); the axis follows NumberLineJumps' tick conventions. */

const X0 = 50;
const X1 = 550;
const DOT_R = 10;
const DOT_STEP = 23;

function defaultStep(span: number): number {
  if (span <= 25) return 1;
  if (span <= 60) return 5;
  if (span <= 220) return 10;
  return 25;
}

function tickValues(spec: DotPlotSpec): number[] {
  const span = spec.max - spec.min;
  const step = spec.step ?? defaultStep(span);
  const count = Math.round(span / step);
  return Array.from({ length: count + 1 }, (_, i) =>
    Math.round((spec.min + i * step) * 1e6) / 1e6,
  );
}

function isLabelledTick(v: number, spec: DotPlotSpec, step: number): boolean {
  const span = spec.max - spec.min;
  if (v === spec.min || v === spec.max) return true;
  if (step === 1 && span <= 25) return true;
  const every = span > 150 ? 25 : 10;
  return Math.round(v * 1e6) % (every * 1e6) === 0;
}

function buildAria(spec: DotPlotSpec): string {
  const stacks = [...spec.stacks]
    .filter((s) => s.count > 0)
    .sort((a, b) => a.value - b.value)
    .map(
      (s) =>
        `${s.count} dot${s.count === 1 ? "" : "s"} above ${fmtNum(s.value)}`,
    );
  const parts = [
    `Dot plot from ${fmtNum(spec.min)} to ${fmtNum(spec.max)}: ${stacks.join(", ")}.`,
  ];
  if (spec.axisLabel) parts.push(`The axis shows ${spec.axisLabel}.`);
  parts.push(spec.caption);
  return parts.join(" ");
}

export default function DotPlot({ spec }: { spec: DotPlotSpec }) {
  const span = spec.max - spec.min || 1;
  const step = spec.step ?? defaultStep(spec.max - spec.min);
  const ticks = tickValues(spec);
  const maxCount = Math.max(0, ...spec.stacks.map((s) => s.count));
  const axisY = 18 + maxCount * DOT_STEP + DOT_R + 6;
  const H = axisY + (spec.axisLabel ? 58 : 36);
  const x = (v: number) => X0 + ((v - spec.min) / span) * (X1 - X0);

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* stacked dots */}
        {spec.stacks.map((s, si) =>
          Array.from({ length: s.count }, (_, i) => (
            <circle
              key={`${si}-${i}`}
              cx={x(s.value)}
              cy={axisY - DOT_R - 4 - i * DOT_STEP}
              r={DOT_R}
              fill={TONE_HEX.a}
              stroke={INK_HEX}
              strokeWidth="1.5"
            />
          )),
        )}

        {/* axis + ticks */}
        <line x1={X0 - 8} y1={axisY} x2={X1 + 8} y2={axisY} stroke={INK_HEX} strokeWidth="2" />
        {ticks.map((v, i) => (
          <g key={i}>
            <line x1={x(v)} y1={axisY} x2={x(v)} y2={axisY + 6} stroke={INK_HEX} strokeWidth="1.5" />
            {isLabelledTick(v, spec, step) && (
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
            )}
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
