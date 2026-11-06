// Lesson G4U04 L1 - transcribed from curriculum/content/G4U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U04L1_GOAL =
  "I can recall multiplication and division facts with factors up to 12, flip a multiplication fact into its related division facts, and use the patterns when I multiply or divide by 10, 100 and 1000.";

export const G4U04L1_VOCAB = [
  { term: "Product", def: "the result of a multiplication. In 7 x 8 = 56, the product is 56." },
  { term: "Quotient", def: "the result of a division. In 56 / 7 = 8, the quotient is 8." },
  { term: "Fact family", def: "the multiplications and divisions that share the same three numbers: 7 x 8 = 56, 8 x 7 = 56, 56 / 7 = 8, 56 / 8 = 7." },
  { term: "Pattern", def: "a change that happens the same way every time. x 10, x 100 and x 1000 move every digit 1, 2 and 3 places to the left." },
];

export const G4U04L1_TEACHING = {
  workedExample:
    "Start with one fact: 7 x 8 = 56. The same three numbers give a whole family: 8 x 7 = 56 (turnaround), 56 / 7 = 8 and 56 / 8 = 7. Learn ONE fact well and you own FOUR. Division is not a new mountain - it is multiplication read backwards: \"56 / 7 = ?\" is just asking \"7 x ? = 56.\" The facts to know cold now run to 12 x 12: the new ones past Grade 3 are the 11s and 12s and the harder 6s, 7s, 8s and 9s (7 x 8 = 56, 8 x 9 = 72, 9 x 9 = 81, 12 x 7 = 84, 12 x 9 = 108, 12 x 12 = 144).",
  selfExplanation: {
    prompt: "Knowing 9 x 6 = 54 tells me 54 / 9 = 6 because...",
    choices: [
      "Division undoes multiplication - the family shares the same three numbers",
      "54 is an even number",
    ],
    answer: "Division undoes multiplication - the family shares the same three numbers",
  },
  paired: "Write the two divisions in the family of 9 x 6 = 54. -> 54 / 9 = 6 and 54 / 6 = 9.",
  faded:
    "\"Family of 12 x 4 = 48: 48 / 12 = ___ and 48 / 4 = ___.\" -> 4; 12",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 7, cols: 8,
      caption: "7 rows of 8 is 56. Turn the array and it is 8 rows of 7 — one fact, four family facts: 7 x 8 = 56, 8 x 7 = 56, 56 / 7 = 8, 56 / 8 = 7.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rows: 9, cols: 6,
      caption: "9 rows of 6 is 54. The same array answers the family's two divisions: 54 / 9 = 6 and 54 / 6 = 9.",
    } satisfies VisualSpec,
  },
};

