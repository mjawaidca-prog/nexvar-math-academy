// Lesson C10U04 L4 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";

export const C10U04L4_GOAL =
  "I can tell whether a number is rational or irrational, approximate an irrational number to the nearest whole number and nearest tenth, and place it on a number line with reasons — using neighbouring perfect squares as benchmarks.";

export const C10U04L4_VOCAB = [
  { term: "Rational number", def: "a number that can be written as a ratio of two integers, a/b with b ≠ 0. Its decimal either terminates or repeats: 0.75, −3, 0.333…" },
  { term: "Irrational number", def: "a real number that is NOT rational: its decimal never terminates and never repeats. √2, π, 0.1010010001…" },
  { term: "Radical", def: "an expression with the root symbol √: the symbol is the radical sign, the number under it is the radicand. √50 is a radical with radicand 50." },
  { term: "Index", def: "the small number in the notch of the radical that names the root: ∛ has index 3 (cube root), √ has index 2 (usually unwritten — a square root)." },
];

export const C10U04L4_TEACHING = {
  workedExample:
    "Sort into rational and irrational: √9, √10, 0.333…, 1.1010010001…, −√25, 4/11. Step 1: Evaluate every radical you can: √9 = 3 (an integer -> rational). −√25 = −5 (rational). 4/11 is a ratio of integers (rational), and 0.333… repeats (rational). Step 2: √10: 10 is not a perfect square, so √10 cannot be a whole number — and in fact its decimal (3.162277…) never terminates and never repeats -> irrational. Step 3: 1.1010010001… has a pattern (one more zero each time) but no block ever repeats, and it never ends -> irrational. A pattern is not the same as a repeating block. Say it plainly: rational ⟺ terminates or repeats ⟺ writable as a ratio of integers. A square root is irrational exactly when the radicand is not a perfect square.",
  selfExplanation: {
    prompt: "Why is 1.1010010001… irrational even though it clearly has a pattern?",
    choices: [
      "Because its decimal never terminates and no block of digits repeats forever — a rational decimal must terminate or settle into a repeating block",
      "Because it is bigger than 1",
      "Because a decimal with many digits must eventually repeat",
    ],
    answer: "Because its decimal never terminates and no block of digits repeats forever — a rational decimal must terminate or settle into a repeating block",
  },
  paired: "Which of these are irrational: √16, √17, 0.7̄ (0.777…), −√8? -> √17 and −√8 (16 is a perfect square so √16 = 4, rational; 0.777… repeats, rational; 17 is not a perfect square, and 8 is not either, so both roots are irrational).",
  faded:
    "\"√17 is irrational because 17 is not a ___ ___, so the decimal of √17 never ___ and never ___.\" -> perfect square; terminates; repeats",
};

