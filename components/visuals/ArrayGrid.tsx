import type { ArrayGridSpec, Tone } from "@/data/visuals";
import { EMPTY_HEX, INK_HEX, TONE_BG, TONE_COLOUR_NAME, VisualCaption } from "./shared";

function cellTone(spec: ArrayGridSpec, row: number, col: number): Tone {
  if (spec.shadeRows !== undefined) return row < spec.shadeRows ? "a" : "neutral";
  if (spec.splitCol !== undefined && col >= spec.splitCol) return "b";
  if (spec.splitRow !== undefined && row >= spec.splitRow) return "b";
  return "a";
}

function Grid({
  spec,
  rows,
  cols,
  withMarks,
}: {
  spec: ArrayGridSpec;
  rows: number;
  cols: number;
  withMarks: boolean;
}) {
  const cell = spec.cell ?? "dot";
  return (
    <div className="relative">
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            // Phase 2 (§1.3b/c): crossedRows — the last rows keep tone "a"
            // under the family's crossed-out mark; filledCells — cells past
            // the count render empty (line2 tile), the hundred-grid model.
            const crossed =
              withMarks &&
              spec.crossedRows !== undefined &&
              r >= rows - spec.crossedRows;
            const emptyCell =
              withMarks &&
              spec.filledCells !== undefined &&
              r * cols + c >= spec.filledCells;
            const tone = crossed ? "a" : withMarks ? cellTone(spec, r, c) : "a";
            const cross = crossed && (
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 20 20"
                preserveAspectRatio="none"
              >
                <line x1="4" y1="4" x2="16" y2="16" stroke={INK_HEX} strokeWidth="2" />
                <line x1="16" y1="4" x2="4" y2="16" stroke={INK_HEX} strokeWidth="2" />
              </svg>
            );
            return cell === "tile" ? (
              <div
                key={`${r}-${c}`}
                className="aspect-square rounded-[4px] border border-line3 relative overflow-hidden"
                style={emptyCell ? { background: EMPTY_HEX } : undefined}
              >
                {!emptyCell && (
                  <div
                    className={`absolute inset-0 ${TONE_BG[tone]} ${crossed ? "opacity-45" : ""}`}
                  />
                )}
                {cross}
              </div>
            ) : (
              <div
                key={`${r}-${c}`}
                className="aspect-square rounded-full relative overflow-hidden"
                style={emptyCell ? { background: EMPTY_HEX } : undefined}
              >
                {!emptyCell && (
                  <div
                    className={`absolute inset-0 ${TONE_BG[tone]} ${crossed ? "opacity-45" : ""}`}
                  />
                )}
                {cross}
              </div>
            );
          }),
        )}
      </div>
      {withMarks && spec.splitCol !== undefined && (
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-gold rounded"
          style={{ left: `calc(${(spec.splitCol / cols) * 100}% - 1px)` }}
        />
      )}
      {withMarks && spec.splitRow !== undefined && (
        <div
          className="absolute left-0 right-0 h-[3px] bg-gold rounded"
          style={{ top: `calc(${(spec.splitRow / rows) * 100}% - 1px)` }}
        />
      )}
    </div>
  );
}

