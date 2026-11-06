import type { BalanceScaleSpec, Tone } from "@/data/visuals";
import { INK_HEX, TONE_COLOUR_NAME, TONE_HEX, VisualCaption, fmtNum } from "./shared";

/* BalanceScale (Phase 2 §3.6): the balance in the family language — the
 * family's own counters, the closed set's marks (crossed = taken away,
 * gold ring = moved in), the unknown a labelled ink box. Tilt is a STATE,
 * not a mark: a tipped beam pairs with unequal pan heights and the aria
 * states the verdict in words. One state per visual (P2-6). */

const PIVOT: [number, number] = [300, 96];
const BEAM_HALF = 190;
const RIM_W = 150;
const PAN_DEPTH = 30;

interface Unit {
  kind: "counter" | "box" | "stack";
  group: number;
  tone: Tone;
  crossed?: boolean;
  boxLabel?: string;
  stackCount?: number;
}

function panUnits(pan: BalanceScaleSpec["left"]): Unit[] {
  const totalCounters = pan.groups.reduce((s, g) => s + (g.count ?? 0), 0);
  // §3.6 cap: over 20 counters in a pan, the largest group draws as a
  // stack of 10 plus its numeral (assigned once: 28 beads, G4 U07 L4 #9).
  let stackGroup = -1;
  if (totalCounters > 20) {
    let max = -1;
    pan.groups.forEach((g, i) => {
      if ((g.count ?? 0) > max) {
        max = g.count ?? 0;
        stackGroup = i;
      }
    });
  }
  // Default counter tones: first counter group "a", second "b" (§3.6) —
  // data sets them explicitly; this is the documented fallback.
  const defaults = new Map<number, Tone>();
  let cg = 0;
  pan.groups.forEach((g, i) => {
    if ((g.count ?? 0) > 0) defaults.set(i, cg++ === 0 ? "a" : "b");
  });
  const units: Unit[] = [];
  pan.groups.forEach((g, gi) => {
    const tone = g.tone ?? defaults.get(gi) ?? "a";
    for (let b = 0; b < (g.boxes ?? 0); b++) {
      units.push({ kind: "box", group: gi, tone, boxLabel: g.boxLabel ?? "□" });
    }
    if (gi === stackGroup) {
      units.push({ kind: "stack", group: gi, tone, stackCount: g.count });
    } else {
      for (let c = 0; c < (g.count ?? 0); c++) {
        units.push({
          kind: "counter",
          group: gi,
          tone,
          crossed: g.crossed !== undefined && c >= (g.count ?? 0) - g.crossed,
        });
      }
    }
  });
  return units;
}

const unitW = (u: Unit) => (u.kind === "stack" ? 122 : u.kind === "box" ? 28 : 24);
const unitH = (u: Unit) => (u.kind === "stack" ? 46 : 26);

interface Placed extends Unit {
  x: number; // centre
  y: number; // centre
  w: number;
  h: number;
}

function layoutPan(units: Unit[], rimY: number): Placed[] {
  const rows: Unit[][] = [];
  let row: Unit[] = [];
  let rowW = 0;
  for (const u of units) {
    const w = unitW(u);
    if (row.length > 0 && rowW + w > 140) {
      rows.push(row);
      row = [];
      rowW = 0;
    }
    row.push(u);
    rowW += w;
  }
  if (row.length > 0) rows.push(row);
  // Rows stack bottom-up inside (and heaped above) the bowl.
  const placed: Placed[] = [];
  let bottom = rimY + PAN_DEPTH - 2;
  for (const r of rows) {
    const h = Math.max(...r.map(unitH));
    const w = r.reduce((s, u) => s + unitW(u), 0);
    let x = -w / 2;
    for (const u of r) {
      placed.push({
        ...u,
        x: x + unitW(u) / 2,
        y: bottom - h / 2,
        w: unitW(u),
        h,
      });
      x += unitW(u);
    }
    bottom -= h + 2;
  }
  return placed;
}

function describePan(pan: BalanceScaleSpec["left"]): string {
  const defaults = new Map<number, Tone>();
  let cg = 0;
  pan.groups.forEach((g, i) => {
    if ((g.count ?? 0) > 0) defaults.set(i, cg++ === 0 ? "a" : "b");
  });
  const parts = pan.groups.map((g, gi) => {
    const bits: string[] = [];
    if ((g.boxes ?? 0) > 0) {
      bits.push(
        (g.boxes ?? 0) === 1 ? "a covered box" : `${g.boxes} covered boxes`,
      );
    }
    if ((g.count ?? 0) > 0) {
      const tone = g.tone ?? defaults.get(gi) ?? "a";
      let s = `${g.count} ${TONE_COLOUR_NAME[tone]} counters`;
      if (g.crossed) s += `, ${g.crossed} of them crossed out`;
      bits.push(s);
    }
    let joined = bits.join(" and ");
    if (g.moved) joined += " (ringed in gold — moved in)";
    return joined;
  });
  return parts.filter(Boolean).join(" and ");
}

function buildAria(spec: BalanceScaleSpec): string {
  const tilt = spec.tilt ?? "level";
  const state =
    tilt === "level"
      ? "level"
      : tilt === "leftDown"
        ? "tipped: the left side is lower"
        : "tipped: the right side is lower";
  return `Balance scale, ${state}. Left pan: ${describePan(spec.left)} (${spec.left.label}). Right pan: ${describePan(spec.right)} (${spec.right.label}). ${spec.caption}`;
}

