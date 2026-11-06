import type { NumberLineJumpsSpec } from "@/data/visuals";
import {
  INK_HEX,
  TONE_HEX,
  VisualCaption,
  estTextWidth,
  fmtNum,
} from "./shared";

type Jump = NonNullable<NumberLineJumpsSpec["jumps"]>[number];

function defaultStep(span: number): number {
  if (span <= 25) return 1;
  if (span <= 60) return 5;
  if (span <= 220) return 10;
  return 25;
}

function tickValues(spec: NumberLineJumpsSpec): { step: number; values: number[] } {
  const span = spec.max - spec.min;
  const step = spec.step ?? defaultStep(span);
  const count = Math.round(span / step);
  const values = Array.from({ length: count + 1 }, (_, i) =>
    Math.round((spec.min + i * step) * 1e6) / 1e6,
  );
  return { step, values };
}

function isLabelledTick(v: number, spec: NumberLineJumpsSpec, step: number): boolean {
  const span = spec.max - spec.min;
  if (v === spec.min || v === spec.max) return true;
  if (step === 1 && span <= 25) return true;
  const every = span > 150 ? 25 : 10;
  return Math.round(v * 1e6) % (every * 1e6) === 0;
}

/** Landing markers implied by the jumps: intermediate landings are white
 *  dots labelled below; the final landing is the green result dot. */
