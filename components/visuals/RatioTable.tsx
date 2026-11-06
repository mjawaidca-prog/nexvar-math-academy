import type { RatioTableSpec } from "@/data/visuals";
import { VisualCaption } from "./shared";

/* RatioTable (Phase 2 §3.4, decision P2-D1): a REAL <table> — native
 * semantics beat role="img" — carrying a generated aria summary as belt
 * and braces. The highlight column is the deciding column: gold-soft fill
 * + a 2px gold inset outline (attention marks a moment, never a row). */

function buildAria(spec: RatioTableSpec): string {
  return `Ratio table. ${spec.rowLabels[0]}: ${spec.columns
    .map((c) => c.top)
    .join(", ")}. ${spec.rowLabels[1]}: ${spec.columns
    .map((c) => c.bottom)
    .join(", ")}. ${spec.caption}`;
}

export default function RatioTable({ spec }: { spec: RatioTableSpec }) {
  return (
    <figure role="img" aria-label={buildAria(spec)} className="max-w-[520px]">
      <table className="w-full border-collapse">
        <tbody>
          {[0, 1].map((row) => (
            <tr key={row}>
              <th
                scope="row"
                className="text-left text-[13.5px] font-bold text-ink2 border border-line3 px-3.5 py-2.5"
              >
                {spec.rowLabels[row]}
              </th>
              {spec.columns.map((c, i) => (
                <td
                  key={i}
                  className="text-center text-[16px] font-bold text-ink border border-line3 px-3.5 py-2.5"
                  style={
                    i === spec.highlightCol
                      ? { background: "#FFF6E6", boxShadow: "inset 0 0 0 2px #E0A23C" }
                      : undefined
                  }
                >
                  {row === 0 ? c.top : c.bottom}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <VisualCaption>{spec.caption}</VisualCaption>
    </figure>
  );
}
