import type {
  FractionBarSpec,
  FractionModelSpec,
  Tone,
} from "@/data/visuals";
import {
  EMPTY_HEX,
  INK_HEX,
  INK2_HEX,
  TONE_BG,
  TONE_HEX,
  VisualCaption,
  divisionsName,
  rationalText,
  rationalValue,
} from "./shared";

type LineSpec = NonNullable<FractionModelSpec["line"]>;

function labelColour(tone: Tone | undefined): string {
  // §2.1: coloured text only for tones "a"/"b" at 16px/800; result labels
  // are ink beside the green marker (green text fails the contrast bar).
  if (tone === "a") return TONE_HEX.a;
  if (tone === "b") return TONE_HEX.b;
  return INK_HEX;
}

function Bar({ bar }: { bar: FractionBarSpec }) {
  const filled = bar.shaded + (bar.shadedB ?? 0);
  const tone = bar.tone ?? "a";
  return (
    <div>
      <div className="text-[12.5px] font-bold text-ink2 mb-1.5">{bar.label}</div>
      <div className="overflow-x-auto">
        <div
          className="relative"
          style={{ minWidth: bar.parts * 10 + (bar.parts - 1) * 3 }}
        >
        <div className="flex gap-[3px]">
          {Array.from({ length: bar.parts }).map((_, i) => {
            const fillTone: Tone | null =
              i < bar.shaded ? tone : i < filled ? "b" : null;
            const crossed =
              bar.crossedOut !== undefined &&
              i >= filled - bar.crossedOut &&
              i < filled;
            return (
              <div
                key={i}
                className="flex-1 h-9 rounded-[6px] border border-line3 relative overflow-hidden"
                style={{ background: EMPTY_HEX }}
              >
                {fillTone && (
                  <div
                    className={`absolute inset-0 ${TONE_BG[fillTone]} ${crossed ? "opacity-45" : ""}`}
                  />
                )}
                {crossed && (
                  <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 20 36"
                    preserveAspectRatio="none"
                  >
                    <line x1="3" y1="7" x2="17" y2="29" stroke={INK_HEX} strokeWidth="2" />
                    <line x1="17" y1="7" x2="3" y2="29" stroke={INK_HEX} strokeWidth="2" />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
        {bar.benchmark && (
          <>
            <div
              className="absolute top-0 h-9 bg-gold"
              style={{
                left: `${rationalValue(bar.benchmark.at) * 100}%`,
                width: 3,
                marginLeft: -1.5,
              }}
            />
            <div className="relative h-[18px] mt-1">
              <span
                className="absolute whitespace-nowrap text-[12.5px] font-bold text-ink"
                style={{
                  left: `${rationalValue(bar.benchmark.at) * 100}%`,
                  transform:
                    rationalValue(bar.benchmark.at) < 0.08
                      ? "translateX(0)"
                      : rationalValue(bar.benchmark.at) > 0.92
                        ? "translateX(-100%)"
                        : "translateX(-50%)",
                }}
              >
                {bar.benchmark.label}
              </span>
            </div>
          </>
        )}
        </div>
      </div>
    </div>
  );
}

function FractionLine({ line }: { line: LineSpec }) {
  const max = line.max ?? 2;
  const divisions = line.divisions;
  const hasBelow =
    line.gap !== undefined ||
    (line.points ?? []).some((p) => p.labelSide === "below");
  const H = hasBelow ? 150 : 120;
  const x = (v: number) => 40 + (v / max) * 520;
  const total = divisions * max;

  return (
    <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto">
      <line x1={x(0)} y1={70} x2={x(max)} y2={70} stroke={INK_HEX} strokeWidth="2.5" />
      {Array.from({ length: total + 1 }).map((_, i) => {
        const v = i / divisions;
        const whole = i % divisions === 0;
        const half = !whole && divisions % 2 === 0 && i % (divisions / 2) === 0;
        const len = whole ? 24 : half ? 18 : 14;
        const w = whole ? 2.5 : half ? 2 : 1.5;
        return (
          <g key={i} opacity={!whole && !half && divisions >= 16 ? 0.4 : 1}>
            <line
              x1={x(v)}
              y1={70 - len / 2}
              x2={x(v)}
              y2={70 + len / 2}
              stroke={INK_HEX}
              strokeWidth={w}
            />
            {whole && (
              <text x={x(v)} y={104} textAnchor="middle" fontSize="15" fontWeight="700" fill={INK_HEX}>
                {v}
              </text>
            )}
          </g>
        );
      })}

      {(line.jumps ?? []).map((j, ji) => {
        const from = rationalValue(j.from);
        const to = rationalValue(j.to);
        const colour = to > from ? TONE_HEX.a : TONE_HEX.b;
        const dir = to > from ? 1 : -1;
        if (j.hops) {
          const step = (to - from) / j.hops;
          return (
            <g key={ji}>
              {Array.from({ length: j.hops }).map((_, h) => {
                const a = from + h * step;
                const b = a + step;
                return (
                  <path
                    key={h}
                    d={`M ${x(a)} 66 Q ${(x(a) + x(b)) / 2} 44 ${x(b)} 66`}
                    fill="none"
                    stroke={colour}
                    strokeWidth="2.5"
                  />
                );
              })}
              {Array.from({ length: j.hops - 1 }).map((_, h) => (
                <circle key={h} cx={x(from + (h + 1) * step)} cy={70} r="3" fill={colour} />
              ))}
              <polygon
                points={`${x(to)},66 ${x(to) - 9 * dir},60 ${x(to) - 9 * dir},72`}
                fill={colour}
              />
              {j.label && (
                <text x={(x(from) + x(to)) / 2} y={30} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INK_HEX}>
                  {j.label}
                </text>
              )}
            </g>
          );
        }
        const ctrlY = 66 - (34 + ji * 16);
        const apexY = (66 + ctrlY) / 2;
        return (
          <g key={ji}>
            <path
              d={`M ${x(from)} 66 Q ${(x(from) + x(to)) / 2} ${ctrlY} ${x(to)} 66`}
              fill="none"
              stroke={colour}
              strokeWidth="2.5"
            />
            <polygon
              points={`${x(to)},66 ${x(to) - 9 * dir},60 ${x(to) - 9 * dir},72`}
              fill={colour}
            />
            {j.label && (
              <text x={(x(from) + x(to)) / 2} y={apexY - 6} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INK_HEX}>
                {j.label}
              </text>
            )}
          </g>
        );
      })}

      {(line.points ?? []).map((p, i) => {
        const v = rationalValue(p.at);
        const colour = TONE_HEX[p.tone ?? "a"];
        const below = p.labelSide === "below";
        return (
          <g key={i}>
            <circle cx={x(v)} cy={70} r="7" fill={colour} stroke="#fff" strokeWidth="2.5" />
            {below ? (
              <>
                <line x1={x(v)} y1={78} x2={x(v)} y2={H - 24} stroke={colour} strokeWidth="1.5" strokeDasharray="3 3" />
                <text x={x(v)} y={H - 8} textAnchor="middle" fontSize="16" fontWeight="800" fill={labelColour(p.tone)}>
                  {p.label}
                </text>
              </>
            ) : (
              <>
                <line
                  x1={x(v)}
                  y1={p.sublabel ? 47 : 30}
                  x2={x(v)}
                  y2={62}
                  stroke={colour}
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <text x={x(v)} y={24} textAnchor="middle" fontSize="16" fontWeight="800" fill={labelColour(p.tone)}>
                  {p.label}
                </text>
                {p.sublabel && (
                  <text x={x(v)} y={41} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK2_HEX}>
                    {p.sublabel}
                  </text>
                )}
              </>
            )}
          </g>
        );
      })}

      {line.gap && (
        <g>
          <line x1={x(rationalValue(line.gap.from))} y1={122} x2={x(rationalValue(line.gap.to))} y2={122} stroke={INK_HEX} strokeWidth="2" />
          <line x1={x(rationalValue(line.gap.from))} y1={116} x2={x(rationalValue(line.gap.from))} y2={128} stroke={INK_HEX} strokeWidth="2" />
          <line x1={x(rationalValue(line.gap.to))} y1={116} x2={x(rationalValue(line.gap.to))} y2={128} stroke={INK_HEX} strokeWidth="2" />
          <text
            x={(x(rationalValue(line.gap.from)) + x(rationalValue(line.gap.to))) / 2}
            y={142}
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="800"
            fill={INK_HEX}
          >
            {line.gap.label}
          </text>
        </g>
      )}
    </svg>
  );
}

function buildAria(spec: FractionModelSpec): string {
  const clauses: string[] = [];
  if (spec.bars.length > 0) {
    const bars = spec.bars
      .map(
        (b) =>
          `${b.label} shows ${b.shaded} of ${b.parts} parts shaded` +
          (b.shadedB ? `, and ${b.shadedB} more in a second colour` : "") +
          (b.crossedOut ? `, with ${b.crossedOut} crossed out` : ""),
      )
      .join("; ");
    clauses.push(`Fraction bars: ${bars}.`);
  }
  if (spec.line) {
    const max = spec.line.max ?? 2;
    let line = `Number line from 0 to ${max}, marked in ${divisionsName(spec.line.divisions)}`;
    const points = spec.line.points ?? [];
    if (points.length > 0) {
      line +=
        ": " +
        points
          .map(
            (p) =>
              `${p.label} is marked` +
              (p.sublabel ? `, also called ${p.sublabel.replace(/^=\s*/, "")}` : ""),
          )
          .join("; ");
    }
    clauses.push(line + ".");
    for (const j of spec.line.jumps ?? []) {
      clauses.push(
        `A jump${j.label ? ` of ${j.label}` : ""} goes from ${rationalText(j.from)} to ${rationalText(j.to)}.`,
      );
    }
    if (spec.line.gap) {
      clauses.push(
        `The gap from ${rationalText(spec.line.gap.from)} to ${rationalText(spec.line.gap.to)} is marked: ${spec.line.gap.label}.`,
      );
    }
  }
  for (const b of spec.bars) {
    if (b.benchmark) {
      clauses.push(
        `A gold mark at ${rationalText(b.benchmark.at)}, labelled ${b.benchmark.label}, cuts across the ${b.label} bar.`,
      );
    }
  }
  clauses.push(spec.caption);
  return clauses.join(" ");
}

export default function FractionModel({ spec }: { spec: FractionModelSpec }) {
  return (
    <div>
      <div role="img" aria-label={buildAria(spec)}>
        <div aria-hidden="true" className="space-y-4">
          {spec.bars.map((bar, i) => (
            <Bar key={i} bar={bar} />
          ))}
          {spec.line && <FractionLine line={spec.line} />}
        </div>
      </div>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
