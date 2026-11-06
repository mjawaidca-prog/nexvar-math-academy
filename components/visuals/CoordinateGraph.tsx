import type { CoordinateGraphSpec } from "@/data/visuals";
import {
  INK2_HEX,
  INK_HEX,
  TONE_HEX,
  TONE_SOFT_HEX,
  VisualCaption,
  estTextWidth,
  fmtNum,
} from "./shared";

/* CoordinateGraph (Phase 2 §3.1): one axis system, three modes — systems
 * (lines + points), dilations (polygons + rays), and categorical bars with
 * a levelled mean line. At most two quantity lines, ever (§2 pressure
 * point 1): line 1 is tone "a", line 2 tone "b"; anything else drawn is
 * structural (ink, dashed, or an attention ring). */

type Pt = [number, number];

const PLOT_LEFT = 56;
const PLOT_TOP = 16;
const PLOT_W = 528; // 600 − 56 left − 16 right
const CHROME_H = 56; // top 16 + bottom 40

function niceStep(span: number): number {
  const raw = span / 8;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const mult = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  return mult * mag;
}

function ticks(min: number, max: number, step: number): number[] {
  const out: number[] = [];
  const start = Math.ceil(min / step - 1e-9) * step;
  for (let v = start; v <= max + 1e-9; v += step) {
    out.push(Math.round(v * 1e6) / 1e6);
  }
  return out;
}

/** Clip the infinite line through p1–p2 to the data window (slab method). */
function clipLine(
  p1: Pt,
  p2: Pt,
  xr: [number, number],
  yr: [number, number],
): [Pt, Pt] | null {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  let t0 = -Infinity;
  let t1 = Infinity;
  if (dx === 0) {
    if (p1[0] < xr[0] || p1[0] > xr[1]) return null;
  } else {
    let ta = (xr[0] - p1[0]) / dx;
    let tb = (xr[1] - p1[0]) / dx;
    if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta);
    t1 = Math.min(t1, tb);
  }
  if (dy === 0) {
    if (p1[1] < yr[0] || p1[1] > yr[1]) return null;
  } else {
    let ta = (yr[0] - p1[1]) / dy;
    let tb = (yr[1] - p1[1]) / dy;
    if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta);
    t1 = Math.min(t1, tb);
  }
  if (t0 > t1) return null;
  return [
    [p1[0] + t0 * dx, p1[1] + t0 * dy],
    [p1[0] + t1 * dx, p1[1] + t1 * dy],
  ];
}

type LineDef = NonNullable<CoordinateGraphSpec["lines"]>[number];

/** Intersection of two lines given by point pairs; "parallel" when the
 *  slopes match, "coincident" when they are the same line. */
function lineRelation(
  l1: LineDef,
  l2: LineDef,
): { kind: "cross"; at: Pt } | { kind: "parallel" } | { kind: "coincident" } {
  const d1x = l1.p2[0] - l1.p1[0];
  const d1y = l1.p2[1] - l1.p1[1];
  const d2x = l2.p2[0] - l2.p1[0];
  const d2y = l2.p2[1] - l2.p1[1];
  const denom = d1x * d2y - d1y * d2x;
  const cross = (l2.p1[0] - l1.p1[0]) * d1y - (l2.p1[1] - l1.p1[1]) * d1x;
  if (Math.abs(denom) < 1e-9) {
    return Math.abs(cross) < 1e-9 ? { kind: "coincident" } : { kind: "parallel" };
  }
  const t =
    ((l2.p1[0] - l1.p1[0]) * d2y - (l2.p1[1] - l1.p1[1]) * d2x) / denom;
  return { kind: "cross", at: [l1.p1[0] + t * d1x, l1.p1[1] + t * d1y] };
}

interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
const overlaps = (a: Box, b: Box) =>
  a.x0 < b.x1 + 2 && a.x1 > b.x0 - 2 && a.y0 < b.y1 + 2 && a.y1 > b.y0 - 2;

