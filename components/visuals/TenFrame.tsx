import type { TenFrameSpec, Tone } from "@/data/visuals";
import { TONE_BG, VisualCaption } from "./shared";

function buildAria(spec: TenFrameSpec): string {
  const inFrame = spec.filledA + (spec.filledB ?? 0);
  let s = `Ten frame: ${inFrame} counter${inFrame === 1 ? "" : "s"} in the frame`;
  if (spec.filledB) s += `, ${spec.filledB} of them in a second colour`;
  if (spec.extras) s += `, and ${spec.extras} more beside it`;
  s += ".";
  if (spec.moved) {
    s +=
      spec.moved === 1
        ? " One counter has moved in to fill the frame."
        : ` ${spec.moved} counters have moved in to fill the frame.`;
  }
  return `${s} ${spec.caption}`;
}

export default function TenFrame({ spec }: { spec: TenFrameSpec }) {
  const filledTotal = spec.filledA + (spec.filledB ?? 0);
  const extrasTone: Tone = spec.extrasTone ?? "a";

  const cellTone = (i: number): Tone | null =>
    i < spec.filledA ? "a" : i < filledTotal ? "b" : null;

  return (
    <div>
      <div role="img" aria-label={buildAria(spec)}>
        <div aria-hidden="true" className="flex flex-wrap items-center gap-3">
          <div className="grid grid-cols-5 gap-2 border-2 border-line3 rounded-[16px] p-2 bg-white w-full max-w-[340px]">
            {Array.from({ length: 10 }).map((_, i) => {
              const tone = cellTone(i);
              const isMoved =
                spec.moved !== undefined &&
                tone !== null &&
                i >= filledTotal - spec.moved &&
                i < filledTotal;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-[10px] border border-line3 flex flex-col items-center justify-center gap-0.5 ${
                    tone === null ? "bg-line2/50" : "bg-white"
                  }`}
                >
                  {tone !== null && (
                    <>
                      <div
                        className={`${spec.numerals ? "w-[52%]" : "w-[68%]"} aspect-square rounded-full ${TONE_BG[tone]} ${
                          isMoved ? "ring-[3px] ring-gold" : ""
                        }`}
                      />
                      {spec.numerals && (
                        <span className="text-[11px] font-bold leading-none text-ink2">
                          {i + 1}
                        </span>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
          {spec.extras !== undefined && spec.extras > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-[20px] font-extrabold text-ink2">+</span>
              <div className="flex flex-wrap gap-2 max-w-[220px]">
                {Array.from({ length: spec.extras }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-full ${TONE_BG[extrasTone]}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
