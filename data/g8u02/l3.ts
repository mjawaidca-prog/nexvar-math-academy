// Lesson G8U02 L3 - transcribed from curriculum/content/G8U02-roots-irrationals.md (Lesson L3)
import type { PracticeItem } from "../u04";

export const G8U02L3_GOAL =
  "I can approximate the square root of any non-perfect square up to 144 - first by bracketing it between two whole numbers, then by squaring tenths to pin it to the nearest tenth - and I can use that to find the side length of a square from its area.";

export const G8U02L3_VOCAB = [
  { term: "Approximation", def: "a value close to the exact number, written with ≈: √50 ≈ 7.1." },
  { term: "Bracketing", def: "trapping a root between two consecutive perfect squares: 49 < 50 < 64 traps √50 between 7 and 8." },
  { term: "Refining", def: "testing tenths by squaring them (7.0^2 = 49, 7.1^2 = 50.41) to see which side of the radicand each lands on, until the closest tenth is cornered." },
];

export const G8U02L3_TEACHING = {
  workedExample:
    "Approximate √50 to the nearest whole number. Step 1 (bracket): find the perfect squares around 50: 49 < 50 < 64, so 7 < √50 < 8. The root is trapped in a one-wide cage. Step 2 (which end?): 50 is 1 away from 49 and 14 away from 64 - it hugs the low end, so √50 is much closer to 7 than to 8. Step 3: To the nearest whole number, √50 ≈ 7. (Its fuller value, 7.0711..., belongs to Chunk B's refinement.) Say it plainly: squaring preserves order for positive numbers - if the AREAS are in order (49 < 50 < 64), the SIDES are in the same order (7 < √50 < 8). Bracketing the area brackets the side.",
  selfExplanation: {
    prompt: "Why does 49 < 50 < 64 guarantee 7 < √50 < 8?",
    choices: [
      "Because √ takes each number to its side length, and bigger areas have bigger sides - the order survives the square root",
      "Because 49, 50, 64 and 7, 8 are all close together",
    ],
    answer: "Because √ takes each number to its side length, and bigger areas have bigger sides - the order survives the square root",
  },
  paired: "Approximate √90 to the nearest whole number. -> 9 (81 < 90 < 100 traps it between 9 and 10; 90 is 9 above 81 and 10 below 100, and refining gives √90 ≈ 9.49 - nearer 9).",
  faded:
    "\"√20: 16 < 20 < 25, so ___ < √20 < ___.\" -> 4; 5",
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
  },
  {
    n: 4, type: "short",
    question: "Approximate √7 to the nearest tenth. Show the two squared tests you used.",
    answer: "≈ 2.6", accept: ["About 2.6 (2.6^2 = 6.76, under by 0.24; 2.7^2 = 7.29, over by 0.29 - the under-shoot is smaller, so 2.6 wins)", "2.6"],
    hints: [
      "Bracket between whole numbers first, then zoom into that one-wide segment.",
      "The magnified segment from 4 to 9 (areas) has tenths of side: square the two tenths that straddle 7.",
      "6.76 and 7.29 are the straddling squares; 7 is nearer 6.76, so the nearer tenth is the one that produced 6.76.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A square patio has area 45 m2. To the nearest tenth of a metre, how long is each side?",
    answer: "≈ 6.7 m", accept: ["About 6.7 m", "6.7 m"],
    hints: [
      "The side length is a square root - of what, and between which whole numbers?",
      "Square-area model: you need the side whose square is 45; test the tenths in the 6-to-7 row of the zoomed line.",
      "6.7^2 = 44.89 nearly hits 45 (short by 0.11), while 6.8^2 overshoots by 1.24 - the side is 6.7 m to the nearest tenth.",
    ],
  },
  {
    n: 6, type: "short",
    question: "On a number line marked in tenths from 9 to 10, √95 falls between which two consecutive tenths?",
    answer: "Between 9.7 and 9.8", accept: ["9.7 and 9.8"],
    hints: [
      "Convert the question: which two tenths, squared, straddle 95?",
      "March the tenths' squares upward from 9.5^2 = 90.25: 9.6^2 = 92.16, 9.7^2 = 94.09, 9.8^2 = 96.04 - watch where 95 gets passed.",
      "95 falls between the squares 94.09 and 96.04, and those belong to the tenths 9.7 and 9.8.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya writes: \"√50 = √25 + √25 = 5 + 5 = 10.\" Find her error, and give the correct approximation of √50 to the nearest tenth.",
    answer: "√50 ≈ 7.1", accept: ["Square roots do not split over addition: √(25 + 25) is not √25 + √25. Her answer fails its own check - 10^2 = 100, not 50. Correct: 49 < 50 < 64, and refining (7.0^2 = 49, 7.1^2 = 50.41) gives √50 ≈ 7.1."],
    hints: [
      "Test her answer the way this unit tests everything: square it. Does 10^2 give back 50?",
      "On the square-area model, one square of area 50 is not two squares of area 25 side by side - areas add, but sides don't add the same way.",
      "10^2 = 100 exposes the error; the bracket 49 < 50 < 64 and the tenth-tests 49.00 vs 50.41 corner the true value near 7.1.",
    ],
    wrongFeedback:
      "Roots don't split sums. Your own test convicts it: 10^2 = 100, not 50. Bracket instead - 49 < 50 < 64 - and refine from there.",
  },
  {
    n: 9, type: "short",
    question: "A square has area 27 cm2. Approximate its side length to the nearest tenth, then its perimeter to the nearest tenth.",
    answer: "Side ≈ 5.2 cm; perimeter ≈ 20.8 cm", accept: ["5.2 cm; 20.8 cm"],
    hints: [
      "The exact side is √27. Which tenths' squares straddle 27?",
      "Square-area model: the side is trapped in the 5-to-6 row; its perimeter is that trapped side counted four times - approximate the side first, then multiply.",
      "27.04 overshoots 27 by just 0.04 while 26.01 falls short by 0.99, so the side is the tenth whose square is 27.04; four of them give 20.8 cm.",
    ],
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
  },
];