function buildAria(spec: CoordinateGraphSpec): string {
  const clauses: string[] = ["Graph."];
  const lines = spec.lines ?? [];
  if (lines.length >= 2) {
    const name = (l: LineDef, i: number) => l.label ?? `line ${i + 1}`;
    const rel = lineRelation(lines[0], lines[1]);
    if (rel.kind === "cross") {
      clauses.push(
        `Lines ${name(lines[0], 0)} and ${name(lines[1], 1)} cross at (${fmtNum(rel.at[0])}, ${fmtNum(rel.at[1])}).`,
      );
    } else if (rel.kind === "parallel") {
      clauses.push(
        `Lines ${name(lines[0], 0)} and ${name(lines[1], 1)} are parallel and never cross.`,
      );
    } else {
      clauses.push(`Lines ${name(lines[0], 0)} and ${name(lines[1], 1)} are the same line.`);
    }
    for (const p of spec.points ?? []) {
      if (
        rel.kind !== "cross" ||
        Math.abs(p.at[0] - rel.at[0]) > 1e-6 ||
        Math.abs(p.at[1] - rel.at[1]) > 1e-6
      ) {
        clauses.push(
          `Also marked: ${p.label ?? `(${fmtNum(p.at[0])}, ${fmtNum(p.at[1])})`}.`,
        );
      }
    }
  } else if (lines.length === 1) {
    clauses.push(`Line ${lines[0].label ?? "drawn on the grid"}.`);
  }
  if (spec.polygons && spec.polygons.length > 0) {
    const desc = spec.polygons.map((poly) =>
      poly.vertexLabels
        ? poly.vertexLabels.join(", ")
        : poly.points.map((p) => `(${fmtNum(p[0])}, ${fmtNum(p[1])})`).join(", "),
    );
    clauses.push(
      spec.polygons.length >= 2
        ? `Polygon ${desc[0]} and its image ${desc[1]}, joined to the origin by dashed rays.`
        : `Polygon ${desc[0]}.`,
    );
  }
  if (spec.bars) {
    clauses.push(
      `Bar graph: ${spec.bars.map((b) => `${b.label} ${fmtNum(b.value)}`).join(", ")}.`,
    );
    if (spec.levelLine) clauses.push(`A dashed line marks ${spec.levelLine.label}.`);
  }
  if (lines.length === 0 && !spec.polygons && !spec.bars && spec.points) {
    clauses.push(
      `Points: ${spec.points.map((p) => p.label ?? `(${fmtNum(p.at[0])}, ${fmtNum(p.at[1])})`).join("; ")}.`,
    );
  }
  clauses.push(spec.caption);
  return clauses.join(" ");
}

