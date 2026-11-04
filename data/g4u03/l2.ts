// Lesson G4U03 L2 - transcribed from curriculum/content/G4U03-factors-primes.md
import type { PracticeItem } from "../u04";

export const G4U03L2_GOAL =
  "I can write the first five multiples of a number within 100 by skip-counting (1 x n, 2 x n, 3 x n, 4 x n, 5 x n), and I know the two-way link: a number is a multiple of each of its factors.";

export const G4U03L2_VOCAB = [
  { term: "Multiple", def: "the answer you land on when you count by a number: 4, 8, 12, 16... are multiples of 4." },
  { term: "Skip-counting", def: "counting by the same jump each time: 4, 8, 12, 16 is skip-counting by 4s." },
  { term: "Product", def: "the result of a multiplication. In 3 x 4 = 12, the product is 12 - and 12 is the third multiple of 4." },
];

export const G4U03L2_TEACHING = {
  workedExample:
    "Find the first five multiples of 4. Skip-count by 4s and write the multiplication beside each landing: 1 x 4 = 4 (first multiple), 2 x 4 = 8 (second), 3 x 4 = 12 (third), 4 x 4 = 16 (fourth), 5 x 4 = 20 (fifth). The first five multiples of 4 are 4, 8, 12, 16, 20. Say it plainly: the multiples of a number are just its times table read in order. The first multiple is the number itself (1 x n) - multiples start AT the number, not after it.",
  selfExplanation: {
    prompt: "The third multiple of 4 is 12 because...",
    choices: [
      "3 x 4 = 12 - the position tells you which multiplication",
      "12 is an even number",
    ],
    answer: "3 x 4 = 12 - the position tells you which multiplication",
  },
  paired: "First five multiples of 6. -> 6, 12, 18, 24, 30 (1 x 6 through 5 x 6).",
  faded:
    "\"Multiples of 7: 7, ___, 21, ___, 35. The missing landings are the 2nd and 4th multiples.\" -> 14 (2 x 7), 28 (4 x 7)",
};

