import type { LabelledTriangleSpec, TriangleGeometry } from "@/data/visuals";
import {
  INK2_HEX,
  INK_HEX,
  TONE_HEX,
  TONE_SOFT_HEX,
  VisualCaption,
} from "./shared";

/* LabelledTriangle (Phase 2 §3.3): geometry is COMPUTED from the data —
 * sides (law of cosines), legs, or angles (law of sines) — never drawn
 * freehand, so the picture is always the true shape of the numbers (P2-8).
 * Vertices: A bottom-left, B bottom-right, C top; sides are [AB, BC, CA].
 * Paired mode draws both triangles at one shared scale — the scale factor
 * between similar figures is visible, not just stated (P2-9). */

type Pt = [number, number];
const VERTEX_NAMES = ["A", "B", "C"];

function computeVertices(g: TriangleGeometry): [Pt, Pt, Pt] {
  if (g.legs) {
    const [base, h] = g.legs;
    return g.rightAngleAt === 1
      ? [[0, 0], [base, 0], [base, h]]
      : [[0, 0], [base, 0], [0, h]];
  }
  if (g.sides) {
    const [AB, BC, CA] = g.sides;
    const cx = (CA * CA + AB * AB - BC * BC) / (2 * AB);
    const cy = Math.sqrt(Math.max(0, CA * CA - cx * cx));
    return [[0, 0], [AB, 0], [cx, cy]];
  }
  const [aA, aB, aC] = g.angles!;
  const rad = (d: number) => (d * Math.PI) / 180;
  const CA = (10 * Math.sin(rad(aB))) / Math.sin(rad(aC));
  return [[0, 0], [10, 0], [CA * Math.cos(rad(aA)), CA * Math.sin(rad(aA))]];
}

function sideEndpoints(verts: [Pt, Pt, Pt], side: number): [Pt, Pt] {
  // side 0 = AB, 1 = BC, 2 = CA
  return [verts[side], verts[(side + 1) % 3]];
}

/** Outward perpendicular offset (length = side length) for the square on a
 *  side: the square's far corners are P + n and Q + n, with n pointing
 *  away from the triangle's third vertex. */
function squareOffset(verts: [Pt, Pt, Pt], side: number): Pt {
  const [P, Q] = sideEndpoints(verts, side);
  const third = verts[(side + 2) % 3];
  let n: Pt = [-(Q[1] - P[1]), Q[0] - P[0]];
  if (n[0] * (third[0] - P[0]) + n[1] * (third[1] - P[1]) > 0) n = [-n[0], -n[1]];
  return n;
}

interface Figure {
  g: TriangleGeometry;
  sideLabels: [string | null, string | null, string | null];
  angleLabels?: [string | null, string | null, string | null];
  vertexLabels?: [string, string, string];
  areaLabel?: string;
  label?: string;
}

function figureAria(f: Figure, isSecond: boolean): string {
  const names = f.vertexLabels ?? VERTEX_NAMES;
  const sides = f.sideLabels.map((s) => s ?? "unlabelled").join(", ");
  const name = f.label
    ? f.label.toLowerCase().includes("triangle")
      ? f.label
      : `Triangle ${f.label}`
    : "Triangle";
  let s = `${isSecond ? "Beside it, " : ""}${name}: sides ${sides}.`;
  const ra = f.g.rightAngleAt ?? (f.g.legs ? 0 : undefined);
  if (ra !== undefined) s += ` The right angle is at ${names[ra]}.`;
  if (f.angleLabels && f.angleLabels.some((a) => a)) {
    s += ` Angles: ${f.angleLabels
      .map((a, i) => (a ? `${a} at ${names[i]}` : null))
      .filter(Boolean)
      .join(", ")}.`;
  }
  if (f.areaLabel) s += ` Area ${f.areaLabel}.`;
  return s;
}

function buildAria(spec: LabelledTriangleSpec): string {
  const clauses: string[] = [
    figureAria(
      {
        g: spec,
        sideLabels: spec.sideLabels,
        angleLabels: spec.angleLabels,
        vertexLabels: spec.vertexLabels,
        areaLabel: spec.areaLabel,
        label: spec.label,
      },
      false,
    ),
  ];
  if (spec.showSquares && spec.squareLabels) {
    clauses.push(
      `Squares on the sides have areas ${spec.squareLabels.join(", ")}.`,
    );
  }
  if (spec.second) {
    clauses.push(
      figureAria(
        {
          g: spec.second,
          sideLabels: spec.second.sideLabels,
          angleLabels: spec.second.angleLabels,
          areaLabel: spec.second.areaLabel,
          label: spec.second.label,
        },
        true,
      ),
    );
  }
  clauses.push(spec.caption);
  return clauses.join(" ");
}

