// Lesson G3U04 L6 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";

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
      "Someone was not paying attention",
    ],
    answer: "Fair shares must stay equal - 2 cookies cannot make a round of 5 equal shares, so they stay as the remainder",
  },
  paired: "23 / 4: 4 x 5 = 20, leftover 3 -> 5 r 3 (check: 4 x 5 + 3 = 23, and 3 < 4)",
  faded:
    "\"29 / 7: 7 x 4 = 28, leftover ___ -> 29 / 7 = 4 r ___\" -> 1; 1",
};

export const G3U04L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "17 cookies are shared equally among 5 children. How many cookies does each child get, and how many are left over?",
    answer: "3 r 2", accept: ["3 each, remainder 2", "3 each, 2 left over", "3, remainder 2"],
    hints: [
      "Deal in rounds of 5. How many full rounds fit in 17?",
      "5 x 3 = 15 dealt. Count what remains on the table.",
      "Name both parts: the share (quotient) and the left over (remainder). Check: 5 x 3 + 2 = 17.",
    ],
  },
  {
    n: 2, type: "short",
    question: "23 / 4 = ___",
    answer: "5 r 3",
    hints: [
      "Find the biggest multiple of 4 that fits in 23.",
      "4 x 5 = 20. The gap between 20 and 23 is the remainder.",
      "Write quotient and remainder, then check: 4 x 5 + 3 = 23, and 3 < 4.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "29 / 7 = ___",
    answer: "4 r 1",
    hints: [
      "Biggest multiple of 7 inside 29?",
      "7 x 4 = 28. The gap to 29 is the remainder.",
      "Check: 7 x 4 + 1 = 29, and 1 < 7.",
    ],
  },
  {
    n: 5, type: "short",
    question: "14 apples are shared equally among 4 friends. How many apples does each friend get, and how many apples are left over?",
    answer: "3 r 2", accept: ["3 each, 2 left over", "3 each, remainder 2"],
    hints: [
      "Deal in rounds of 4. When must the dealing stop?",
      "4 x 3 = 12 shared. Count the apples still on the table.",
      "Report both numbers with their meanings.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A ribbon is 25 cm long. Pieces of 6 cm are cut from it. How many whole pieces can be cut, and how much ribbon is left over?",
    answer: "4 r 1", accept: ["4 whole pieces, 1 cm left over", "4 pieces, 1 cm left"],
    hints: [
      "Only whole pieces count. Find how many full 6s fit in 25.",
      "6 x 4 = 24 used. The rest is the leftover length.",
      "Answer in the story's words: pieces AND leftover, each with its unit.",
    ],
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find 47 / 9. Then check your answer using multiplication and the remainder.",
    answer: "5 r 2", accept: ["5 r 2 - check: 9 x 5 + 2 = 47, and the remainder 2 is smaller than the divisor 9"],
    hints: [
      "Biggest multiple of 9 inside 47?",
      "9 x 5 = 45. The gap is the remainder - confirm it is smaller than 9.",
      "Write quotient and remainder, then run the full check out loud.",
    ],
  },
];
