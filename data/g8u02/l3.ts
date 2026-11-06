// Lesson G8U02 L3 - transcribed from curriculum/content/G8U02-roots-irrationals.md (Lesson L3)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U02L3_GOAL =
  "I can approximate the square root of any non-perfect square up to 144 - first by bracketing it between two whole numbers, then by squaring tenths to pin it to the nearest tenth - and I can use that to find the side length of a square from its area.";

export const G8U02L3_VOCAB = [
  { term: "Approximation", def: "a value close to the exact number, written with ≈: √21 ≈ 4.6." },
  { term: "Bracketing", def: "trapping a root between two consecutive perfect squares: 49 < 50 < 64 traps √50 between 7 and 8." },
  { term: "Refining", def: "testing tenths by squaring them (7.0^2 = 49, 7.1^2 = 50.41) to see which side of the radicand each lands on, until the closest tenth is cornered." },
];

export const G8U02L3_TEACHING = {
  workedExample:
    "Approximate √50 to the nearest whole number. Step 1 (bracket): find the perfect squares around 50: 49 < 50 < 64, so 7 < √50 < 8. The root is trapped in a one-wide cage. Step 2 (which end?): 50 is 1 away from 49 and 14 away from 64 - it hugs the low end, so √50 is much closer to 7 than to 8. Step 3: To the nearest whole number, √50 ≈ 7. (Its fuller value, 7.0711..., is pinned down by the refining work later in this lesson.) Say it plainly: squaring preserves order for positive numbers - if the AREAS are in order (49 < 50 < 64), the SIDES are in the same order (7 < √50 < 8). Bracketing the area brackets the side.",
  selfExplanation: {
    prompt: "Why does 49 < 50 < 64 guarantee 7 < √50 < 8?",
    choices: [
      "Because √ takes each number to its side length, and bigger areas have bigger sides - the order survives the square root",
      "Because 49, 50, 64 and 7, 8 are all close together",
      "Because square roots always round down to the smaller whole number in the bracket",
    ],
    answer: "Because √ takes each number to its side length, and bigger areas have bigger sides - the order survives the square root",
  },
  paired: "Approximate √90 to the nearest whole number. -> 9 (81 < 90 < 100 traps it between 9 and 10; 90 is 9 above 81 and 10 below 100, and refining gives √90 ≈ 9.49 - nearer 9).",
  faded:
    "\"√20: 16 < 20 < 25, so ___ < √20 < ___.\" -> 4; 5",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 7,
      max: 8,
      step: 0.5,
      points: [
        { value: 7, label: "7 (7² = 49)" },
        { value: 7.07, label: "√50", tone: "result" },
        { value: 8, label: "8 (8² = 64)" },
      ],
      caption:
        "The bracket: 49 < 50 < 64 traps √50 between 7 and 8 — and since 50 sits 1 above 49 but 14 below 64, √50 hugs the low end. To the nearest whole number, √50 ≈ 7.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 9,
      max: 10,
      step: 0.5,
      points: [
        { value: 9, label: "9 (81)" },
        { value: 9.49, label: "√90", tone: "result" },
        { value: 10, label: "10 (100)" },
      ],
      caption:
        "81 < 90 < 100 traps √90 between 9 and 10, near the middle — refining gives ≈ 9.49, which is nearer 9.",
    } satisfies VisualSpec,
  },
};

