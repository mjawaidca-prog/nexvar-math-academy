// Lesson C10U01 L5 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";
import type { C10U01LessonData } from "./index";

export const C10U01L5_GOAL =
  "I can find the circumference of a circle from its diameter or radius and work backwards from a circumference; find the perimeter of semicircles and composite shapes that mix straight edges with circular arcs; and describe a measuring strategy for the perimeter of an irregular object.";

export const C10U01L5_VOCAB = [
  { term: "Circumference", def: "the perimeter of a circle: C = pi x d = 2 x pi x r, with pi about 3.14 here." },
  { term: "Semicircle", def: "exactly half a circle; its perimeter is half the circumference PLUS the straight diameter edge." },
  { term: "Composite shape", def: "a shape built from two or more simpler shapes; its perimeter counts only the outside boundary - internal shared edges are never counted." },
];

export const C10U01L5_TEACHING: C10U01LessonData["teaching"] = {
  workedExample:
    "A circle has diameter 14 cm. C = pi x d = 3.14 x 14 = 43.96 cm. Given radius instead: r = 6 m -> C = 2 x pi x r = 2 x 3.14 x 6 = 37.68 m. Backwards: C = 62.8 m -> d = C / pi = 62.8 / 3.14 = 20 m. Say it plainly (from Grade 7, still true): pi multiplies the DIAMETER; choose the formula by what you are given, and undo with division.",
  selfExplanation: {
    prompt: "A student answers Q1-type problems correctly but always doubles the radius first, even when given the diameter. Why is that risky?",
    choices: [
      "It isn't the doubling - it's that extra steps invite slips; using pi x d directly when d is given is one clean step",
      "Doubling is mathematically wrong",
      "Because the diameter is the radius used in the circumference formula",
    ],
    answer: "It isn't the doubling - it's that extra steps invite slips; using pi x d directly when d is given is one clean step",
  },
  paired: "r = 10 cm -> C -> 62.8 cm",
  faded:
    "\"C = 31.4 cm, so d = 31.4 / 3.14 = ___ cm\" -> 10 cm",
  visuals: {
    workedExample: {
      kind: "circle",
      diameter: { label: "d = 14 cm" },
      circumferenceLabel: "C = 43.96 cm",
      caption:
        "The circle with diameter 14 cm: C = π × d = 3.14 × 14 = 43.96 cm. Given the radius instead (r = 6 m), the same idea is C = 2 × π × r = 37.68 m; and backwards, C = 62.8 m gives d = 62.8 ÷ 3.14 = 20 m.",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 10 cm" },
      circumferenceLabel: "C = 62.8 cm",
      caption:
        "Radius 10 cm, so the diameter is 20 cm and C = 3.14 × 20 = 62.8 cm.",
    },
  },
};

