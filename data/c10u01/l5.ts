// Lesson C10U01 L5 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";

export const C10U01L5_GOAL =
  "I can find the circumference of a circle from its diameter or radius and work backwards from a circumference; find the perimeter of semicircles and composite shapes that mix straight edges with circular arcs; and describe a measuring strategy for the perimeter of an irregular object.";

export const C10U01L5_VOCAB = [
  { term: "Circumference", def: "the perimeter of a circle: C = pi x d = 2 x pi x r, with pi about 3.14 here." },
  { term: "Semicircle", def: "exactly half a circle; its perimeter is half the circumference PLUS the straight diameter edge." },
  { term: "Composite shape", def: "a shape built from two or more simpler shapes; its perimeter counts only the outside boundary - internal shared edges are never counted." },
];

export const C10U01L5_TEACHING = {
  workedExample:
    "A circle has diameter 14 cm. C = pi x d = 3.14 x 14 = 43.96 cm. Given radius instead: r = 6 m -> C = 2 x pi x r = 2 x 3.14 x 6 = 37.68 m. Backwards: C = 62.8 m -> d = C / pi = 62.8 / 3.14 = 20 m. Say it plainly (from Grade 7, still true): pi multiplies the DIAMETER; choose the formula by what you are given, and undo with division.",
  selfExplanation: {
    prompt: "A student answers Q1-type problems correctly but always doubles the radius first, even when given the diameter. Why is that risky?",
    choices: [
      "It isn't the doubling - it's that extra steps invite slips; using pi x d directly when d is given is one clean step",
      "Doubling is mathematically wrong",
    ],
    answer: "It isn't the doubling - it's that extra steps invite slips; using pi x d directly when d is given is one clean step",
  },
  paired: "r = 10 cm -> C -> 62.8 cm",
  faded:
    "\"C = 31.4 cm, so d = 31.4 / 3.14 = ___ cm\" -> 10 cm",
};

export const C10U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the circumference of a circle with diameter 14 cm. (Use pi = 3.14.)",
    answer: "43.96 cm",
    hints: [
      "Given d - which formula fits directly?",
      "C = 3.14 x 14.",
      "43.96 cm.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the circumference of a circle with radius 6 m. (Use pi = 3.14.)",
    answer: "37.68 m",
    hints: [
      "Given r: double first or use C = 2 x pi x r.",
      "2 x 3.14 x 6.",
      "37.68 m.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A circle has diameter 10 in. Its circumference is:",
    choices: ["31.4 in", "314 in", "62.8 in", "15.7 in"], answer: "31.4 in",
    hints: [
      "Estimate: a little more than 3 x 10 = 30 in. Which option is near 30?",
      "C = 3.14 x 10.",
      "31.4 in. (62.8 in doubled wrongly; 15.7 in halved; 314 in slipped a decimal.)",
    ],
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
  },
  {
    n: 6, type: "short",
    question: "A circle has circumference 62.8 m. Find its diameter. (Use pi = 3.14.)",
    answer: "20 m",
    hints: [
      "Run C = pi x d backwards - which operation undoes x 3.14?",
      "d = 62.8 / 3.14.",
      "20 m.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia writes: \"The perimeter of a semicircle with diameter 12 cm is 1/2 x 3.14 x 12 = 18.84 cm.\" Find Sofia's mistake and give the correct perimeter.",
    answer: "30.84 cm - she counted only the curved edge; the diameter is also part of the boundary: 18.84 + 12 = 30.84 cm", accept: ["She counted only the curved edge. The diameter is also part of the boundary: 18.84 + 12 = 30.84 cm.", "30.84 cm"],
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
    answer: "Wrap a string (or a flexible tape) snugly around the base at floor level, mark the point where it meets itself, then straighten it and measure its length with a tape measure or metre stick - that length is the perimeter of the base", accept: ["String wrapped once around the base, straightened, and measured with a tape", "Wrap a string around the base, mark where it meets itself, straighten it and measure it with a tape measure or metre stick"],
    hints: [
      "The outline has no straight sides to add - what flexible tool follows a curve?",
      "Mark the meeting point so exactly one full trip is captured.",
      "String wrapped once around the base, straightened, and measured with a tape.",
    ],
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
  },
];