export const G8U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Between which two whole numbers is √38?",
    answer: "6 and 7", accept: ["Between 6 and 7", "6 < √38 < 7"],
    hints: [
      "Which perfect squares are √38's nearest neighbours on the family list?",
      "Run the list near 38: ...25, 36, 49... - 38 falls in one specific gap.",
      "6^2 = 36 < 38 < 49 = 7^2, and square roots preserve that order.",
    ],
    wrongFeedback:
      "Bracket with the family list: 6^2 = 36 < 38 < 49 = 7^2, and square roots preserve that order, so √38 sits between 6 and 7.",
  },
  {
    n: 2, type: "short",
    question: "Approximate √38 to the nearest whole number, with a reason.",
    answer: "≈ 6", accept: ["About 6", "6"],
    hints: [
      "From Q1's bracket, which end is 38 hugging: measure its distance to each bounding square.",
      "On the zoomed line from 36 to 49, mark 38 - it lands in the first fifth of the segment.",
      "Distance to 36 is 2; distance to 49 is 11 - the root belongs to the low end of its cage.",
    ],
    wrongFeedback:
      "38 sits much nearer 36 than 49 (2 away against 11), so √38 hugs the low end of its bracket: about 6, not 7. Distance to the bounding squares decides the nearest whole number.",
  },
  {
    n: 3, type: "mc",
    question: "√120 is closest to:",
    choices: ["10", "11", "12", "60"], answer: "11",
    hints: [
      "Bracket first: which two consecutive squares cage 120?",
      "100 < 120 < 121 - look how close 120 sits to the top of its cage.",
      "120 is 1 below 121 = 11^2, so √120 ≈ 10.95 hugs 11, not 10.",
    ],
    wrongFeedback:
      "Bracket first: 100 < 120 < 121. 120 sits just 1 below 121 = 11^2, so √120 ≈ 10.95 hugs 11 - it is nowhere near 10 or 12 (and 60 is a halving slip, not a root).",
  },
  {
    n: 4, type: "short",
    question: "Approximate √7 to the nearest tenth. Show the two squared tests you used.",
    answer: "≈ 2.6 (2.6^2 = 6.76, under by 0.24; 2.7^2 = 7.29, over by 0.29)", accept: ["About 2.6 (2.6^2 = 6.76, under by 0.24; 2.7^2 = 7.29, over by 0.29 - the under-shoot is smaller, so 2.6 wins)"],
    visual: {
      kind: "numberLine",
      min: 2,
      max: 3,
      step: 0.1,
      points: [
        { value: 2, label: "2 (4)" },
        { value: 2.65, label: "√7" },
        { value: 3, label: "3 (9)" },
      ],
      caption:
        "√7 trapped in the 2-to-3 segment, magnified into tenths. Square the two tenths that straddle it — 2.6² = 6.76 and 2.7² = 7.29 — and see which square 7 sits nearer.",
    },
    hints: [
      "Bracket between whole numbers first, then zoom into that one-wide segment.",
      "The magnified segment from 4 to 9 (areas) has tenths of side: square the two tenths that straddle 7.",
      "6.76 and 7.29 are the straddling squares; 7 is nearer 6.76, so the nearer tenth is the one that produced 6.76.",
    ],
    wrongFeedback:
      "Square the straddling tenths: 2.6^2 = 6.76 falls short of 7 by 0.24, while 2.7^2 = 7.29 overshoots by 0.29. The smaller miss wins, so √7 ≈ 2.6 - and the two tests are part of the answer.",
  },
  {
    n: 5, type: "short",
    question: "A square patio has area 45 m2. To the nearest tenth of a metre, how long is each side?",
    answer: "≈ 6.7 m", accept: ["About 6.7 m", "6.7 m"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "45 m²",
        },
      ],
      caption:
        "The patio: the ? side is the number whose square is 45, trapped in the 6-to-7 row. Square the tenths there — the side whose square nearly hits 45 wins.",
    },
    hints: [
      "The side length is a square root - of what, and between which whole numbers?",
      "Square-area model: you need the side whose square is 45; test the tenths in the 6-to-7 row of the zoomed line.",
      "6.7^2 = 44.89 nearly hits 45 (short by 0.11), while 6.8^2 overshoots by 1.24 - the side is 6.7 m to the nearest tenth.",
    ],
    wrongFeedback:
      "The side is √45. Test the tenths in the 6-to-7 row: 6.7^2 = 44.89 is short by only 0.11, while 6.8^2 overshoots by 1.24 - so each side is about 6.7 m.",
  },
  {
    n: 6, type: "short",
    question: "On a number line marked in tenths from 9 to 10, √95 falls between which two consecutive tenths?",
    answer: "Between 9.7 and 9.8", accept: ["9.7 and 9.8"],
    visual: {
      kind: "numberLine",
      min: 9,
      max: 10,
      step: 0.1,
      points: [
        { value: 9.7, label: "9.7" },
        { value: 9.75, label: "√95" },
        { value: 9.8, label: "9.8" },
      ],
      caption:
        "The line marked in tenths from 9 to 10, as the question sets it: √95 falls in one cell of it. Square the cell's endpoints — 94.09 and 96.04 — and 95 falls between those squares.",
    },
    hints: [
      "Convert the question: which two tenths, squared, straddle 95?",
      "March the tenths' squares upward from 9.5^2 = 90.25: 9.6^2 = 92.16, 9.7^2 = 94.09, 9.8^2 = 96.04 - watch where 95 gets passed.",
      "95 falls between the squares 94.09 and 96.04, and those belong to the tenths 9.7 and 9.8.",
    ],
    wrongFeedback:
      "Square the tenths: 9.7^2 = 94.09 and 9.8^2 = 96.04. 95 falls between those two squares, so √95 falls between 9.7 and 9.8.",
  },
  {
    n: 7, type: "mc",
    question: "Which statement about √63 is TRUE?",
    choices: ["√63 < 7.9", "7.9 < √63 < 8.0", "√63 = 7.94 exactly", "√63 > 8"], answer: "7.9 < √63 < 8.0",
    hints: [
      "Square the boundary values and compare with 63 - let the squares vote.",
      "8^2 = 64 already eliminates one option; now test 7.9^2 on the zoomed line.",
      "7.9^2 = 62.41 < 63 < 64 = 8.0^2, so √63 is trapped strictly between 7.9 and 8.0 (it is about 7.937, an irrational - never \"exact\" as a decimal).",
    ],
    wrongFeedback:
      "Let the squares vote: 7.9^2 = 62.41 < 63 < 64 = 8.0^2, so 7.9 < √63 < 8.0. It is not below 7.9, not above 8, and as an irrational it is never '7.94 exactly'.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya writes: \"√58 = √49 + √9 = 7 + 3 = 10.\" Find her error, and give the correct approximation of √58 to the nearest tenth.",
    answer: "√58 ≈ 7.6", accept: ["Square roots do not split over addition: √(49 + 9) is not √49 + √9. Her answer fails its own check - 10^2 = 100, not 58. Correct: 49 < 58 < 64, and refining (7.6^2 = 57.76, short by 0.24; 7.7^2 = 59.29, over by 1.29) gives √58 ≈ 7.6."],
    visual: {
      kind: "numberLine",
      min: 7,
      max: 8,
      step: 0.1,
      points: [
        { value: 7, label: "7 (49)" },
        { value: 7.62, label: "√58" },
        { value: 8, label: "8 (64)" },
      ],
      caption:
        "One square of area 58 is NOT two squares of areas 49 and 9 side by side — areas add, sides don't. The bracket 49 < 58 < 64 traps the true value between 7 and 8; square the tenths to corner it.",
    },
    hints: [
      "Test her answer the way this unit tests everything: square it. Does 10^2 give back 58?",
      "On the square-area model, one square of area 58 is not two squares of areas 49 and 9 side by side - areas add, but sides don't add the same way.",
      "10^2 = 100 exposes the error; the bracket 49 < 58 < 64 and the tenth-tests 57.76 vs 59.29 corner the true value near 7.6.",
    ],
    wrongFeedback:
      "Roots don't split sums. Your own test convicts it: 10^2 = 100, not 58. Bracket instead - 49 < 58 < 64 - and refine from there.",
  },
  {
    n: 9, type: "short",
    question: "A square has area 27 cm2. Approximate its side length to the nearest tenth, then its perimeter to the nearest tenth.",
    answer: "Side ≈ 5.2 cm; perimeter ≈ 20.8 cm", accept: ["5.2 cm; 20.8 cm"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "27 cm²",
        },
      ],
      caption:
        "The ? side is trapped in the 5-to-6 row: square the tenths that straddle 27 first — then the perimeter is that side counted four times.",
    },
    hints: [
      "The exact side is √27. Which tenths' squares straddle 27?",
      "Square-area model: the side is trapped in the 5-to-6 row; its perimeter is that trapped side counted four times - approximate the side first, then multiply.",
      "27.04 overshoots 27 by just 0.04 while 26.01 falls short by 0.99, so the side is the tenth whose square is 27.04; four of them give 20.8 cm.",
    ],
    wrongFeedback:
      "Side first: 5.2^2 = 27.04 overshoots 27 by just 0.04, beating 5.1^2 = 26.01 (short by 0.99), so the side is ≈ 5.2 cm. The perimeter is four sides: 4 x 5.2 = 20.8 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Order from least to greatest: √80, 8.9, 9.05, √83. (Approximate each root first.)",
    answer: "8.9 < √80 < 9.05 < √83", accept: ["8.9, √80, 9.05, √83"],
    hints: [
      "Symbols can't be ordered - convert each root to an approximate decimal address first. Bracket both roots between whole numbers.",
      "Zoom both: for √80 the cage is 79.21 = 8.9^2 and 81 = 9^2; for √83 test 9.1^2 = 82.81 and 9.2^2 = 84.64.",
      "√80 ≈ 8.94 (8.94^2 = 79.92, 8.95^2 = 80.10 - it sits just under 8.95) and √83 ≈ 9.11 (9.11^2 = 82.99, about 83); now the four decimals line up directly: 8.90, 8.94, 9.05, 9.11.",
    ],
    wrongFeedback:
      "Convert both roots before you order: √80 ≈ 8.94 and √83 ≈ 9.11, from the squared tests 8.9^2 = 79.21 and 9.1^2 = 82.81. The four addresses line up as 8.9 < √80 < 9.05 < √83.",
  },
];
