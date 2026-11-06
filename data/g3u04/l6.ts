// Lesson G3U04 L6 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U04L6_GOAL =
  "I can divide when the total does not split evenly. I name the remainder, and I know it must be smaller than the divisor. I can say what the remainder means in a story.";

export const G3U04L6_VOCAB = [
  { term: "Remainder", def: "the quantity left over after dividing, when one more equal group or share cannot be made. Written \"r\": 17 / 5 = 3 r 2." },
  { term: "Left over", def: "the plain-language meaning of remainder: what remains after fair sharing or full grouping, too small to make another." },
  { term: "Quotient", def: "the main answer of a division: the share size or the number of full groups. (Pre-taught in L4; the remainder now stands beside it.)" },
  { term: "Share", def: "one equal part in a sharing division. A remainder means the sharing stops before everyone can get one more." },
];

export const G3U04L6_TEACHING = {
  workedExample:
    "17 cookies are shared equally among 5 children. How many cookies does each child get? Step 1 (divide): deal in rounds: 5, 10, 15 cookies dealt after 3 rounds. Each child holds 3. Step 2 (what is left): 17 - 15 = 2 cookies remain - too few for another round. Step 3 (write it): 17 / 5 = 3 r 2. Each child gets 3 cookies; 2 are left over. Step 4 (the rule): a remainder must be smaller than the divisor. Here 2 < 5. If the leftover were 5 or more, another full round would fit - the division would not be finished. Step 5 (check): divisor x quotient + remainder = total: 5 x 3 + 2 = 17.",
  selfExplanation: {
    prompt: "The dealing stops with cookies still on the table because...",
    choices: [
      "Fair shares must stay equal - 2 cookies cannot make a round of 5 equal shares, so they stay as the remainder",
      "The dealing stops because 3 cookies each is the biggest answer allowed in Grade 3",
    ],
    answer: "Fair shares must stay equal - 2 cookies cannot make a round of 5 equal shares, so they stay as the remainder",
  },
  paired: "23 / 4: 4 x 5 = 20, leftover 3 -> 5 r 3 (check: 4 x 5 + 3 = 23, and 3 < 4)",
  faded:
    "\"29 / 7: 7 x 4 = 28, leftover ___ -> 29 / 7 = 4 r ___\" -> 1; 1",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 3, cols: 5, leftover: 2, caption: "3 full rounds of 5 deal out 15 cookies. The 2 in the gold box are left over: 17 ÷ 5 = 3 r 2 — and 2 < 5, so no more rounds fit." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 5, cols: 4, leftover: 3, caption: "23 ÷ 4 = 5 r 3. Check: 4 × 5 + 3 = 23." } satisfies VisualSpec,
  },
};