export const G4U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "9 x 7 = ___",
    answer: "63",
    hints: [
      "Split 9 x 7 into two easier facts: 9 x 5 + 9 x 2.",
      "9 x 5 = 45 and 9 x 2 = 18.",
      "Add the parts: 45 + 18.",
    ],
    wrongFeedback:
      "Split it: 9 x 7 = 9 x 5 + 9 x 2 = 45 + 18 = 63. Or anchor to 10: 10 x 7 = 70, minus one group of 7 is 70 - 7 = 63.",
  },
  {
    n: 2, type: "short",
    question: "63 / 9 = ___",
    answer: "7",
    hints: [
      "Flip it into multiplication: 9 x ___ = 63.",
      "Count by 9s: 9, 18, 27, 36, 45, 54, 63 - count the landings.",
      "The landing count is the quotient: 63 is the 7th landing of the 9s.",
    ],
    wrongFeedback:
      "Flip it: 9 x ___ = 63. Division questions are multiplication questions wearing a disguise.",
  },
  {
    n: 3, type: "mc",
    question: "12 x 5 =",
    choices: ["50", "60", "55", "70"], answer: "60",
    hints: [
      "Break 12 into 10 + 2 and multiply each part by 5.",
      "10 x 5 = 50 and 2 x 5 = 10 - combine.",
      "50 + 10 gives the product; 50 is only the first part.",
    ],
    wrongFeedback:
      "12 x 5 = 10 x 5 + 2 x 5 = 50 + 10. The choice 50 forgets the 2 x 5 part.",
  },
  {
    n: 4, type: "short",
    question: "Fill in the missing factor: 9 x ___ = 108",
    answer: "12",
    hints: [
      "The missing factor is 108 / 9.",
      "9 x 10 = 90. How much more is needed to reach 108? 18 - and 9 x 2 = 18.",
      "So the factor is 10 + 2 - a number from the new facts to 12.",
    ],
    wrongFeedback:
      "108 / 9 gives the missing factor. Check: 9 x 12 = 108 (9 x 10 = 90, 9 x 2 = 18).",
  },
  {
    n: 5, type: "short",
    question: "There are 11 rows of chairs with 6 chairs in each row. How many chairs are there in total?",
    answer: "66 chairs", accept: ["66"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 11, cols: 6,
      caption: "11 rows of 6 chairs. The total is the product — count it by multiplying, not by ones: ?",
    },
    hints: [
      "Equal rows - multiply or add 6 eleven times? Multiplication is the shortcut.",
      "11 x 6 = (10 x 6) + (1 x 6).",
      "60 + 6 - the total is in the sixties.",
    ],
    wrongFeedback:
      "Equal rows mean multiply: 11 x 6. Break it: 10 x 6 + 1 x 6.",
  },
  {
    n: 6, type: "short",
    question: "24 x 10 = ___ and 24 x 100 = ___",
    answer: "240; 2,400", accept: ["240 and 2,400", "240; 2400"],
    hints: [
      "How many places does x 10 slide? How many does x 100 slide?",
      "Slide 24 once: 240. Slide 24 twice: the digits 2 and 4 land in the thousands and hundreds places.",
      "The second answer has one more zero than the first: 2, then 4, then two zeros.",
    ],
    wrongFeedback:
      "Count the slides, not just the zeros: x 10 slides once, x 100 slides twice. If both your answers have the same number of zeros, one is wrong.",
  },
  {
    n: 7, type: "short",
    question: "4,800 / 100 = ___",
    answer: "48",
    hints: [
      "/ 100 slides digits how many places, and which way?",
      "4,800: slide right twice - the 8 leaves the hundreds place for the ones place.",
      "What remains is a two-digit number: 48 x 100 = 4,800 checks it.",
    ],
    wrongFeedback:
      "Division by 100 slides digits 2 places right: the 4 and 8 of 4,800 land as plain 48. Check by sliding back: 48 x 100 = 4,800.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo computes 35 x 100 and gets 350. Find Leo's mistake and give the correct product.",
    answer: "3,500", accept: ["Leo used the x 10 pattern (one slide, one zero). x 100 slides the digits TWO places, so the correct product is 3,500", "3500"],
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["35", "350"],
      caption: "Leo's 350 is 35 slid ONE place — that is the x 10 landing. x 100 slides the digits two places, so 35 must slide once more: ?",
    },
    hints: [
      "What does x 100 do to digits - how many places?",
      "Leo's 350 is what you get from 35 x 10. He slid once instead of twice.",
      "Slide 35 twice: the 3 lands in the thousands place. Write the number with two zeros holding places.",
    ],
    wrongFeedback:
      "Count Leo's zeros: he added one. The number of zeros matches the number of places in 100 - 100 has two zeros, so two slides.",
  },
  {
    n: 9, type: "short",
    question: "A factory packs 100 crayons in each box. How many crayons are there in 26 boxes?",
    answer: "2,600 crayons", accept: ["2,600", "2600"],
    hints: [
      "26 boxes of 100 - which slide pattern applies?",
      "26 x 100: digits of 26 slide two places left.",
      "The answer is in the thousands: 2 in the thousands place, 6 in the hundreds, then two zeros.",
    ],
    wrongFeedback:
      "26 x 100: slide the digits of 26 two places. If you got 260, you slid once - that is x 10.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "6 x 1000 = ___ and 9,000 / 1000 = ___",
    answer: "6,000; 9", accept: ["6,000 and 9", "6000; 9"],
    hints: [
      "1000 means three places. Slide 6 three places; then slide 9,000 back three places.",
      "6 becomes 6 followed by three zeros. 9,000 loses all three zeros.",
      "Check the pair: your second answer x 1000 should give 9,000 exactly.",
    ],
    wrongFeedback:
      "Both halves must be right. x 1000 slides 3 places; / 1000 slides 3 places back. The pair should undo each other: 9 x 1000 = 9,000.",
  },
];
