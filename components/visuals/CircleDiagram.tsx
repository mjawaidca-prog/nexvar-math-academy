import type { CircleDiagramSpec } from "@/data/visuals";
import {
  INK_HEX,
  TONE_HEX,
  TONE_SOFT_HEX,
  VisualCaption,
} from "./shared";

/* CircleDiagram (Phase 2 §3.2): one circle — its named parts, its sectors,
 * and the square built on its radius. Sectors are neutral with ink labels
 * (the size is the quantity, carried by geometry, §2 pressure point 2);
 * one singled-out sector may take tone "a" as a soft tint under its ink
 * label. Sector angles accumulate clockwise from 12 o'clock. */

const CX = 300;
const CY = 210;
const R = 150;

/** Point on the rim at `deg`, measured clockwise from 12 o'clock. */
function rim(deg: number, r: number = R): [number, number] {
  const t = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
}

/** The r × r area label, derived from the radius label ("r = 5 cm" →
 *  "25 cm²") — the spec carries no separate field for it (§4.5). */
function squareAreaLabel(radiusLabel: string | undefined): string | null {
  if (!radiusLabel) return null;
  const m = radiusLabel.match(/([\d.]+)\s*([a-zA-Z]+)?\s*$/);
  if (!m) return null;
  const v = parseFloat(m[1]);
  if (!Number.isFinite(v)) return null;
  const area = Math.round(v * v * 100) / 100;
  return `${area} ${m[2] ?? ""}²`.trim();
}

function buildAria(spec: CircleDiagramSpec): string {
  const clauses: string[] = [
    spec.centreLabel ? `Circle with centre ${spec.centreLabel}.` : "Circle.",
  ];
  if (spec.radius) clauses.push(`Radius ${spec.radius.label}.`);
  if (spec.diameter) clauses.push(`Diameter ${spec.diameter.label}.`);
  if (spec.chord) {
    clauses.push(
      spec.chord.label ? `Chord ${spec.chord.label}.` : "A chord is drawn across the upper part of the circle.",
    );
  }
  if (spec.circumferenceLabel) clauses.push(`Circumference ${spec.circumferenceLabel}.`);
  if (spec.sectors && spec.sectors.length > 0) {
    const list = spec.sectors
      .map((s) => `${s.label ?? "unlabelled"} (${s.angle} degrees)`)
      .join(", ");
    clauses.push(`Sectors, clockwise from the top: ${list}.`);
  }
  if (spec.radiusSquare) {
    const area = squareAreaLabel(spec.radius?.label);
    clauses.push(
      area
        ? `A square is built on the radius, with area ${area}.`
        : "A square is built on the radius.",
    );
  }
  clauses.push(spec.caption);
  return clauses.join(" ");
}