export const G4U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the first five multiples of 3, in order.",
    answer: "3, 6, 9, 12, 15",
    hints: [
      "What is 1 x 3? That is where the list starts.",
      "Hop along the number line by 3s, five hops.",
      "Landings: 3, then +3 = 6, then 9, then 12, then one more +3.",
    ],
    wrongFeedback:
      "Start AT 3 (1 x 3). If you wrote 6 first, you skipped the first multiple - every list starts with the number itself.",
  },
  {
    n: 2, type: "short",
    question: "Write the first five multiples of 8, in order.",
    answer: "8, 16, 24, 32, 40",
    hints: [
      "Count by 8s out loud. Where do you land first?",
      "Write each landing with its multiplication: 1 x 8, 2 x 8, ...",
      "2 x 8 = 16 and 3 x 8 = 24; keep doubling-checking until you have five landings ending at 5 x 8 = 40.",
    ],
    wrongFeedback:
      "Count by 8s and check each landing with its multiplication: 2 x 8 = 16, 3 x 8 = 24.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the FOURTH multiple of 5?",
    choices: ["15", "20", "25", "40"], answer: "20",
    hints: [
      "\"Fourth\" is a position. Which multiplication gives the fourth landing?",
      "Landings: 5 (1st), 10 (2nd), 15 (3rd)...",
      "4 x 5 is the fourth landing - compute it and match the choice.",
    ],
    wrongFeedback:
      "Count positions, not just values: 1st = 5, 2nd = 10, 3rd = 15, 4th = 20. 15 is the third.",
  },
  {
    n: 4, type: "short",
    question: "What is the fifth multiple of 7?",
    answer: "35",
    hints: [
      "Fifth multiple = 5 x the number. What is 5 x 7?",
      "Count by 7s five times, tapping a finger per landing.",
      "Landings: 7, 14, 21, 28, and the fifth is 5 x 7.",
    ],
    wrongFeedback:
      "The fifth multiple means 5 x 7. Count: 7, 14, 21, 28, 35.",
  },
  {
    n: 5, type: "short",
    question: "Beads are packed in bags of 9. Mia buys one bag at a time. How many beads does she have after buying 4 bags?",
    answer: "36 beads", accept: ["36"],
    hints: [
      "Each bag adds 9. Is the total after 4 bags the 4th landing of counting by 9s?",
      "Landings: 9 (1 bag), 18 (2 bags), 27 (3 bags)...",
      "One more landing: 27 + 9. That total is 4 x 9.",
    ],
    wrongFeedback:
      "The total after 4 bags is the fourth multiple of 9: 9, 18, 27, 36.",
  },
  {
    n: 6, type: "short",
    question: "Is 42 a multiple of 6? Answer yes or no, and write the multiplication that proves it.",
    answer: "Yes", accept: ["Yes - 6 x 7 = 42"],
    hints: [
      "Multiples of 6 near 42: what are 6 x 6 and 6 x 7?",
      "If 42 equals one of those products, it is a landing.",
      "6 x 7 lands exactly on 42 - write that multiplication as your proof.",
    ],
    wrongFeedback:
      "Try the multiplications near 42: 6 x 6 = 36, 6 x 7 = 42. If one lands exactly, the answer is yes.",
  },
  {
    n: 7, type: "mc",
    question: "Which number is a multiple of 4?",
    choices: ["18", "22", "28", "34"], answer: "28",
    hints: [
      "A multiple of 4 must appear in the 4 times table. Which choices are odd? (Odd numbers are never multiples of 4.)",
      "Even choices left: 22 and 28. 4 x 5 = 20, 4 x 6 = 24 - where does that leave 22?",
      "4 x 7 = 28 exactly; 22 falls between 20 and 24.",
    ],
    wrongFeedback:
      "Every multiple of 4 is in the 4 times table. 4 x 7 = 28. The others sit between landings (4 x 4 = 16, 4 x 5 = 20; 4 x 8 = 32, 4 x 9 = 36).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jonah writes the first five multiples of 6 as: 6, 12, 18, 25, 30. Find Jonah's mistake and write the correct list.",
    answer: "6, 12, 18, 24, 30", accept: ["25 is not a multiple of 6 - Jonah's jump from 18 was +7 instead of +6. Correct list: 6, 12, 18, 24, 30 (the fourth multiple is 6 x 4 = 24)"],
    hints: [
      "Multiples of 6 grow by the same jump every time. Measure Jonah's jumps.",
      "Jumps: +6, +6, +7, +5. One jump breaks the pattern.",
      "The fourth landing should be 18 + 6 = 24 = 6 x 4. Rewrite the list with equal jumps.",
    ],
    wrongFeedback:
      "Check every jump: multiples of 6 always grow by exactly 6. One of Jonah's jumps is bigger. 6 x 4 tells you the true fourth landing.",
  },
  {
    n: 9, type: "short",
    question: "Muffins are sold in boxes of 6. Sara buys some boxes and ends up with exactly 30 muffins. How many boxes did she buy?",
    answer: "5 boxes", accept: ["5"],
    hints: [
      "Boxes of 6 making 30 - which landing is 30 when counting by 6s?",
      "Count landings on your fingers: 6 (1), 12 (2), 18 (3), 24 (4), 30 (5).",
      "30 is the fifth landing, so the count of boxes is 5 - check with 5 x 6.",
    ],
    wrongFeedback:
      "30 is a landing when counting by 6s. Count the landings: 6, 12, 18, 24, 30 - which position is 30? That position is the number of boxes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the first five multiples of 12, in order.",
    answer: "12, 24, 36, 48, 60",
    hints: [
      "Which facts do you need? 1 x 12 up to 5 x 12.",
      "2 x 12 = 24, 3 x 12 = 36. Keep the +12 rhythm.",
      "Landings: 12, 24, 36, 48, and 5 x 12 = 60.",
    ],
    wrongFeedback:
      "Use the 12 times table in order: 1 x 12, 2 x 12, 3 x 12, 4 x 12, 5 x 12. Watch 4 x 12 = 48, not 44.",
  },
];
