import type { PolygonPreset, PolygonSetSpec, PolygonShapeSpec } from "@/data/visuals";
import { INK2_HEX, INK_HEX, TONE_HEX, VisualCaption } from "./shared";

/* PolygonSet (Phase 2 §3.5): shapes from presets + proportions, never
 * freehand points, so a regular pentagon is always truly regular and a
 * rectangle's parallel marks are always true. Vertices run clockwise
 * from the topmost (triangles: apex, bottom-right, bottom-left;
 * quadrilaterals: top-left, top-right, bottom-right, bottom-left — a
 * rectangle's sides are 0 top, 1 right, 2 bottom, 3 left). All marks are
 * ink from the standard geometry vocabulary; no tone colours a shape
 * except cutRegion's tone-"b" piece (the part beyond the split).
 * Default layout gives each shape its own fit-to-slot scale; with
 * spec.sharedScale the whole set shares one scale (P2-9) so similar
 * figures render at their true relative size. */

type Pt = [number, number];

const PRESET_NAME: Record<PolygonPreset, string> = {
  rectangle: "Rectangle",
  square: "Square",
  parallelogram: "Parallelogram",
  rhombus: "Rhombus",
  rightTriangle: "Right triangle",
  equilateralTriangle: "Equilateral triangle",
  isoscelesTriangle: "Isosceles triangle",
  scaleneTriangle: "Scalene triangle",
  regularPentagon: "Regular pentagon",
  housePentagon: "House pentagon",
  regularHexagon: "Regular hexagon",
  regularOctagon: "Regular octagon",
};

function regular(n: number, startDeg: number, w: number, h: number): Pt[] {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2;
  return Array.from({ length: n }, (_, i) => {
    const t = ((startDeg + (i * 360) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)] as Pt;
  });
}

function presetPoints(shape: PolygonShapeSpec): Pt[] {
  if (shape.points) return shape.points;
  const w = shape.w ?? 6;
  const h = shape.h ?? 3;
  switch (shape.preset) {
    case "rectangle":
      return [[0, 0], [w, 0], [w, h], [0, h]];
    case "square": {
      const hh = shape.h ?? w;
      return [[0, 0], [w, 0], [w, hh], [0, hh]];
    }
    case "parallelogram": {
      const off = 0.4 * h;
      return [[off, 0], [w, 0], [w - off, h], [0, h]];
    }
    case "rhombus": {
      const a = (w * w - h * h) / (2 * w); // horizontal run of the slanted side
      return [[a, 0], [w, 0], [w - a, h], [0, h]];
    }
    case "rightTriangle":
      return [[0, 0], [w, h], [0, h]];
    case "equilateralTriangle": {
      const hh = shape.h ?? w * (Math.sqrt(3) / 2);
      return [[w / 2, 0], [w, hh], [0, hh]];
    }
    case "isoscelesTriangle":
      return [[w / 2, 0], [w, h], [0, h]];
    case "scaleneTriangle":
      return [[0.35 * w, 0], [w, h], [0, h]];
    case "regularPentagon":
      return regular(5, -90, w, shape.h ?? w);
    case "housePentagon":
      return [[w / 2, 0], [w, 0.45 * h], [w, h], [0, h], [0, 0.45 * h]];
    case "regularHexagon":
      return regular(6, -90, w, shape.h ?? w);
    case "regularOctagon":
      return regular(8, -67.5, w, shape.h ?? w);
  }
}

function buildAria(spec: PolygonSetSpec): string {
  const parts = spec.shapes.map((s) => {
    const name = s.label ?? PRESET_NAME[s.preset];
    const clauses: string[] = [];
    const sides = (s.sideLabels ?? []).filter(Boolean);
    if (sides.length > 0) clauses.push(`sides ${sides.join(", ")}`);
    for (const g of s.equalSideGroups ?? []) {
      clauses.push(`sides ${g.map((i) => i + 1).join(" and ")} marked equal`);
    }
    for (const [a, b] of s.parallelPairs ?? []) {
      clauses.push(`sides ${a + 1} and ${b + 1} marked parallel`);
    }
    if (s.rightAngles && s.rightAngles.length > 0) {
      clauses.push(
        `${s.rightAngles.length} right angle${s.rightAngles.length === 1 ? "" : "s"}`,
      );
    }
    if (s.areaLabel) clauses.push(`area ${s.areaLabel}`);
    return `${name}${clauses.length ? `: ${clauses.join("; ")}` : ""}.`;
  });
  return `Shapes. ${parts.join(" ")} ${spec.caption}`;
}