export const C10U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Which of these numbers are irrational? −7, √8, 0.25, 5/3, √36, 0.121221222…",
    answer: "√8 and 0.121221222… only", accept: ["√8 and 0.121221222… only (−7 is an integer; √36 = 6; 0.25 terminates; 5/3 is a ratio of integers — its decimal repeats)", "sqrt(8) and 0.121221222…"],
    wrongFeedback: "Evaluate first: √36 = 6 is rational, and −7, 0.25 and 5/3 are integers, terminating or ratios. Two survive: √8 (8 is not a perfect square) and 0.121221222…, whose growing block of 2s never settles into a repeating block.",
    hints: [
      "First, evaluate every radical whose radicand is a perfect square.",
      "Sort the decimals: which terminate or repeat?",
      "Two numbers survive both tests: one radical whose radicand is not a perfect square, and one decimal whose digit pattern grows without ever repeating a block.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Approximate √20 to the nearest whole number and to the nearest tenth.",
    answer: "≈ 4 (whole), ≈ 4.5 (tenth)", accept: ["≈ 4 (whole), ≈ 4.5 (tenth) (16 < 20 < 25; 4.4² = 19.36, 4.5² = 20.25; 20 is 0.64 above 19.36 but only 0.25 below 20.25)", "sqrt(20) approx 4, approx 4.5", "4 and 4.5"],
    visual: {
      kind: "numberLine",
      min: 4,
      max: 5,
      step: 0.1,
      points: [
        { value: 4, label: "4 (4² = 16)" },
        { value: 4.47, label: "√20" },
        { value: 5, label: "5 (5² = 25)" },
      ],
      caption:
        "√20 trapped in the 4-to-5 segment, magnified into tenths. Square the two tenths that straddle it — 4.4² and 4.5² — and see which square 20 sits nearer.",
    },
    wrongFeedback: "Bracket: 16 < 20 < 25. For tenths, 4.4² = 19.36 (distance 0.64) and 4.5² = 20.25 (distance 0.25) — 20 hugs the 4.5 square, so √20 ≈ 4.5, and ≈ 4 to the nearest whole number.",
    hints: [
      "Which perfect squares bracket 20?",
      "That gives the whole number at once (20 is closer to 16 than to 25). For tenths, square 4.4 and 4.5.",
      "Compare distances: |20 − 19.36| versus |20.25 − 20|. The smaller distance wins.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number is irrational?",
    choices: ["3.14159", "√121", "∛(−8)", "√7"], answer: "√7",
    wrongFeedback: "Evaluate the rivals: √121 = 11 and ∛(−8) = −2 are rational, and 3.14159 terminates. 7 is not a perfect square, so √7 never terminates or repeats — it is the irrational one.",
    hints: [
      "Evaluate the radicals in B and C: are their radicands perfect powers?",
      "A is a terminating decimal — a rounded approximation of π, not π itself.",
      "√121 = 11 and ∛(−8) = −2 are rational, A is rational, and 7 is not a perfect square — one option is left.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Between which two consecutive integers does √75 lie?",
    answer: "8 and 9", accept: ["8 and 9 (8² = 64 < 75 < 81 = 9²)", "Between 8 and 9"],
    wrongFeedback: "Trap 75 between consecutive squares: 8² = 64 < 75 < 81 = 9². The root inherits the trap: √75 lies between 8 and 9. (75 is not a square, so there is no exact whole-number answer.)",
    hints: [
      "You need the perfect squares just below and just above 75.",
      "Run the squares: 8² = 64, 9² = 81. Where does 75 fall?",
      "64 < 75 < 81, so the root is trapped between the roots of those squares.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A square tile has area 50 cm², so its side length is exactly √50 cm. Between which two whole-centimetre lengths does the side lie, and is the exact side length rational or irrational?",
    answer: "Between 7 cm and 8 cm; irrational", accept: ["Between 7 cm and 8 cm; irrational (49 < 50 < 64, and 50 is not a perfect square, so √50 cannot be written as a ratio of integers)", "7 and 8; irrational"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "50 cm²",
        },
      ],
      caption:
        "The tile: a square of area 50 cm², so each side is the number whose square is 50. Bracket that number between whole centimetres, then classify it.",
    },
    wrongFeedback: "49 < 50 < 64 brackets the side between 7 cm and 8 cm. And because 50 is not a perfect square, √50 cannot be written as a ratio of integers — the exact side is irrational, not a tidy decimal in disguise.",
    hints: [
      "The side is √50 — bracket it with perfect squares like Q4.",
      "7² = 49 and 8² = 64 do the bracketing.",
      "For the classification: a square root is rational only if the radicand is a perfect square. Is 50?",
    ],
  },
  {
    n: 6, type: "short",
    question: "Place −√5 on a number line: between which two integers does it lie, and which is it closer to?",
    answer: "Between −3 and −2, closer to −2", accept: ["Between −3 and −2, closer to −2 (√5 ≈ 2.24, so −√5 ≈ −2.24)", "Between -3 and -2, closer to -2"],
    wrongFeedback: "Locate √5 first: 2.2² = 4.84 and 2.3² = 5.29 put √5 ≈ 2.24, so −√5 ≈ −2.24. On the negative side that sits between −3 and −2, closer to −2 — the mirror flips the order, not the distances.",
    hints: [
      "Locate √5 first, then flip the sign.",
      "4 < 5 < 9, so 2 < √5 < 3; tenths: 2.2² = 4.84 and 2.3² = 5.29 — which is 5 closer to?",
      "√5 ≈ 2.2 (distance 0.16 beats 0.29), so −√5 ≈ −2.2: it sits between −3 and −2, nearer the −2 end.",
    ],
  },
  {
    n: 7, type: "short",
    question: "In ∛40: what is the index, what is the radicand, and what question is the radical asking?",
    answer: "Index 3; radicand 40; it asks \"what number, cubed, gives 40?\"", accept: ["Index 3; radicand 40; it asks \"what number, cubed, gives 40?\" (And that number is irrational, since 40 is not a perfect cube: it lies between ∛27 = 3 and ∛64 = 4.)", "3; 40; what number cubed gives 40"],
    wrongFeedback: "Name the parts from the symbol ∛40: the small 3 in the notch is the index, the 40 under the bar is the radicand, and the radical asks what number, cubed, gives 40.",
    hints: [
      "The index is the small number in the notch of the symbol.",
      "The radicand is the number under the bar.",
      "Read it as a question about cubing: find the number whose cube is the radicand.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Aisha says: \"√2 = 1.414. My calculator shows 1.414213562, so √2 is rational — its decimal terminates.\" Find Aisha's mistake and give the correct classification of √2.",
    answer: "√2 is irrational", accept: ["Aisha has mistaken a rounded display for the exact value. A calculator shows only the digits that fit and rounds the rest; √2's decimal actually never terminates and never repeats, so √2 is irrational. 1.414 is only an approximation — and you can prove it is not exact: 1.414² = 1.999396 ≠ 2."],
    wrongFeedback: "A calculator display is rounded, not exact - it shows the digits that fit. √2's decimal never terminates and never repeats, so √2 is irrational. Proof the display is not exact: 1.414² = 1.999396, not 2.",
    hints: [
      "Check Aisha's claimed value the way L3 taught: square 1.414. Do you get exactly 2?",
      "A display has room for about ten digits — what happens to the digits after that?",
      "A rational decimal must terminate or repeat. √2 does neither (2 is not a perfect square); the calculator's last digit is rounded, so the \"termination\" is an artifact of the screen.",
    ],
  },
  {
    n: 9, type: "mc",
    question: "Which statement is TRUE?",
    choices: ["Every radical is irrational", "√(16/9) is irrational", "√12 is between 3 and 4", "0.999… is irrational"], answer: "√12 is between 3 and 4",
    wrongFeedback: "Kill the rivals: √9 = 3 shows not every radical is irrational; √(16/9) = 4/3 is a ratio of integers; 0.999… equals 1, a repeating decimal. Bracketing 12 (9 < 12 < 16) leaves the true statement: √12 is between 3 and 4.",
    hints: [
      "Test A with a radical you can evaluate: what is √9?",
      "Evaluate B: √(16/9) = 4/3 — a ratio of integers. And D: 0.999… equals 1 exactly, a repeating decimal.",
      "Only one option survives — verify it by bracketing 12 between consecutive perfect squares.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Approximate √99 to the nearest tenth.",
    answer: "√99 ≈ 9.9", accept: ["sqrt(99) approx 9.9", "√99 ≈ 9.9 (99 lies between 81 and 100, so 9 < √99 < 10. Tenths: 9.9² = 98.01 and 10.0² = 100; 99 is 0.99 above 98.01 and 1.00 below 100 — closer to 98.01, so the nearest tenth is 9.9)"],
    visual: {
      kind: "numberLine",
      min: 9,
      max: 10,
      step: 0.1,
      points: [
        { value: 9, label: "9 (81)" },
        { value: 9.95, label: "√99" },
        { value: 10, label: "10 (100)" },
      ],
      caption:
        "√99 trapped in the 9-to-10 segment, magnified into tenths. Square the two tenths that straddle it and compare each square's distance to 99 — the smaller distance names the nearest tenth, and the squares are the justification.",
    },
    wrongFeedback: "Bracket with squares: 9.9² = 98.01 and 10.0² = 100. 99 sits 0.99 above 98.01 and 1.00 below 100 - closer to 98.01, so √99 ≈ 9.9.",
    hints: [
      "Bracket 99 between consecutive perfect squares first.",
      "The root is near the top of its bracket, so test the top two tenths: square 9.9 and 10.0.",
      "Compare the two distances from 99 — the smaller distance names the nearest tenth.",
    ],
  },
];
