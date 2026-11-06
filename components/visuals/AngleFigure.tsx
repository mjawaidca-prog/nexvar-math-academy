import type { AngleFigureSpec } from "@/data/visuals";
import { INK_HEX, TONE_HEX, VisualCaption, estTextWidth } from "./shared";

/* AngleFigure (Wave 3 G-3): a general two-arm angle — the free opening
 * between two arms from one vertex, which circle sectors and in-shape
 * angle labels cannot draw. The base arm points right; the opening arm
 * turns counterclockwise by `degrees`. The arc is gold (attention: the
 * opening is the deciding element); arms and labels are ink. A 90°
 * opening draws the square corner marker instead of an arc; past 180°
 * the arc sweeps the long way — a reflex angle. Static final state. */

const VX = 280;
const VY = 220;
const ARM = 178;
const ARC_R = 62;
const LABEL_R = 96;

/** Unit direction at `deg` counterclockwise from the base (rightward)
 * arm, in screen coordinates (y down). */
function dir(deg: number): [number, number] {
  const t = (deg * Math.PI) / 180;
  return [Math.cos(t), -Math.sin(t)];
}

function kindWord(degrees: number): string {
  if (degrees < 90) return "an acute angle";
  if (degrees === 90) return "a right angle";
  if (degrees < 180) return "an obtuse angle";
  if (degrees === 180) return "a straight angle";
  return "a reflex angle";
}

function buildAria(spec: AngleFigureSpec): string {
  const label = spec.label ?? `${spec.degrees}°`;
  const parts = [
    `Angle of ${spec.degrees} degrees — ${kindWord(spec.degrees)}, labelled ${label}.`,
  ];
  if (spec.vertexLabel) parts.push(`The vertex is labelled ${spec.vertexLabel}.`);
  if (spec.armLabels) {
    const [a, b] = spec.armLabels;
    if (a) parts.push(`One arm ends at ${a}.`);
    if (b) parts.push(`The other arm ends at ${b}.`);
  }
  parts.push(spec.caption);
  return parts.join(" ");
}

/** Small filled arrowhead at an arm's end, pointing along the arm. */
function Arrowhead({ deg }: { deg: number }) {
  const [dx, dy] = dir(deg);
  const ex = VX + dx * ARM;
  const ey = VY + dy * ARM;
  const tip: [number, number] = [ex + dx * 14, ey + dy * 14];
  const px = -dy;
  const py = dx;
  const c1: [number, number] = [ex + px * 6, ey + py * 6];
  const c2: [number, number] = [ex - px * 6, ey - py * 6];
  return (
    <polygon
      points={`${tip[0]},${tip[1]} ${c1[0]},${c1[1]} ${c2[0]},${c2[1]}`}
      fill={INK_HEX}
    />
  );
}

export default function AngleFigure({ spec }: { spec: AngleFigureSpec }) {
  const d = spec.degrees;
  const label = spec.label ?? `${d}°`;
  const [bdx, bdy] = dir(0);
  const [odx, ody] = dir(d);
  const baseEnd: [number, number] = [VX + bdx * ARM, VY + bdy * ARM];
  const openEnd: [number, number] = [VX + odx * ARM, VY + ody * ARM];

  // Arc from the base arm to the opening arm, counterclockwise.
  const arcStart: [number, number] = [VX + ARC_R, VY];
  const arcEnd: [number, number] = [VX + odx * ARC_R, VY + ody * ARC_R];
  const largeArc = d > 180 ? 1 : 0;

  // Degree label at the arc's mid-angle, clamped onto the canvas.
  const [mdx, mdy] = dir(d / 2);
  const labelHw = estTextWidth(label, 15) / 2;
  const labelX = Math.min(
    Math.max(VX + mdx * LABEL_R, labelHw + 2),
    598 - labelHw,
  );
  const labelY = VY + mdy * LABEL_R + 5;

  const armLabel = (
    end: [number, number],
    u: [number, number],
    text: string,
    key: string,
  ) => {
    const off = spec.rays ? 34 : 20;
    return (
      <text
        key={key}
        x={end[0] + u[0] * off}
        y={end[1] + u[1] * off + 5}
        textAnchor="middle"
        fontSize="14.5"
        fontWeight="800"
        fill={INK_HEX}
      >
        {text}
      </text>
    );
  };

  return (
    <div>
      <svg viewBox="0 0 600 430" className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* the opening: arc (or the square corner marker at 90°) */}
        {d === 90 ? (
          <polyline
            points={`${VX + 30},${VY} ${VX + 30},${VY - 30} ${VX},${VY - 30}`}
            fill="none"
            stroke={INK_HEX}
            strokeWidth="1.5"
          />
        ) : (
          <path
            d={`M ${arcStart[0]} ${arcStart[1]} A ${ARC_R} ${ARC_R} 0 ${largeArc} 0 ${arcEnd[0]} ${arcEnd[1]}`}
            fill="none"
            stroke={TONE_HEX.attention}
            strokeWidth="2.5"
          />
        )}
        <text
          x={labelX}
          y={labelY}
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill={INK_HEX}
        >
          {label}
        </text>

        {/* arms */}
        <line x1={VX} y1={VY} x2={baseEnd[0]} y2={baseEnd[1]} stroke={INK_HEX} strokeWidth="3" strokeLinecap="round" />
        <line x1={VX} y1={VY} x2={openEnd[0]} y2={openEnd[1]} stroke={INK_HEX} strokeWidth="3" strokeLinecap="round" />
        {spec.rays && (
          <>
            <Arrowhead deg={0} />
            <Arrowhead deg={d} />
          </>
        )}
        {spec.armLabels?.[0] && armLabel(baseEnd, [bdx, bdy], spec.armLabels[0], "a0")}
        {spec.armLabels?.[1] && armLabel(openEnd, [odx, ody], spec.armLabels[1], "a1")}

        {/* vertex */}
        <circle cx={VX} cy={VY} r="4.5" fill={INK_HEX} />
        {spec.vertexLabel && (
          <text
            x={VX - 16}
            y={VY + 26}
            textAnchor="end"
            fontSize="14.5"
            fontWeight="800"
            fill={INK_HEX}
          >
            {spec.vertexLabel}
          </text>
        )}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