interface ShapeGeom {
  pts: Pt[];
  ghost: Pt[] | null;
  cut: Pt[] | null;
  heightSeg: [Pt, Pt] | null;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/* One shape's full local geometry: preset points, the rotate/flip
 * transform, ghost/cut/height extras, and the bounding box over all of
 * them. Precomputed for every shape in the set so a shared scale
 * (P2-9) can be derived from all bounding boxes before rendering. */
function shapeGeometry(shape: PolygonShapeSpec): ShapeGeom {
  /* Local geometry, then the rotate/flip transform about the
   * shape's own centre — positions transform, labels re-render
   * upright at the transformed anchors (§3.5). */
  const local = presetPoints(shape);
  const cxL = local.reduce((s, p) => s + p[0], 0) / local.length;
  const cyL = local.reduce((s, p) => s + p[1], 0) / local.length;
  const rot = ((shape.rotate ?? 0) * Math.PI) / 180;
  const T = (p: Pt): Pt => {
    let dx = p[0] - cxL;
    const dy = p[1] - cyL;
    if (shape.flip) dx = -dx;
    return [
      cxL + dx * Math.cos(rot) - dy * Math.sin(rot),
      cyL + dx * Math.sin(rot) + dy * Math.cos(rot),
    ];
  };
  const pts = local.map(T);

  // Ghost parallelogram (triangle half-of picture): P = apex + BL − BR.
  const ghost =
    shape.ghostParallelogram && local.length === 3
      ? [local[2], local[1], local[0], [
          local[0][0] + local[2][0] - local[1][0],
          local[0][1] + local[2][1] - local[1][1],
        ] as Pt].map(T)
      : null;

  // Cut region (parallelogram end triangle), in local coords.
  let cut: Pt[] | null = null;
  if (shape.cutRegion && local.length === 4) {
    const w = shape.w ?? 6;
    const h = shape.h ?? 3;
    const off = 0.4 * h;
    cut =
      shape.cutRegion === "left"
        ? [[0, h], [off, 0], [off, h]]
        : [[w, 0], [w - off, h], [w - off, 0]];
    cut = cut.map(T);
  }

  // Dashed height endpoints (local): parallelogram — vertical from
  // the top side to the base; triangle — altitude from the apex.
  let heightSeg: [Pt, Pt] | null = null;
  if (shape.dashedHeight) {
    const h = shape.h ?? 3;
    if (local.length === 4) {
      const off = 0.4 * h;
      heightSeg = [T([off, 0]), T([off, h])];
    } else if (local.length === 3) {
      heightSeg = [T(local[0]), T([local[0][0], h])];
    }
  }

  const allPts = [...pts, ...(ghost ?? []), ...(cut ?? [])];
  const minX = Math.min(...allPts.map((p) => p[0]));
  const maxX = Math.max(...allPts.map((p) => p[0]));
  const minY = Math.min(...allPts.map((p) => p[1]));
  const maxY = Math.max(...allPts.map((p) => p[1]));
  return { pts, ghost, cut, heightSeg, minX, maxX, minY, maxY };
}

export default function PolygonSet({ spec }: { spec: PolygonSetSpec }) {
  const shapes = spec.shapes;
  const rows = shapes.length > 3 ? 2 : 1;
  const perRow = Math.ceil(shapes.length / rows);
  const H = rows === 2 ? 440 : 240;
  const slotW = 600 / perRow;
  const slotH = H / rows;

  const geoms = shapes.map(shapeGeometry);
  const fitScale = (g: ShapeGeom) =>
    Math.min(
      (slotW - 52) / Math.max(g.maxX - g.minX, 1e-9),
      (slotH - 62) / Math.max(g.maxY - g.minY, 1e-9),
    );
  // P2-9 shared scale: one scale for the whole set — the tightest fit wins,
  // so the largest shape fits its slot and the rest shrink proportionally.
  const shared = spec.sharedScale ? Math.min(...geoms.map(fitScale)) : null;

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>
        {shapes.map((shape, si) => {
          const row = Math.floor(si / perRow);
          const col = si % perRow;
          const slotX = col * slotW;
          const slotY = row * slotH;

          const { pts, ghost, cut, heightSeg, minX, maxX, minY, maxY } = geoms[si];
          const scale = shared ?? fitScale(geoms[si]);
          const ox = slotX + slotW / 2 - ((minX + maxX) / 2) * scale;
          const oy = slotY + (slotH - 26) / 2 - ((minY + maxY) / 2) * scale;
          const S = (p: Pt): Pt => [ox + p[0] * scale, oy + p[1] * scale];
          const screen = pts.map(S);
          const centroid: Pt = [
            screen.reduce((s, p) => s + p[0], 0) / screen.length,
            screen.reduce((s, p) => s + p[1], 0) / screen.length,
          ];
          const n = screen.length;
          const sideMid = (i: number): Pt => {
            const a = screen[i];
            const b = screen[(i + 1) % n];
            return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          };
          const sideDir = (i: number): { d: Pt; len: number } => {
            const a = screen[i];
            const b = screen[(i + 1) % n];
            const d: Pt = [b[0] - a[0], b[1] - a[1]];
            return { d, len: Math.hypot(d[0], d[1]) || 1 };
          };

          return (
            <g key={si}>
              {ghost && (
                <polygon
                  points={ghost.map((p) => S(p).join(",")).join(" ")}
                  fill="none"
                  stroke={INK_HEX}
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                  strokeLinejoin="round"
                />
              )}
              <polygon
                points={screen.map((p) => p.join(",")).join(" ")}
                fill={shape.areaLabel ? TONE_HEX.neutral : "#fff"}
                fillOpacity={shape.areaLabel ? 0.4 : 1}
                stroke={INK_HEX}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {cut && (
                <polygon
                  points={cut.map((p) => S(p).join(",")).join(" ")}
                  fill={TONE_HEX.b}
                  stroke="none"
                />
              )}
              {shape.cutRegion && cut && (() => {
                // the dashed cut edge: the cut triangle's vertical side
                const e1 = S(cut[1]);
                const e2 = S(cut[2]);
                return (
                  <line x1={e1[0]} y1={e1[1]} x2={e2[0]} y2={e2[1]} stroke={INK_HEX} strokeWidth="1.5" strokeDasharray="5 4" />
                );
              })()}
              {heightSeg && (
                <g>
                  <line
                    x1={S(heightSeg[0])[0]}
                    y1={S(heightSeg[0])[1]}
                    x2={S(heightSeg[1])[0]}
                    y2={S(heightSeg[1])[1]}
                    stroke={INK_HEX}
                    strokeWidth="1.5"
                    strokeDasharray="5 4"
                  />
                  <text
                    x={S(heightSeg[0])[0] - 6}
                    y={S(heightSeg[0])[1] + 4}
                    textAnchor="end"
                    fontSize="13.5"
                    fontWeight="700"
                    fill={INK_HEX}
                  >
                    {shape.dashedHeight!.label}
                  </text>
                </g>
              )}

              {/* parallel-pair arrowheads */}
              {(shape.parallelPairs ?? []).flatMap((pair, pi) =>
                pair.flatMap((sIdx) => {
                  const mid = sideMid(sIdx);
                  const { d, len } = sideDir(sIdx);
                  const ux = d[0] / len;
                  const uy = d[1] / len;
                  const nx = -uy;
                  const ny = ux;
                  const arrows = pi + 1;
                  return Array.from({ length: arrows }).map((_, ai) => {
                    const off = arrows === 2 ? (ai === 0 ? -8 : 8) : 0;
                    const tip: Pt = [mid[0] + ux * (7 + off), mid[1] + uy * (7 + off)];
                    const base: Pt = [mid[0] + ux * (off - 7), mid[1] + uy * (off - 7)];
                    return (
                      <polygon
                        key={`${pi}-${sIdx}-${ai}`}
                        points={`${tip[0]},${tip[1]} ${base[0] + nx * 4.5},${base[1] + ny * 4.5} ${base[0] - nx * 4.5},${base[1] - ny * 4.5}`}
                        fill={INK_HEX}
                      />
                    );
                  });
                }),
              )}

              {/* equal-side ticks: group g carries g+1 ticks */}
              {(shape.equalSideGroups ?? []).flatMap((group, gi) =>
                group.flatMap((sIdx) => {
                  const mid = sideMid(sIdx);
                  const { d, len } = sideDir(sIdx);
                  const ux = d[0] / len;
                  const uy = d[1] / len;
                  const nx = -uy;
                  const ny = ux;
                  const count = gi + 1;
                  return Array.from({ length: count }).map((_, ti) => {
                    const off = (ti - (count - 1) / 2) * 5;
                    return (
                      <line
                        key={`${gi}-${sIdx}-${ti}`}
                        x1={mid[0] + ux * off - nx * 5}
                        y1={mid[1] + uy * off - ny * 5}
                        x2={mid[0] + ux * off + nx * 5}
                        y2={mid[1] + uy * off + ny * 5}
                        stroke={INK_HEX}
                        strokeWidth="1.5"
                      />
                    );
                  });
                }),
              )}

              {/* right-angle markers */}
              {(shape.rightAngles ?? []).map((vi) => {
                const v = screen[vi];
                const prev = screen[(vi + n - 1) % n];
                const next = screen[(vi + 1) % n];
                const unit = (to: Pt): Pt => {
                  const d: Pt = [to[0] - v[0], to[1] - v[1]];
                  const l = Math.hypot(d[0], d[1]) || 1;
                  return [d[0] / l, d[1] / l];
                };
                const u1 = unit(prev);
                const u2 = unit(next);
                const p1: Pt = [v[0] + u1[0] * 14, v[1] + u1[1] * 14];
                const p2: Pt = [p1[0] + u2[0] * 14, p1[1] + u2[1] * 14];
                const p3: Pt = [v[0] + u2[0] * 14, v[1] + u2[1] * 14];
                return (
                  <polyline
                    key={vi}
                    points={`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`}
                    fill="none"
                    stroke={INK_HEX}
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* side labels */}
              {(shape.sideLabels ?? []).map((label, i) => {
                if (!label) return null;
                const mid = sideMid(i);
                const dx = mid[0] - centroid[0];
                const dy = mid[1] - centroid[1];
                const l = Math.hypot(dx, dy) || 1;
                return (
                  <text
                    key={i}
                    x={mid[0] + (dx / l) * 17}
                    y={mid[1] + (dy / l) * 17 + 5}
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="700"
                    fill={INK_HEX}
                  >
                    {label}
                  </text>
                );
              })}

              {/* angle labels */}
              {(shape.angleLabels ?? []).map((label, i) => {
                if (!label) return null;
                const v = screen[i];
                const dx = centroid[0] - v[0];
                const dy = centroid[1] - v[1];
                const l = Math.hypot(dx, dy) || 1;
                return (
                  <text
                    key={i}
                    x={v[0] + (dx / l) * 20}
                    y={v[1] + (dy / l) * 20 + 4}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill={INK_HEX}
                  >
                    {label}
                  </text>
                );
              })}

              {shape.vertexDots &&
                screen.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill={INK_HEX} />)}

              {shape.areaLabel && (
                <text x={centroid[0]} y={centroid[1] + 5} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
                  {shape.areaLabel}
                </text>
              )}

              {shape.label && (
                <text
                  x={slotX + slotW / 2}
                  y={slotY + slotH - 6}
                  textAnchor="middle"
                  fontSize="13.5"
                  fontWeight="700"
                  fill={INK2_HEX}
                >
                  {shape.label}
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