export const C10U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the circumference of a circle with diameter 18 cm. (Use pi = 3.14.)",
    answer: "56.52 cm",
    hints: [
      "Given d - which formula fits directly?",
      "C = 3.14 x 18.",
      "56.52 cm.",
    ],
    wrongFeedback:
      "Given the diameter, use C = pi x d directly: 3.14 x 18 = 56.52 cm. No halving or doubling is needed when d is given.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 18 cm" },
      circumferenceLabel: "C = ?",
      caption:
        "The circle with diameter 18 cm. π multiplies the DIAMETER: C = 3.14 × 18 = ?.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the circumference of a circle with radius 9 m. (Use pi = 3.14.)",
    answer: "56.52 m",
    hints: [
      "Given r: double first or use C = 2 x pi x r.",
      "2 x 3.14 x 9.",
      "56.52 m.",
    ],
    wrongFeedback:
      "Given the radius, the formula doubles it: C = 2 x 3.14 x 9 = 56.52 m. Using 9 as if it were the diameter gives 28.26 m - half the true trip around.",
    visual: {
      kind: "circle",
      radius: { label: "r = 9 m" },
      circumferenceLabel: "C = ?",
      caption:
        "The circle with radius 9 m. With the radius given, C = 2 × π × r — the 2 belongs in the formula. C = ?.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A circle has diameter 12 in. Its circumference is:",
    choices: ["37.68 in", "376.8 in", "75.36 in", "18.84 in"], answer: "37.68 in",
    hints: [
      "Estimate: a little more than 3 x 12 = 36 in. Which option is near 36?",
      "C = 3.14 x 12.",
      "37.68 in. (75.36 in doubled wrongly; 18.84 in halved; 376.8 in slipped a decimal.)",
    ],
    wrongFeedback:
      "Estimate a little over 3 x 12 = 36 in, then compute: 3.14 x 12 = 37.68 in. 75.36 in doubles the answer and 18.84 in halves it.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 12 in" },
      circumferenceLabel: "C = ?",
      caption:
        "Diameter 12 in. Circumference is a little more than 3 diameters — compute 3.14 × 12 and read the answer off the choices.",
    },
  },
  {
    n: 4, type: "short",
    question: "A bicycle wheel has diameter 70 cm. How far does the bicycle travel in one full turn of the wheel? (Use pi = 3.14.)",
    answer: "219.8 cm",
    hints: [
      "One turn rolls out exactly one circumference.",
      "C = 3.14 x 70.",
      "219.8 cm.",
    ],
    wrongFeedback:
      "One full turn rolls out exactly one circumference: C = 3.14 x 70 = 219.8 cm. That is the distance per turn - no extra turns are counted here.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 70 cm" },
      circumferenceLabel: "C = ?",
      caption:
        "The bicycle wheel, diameter 70 cm. One full turn rolls the wheel forward by exactly one circumference — that distance is ?.",
    },
  },
  {
    n: 5, type: "short",
    question: "Find the perimeter of a semicircular rug with diameter 20 cm. (Use pi = 3.14.)",
    answer: "51.4 cm",
    hints: [
      "The boundary has TWO parts: curved and straight.",
      "Arc = 1/2 x 3.14 x 20 = 31.4; straight edge = 20.",
      "31.4 + 20 = 51.4 cm.",
    ],
    wrongFeedback:
      "A semicircle has two boundary pieces: arc 1/2 x 3.14 x 20 = 31.4 cm plus the straight diameter 20 cm, for 51.4 cm. 31.4 cm alone is only the curve.",
  },
  {
    n: 6, type: "short",
    question: "A circle has circumference 47.1 m. Find its diameter. (Use pi = 3.14.)",
    answer: "15 m",
    hints: [
      "Run C = pi x d backwards - which operation undoes x 3.14?",
      "d = 47.1 / 3.14.",
      "15 m.",
    ],
    wrongFeedback:
      "Run C = pi x d backwards: d = 47.1 / 3.14 = 15 m. Multiplying by 3.14 would make the circle bigger instead of unpacking it.",
    visual: {
      kind: "circle",
      circumferenceLabel: "C = 47.1 m",
      diameter: { label: "d = ?" },
      caption:
        "This circle's circumference is given: 47.1 m. The diameter is the ?. Run the formula backwards: d = C ÷ π.",
    },
  },
  {
    n: 7, type: "short",
    question: "A patio is a rectangle 10 m by 6 m with a semicircle of diameter 6 m attached along one 6 m end, bulging outward. Find the perimeter of the whole patio. (Use pi = 3.14.)",
    answer: "35.42 m", accept: ["35.42 m (10 + 6 + 10 + 1/2 x 3.14 x 6 = 26 + 9.42)"],
    hints: [
      "Trace the outside boundary and list every piece before adding - is the shared edge on the outside?",
      "Straight pieces: 10 + 6 + 10 = 26 m; arc: 9.42 m.",
      "35.42 m.",
    ],
    wrongFeedback:
      "Trace only the outside: straight pieces 10 + 6 + 10 = 26 m - the shared 6 m edge is inside, so it is not counted - plus the arc 9.42 m, for 35.42 m in total.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia writes: \"The perimeter of a semicircle with diameter 12 cm is 1/2 x 3.14 x 12 = 18.84 cm.\" Find Sofia's mistake and give the correct perimeter.",
    answer: "30.84 cm - she counted only the curved edge; the diameter is also part of the boundary: 18.84 + 12 = 30.84 cm", accept: ["She counted only the curved edge. The diameter is also part of the boundary: 18.84 + 12 = 30.84 cm."],
    hints: [
      "Trace the shape with your finger: when you come back to the start, did you travel along the straight edge?",
      "A semicircle's boundary = arc + diameter.",
      "18.84 + 12 = 30.84 cm.",
    ],
    wrongFeedback:
      "Your finger travels the straight edge too - a semicircle has TWO boundary pieces. Arc + diameter, every time.",
  },
  {
    n: 9, type: "short",
    question: "The base of a storage bin has a wavy, irregular outline. Describe a personal strategy to determine the perimeter of the base, naming the instrument(s) you would use.",
    answer: "Wrap a string (or a flexible tape) snugly around the base at floor level, mark the point where it meets itself, then straighten it and measure its length with a tape measure or metre stick - that length is the perimeter of the base", accept: ["String wrapped once around the base, straightened, and measured with a tape", "Wrap a string around the base, mark where it meets itself, straighten it and measure it with a tape measure or metre stick", "Wrap string around the base, then measure it"],
    hints: [
      "The outline has no straight sides to add - what flexible tool follows a curve?",
      "Mark the meeting point so exactly one full trip is captured.",
      "String wrapped once around the base, straightened, and measured with a tape.",
    ],
    wrongFeedback:
      "The outline has no straight sides to add - let a string or flexible tape follow the wavy edge once, mark where it meets itself, then straighten it and measure. A rigid ruler cannot follow the curve.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A circular garden has radius 8 m. Edging stones are placed along its circumference, and each stone covers 0.5 m of edge. How many stones are needed? (Use pi = 3.14.)",
    answer: "101 stones", accept: ["101 stones (C = 2 x 3.14 x 8 = 50.24 m; 50.24 / 0.5 = 100.48, and a partial stone still has to be bought, so round UP to 101)"],
    hints: [
      "Find the full edge length first - circumference from the radius.",
      "50.24 m / 0.5 m per stone = 100.48.",
      "You can't buy 0.48 of a stone - round up: 101 stones.",
    ],
    wrongFeedback:
      "C = 2 x 3.14 x 8 = 50.24 m of edge. 50.24 / 0.5 = 100.48 stones - but a part-used stone still has to be bought, so round UP: 101 stones.",
    visual: {
      kind: "circle",
      radius: { label: "r = 8 m" },
      circumferenceLabel: "C = ?",
      caption:
        "The circular garden, radius 8 m. First find its circumference, C = 2 × π × r = ?. Then divide by 0.5 m per stone — and round UP, because a part-stone gap still needs a stone.",
    },
  },
];