export default function BalanceScale({ spec }: { spec: BalanceScaleSpec }) {
  const tilt = spec.tilt ?? "level";
  const drop = Math.sin((7 * Math.PI) / 180) * BEAM_HALF; // ≈ 23.2
  const leftEnd: [number, number] = [
    PIVOT[0] - BEAM_HALF,
    PIVOT[1] + (tilt === "leftDown" ? drop : tilt === "rightDown" ? -drop : 0),
  ];
  const rightEnd: [number, number] = [
    PIVOT[0] + BEAM_HALF,
    PIVOT[1] + (tilt === "rightDown" ? drop : tilt === "leftDown" ? -drop : 0),
  ];
  // Pan rims: 40px strings from the beam ends; when tilted, the low pan
  // sits exactly 26px below the high pan (§3.6) — strings absorb the rest.
  const rimBase = (end: [number, number]) => end[1] + 40;
  let leftRim = rimBase(leftEnd);
  let rightRim = rimBase(rightEnd);
  if (tilt === "leftDown") leftRim = rightRim + 26;
  if (tilt === "rightDown") rightRim = leftRim + 26;

  const pans = [
    { pan: spec.left, cx: leftEnd[0], rimY: leftRim, end: leftEnd },
    { pan: spec.right, cx: rightEnd[0], rimY: rightRim, end: rightEnd },
  ];

  return (
    <div>
      <svg viewBox="0 0 600 360" className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        {/* post + base */}
        <line x1={PIVOT[0]} y1={PIVOT[1]} x2={PIVOT[0]} y2={262} stroke={INK_HEX} strokeWidth="3" />
        <polygon points="252,318 348,318 300,262" fill="none" stroke={INK_HEX} strokeWidth="2.5" strokeLinejoin="round" />
        <line x1={238} y1={318} x2={362} y2={318} stroke={INK_HEX} strokeWidth="3" />

        {/* beam + pivot */}
        <line x1={leftEnd[0]} y1={leftEnd[1]} x2={rightEnd[0]} y2={rightEnd[1]} stroke={INK_HEX} strokeWidth="3" />
        <circle cx={PIVOT[0]} cy={PIVOT[1]} r="6" fill={INK_HEX} />

        {pans.map(({ pan, cx, rimY, end }, pi) => {
          const placed = layoutPan(panUnits(pan), rimY);
          const movedGroups = new Set(
            pan.groups.map((g, i) => (g.moved ? i : -1)).filter((i) => i >= 0),
          );
          return (
            <g key={pi}>
              {/* strings */}
              <line x1={end[0]} y1={end[1]} x2={cx - 52} y2={rimY} stroke={INK_HEX} strokeWidth="1.5" />
              <line x1={end[0]} y1={end[1]} x2={cx + 52} y2={rimY} stroke={INK_HEX} strokeWidth="1.5" />
              {/* bowl */}
              <polygon
                points={`${cx - RIM_W / 2},${rimY} ${cx + RIM_W / 2},${rimY} ${cx + 52},${rimY + PAN_DEPTH} ${cx - 52},${rimY + PAN_DEPTH}`}
                fill={TONE_HEX.neutral}
                stroke={INK_HEX}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* contents */}
              {placed.map((u, ui) => {
                const ax = cx + u.x;
                if (u.kind === "box") {
                  return (
                    <g key={ui}>
                      <rect x={ax - 13} y={u.y - 13} width="26" height="26" rx="5" fill="#fff" stroke={INK_HEX} strokeWidth="2" />
                      <text x={ax} y={u.y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK_HEX}>
                        {u.boxLabel}
                      </text>
                    </g>
                  );
                }
                if (u.kind === "stack") {
                  return (
                    <g key={ui}>
                      {Array.from({ length: 10 }).map((_, ci) => (
                        <circle
                          key={ci}
                          cx={ax - u.w / 2 + 12 + (ci % 5) * 22}
                          cy={u.y - 12 + Math.floor(ci / 5) * 22}
                          r="10"
                          fill={TONE_HEX[u.tone]}
                        />
                      ))}
                      <text x={ax + u.w / 2 - 2} y={u.y + 5} textAnchor="start" fontSize="14" fontWeight="800" fill={INK_HEX}>
                        {fmtNum(u.stackCount ?? 0)}
                      </text>
                    </g>
                  );
                }
                return (
                  <g key={ui}>
                    <circle cx={ax} cy={u.y} r="10" fill={TONE_HEX[u.tone]} />
                    {u.crossed && (
                      <g stroke={INK_HEX} strokeWidth="2">
                        <line x1={ax - 6} y1={u.y - 6} x2={ax + 6} y2={u.y + 6} />
                        <line x1={ax + 6} y1={u.y - 6} x2={ax - 6} y2={u.y + 6} />
                      </g>
                    )}
                  </g>
                );
              })}
              {/* moved-in gold rings */}
              {[...movedGroups].map((gi) => {
                const items = placed.filter((u) => u.group === gi);
                if (items.length === 0) return null;
                const x0 = cx + Math.min(...items.map((u) => u.x - u.w / 2)) - 4;
                const x1 = cx + Math.max(...items.map((u) => u.x + u.w / 2)) + 4;
                const y0 = Math.min(...items.map((u) => u.y - u.h / 2)) - 4;
                const y1 = Math.max(...items.map((u) => u.y + u.h / 2)) + 4;
                return (
                  <rect key={gi} x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill="none" stroke={TONE_HEX.attention} strokeWidth="2.5" />
                );
              })}
              {/* pan label */}
              <text x={cx} y={rimY + PAN_DEPTH + 26} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK_HEX}>
                {pan.label}
              </text>
            </g>
          );
        })}
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