export const G3U04L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "19 cookies are shared equally among 4 children. How many cookies does each child get, and how many are left over?",
    answer: "4 r 3", accept: ["4 each, remainder 3", "4 each, 3 left over", "4, remainder 3"],
    hints: [
      "Deal in rounds of 4. How many full rounds fit in 19?",
      "4 x 4 = 16 dealt. Count what remains on the table.",
      "Name both parts: the share (quotient) and the left over (remainder). Check: 4 x 4 + 3 = 19.",
    ],
    wrongFeedback:
      "Deal in full rounds only. Four rounds deal 16 cookies; the 3 left on the table cannot make another round of 4 equal shares, so they are the remainder: 4 each, 3 left over. If 4 or more were left, another round would fit.",
  },
  {
    n: 2, type: "short",
    question: "27 / 5 = ___",
    answer: "5 r 2",
    hints: [
      "Find the biggest multiple of 5 that fits in 27.",
      "5 x 5 = 25. The gap between 25 and 27 is the remainder.",
      "Write quotient and remainder, then check: 5 x 5 + 2 = 27, and 2 < 5.",
    ],
    wrongFeedback:
      "Find the biggest multiple of 5 inside 27: 5 x 5 = 25. The gap, 27 - 25 = 2, is the remainder — and it must be smaller than the divisor 5. Check: 5 x 5 + 2 = 27.",
  },
  {
    n: 3, type: "mc",
    question: "26 / 8 = ___",
    choices: ["3 r 2", "2 r 2", "4 r 2", "3 r 6"], answer: "3 r 2",
    hints: [
      "Test each option with the check: divisor x quotient + remainder must give 26.",
      "Option D's remainder (6) plus 8 x 3 = 30 overshoots; option C gives 34; option B gives 18.",
      "Only one option rebuilds 26 with a remainder smaller than 8.",
    ],
    wrongFeedback:
      "Test each option with the check: divisor x quotient + remainder must rebuild 26, and the remainder must be smaller than 8. '3 r 6' rebuilds 30 and '4 r 2' rebuilds 34 — only '3 r 2' rebuilds 26.",
  },
  {
    n: 4, type: "short",
    question: "34 / 8 = ___",
    answer: "4 r 2",
    hints: [
      "Biggest multiple of 8 inside 34?",
      "8 x 4 = 32. The gap to 34 is the remainder.",
      "Check: 8 x 4 + 2 = 34, and 2 < 8.",
    ],
    wrongFeedback:
      "The biggest multiple of 8 inside 34 is 32, so the quotient is 4 and the gap of 2 is the remainder. Check: 8 x 4 + 2 = 34, and 2 < 8.",
  },
  {
    n: 5, type: "short",
    question: "14 apples are shared equally among 4 friends. How many apples does each friend get, and how many apples are left over?",
    answer: "3 r 2", accept: ["3 each, 2 left over", "3 each, remainder 2"],
    visual: { kind: "array", layout: "grid", rows: 3, cols: 4, leftover: 2, caption: "14 ÷ 4 = 3 r 2: 3 apples each, 2 left over." },
    hints: [
      "Deal in rounds of 4. When must the dealing stop?",
      "4 x 3 = 12 shared. Count the apples still on the table.",
      "Report both numbers with their meanings.",
    ],
    wrongFeedback:
      "Deal rounds of 4: three rounds share 12 apples. The 2 still on the table cannot make another fair round, so each friend gets 3 apples and 2 are left over.",
  },
  {
    n: 6, type: "short",
    question: "A ribbon is 25 cm long. Pieces of 6 cm are cut from it. How many whole pieces can be cut, and how much ribbon is left over?",
    answer: "4 r 1", accept: ["4 whole pieces, 1 cm left over", "4 pieces, 1 cm left"],
    visual: { kind: "array", layout: "grid", rows: 4, cols: 6, leftover: 1, caption: "Four whole 6 cm pieces use 24 cm. The leftover piece is 1 cm." },
    hints: [
      "Only whole pieces count. Find how many full 6s fit in 25.",
      "6 x 4 = 24 used. The rest is the leftover length.",
      "Answer in the story's words: pieces AND leftover, each with its unit.",
    ],
    wrongFeedback:
      "Only whole pieces count. Four pieces use 24 cm; the 1 cm left is too short for another piece, so it stays as leftover. This story keeps the remainder instead of rounding the count up.",
  },
  {
    n: 7, type: "short",
    question: "38 / 5 = ___",
    answer: "7 r 3",
    hints: [
      "Biggest multiple of 5 inside 38?",
      "5 x 7 = 35. Gap to 38?",
      "Check: 5 x 7 + 3 = 38, and 3 < 5.",
    ],
    wrongFeedback:
      "The biggest multiple of 5 inside 38 is 35 — quotient 7 — and the gap of 3 is the remainder. Check: 5 x 7 + 3 = 38, and 3 < 5.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dan writes: \"19 / 6 = 2 r 7.\" Find Dan's mistake and give the correct answer.",
    answer: "3 r 1", accept: ["A remainder can never be as big as the divisor - Dan's leftover 7 still holds a whole group of 6. One more group comes out: 19 / 6 = 3 r 1."],
    hints: [
      "Compare Dan's remainder with his divisor. What rule does that break?",
      "If 7 is left over and groups are 6, how many more groups fit inside the leftover?",
      "Take the extra group out, fix the quotient, and shrink the remainder below 6. Check: 6 x 3 + 1 = 19.",
    ],
    wrongFeedback:
      "The remainder is what is left when no more full groups fit. If your remainder could still make a group, you stopped early - take the group out and count it. Remainder < divisor, always.",
  },
  {
    n: 9, type: "short",
    question: "33 children are going on a trip. Each car can carry 4 children. How many cars are needed to carry all the children?",
    answer: "9 cars", accept: ["9"],
    hints: [
      "Divide first: how many full cars, and how many children are left over?",
      "Can the leftover child be left behind? What does the story demand?",
      "Add one car for the remainder and state the total.",
    ],
    wrongFeedback:
      "Here the story decides what happens to the remainder: 8 full cars carry 32 children, and the 1 child left over still needs a ride. A leftover that cannot be left behind adds one more car: 9 cars.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find 47 / 9 and write it with its remainder.",
    answer: "5 r 2", accept: ["5 r 2 - check: 9 x 5 + 2 = 47, and the remainder 2 is smaller than the divisor 9"],
    visual: { kind: "array", layout: "grid", rows: 5, cols: 9, leftover: 2, caption: "5 full rounds of 9 deal out 45, with 2 left in the gold box: 47 ÷ 9 = 5 r 2. Check: 9 × 5 + 2 = 47, and 2 < 9." },
    hints: [
      "Biggest multiple of 9 inside 47?",
      "9 x 5 = 45. The gap is the remainder - confirm it is smaller than 9.",
      "Write quotient and remainder, then run the full check out loud.",
    ],
    wrongFeedback:
      "The biggest multiple of 9 inside 47 is 45, giving quotient 5 and remainder 2. The check must rebuild the total exactly: 9 x 5 + 2 = 47, with the remainder smaller than the divisor.",
  },
];