export default function CoordinateGraph({ spec }: { spec: CoordinateGraphSpec }) {
  const barsMode = !!spec.bars;
  const [xMin, xMax] = spec.xRange;
  const [yMin, yMax] = spec.yRange;
  const plotH = barsMode
    ? 300
    : Math.min(464, Math.max(264, (PLOT_W * (yMax - yMin)) / Math.max(xMax - xMin, 1e-9)));
  const H = Math.round(plotH + CHROME_H);
  const plotBottom = PLOT_TOP + plotH;
  const plotRight = PLOT_LEFT + PLOT_W;
  const X = (v: number) => PLOT_LEFT + ((v - xMin) / (xMax - xMin)) * PLOT_W;
  const Y = (v: number) => plotBottom - ((v - yMin) / (yMax - yMin)) * plotH;

  const xStep = spec.xStep ?? niceStep(xMax - xMin);
  const yStep = spec.yStep ?? niceStep(yMax - yMin);
  const xTicks = barsMode ? [] : ticks(xMin, xMax, xStep);
  const yTicks = ticks(yMin, yMax, yStep);
  const axisX = xMin <= 0 && xMax >= 0 ? X(0) : PLOT_LEFT;
  const axisY = yMin <= 0 && yMax >= 0 ? Y(0) : plotBottom;

  /* Label placement: equation labels claim boxes first (at each line's
   * clipped upper end), then point labels take the first free candidate
   * (up-right, down-right, up-left, down-left) — the NumberLineJumps
   * placement-pass pattern, simplified to fixed candidates. */
  const placedBoxes: Box[] = [];
  const clippedLines = (spec.lines ?? []).map((l) => ({
    def: l,
    seg: clipLine(l.p1, l.p2, spec.xRange, spec.yRange),
  }));
  const lineLabels = clippedLines.map(({ def, seg }) => {
    if (!def.label || !seg) return null;
    const ends: Pt[] = [seg[0], seg[1]];
    const upper = ends[0][1] >= ends[1][1] ? ends[0] : ends[1];
    const lower = upper === ends[0] ? ends[1] : ends[0];
    const w = estTextWidth(def.label, 16);
    const candidates: { x: number; y: number }[] = [
      { x: X(upper[0]), y: Y(upper[1]) - 10 },
      { x: X(lower[0]), y: Y(lower[1]) + 24 },
      { x: X(upper[0]), y: Y(upper[1]) + 24 },
    ];
    for (const c of candidates) {
      const cx = Math.min(Math.max(c.x, PLOT_LEFT + w / 2), plotRight - w / 2);
      const box: Box = { x0: cx - w / 2, y0: c.y - 13, x1: cx + w / 2, y1: c.y + 3 };
      if (!placedBoxes.some((b) => overlaps(box, b))) {
        placedBoxes.push(box);
        return { text: def.label, x: cx, y: c.y, tone: def.tone ?? "a" };
      }
    }
    const c = candidates[0];
    const cx = Math.min(Math.max(c.x, PLOT_LEFT + w / 2), plotRight - w / 2);
    return { text: def.label, x: cx, y: c.y, tone: def.tone ?? "a" };
  });

  const pointLabels = (spec.points ?? []).map((p) => {
    if (!p.label) return null;
    const px = X(p.at[0]);
    const py = Y(p.at[1]);
    const w = estTextWidth(p.label, 13.5);
    const cands: { x: number; y: number; anchor: "start" | "end" }[] = [
      { x: px + 10, y: py - 10, anchor: "start" },
      { x: px + 10, y: py + 20, anchor: "start" },
      { x: px - 10, y: py - 10, anchor: "end" },
      { x: px - 10, y: py + 20, anchor: "end" },
    ];
    for (const c of cands) {
      const box: Box =
        c.anchor === "start"
          ? { x0: c.x, y0: c.y - 11, x1: c.x + w, y1: c.y + 3 }
          : { x0: c.x - w, y0: c.y - 11, x1: c.x, y1: c.y + 3 };
      if (box.x0 < 2 || box.x1 > 598) continue;
      if (!placedBoxes.some((b) => overlaps(box, b))) {
        placedBoxes.push(box);
        return { text: p.label, ...c };
      }
    }
    return { text: p.label, ...cands[0] };
  });

  const bars = spec.bars ?? [];
  const slot = bars.length > 0 ? PLOT_W / bars.length : 0;

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>
        <defs>
          <clipPath id="cg-plot">
            <rect x={PLOT_LEFT} y={PLOT_TOP} width={PLOT_W} height={plotH} />
          </clipPath>
        </defs>

        <rect x={PLOT_LEFT} y={PLOT_TOP} width={PLOT_W} height={plotH} fill="#F0E9E0" />
        {yTicks.map((v) => (
          <line key={`gy${v}`} x1={PLOT_LEFT} y1={Y(v)} x2={plotRight} y2={Y(v)} stroke="#E4DCD1" strokeWidth="1" />
        ))}
        {xTicks.map((v) => (
          <line key={`gx${v}`} x1={X(v)} y1={PLOT_TOP} x2={X(v)} y2={plotBottom} stroke="#E4DCD1" strokeWidth="1" />
        ))}

        <g clipPath="url(#cg-plot)">
          {(spec.rays ?? []).map((r, i) => {
            const seg = clipLine([0, 0], r.to, spec.xRange, spec.yRange);
            if (!seg) return null;
            return (
              <line
                key={i}
                x1={X(seg[0][0])}
                y1={Y(seg[0][1])}
                x2={X(seg[1][0])}
                y2={Y(seg[1][1])}
                stroke={INK_HEX}
                strokeWidth="1.5"
                strokeDasharray="5 4"
                opacity={0.6}
              />
            );
          })}

          {(spec.polygons ?? []).map((poly, i) => {
            const pts = poly.points.map((p) => `${X(p[0])},${Y(p[1])}`).join(" ");
            const tone = poly.tone ?? "a";
            return (
              <polygon
                key={i}
                points={pts}
                fill={TONE_SOFT_HEX[tone]}
                fillOpacity={0.35}
                stroke={TONE_HEX[tone]}
                strokeWidth="2"
                strokeDasharray={poly.dashed ? "6 4" : undefined}
                strokeLinejoin="round"
              />
            );
          })}

          {clippedLines.map(({ def, seg }, i) =>
            seg ? (
              <line
                key={i}
                x1={X(seg[0][0])}
                y1={Y(seg[0][1])}
                x2={X(seg[1][0])}
                y2={Y(seg[1][1])}
                stroke={TONE_HEX[def.tone ?? "a"]}
                strokeWidth="2.5"
                strokeDasharray={def.coincident ? "7 5" : undefined}
              />
            ) : null,
          )}

          {bars.map((b, i) => {
            const bw = slot * 0.56;
            const bx = PLOT_LEFT + i * slot + (slot - bw) / 2;
            const by = Y(b.value);
            return (
              <rect
                key={i}
                x={bx}
                y={by}
                width={bw}
                height={Math.max(0, axisY - by)}
                fill={TONE_HEX[b.tone ?? "neutral"]}
              />
            );
          })}

          {spec.levelLine && (
            <line
              x1={PLOT_LEFT}
              y1={Y(spec.levelLine.value)}
              x2={plotRight}
              y2={Y(spec.levelLine.value)}
              stroke={TONE_HEX.attention}
              strokeWidth="2"
              strokeDasharray="7 5"
            />
          )}

          {(spec.points ?? []).map((p, i) => (
            <g key={i}>
              {p.ring && (
                <circle cx={X(p.at[0])} cy={Y(p.at[1])} r="9" fill="none" stroke={TONE_HEX.attention} strokeWidth="2.5" />
              )}
              <circle cx={X(p.at[0])} cy={Y(p.at[1])} r="5" fill={TONE_HEX[p.tone ?? "ink"]} stroke="#fff" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* vertex labels (outside the clip so offsets never cut off) */}
        {(spec.polygons ?? []).map((poly, i) => {
          if (!poly.vertexLabels) return null;
          const cx = poly.points.reduce((s, p) => s + X(p[0]), 0) / poly.points.length;
          const cy = poly.points.reduce((s, p) => s + Y(p[1]), 0) / poly.points.length;
          return poly.points.map((p, vi) => {
            const vx = X(p[0]);
            const vy = Y(p[1]);
            const dx = vx - cx;
            const dy = vy - cy;
            const len = Math.hypot(dx, dy) || 1;
            return (
              <text
                key={`${i}-${vi}`}
                x={vx + (dx / len) * 15}
                y={vy + (dy / len) * 15 + 5}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="800"
                fill={INK_HEX}
              >
                {poly.vertexLabels![vi]}
              </text>
            );
          });
        })}

        {/* axes */}
        <line x1={axisX} y1={plotBottom} x2={axisX} y2={PLOT_TOP} stroke={INK_HEX} strokeWidth="1.5" />
        <polygon points={`${axisX},${PLOT_TOP - 2} ${axisX - 4},${PLOT_TOP + 7} ${axisX + 4},${PLOT_TOP + 7}`} fill={INK_HEX} />
        <line x1={PLOT_LEFT} y1={axisY} x2={plotRight} y2={axisY} stroke={INK_HEX} strokeWidth="1.5" />
        <polygon points={`${plotRight + 2},${axisY} ${plotRight - 7},${axisY - 4} ${plotRight - 7},${axisY + 4}`} fill={INK_HEX} />

        {/* tick labels */}
        {yTicks.map((v) => (
          <text key={`ty${v}`} x={PLOT_LEFT - 6} y={Y(v) + 4} textAnchor="end" fontSize="12" fill={INK2_HEX}>
            {fmtNum(v)}
          </text>
        ))}
        {xTicks.map((v) => (
          <text key={`tx${v}`} x={X(v)} y={axisY + 16} textAnchor="middle" fontSize="12" fill={INK2_HEX}>
            {fmtNum(v)}
          </text>
        ))}

        {/* bars mode labels */}
        {bars.map((b, i) => (
          <g key={`bl${i}`}>
            <text x={PLOT_LEFT + i * slot + slot / 2} y={Y(b.value) - 6} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
              {fmtNum(b.value)}
            </text>
            <text x={PLOT_LEFT + i * slot + slot / 2} y={plotBottom + 18} textAnchor="middle" fontSize="12.5" fill={INK2_HEX}>
              {b.label}
            </text>
          </g>
        ))}
        {spec.levelLine && (
          <text x={plotRight - 4} y={Y(spec.levelLine.value) - 6} textAnchor="end" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
            {spec.levelLine.label}
          </text>
        )}

        {/* line + point labels */}
        {lineLabels.map(
          (l, i) =>
            l && (
              <text key={`ll${i}`} x={l.x} y={l.y} textAnchor="middle" fontSize="16" fontWeight="800" fill={l.tone === "a" ? TONE_HEX.a : l.tone === "b" ? TONE_HEX.b : INK_HEX}>
                {l.text}
              </text>
            ),
        )}
        {pointLabels.map(
          (l, i) =>
            l && (
              <text key={`pl${i}`} x={l.x} y={l.y} textAnchor={l.anchor} fontSize="13.5" fontWeight="700" fill={INK_HEX}>
                {l.text}
              </text>
            ),
        )}

        {/* axis labels */}
        {spec.axisLabels?.y && (
          <text x={PLOT_LEFT} y={PLOT_TOP - 4} fontSize="13" fontWeight="700" fill={INK_HEX}>
            {spec.axisLabels.y}
          </text>
        )}
        {spec.axisLabels?.x && (
          <text x={plotRight} y={H - 4} textAnchor="end" fontSize="13" fontWeight="700" fill={INK_HEX}>
            {spec.axisLabels.x}
          </text>
        )}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