export default function CircleDiagram({ spec }: { spec: CircleDiagramSpec }) {
  const H = spec.circumferenceLabel ? 460 : 420;
  const sectors = spec.sectors ?? [];

  // Sector geometry: boundaries accumulate clockwise from the top.
  const bounds: number[] = [0];
  for (const s of sectors) bounds.push(bounds[bounds.length - 1] + s.angle);

  // Radius at −40° (standard position, up-right) and its outward square.
  const ru: [number, number] = [Math.cos((-40 * Math.PI) / 180), Math.sin((-40 * Math.PI) / 180)]; // (0.766, −0.643)
  const rEnd: [number, number] = [CX + R * ru[0], CY + R * ru[1]];
  const rn: [number, number] = [-ru[1], ru[0]]; // (0.643, 0.766) — down-right normal
  const sqS: [number, number] = [CX + R * rn[0], CY + R * rn[1]];
  const sqQ: [number, number] = [rEnd[0] + R * rn[0], rEnd[1] + R * rn[1]];
  const areaLabel = spec.radiusSquare ? squareAreaLabel(spec.radius?.label) : null;

  const chordY = CY - 75;
  const chordHalf = Math.sqrt(R * R - 75 * 75);

  // Circumference arc arrow along the top of the rim.
  const arcStart = rim(320, R + 14);
  const arcEnd = rim(40, R + 14);
  const arcEndRad = (40 * Math.PI) / 180;
  const tangent: [number, number] = [Math.cos(arcEndRad), Math.sin(arcEndRad)];
  const arrowTip: [number, number] = [arcEnd[0] + tangent[0] * 6, arcEnd[1] + tangent[1] * 6];
  const arrowBack = (s: number): [number, number] => [
    arcEnd[0] - tangent[0] * 8 + -tangent[1] * s * 5,
    arcEnd[1] - tangent[1] * 8 + tangent[0] * s * 5,
  ];

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* sectors (under the outline) */}
        {sectors.map((s, i) => {
          const a0 = bounds[i];
          const a1 = bounds[i + 1];
          const [x0, y0] = rim(a0);
          const [x1, y1] = rim(a1);
          const large = s.angle > 180 ? 1 : 0;
          const fill = s.tone ? TONE_SOFT_HEX[s.tone] : TONE_HEX.neutral;
          return (
            <path
              key={i}
              d={`M ${CX} ${CY} L ${x0} ${y0} A ${R} ${R} 0 ${large} 1 ${x1} ${y1} Z`}
              fill={fill}
              stroke={INK_HEX}
              strokeWidth="1.5"
            />
          );
        })}
        {sectors.length === 0 && <circle cx={CX} cy={CY} r={R} fill="#fff" />}
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={INK_HEX} strokeWidth="2" />
        {/* sector boundary radii */}
        {sectors.length > 0 &&
          bounds.slice(0, -1).map((a, i) => {
            const [x, y] = rim(a);
            return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke={INK_HEX} strokeWidth="1.5" />;
          })}

        {/* the square on the radius */}
        {spec.radiusSquare && (
          <g>
            <polygon
              points={`${CX},${CY} ${rEnd[0]},${rEnd[1]} ${sqQ[0]},${sqQ[1]} ${sqS[0]},${sqS[1]}`}
              fill={TONE_SOFT_HEX.attention}
              stroke={INK_HEX}
              strokeWidth="1.5"
            />
            {[
              [CX, CY, rEnd[0], rEnd[1]],
              [rEnd[0], rEnd[1], sqQ[0], sqQ[1]],
              [sqQ[0], sqQ[1], sqS[0], sqS[1]],
              [sqS[0], sqS[1], CX, CY],
            ].map(([x1, y1, x2, y2], i) => {
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              const dx = x2 - x1;
              const dy = y2 - y1;
              const len = Math.hypot(dx, dy) || 1;
              const nx = -dy / len;
              const ny = dx / len;
              return (
                <line
                  key={i}
                  x1={mx - nx * 5}
                  y1={my - ny * 5}
                  x2={mx + nx * 5}
                  y2={my + ny * 5}
                  stroke={INK_HEX}
                  strokeWidth="1.5"
                />
              );
            })}
            {areaLabel && (
              <text
                x={(CX + sqQ[0]) / 2}
                y={(CY + sqQ[1]) / 2 + 5}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill={INK_HEX}
              >
                {areaLabel}
              </text>
            )}
          </g>
        )}

        {/* chord */}
        {spec.chord && (
          <g>
            <line x1={CX - chordHalf} y1={chordY} x2={CX + chordHalf} y2={chordY} stroke={INK_HEX} strokeWidth="2" />
            {spec.chord.label && (
              <text x={CX} y={chordY - 8} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
                {spec.chord.label}
              </text>
            )}
          </g>
        )}

        {/* diameter */}
        {spec.diameter && (
          <g>
            <line x1={CX - R} y1={CY} x2={CX + R} y2={CY} stroke={TONE_HEX.b} strokeWidth="2.5" />
            <text x={CX} y={CY + 24} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK_HEX}>
              {spec.diameter.label}
            </text>
          </g>
        )}

        {/* radius */}
        {spec.radius && (
          <g>
            <line x1={CX} y1={CY} x2={rEnd[0]} y2={rEnd[1]} stroke={TONE_HEX.a} strokeWidth="2.5" />
            <text
              x={CX + (R / 2) * ru[0] + rn[0] * 18}
              y={CY + (R / 2) * ru[1] + rn[1] * 18 + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill={INK_HEX}
            >
              {spec.radius.label}
            </text>
          </g>
        )}

        {/* sector labels */}
        {sectors.map((s, i) => {
          if (!s.label) return null;
          const mid = bounds[i] + s.angle / 2;
          if (s.angle < 28) {
            const [lx, ly] = rim(mid, R * 1.18);
            const [rx, ry] = rim(mid, R * 1.02);
            return (
              <g key={i}>
                <line x1={rx} y1={ry} x2={lx} y2={ly} stroke={INK_HEX} strokeWidth="1" />
                <text
                  x={lx}
                  y={ly + 4}
                  textAnchor={Math.sin((mid * Math.PI) / 180) >= 0 ? "start" : "end"}
                  fontSize="13.5"
                  fontWeight="700"
                  fill={INK_HEX}
                >
                  {s.label}
                </text>
              </g>
            );
          }
          const [lx, ly] = rim(mid, R * 0.62);
          return (
            <text key={i} x={lx} y={ly + 5} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={INK_HEX}>
              {s.label}
            </text>
          );
        })}

        {/* circumference label + arc arrow */}
        {spec.circumferenceLabel && (
          <g>
            <path
              d={`M ${arcStart[0]} ${arcStart[1]} A ${R + 14} ${R + 14} 0 0 1 ${arcEnd[0]} ${arcEnd[1]}`}
              fill="none"
              stroke={INK_HEX}
              strokeWidth="1.5"
            />
            <polygon
              points={`${arrowTip[0]},${arrowTip[1]} ${arrowBack(1)[0]},${arrowBack(1)[1]} ${arrowBack(-1)[0]},${arrowBack(-1)[1]}`}
              fill={INK_HEX}
            />
            <text x={CX} y={36} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK_HEX}>
              {spec.circumferenceLabel}
            </text>
          </g>
        )}

        {/* centre */}
        <circle cx={CX} cy={CY} r="4" fill={INK_HEX} />
        {spec.centreLabel && (
          <text x={CX + 10} y={CY + 18} fontSize="14" fontWeight="800" fill={INK_HEX}>
            {spec.centreLabel}
          </text>
        )}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