export default function LabelledTriangle({ spec }: { spec: LabelledTriangleSpec }) {
  const figures: (Figure & {
    equalSides?: number[];
    showSquares?: boolean;
    squareLabels?: [string, string, string];
  })[] = [
    {
      g: spec,
      sideLabels: spec.sideLabels,
      angleLabels: spec.angleLabels,
      vertexLabels: spec.vertexLabels,
      areaLabel: spec.areaLabel,
      label: spec.label,
      equalSides: spec.equalSides,
      showSquares: spec.showSquares,
      squareLabels: spec.squareLabels,
    },
  ];
  if (spec.second) {
    figures.push({
      g: spec.second,
      sideLabels: spec.second.sideLabels,
      angleLabels: spec.second.angleLabels,
      areaLabel: spec.second.areaLabel,
      label: spec.second.label,
    });
  }

  const pair = figures.length === 2;
  const regionW = pair ? 292 : 600;
  const padX = pair ? 24 : 70;

  // Per-figure geometry + bounding boxes (triangle + squares, math coords).
  const drawn = figures.map((f) => {
    const verts = computeVertices(f.g);
    let minX = Math.min(...verts.map((v) => v[0]));
    let maxX = Math.max(...verts.map((v) => v[0]));
    let minY = Math.min(...verts.map((v) => v[1]));
    let maxY = Math.max(...verts.map((v) => v[1]));
    if (f.showSquares) {
      for (let s = 0; s < 3; s++) {
        const [P, Q] = sideEndpoints(verts, s);
        const n = squareOffset(verts, s);
        for (const c of [
          [P[0] + n[0], P[1] + n[1]],
          [Q[0] + n[0], Q[1] + n[1]],
        ]) {
          minX = Math.min(minX, c[0]);
          maxX = Math.max(maxX, c[0]);
          minY = Math.min(minY, c[1]);
          maxY = Math.max(maxY, c[1]);
        }
      }
    }
    return { f, verts, minX, maxX, minY, maxY };
  });

  // ONE shared scale for the pair (P2-9); the single figure fits its canvas.
  const scale = Math.min(
    ...drawn.map(
      (d) =>
        Math.min(
          (regionW - padX * (pair ? 1 : 2)) / Math.max(d.maxX - d.minX, 1e-9),
          400 / Math.max(d.maxY - d.minY, 1e-9),
        ),
    ),
  );
  const above = Math.max(...drawn.map((d) => d.maxY)) * scale;
  const below = Math.max(...drawn.map((d) => -d.minY)) * scale;
  const topPad = 30;
  const labelSpace = 30;
  const baselineY = topPad + above;
  const H = Math.min(560, Math.ceil(baselineY + below + labelSpace + 8));

  const squareFill = [TONE_SOFT_HEX.a, TONE_SOFT_HEX.result, TONE_SOFT_HEX.b];

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>
        {drawn.map((d, fi) => {
          const regionX = pair ? fi * 300 + 4 : 0;
          const wUnits = (d.maxX - d.minX) * scale;
          const originX =
            regionX + (regionW - wUnits) / 2 - d.minX * scale + (pair ? 0 : 0);
          const X = (v: number) => originX + v * scale;
          const Y = (v: number) => baselineY - v * scale;
          const P = (p: Pt): Pt => [X(p[0]), Y(p[1])];
          const centroid: Pt = [
            (d.verts[0][0] + d.verts[1][0] + d.verts[2][0]) / 3,
            (d.verts[0][1] + d.verts[1][1] + d.verts[2][1]) / 3,
          ];
          const outward = (from: Pt, dist: number): Pt => {
            const dx = from[0] - centroid[0];
            const dy = from[1] - centroid[1];
            const len = Math.hypot(dx, dy) || 1;
            return [from[0] + (dx / len) * (dist / scale), from[1] + (dy / len) * (dist / scale)];
          };
          const ra = d.f.g.rightAngleAt ?? (d.f.g.legs ? 0 : undefined);
          return (
            <g key={fi}>
              {/* Pythagoras squares (under the triangle) */}
              {d.f.showSquares &&
                [0, 1, 2].map((s) => {
                  const [p, q] = sideEndpoints(d.verts, s);
                  const n = squareOffset(d.verts, s);
                  const corners: Pt[] = [
                    p,
                    q,
                    [q[0] + n[0], q[1] + n[1]],
                    [p[0] + n[0], p[1] + n[1]],
                  ];
                  const centre: Pt = [
                    (p[0] + q[0] + n[0]) / 2,
                    (p[1] + q[1] + n[1]) / 2,
                  ];
                  return (
                    <g key={s}>
                      <polygon
                        points={corners.map((c) => P(c).join(",")).join(" ")}
                        fill={squareFill[s]}
                        stroke={INK_HEX}
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      {d.f.squareLabels?.[s] && (
                        <text
                          x={P(centre)[0]}
                          y={P(centre)[1] + 5}
                          textAnchor="middle"
                          fontSize="13.5"
                          fontWeight="700"
                          fill={INK_HEX}
                        >
                          {d.f.squareLabels[s]}
                        </text>
                      )}
                    </g>
                  );
                })}

              {/* the triangle */}
              <polygon
                points={d.verts.map((v) => P(v).join(",")).join(" ")}
                fill={d.f.areaLabel ? TONE_HEX.neutral : "#fff"}
                fillOpacity={d.f.areaLabel ? 0.4 : 1}
                stroke={INK_HEX}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* right-angle marker */}
              {ra !== undefined &&
                (() => {
                  const v = d.verts[ra];
                  const others = [0, 1, 2].filter((i) => i !== ra);
                  const unit = (to: Pt): Pt => {
                    const dx = to[0] - v[0];
                    const dy = to[1] - v[1];
                    const len = Math.hypot(dx, dy) || 1;
                    return [dx / len, dy / len];
                  };
                  const u1 = unit(d.verts[others[0]]);
                  const u2 = unit(d.verts[others[1]]);
                  const m = 14 / scale;
                  const p1: Pt = [v[0] + u1[0] * m, v[1] + u1[1] * m];
                  const p2: Pt = [p1[0] + u2[0] * m, p1[1] + u2[1] * m];
                  const p3: Pt = [v[0] + u2[0] * m, v[1] + u2[1] * m];
                  return (
                    <polyline
                      points={`${P(p1).join(",")} ${P(p2).join(",")} ${P(p3).join(",")}`}
                      fill="none"
                      stroke={INK_HEX}
                      strokeWidth="1.5"
                    />
                  );
                })()}

              {/* equal-side ticks */}
              {(d.f.equalSides ?? []).map((s) => {
                const [p, q] = sideEndpoints(d.verts, s);
                const mid: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
                const dx = q[0] - p[0];
                const dy = q[1] - p[1];
                const len = Math.hypot(dx, dy) || 1;
                const nx = -dy / len;
                const ny = dx / len;
                const t = 5 / scale;
                return (
                  <line
                    key={s}
                    x1={X(mid[0] - nx * t)}
                    y1={Y(mid[1] - ny * t)}
                    x2={X(mid[0] + nx * t)}
                    y2={Y(mid[1] + ny * t)}
                    stroke={INK_HEX}
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* side labels */}
              {d.f.sideLabels.map((label, s) => {
                if (!label) return null;
                const [p, q] = sideEndpoints(d.verts, s);
                const mid: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
                const pos = outward(mid, 20);
                return (
                  <text key={s} x={X(pos[0])} y={Y(pos[1]) + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK_HEX}>
                    {label}
                  </text>
                );
              })}

              {/* angle labels (inside, on the bisector) */}
              {(d.f.angleLabels ?? []).map((label, i) => {
                if (!label) return null;
                const v = d.verts[i];
                const dx = centroid[0] - v[0];
                const dy = centroid[1] - v[1];
                const len = Math.hypot(dx, dy) || 1;
                const pos: Pt = [v[0] + (dx / len) * (26 / scale), v[1] + (dy / len) * (26 / scale)];
                return (
                  <text key={i} x={X(pos[0])} y={Y(pos[1]) + 5} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
                    {label}
                  </text>
                );
              })}

              {/* vertex labels */}
              {(d.f.vertexLabels ?? []).map((label, i) => {
                const pos = outward(d.verts[i], 18);
                return (
                  <text key={i} x={X(pos[0])} y={Y(pos[1]) + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK_HEX}>
                    {label}
                  </text>
                );
              })}

              {/* area label at the centroid */}
              {d.f.areaLabel && (
                <text x={X(centroid[0])} y={Y(centroid[1]) + 5} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
                  {d.f.areaLabel}
                </text>
              )}

              {/* figure name */}
              {d.f.label && (
                <text x={regionX + regionW / 2} y={H - 8} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK2_HEX}>
                  {d.f.label}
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