function landings(spec: NumberLineJumpsSpec): Map<number, "intermediate" | "final"> {
  const out = new Map<number, "intermediate" | "final">();
  const jumps = spec.jumps ?? [];
  const froms = new Set(jumps.map((j) => j.from));
  for (const j of jumps) {
    out.set(j.to, froms.has(j.to) ? "intermediate" : "final");
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Horizontal label placement.                                         */
/*                                                                     */
/* Tick labels are fixed in the band below the axis. The movable       */
/* labels (points, start, landings) each prefer the band their spec    */
/* side names. A movable label that would touch a fixed tick label or  */
/* an already-placed label is shifted along the axis to the nearest    */
/* clear slot; if the nearest clear slot in its own band is more than  */
/* SHIFT_OK px from its dot, it moves to the other band instead.       */
/* Because widths come from estTextWidth, two labels in a band can     */
/* never overlap, and every label stays inside the 600-wide canvas —   */
/* a point label near a tick (start −38 beside tick −40) can no        */
/* longer merge into it.                                               */
/* ------------------------------------------------------------------ */

type Band = "above" | "below";
interface Interval {
  cx: number;
  hw: number;
}
interface LabelReq extends Interval {
  key: string;
  band: Band;
}

const LABEL_GAP = 3;
const SHIFT_OK = 40;

function placeLabels(
  fixed: Interval[],
  reqs: LabelReq[],
): Map<string, { x: number; band: Band }> {
  const placed: Record<Band, Interval[]> = { above: [], below: [...fixed] };
  const out = new Map<string, { x: number; band: Band }>();
  const clampCx = (cx: number, hw: number) =>
    Math.min(Math.max(cx, hw + 2), 598 - hw);
  const clear = (band: Band, cx: number, hw: number) =>
    placed[band].every(
      (o) => cx - hw >= o.cx + o.hw + LABEL_GAP || cx + hw <= o.cx - o.hw - LABEL_GAP,
    );
  const tryBand = (
    band: Band,
    desired: number,
    hw: number,
  ): { x: number; delta: number } | null => {
    const d = clampCx(desired, hw);
    if (clear(band, d, hw)) return { x: d, delta: Math.abs(d - desired) };
    let best: { x: number; delta: number } | null = null;
    for (const dir of [1, -1] as const) {
      let cx = d;
      for (let i = 0; i <= placed[band].length; i++) {
        const blocker = placed[band].find(
          (o) =>
            !(cx - hw >= o.cx + o.hw + LABEL_GAP || cx + hw <= o.cx - o.hw - LABEL_GAP),
        );
        if (!blocker) break;
        cx = clampCx(blocker.cx + dir * (blocker.hw + LABEL_GAP + hw), hw);
      }
      if (clear(band, cx, hw)) {
        const cand = { x: cx, delta: Math.abs(cx - desired) };
        if (!best || cand.delta < best.delta) best = cand;
      }
    }
    return best;
  };

  for (const r of reqs) {
    const other: Band = r.band === "below" ? "above" : "below";
    const pref = tryBand(r.band, r.cx, r.hw);
    let choice: { x: number; band: Band } | null = pref
      ? { x: pref.x, band: r.band }
      : null;
    if (!pref || pref.delta > SHIFT_OK) {
      const alt = tryBand(other, r.cx, r.hw);
      if (alt && (!pref || alt.delta < pref.delta)) {
        choice = { x: alt.x, band: other };
      }
    }
    const finalPos = choice ?? { x: clampCx(r.cx, r.hw), band: r.band };
    out.set(r.key, finalPos);
    placed[finalPos.band].push({ cx: finalPos.x, hw: r.hw });
  }
  return out;
}

function JumpArc({
  j,
  level,
  x,
}: {
  j: Jump;
  level: number;
  x: (v: number) => number;
}) {
  const colour = j.to > j.from ? TONE_HEX.a : TONE_HEX.b;
  const dir = j.to > j.from ? 1 : -1;
  const dash = j.dashed ? "6 5" : undefined;
  if (j.hops) {
    const stepVal = (j.to - j.from) / j.hops;
    return (
      <g>
        {Array.from({ length: j.hops }).map((_, h) => {
          const a = j.from + h * stepVal;
          const b = a + stepVal;
          return (
            <path
              key={h}
              d={`M ${x(a)} 84 Q ${(x(a) + x(b)) / 2} 62 ${x(b)} 84`}
              fill="none"
              stroke={colour}
              strokeWidth="2.5"
              strokeDasharray={dash}
            />
          );
        })}
        {Array.from({ length: j.hops - 1 }).map((_, h) => (
          <circle key={h} cx={x(j.from + (h + 1) * stepVal)} cy={90} r="3" fill={colour} />
        ))}
        <polygon
          points={`${x(j.to)},84 ${x(j.to) - 9 * dir},78 ${x(j.to) - 9 * dir},90`}
          fill={colour}
        />
        {j.label && (
          <text x={(x(j.from) + x(j.to)) / 2} y={50} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INK_HEX}>
            {j.label}
          </text>
        )}
      </g>
    );
  }
  const h = 30 + level * 16;
  const ctrlY = 84 - 2 * h;
  return (
    <g>
      <path
        d={`M ${x(j.from)} 84 Q ${(x(j.from) + x(j.to)) / 2} ${ctrlY} ${x(j.to)} 84`}
        fill="none"
        stroke={colour}
        strokeWidth="2.5"
        strokeDasharray={dash}
      />
      <polygon
        points={`${x(j.to)},84 ${x(j.to) - 9 * dir},78 ${x(j.to) - 9 * dir},90`}
        fill={colour}
      />
      {j.label && (
        <text x={(x(j.from) + x(j.to)) / 2} y={84 - h - 6} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INK_HEX}>
          {j.label}
        </text>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Wave 5 (W5-G5): the inequality ray — a dot at the boundary value    */
/* with an arrow running from it to one end of the line. The dot and   */
/* the direction ARE the two decisions an inequality model makes, so   */
/* the aria sentence is derived from them alone (rayWords) and can     */
/* never disagree with the drawing. The ray is drawn in tone "a": the  */
/* solution set is the line's main quantity.                           */
/* ------------------------------------------------------------------ */

type Ray = NonNullable<NumberLineJumpsSpec["ray"]>;

function rayWords(ray: Ray): { dot: string; relation: string } {
  const right = ray.direction !== "left";
  return {
    dot: ray.filled ? "filled (closed) dot" : "open dot",
    relation: right
      ? ray.filled
        ? "greater than or equal to"
        : "greater than"
      : ray.filled
        ? "less than or equal to"
        : "less than",
  };
}

function RayDot({ cx, cy, filled }: { cx: number; cy: number; filled: boolean }) {
  return filled ? (
    <circle cx={cx} cy={cy} r="6.5" fill={TONE_HEX.a} stroke="#fff" strokeWidth="2.5" />
  ) : (
    <circle cx={cx} cy={cy} r="6.5" fill="#fff" stroke={TONE_HEX.a} strokeWidth="3" />
  );
}

function RayMarkH({ ray, x }: { ray: Ray; x: (v: number) => number }) {
  const right = ray.direction !== "left";
  const fromX = Math.min(Math.max(x(ray.from), 40), 560);
  const tipX = right ? 560 : 40;
  return (
    <g>
      <line
        x1={fromX}
        y1={90}
        x2={right ? 551 : 49}
        y2={90}
        stroke={TONE_HEX.a}
        strokeWidth="4.5"
      />
      <polygon
        points={`${tipX},90 ${tipX - (right ? 10 : -10)},83.5 ${tipX - (right ? 10 : -10)},96.5`}
        fill={TONE_HEX.a}
      />
      <RayDot cx={fromX} cy={90} filled={ray.filled} />
    </g>
  );
}

function RayMarkV({ ray, y }: { ray: Ray; y: (v: number) => number }) {
  /* On a vertical line the greater values sit higher, so a ray to the
   * "right" (the greater values) runs UP to the top end; "left" runs
   * DOWN to the bottom end. */
  const up = ray.direction !== "left";
  const fromY = Math.min(Math.max(y(ray.from), 40), 520);
  const tipY = up ? 40 : 520;
  return (
    <g>
      <line
        x1={70}
        y1={fromY}
        x2={70}
        y2={up ? 49 : 511}
        stroke={TONE_HEX.a}
        strokeWidth="4.5"
      />
      <polygon
        points={`70,${tipY} 63.5,${tipY + (up ? 10 : -10)} 76.5,${tipY + (up ? 10 : -10)}`}
        fill={TONE_HEX.a}
      />
      <RayDot cx={70} cy={fromY} filled={ray.filled} />
    </g>
  );
}

function Horizontal({ spec }: { spec: NumberLineJumpsSpec }) {
  const { step, values } = tickValues(spec);
  const H = spec.bracket ? 170 : 150;
  const x = (v: number) => 40 + ((v - spec.min) / (spec.max - spec.min)) * 520;
  const lands = landings(spec);
  const pointValues = new Set((spec.points ?? []).map((p) => p.value));
  const belowCovered = new Set<number>([
    ...(spec.start !== undefined ? [spec.start] : []),
    ...[...lands.entries()].filter(([, k]) => k === "intermediate").map(([v]) => v),
  ]);
  const tickLabelled = (v: number) =>
    isLabelledTick(v, spec, step) && !belowCovered.has(v) && !pointValues.has(v);

  /* Label layout: tick labels are fixed below the axis; every other label
   * is placed by placeLabels so it can never merge with a tick label or
   * another placed label. */
  const fixed: Interval[] = values
    .filter(tickLabelled)
    .map((v) => ({ cx: x(v), hw: estTextWidth(fmtNum(v), 15) / 2 }));
  const reqs: LabelReq[] = [];
  (spec.points ?? []).forEach((p, i) => {
    const below = p.labelSide === "below";
    reqs.push({
      key: `pt${i}`,
      cx: x(p.value),
      hw: estTextWidth(p.label, below ? 15 : 16) / 2,
      band: below ? "below" : "above",
    });
  });
  const landingEntries = [...lands.entries()].filter(([v]) => !pointValues.has(v));
  for (const [v, kind] of landingEntries) {
    if (kind === "final") {
      reqs.push({ key: `fin${v}`, cx: x(v), hw: estTextWidth(fmtNum(v), 16) / 2, band: "above" });
    }
  }
  if (spec.start !== undefined) {
    reqs.push({
      key: "start",
      cx: x(spec.start),
      hw: estTextWidth(fmtNum(spec.start), 13) / 2,
      band: "below",
    });
  }
  for (const [v, kind] of landingEntries) {
    if (kind === "intermediate") {
      reqs.push({ key: `mid${v}`, cx: x(v), hw: estTextWidth(fmtNum(v), 13) / 2, band: "below" });
    }
  }
  const placed = placeLabels(fixed, reqs);
  const labelY = (band: Band) => (band === "below" ? 118 : 66);
  /* P2-3: duplicate points stack vertically above the axis (dot-plot
   * convention) rather than overlapping — the count of points is data. */
  const stackSeen = new Map<number, number>();

  return (
    <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
      <title>{buildAria(spec)}</title>
      {spec.min < 0 && spec.max > 0 && (
        <>
          <rect x={x(spec.min)} y={30} width={x(0) - x(spec.min)} height={110} fill="#E8F1FB" opacity={0.45} />
          <rect x={x(0)} y={30} width={x(spec.max) - x(0)} height={110} fill="#FBEAE7" opacity={0.45} />
        </>
      )}
      <line x1={x(spec.min)} y1={90} x2={x(spec.max)} y2={90} stroke={INK_HEX} strokeWidth="2.5" />
      {values.map((v) => {
        const isZero = v === 0 && spec.min < 0 && spec.max > 0;
        return (
          <g key={v}>
            <line
              x1={x(v)}
              y1={90 - (isZero ? 13 : 8)}
              x2={x(v)}
              y2={90 + (isZero ? 13 : 8)}
              stroke={INK_HEX}
              strokeWidth={isZero ? 3.5 : 1.5}
            />
            {tickLabelled(v) && (
              <text x={x(v)} y={116} textAnchor="middle" fontSize="15" fontWeight="700" fill={INK_HEX}>
                {fmtNum(v)}
              </text>
            )}
          </g>
        );
      })}

      {spec.ray && <RayMarkH ray={spec.ray} x={x} />}

      {(spec.jumps ?? []).map((j, i) => (
        <JumpArc key={i} j={j} level={i} x={x} />
      ))}

      {spec.start !== undefined && (
        <g>
          <circle cx={x(spec.start)} cy={90} r="7" fill={INK_HEX} />
          <text
            x={placed.get("start")!.x}
            y={labelY(placed.get("start")!.band)}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill={INK_HEX}
          >
            {fmtNum(spec.start)}
          </text>
        </g>
      )}

      {landingEntries.map(([v, kind]) => {
        const pos = placed.get(kind === "final" ? `fin${v}` : `mid${v}`)!;
        return kind === "final" ? (
          <g key={v}>
            <circle cx={x(v)} cy={90} r="7" fill={TONE_HEX.result} stroke="#fff" strokeWidth="2.5" />
            <text x={pos.x} y={labelY(pos.band)} textAnchor="middle" fontSize="16" fontWeight="800" fill={INK_HEX}>
              {fmtNum(v)}
            </text>
          </g>
        ) : (
          <g key={v}>
            <circle cx={x(v)} cy={90} r="6" fill="#fff" stroke={INK_HEX} strokeWidth="2.5" />
            <text x={pos.x} y={labelY(pos.band)} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK_HEX}>
              {fmtNum(v)}
            </text>
          </g>
        );
      })}

      {(spec.points ?? []).map((p, i) => {
        const tone = p.tone ?? "a";
        const below = p.labelSide === "below";
        const pos = placed.get(`pt${i}`)!;
        const stack = stackSeen.get(p.value) ?? 0;
        stackSeen.set(p.value, stack + 1);
        return (
          <g key={i}>
            <circle cx={x(p.value)} cy={90 - 14 * stack} r="6" fill={TONE_HEX[tone]} stroke="#fff" strokeWidth="2.5" />
            <text
              x={pos.x}
              y={labelY(pos.band)}
              textAnchor="middle"
              fontSize={below ? 15 : 16}
              fontWeight={below ? 700 : 800}
              fill={below ? INK_HEX : tone === "a" ? TONE_HEX.a : tone === "b" ? TONE_HEX.b : INK_HEX}
            >
              {p.label}
            </text>
          </g>
        );
      })}

      {spec.bracket && (
        <g>
          <line x1={x(spec.bracket.from)} y1={128} x2={x(spec.bracket.to)} y2={128} stroke={INK_HEX} strokeWidth="2" />
          <line x1={x(spec.bracket.from)} y1={122} x2={x(spec.bracket.from)} y2={134} stroke={INK_HEX} strokeWidth="2" />
          <line x1={x(spec.bracket.to)} y1={122} x2={x(spec.bracket.to)} y2={134} stroke={INK_HEX} strokeWidth="2" />
          <text
            x={(x(spec.bracket.from) + x(spec.bracket.to)) / 2}
            y={150}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="800"
            fill={INK_HEX}
          >
            {spec.bracket.label}
          </text>
        </g>
      )}
    </svg>
  );
}

function Vertical({ spec }: { spec: NumberLineJumpsSpec }) {
  const { step, values } = tickValues(spec);
  const y = (v: number) => 520 - ((v - spec.min) / (spec.max - spec.min)) * 480;

  /* Label lanes, computed from the spec's own strings so the geometry
   * holds for any assignment in the specced ranges:
   * - tick labels sit left of the axis (end-anchored at x=48);
   * - point/start labels start at labelX right of the axis — 90 normally,
   *   104 when jumps are present, because a jump arc bulges to x≈97 and
   *   its stroke must never cross label text;
   * - jump labels start at x=126, right of the arc bulge;
   * - the bracket lane (bracketX) sits beyond the right end of EVERY
   *   label, so the bracket line and its caps can never strike through
   *   a point label (the hawk/fish defect);
   * - the viewBox width W extends past the longest label (or past the
   *   bracket's rotated label), so no label can clip (the thermometer
   *   defect). */
  const AXIS = 70;
  const labelX = (spec.jumps ?? []).length > 0 ? 104 : 90;
  const jumpLabelX = 126;
  let labelEnd = AXIS + 40;
  if (spec.start !== undefined) {
    labelEnd = Math.max(labelEnd, labelX + estTextWidth(fmtNum(spec.start), 15));
  }
  for (const p of spec.points ?? []) {
    labelEnd = Math.max(labelEnd, labelX + estTextWidth(p.label, 15));
  }
  for (const j of spec.jumps ?? []) {
    if (j.label) labelEnd = Math.max(labelEnd, jumpLabelX + estTextWidth(j.label, 13.5));
  }
  const bracketX = spec.bracket ? Math.max(AXIS + 62, labelEnd + 16) : 0;
  const W = spec.bracket ? bracketX + 30 : Math.max(200, labelEnd + 12);

  return (
    <svg
      viewBox={`0 0 ${W} 560`}
      className="h-auto w-full"
      style={{ maxWidth: W }}
      role="img"
      aria-label={buildAria(spec)}
    >
      <title>{buildAria(spec)}</title>
      {spec.min < 0 && spec.max > 0 && (
        <>
          <rect x={28} y={y(spec.max)} width={84} height={y(0) - y(spec.max)} fill="#FBEAE7" opacity={0.45} />
          <rect x={28} y={y(0)} width={84} height={y(spec.min) - y(0)} fill="#E8F1FB" opacity={0.45} />
        </>
      )}
      <line x1={AXIS} y1={y(spec.min)} x2={AXIS} y2={y(spec.max)} stroke={INK_HEX} strokeWidth="2.5" />
      {values.map((v) => {
        const isZero = v === 0 && spec.min < 0 && spec.max > 0;
        return (
          <g key={v}>
            <line
              x1={isZero ? 54 : 60}
              y1={y(v)}
              x2={isZero ? 86 : 80}
              y2={y(v)}
              stroke={INK_HEX}
              strokeWidth={isZero ? 3.5 : 1.5}
            />
            {isLabelledTick(v, spec, step) && (
              <text x={48} y={y(v) + 4} textAnchor="end" fontSize="13" fontWeight="700" fill={INK_HEX}>
                {fmtNum(v)}
              </text>
            )}
          </g>
        );
      })}

      {spec.ray && <RayMarkV ray={spec.ray} y={y} />}

      {(spec.jumps ?? []).map((j, i) => {
        const colour = j.to > j.from ? TONE_HEX.a : TONE_HEX.b;
        const dirV = j.to > j.from ? 1 : -1;
        return (
          <g key={i}>
            <path
              d={`M 78 ${y(j.from)} Q 116 ${(y(j.from) + y(j.to)) / 2} 78 ${y(j.to)}`}
              fill="none"
              stroke={colour}
              strokeWidth="2.5"
              strokeDasharray={j.dashed ? "6 5" : undefined}
            />
            <polygon
              points={`78,${y(j.to)} 71,${y(j.to) + 9 * dirV} 85,${y(j.to) + 9 * dirV}`}
              fill={colour}
            />
            {j.label && (
              <text x={jumpLabelX} y={(y(j.from) + y(j.to)) / 2 + 4} fontSize="13.5" fontWeight="800" fill={INK_HEX}>
                {j.label}
              </text>
            )}
          </g>
        );
      })}

      {spec.start !== undefined && (
        <g>
          <circle cx={AXIS} cy={y(spec.start)} r="7" fill={INK_HEX} />
          <text x={labelX} y={y(spec.start) + 5} fontSize="15" fontWeight="700" fill={INK_HEX}>
            {fmtNum(spec.start)}
          </text>
        </g>
      )}

      {(spec.points ?? []).map((p, i) => (
        <g key={i}>
          <circle cx={AXIS} cy={y(p.value)} r="6" fill={TONE_HEX[p.tone ?? "a"]} stroke="#fff" strokeWidth="2.5" />
          <text x={labelX} y={y(p.value) + 5} fontSize="15" fontWeight="700" fill={INK_HEX}>
            {p.label}
          </text>
        </g>
      ))}

      {spec.bracket && (
        <g>
          <line x1={bracketX} y1={y(spec.bracket.from)} x2={bracketX} y2={y(spec.bracket.to)} stroke={INK_HEX} strokeWidth="2" />
          <line x1={bracketX - 6} y1={y(spec.bracket.from)} x2={bracketX + 6} y2={y(spec.bracket.from)} stroke={INK_HEX} strokeWidth="2" />
          <line x1={bracketX - 6} y1={y(spec.bracket.to)} x2={bracketX + 6} y2={y(spec.bracket.to)} stroke={INK_HEX} strokeWidth="2" />
          <text
            x={bracketX + 18}
            y={(y(spec.bracket.from) + y(spec.bracket.to)) / 2}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="800"
            fill={INK_HEX}
            transform={`rotate(-90 ${bracketX + 18} ${(y(spec.bracket.from) + y(spec.bracket.to)) / 2})`}
          >
            {spec.bracket.label}
          </text>
        </g>
      )}
    </svg>
  );
}

function buildAria(spec: NumberLineJumpsSpec): string {
  const prefix =
    spec.orientation === "vertical"
      ? `Vertical number line (thermometer) from ${fmtNum(spec.min)} to ${fmtNum(spec.max)}.`
      : `Number line from ${fmtNum(spec.min)} to ${fmtNum(spec.max)}.`;
  const clauses: string[] = [prefix];
  if (spec.start !== undefined) clauses.push(`Start at ${fmtNum(spec.start)}.`);
  for (const j of spec.jumps ?? []) {
    clauses.push(`Jump${j.label ? ` ${j.label}` : ""} to ${fmtNum(j.to)}.`);
  }
  if (spec.points && spec.points.length > 0) {
    clauses.push(`Points: ${spec.points.map((p) => p.label).join("; ")}.`);
  }
  if (spec.bracket) {
    clauses.push(
      `Bracket from ${fmtNum(spec.bracket.from)} to ${fmtNum(spec.bracket.to)}: ${spec.bracket.label}.`,
    );
  }
  if (spec.ray) {
    const rw = rayWords(spec.ray);
    const dirWord = spec.ray.direction === "left" ? "left" : "right";
    clauses.push(
      `${spec.ray.label ? `Inequality ${spec.ray.label}: ` : "Ray: "}${rw.dot} at ${fmtNum(spec.ray.from)}, arrow to the ${dirWord} — the ray covers every value ${rw.relation} ${fmtNum(spec.ray.from)}.`,
    );
  }
  clauses.push(spec.caption);
  return clauses.join(" ");
}

export default function NumberLineJumps({ spec }: { spec: NumberLineJumpsSpec }) {
  return (
    <div>
      {spec.orientation === "vertical" ? <Vertical spec={spec} /> : <Horizontal spec={spec} />}
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