function GridLayout({ spec }: { spec: ArrayGridSpec }) {
  const rows = spec.rows ?? 0;
  const cols = spec.cols ?? 0;

  /* Leftover counters must be the SAME size as the array's dots (spec
   * §3.5: one set of marks). The main grid's cell width is
   * (gridWidth − (cols−1)×4px gap) / cols, where gridWidth is the
   * container width capped at 440px — or a fixed 240px for the turned
   * twin. The root below is a CSS container, so the leftover dots can
   * use the identical calc() in cqw units and match the array cells at
   * any rendered width. (rowCounts/rowLabels layouts never pair with
   * leftover in the spec; those keep the fixed 24px counters.) */
  const cellCalc =
    cols > 0 && !spec.rowCounts && !spec.rowLabels
      ? `calc((${spec.turnWith ? "240px" : "min(100cqw, 440px)"} - ${(cols - 1) * 4}px) / ${cols})`
      : null;

  const mainGrid = spec.rowCounts ? (
    <div className="space-y-1">
      {spec.rowCounts.map((count, r) => (
        <div key={r} className="flex gap-1">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="w-7 h-7 rounded-full bg-maple" />
          ))}
        </div>
      ))}
    </div>
  ) : spec.rowLabels ? (
    <div className="space-y-1 flex-1">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-3">
          <span className="w-[74px] shrink-0 text-right text-[12.5px] font-bold text-ink2">
            {spec.rowLabels![r] ?? ""}
          </span>
          <div
            className="grid gap-1 flex-1"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: cols }).map((_, c) => (
              <div key={c} className="aspect-square rounded-full bg-maple" />
            ))}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <Grid spec={spec} rows={rows} cols={cols} withMarks />
  );

  return (
    <div className="flex flex-wrap items-start gap-4 [container-type:inline-size]">
      <div className={spec.turnWith ? "" : "w-full max-w-[440px]"}>
        <div className="flex items-center gap-4">
          <div className={spec.turnWith ? "w-[240px]" : "w-full"}>{mainGrid}</div>
          {spec.turnWith && (
            <>
              <span className="text-[20px] font-extrabold text-ink2">=</span>
              <div className="w-[150px]">
                <Grid
                  spec={spec}
                  rows={spec.turnWith.rows}
                  cols={spec.turnWith.cols}
                  withMarks={false}
                />
              </div>
            </>
          )}
        </div>
      </div>
      {spec.leftover !== undefined && spec.leftover > 0 && (
        <div className="border-2 border-dashed border-gold rounded-[12px] p-2.5">
          {cellCalc ? (
            <div
              className="grid gap-1"
              style={{
                gridTemplateColumns: `repeat(${Math.min(spec.leftover, cols)}, ${cellCalc})`,
              }}
            >
              {Array.from({ length: spec.leftover }).map((_, i) => (
                <div key={i} className="aspect-square w-full rounded-full bg-maple" />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1 max-w-[180px]">
              {Array.from({ length: spec.leftover }).map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-maple" />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function GroupsLayout({ spec }: { spec: ArrayGridSpec }) {
  const clusters = spec.clusters ?? [];
  const joiner = spec.joiner ?? "+";
  return (
    <div className="flex flex-wrap items-center gap-3">
      {clusters.map((cluster, ci) => (
        <div key={ci} className="flex items-center gap-3">
          {ci > 0 && (
            <span className="text-[20px] font-extrabold text-ink2">{joiner}</span>
          )}
          <div className="flex flex-wrap gap-1 max-w-[220px] bg-white border border-line3 rounded-[12px] p-2">
            {cluster.dots.map((seg, si) =>
              Array.from({ length: seg.count }).map((_, i) => (
                <div
                  key={`${si}-${i}`}
                  className={`w-6 h-6 rounded-full ${TONE_BG[seg.tone]}`}
                />
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function buildAria(spec: ArrayGridSpec): string {
  if (spec.layout === "groups") {
    const joiner = spec.joiner ?? "+";
    const desc = (spec.clusters ?? [])
      .map((c) =>
        c.dots.map((d) => `${d.count} ${TONE_COLOUR_NAME[d.tone]}`).join(" and "),
      )
      .join(` ${joiner} `);
    return `Counters: ${desc}. ${spec.caption}`;
  }
  if (spec.rowCounts) {
    const total = spec.rowCounts.reduce((a, b) => a + b, 0);
    return `Rows of dots: ${spec.rowCounts.join(" and ")}, ${total} in all. ${spec.caption}`;
  }
  const rows = spec.rows ?? 0;
  const cols = spec.cols ?? 0;
  let s = `Array: ${rows} rows of ${cols}, ${rows * cols} in all.`;
  if (spec.splitCol !== undefined) {
    s += ` Split after column ${spec.splitCol}: ${rows * spec.splitCol} on one side and ${rows * (cols - spec.splitCol)} on the other.`;
  }
  if (spec.splitRow !== undefined) {
    s += ` Split after row ${spec.splitRow}: ${spec.splitRow * cols} on one side and ${(rows - spec.splitRow) * cols} on the other.`;
  }
  if (spec.shadeRows !== undefined) {
    s += ` The first ${spec.shadeRows} row${spec.shadeRows === 1 ? "" : "s"} are picked out; the rest are not taken.`;
  }
  if (spec.crossedRows !== undefined) {
    s += ` The last ${spec.crossedRows} row${spec.crossedRows === 1 ? "" : "s"} — ${spec.crossedRows * cols} — are crossed out (taken away).`;
  }
  if (spec.filledCells !== undefined) {
    s += ` ${spec.filledCells} of the ${rows * cols} squares are shaded.`;
  }
  if (spec.turnWith) {
    s += ` Turned, it is ${spec.turnWith.rows} rows of ${spec.turnWith.cols} — the same ${spec.turnWith.rows * spec.turnWith.cols} in all.`;
  }
  if (spec.leftover) s += ` ${spec.leftover} left over.`;
  return `${s} ${spec.caption}`;
}

export default function ArrayGrid({ spec }: { spec: ArrayGridSpec }) {
  return (
    <div>
      <div role="img" aria-label={buildAria(spec)}>
        <div aria-hidden="true">
          {spec.layout === "groups" ? (
            <GroupsLayout spec={spec} />
          ) : (
            <GridLayout spec={spec} />
          )}
        </div>
      </div>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
