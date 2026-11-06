import type { ClockFaceSpec } from "@/data/visuals";
import { INK2_HEX, INK_HEX, VisualCaption } from "./shared";

/* ClockFace (Wave 3 G-2): an analog clock — hour and minute hands at a
 * stated time. A clock is a tool face, drawn like the MoneySet pieces:
 * ink on white, no palette tones. The hour hand is COMPUTED from
 * hour + minute, so at 7:15 it sits a quarter of the way from 7 toward
 * 8 and at 4:40 two-thirds of the way from 4 toward 5 — the creep IS
 * the lesson. Static final state; numerals can be withheld (ticks
 * only) when reading the numerals is the student's work. */

const CX = 300;
const CY = 204;
const R = 148;

/** Point at `deg` clockwise from 12 o'clock, radius r (CircleDiagram's
 * rim convention). */
function polar(deg: number, r: number): [number, number] {
  const t = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
}

function handAria(spec: ClockFaceSpec): { hour: string; minute: string } {
  const { hour, minute } = spec;
  const next = hour === 12 ? 1 : hour + 1;
  let hourDesc: string;
  if (minute === 0) hourDesc = `points straight at the ${hour}`;
  else if (minute < 30) hourDesc = `points just past the ${hour}`;
  else if (minute === 30) hourDesc = `points halfway between the ${hour} and the ${next}`;
  else hourDesc = `points almost at the ${next}`;

  let minuteDesc: string;
  if (minute === 0) {
    minuteDesc = "points straight up at the 12";
  } else if (minute % 5 === 0) {
    minuteDesc = `points at the ${minute / 5}`;
  } else {
    const lo = Math.floor(minute / 5);
    const loNum = lo === 0 ? 12 : lo;
    const hiNum = lo === 11 ? 12 : lo + 1;
    minuteDesc = `points between the ${loNum} and the ${hiNum}, at ${minute} minutes`;
  }
  return { hour: hourDesc, minute: minuteDesc };
}

function buildAria(spec: ClockFaceSpec): string {
  const mm = String(spec.minute).padStart(2, "0");
  const hands = handAria(spec);
  return `Clock showing ${spec.hour}:${mm}. The short hour hand ${hands.hour}; the long minute hand ${hands.minute}. ${spec.caption}`;
}

export default function ClockFace({ spec }: { spec: ClockFaceSpec }) {
  const minuteDeg = spec.minute * 6;
  const hourDeg = ((spec.hour % 12) + spec.minute / 60) * 30;
  const [hx, hy] = polar(hourDeg, R * 0.52);
  const [mx, my] = polar(minuteDeg, R * 0.78);
  const numerals = Array.from({ length: 12 }, (_, i) => i + 1);
  const H = 420;

  return (
    <div>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-label={buildAria(spec)}>
        <title>{buildAria(spec)}</title>

        <circle cx={CX} cy={CY} r={R} fill="#fff" stroke={INK_HEX} strokeWidth="2.5" />

        {/* minute ticks */}
        {Array.from({ length: 60 }, (_, i) => {
          if (i % 5 === 0) return null;
          const [x1, y1] = polar(i * 6, R - 9);
          const [x2, y2] = polar(i * 6, R - 2);
          return (
            <line key={`m${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK2_HEX} strokeWidth="1" />
          );
        })}
        {/* hour ticks */}
        {Array.from({ length: 12 }, (_, i) => {
          const [x1, y1] = polar(i * 30, R - 15);
          const [x2, y2] = polar(i * 30, R - 2);
          return (
            <line key={`h${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK_HEX} strokeWidth="2.5" />
          );
        })}

        {/* numerals */}
        {spec.showNumerals !== false &&
          numerals.map((n) => {
            const [x, y] = polar((n % 12) * 30, R * 0.76);
            return (
              <text
                key={n}
                x={x}
                y={y + 8}
                textAnchor="middle"
                fontSize="22"
                fontWeight="800"
                fill={INK_HEX}
              >
                {n}
              </text>
            );
          })}

        {/* hands: hour short and thick, minute long and thinner */}
        <line x1={CX} y1={CY} x2={hx} y2={hy} stroke={INK_HEX} strokeWidth="7" strokeLinecap="round" />
        <line x1={CX} y1={CY} x2={mx} y2={my} stroke={INK_HEX} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx={CX} cy={CY} r="6" fill={INK_HEX} />
      </svg>
      <VisualCaption>{spec.caption}</VisualCaption>
    </div>
  );
}
