// Lesson USG4U01 L1 - US G4 interpret multiplication as comparison (CCSS 4.OA.A.1)
import type { PracticeItem } from "../u04";
import type { USG4U01LessonData } from "./index";

export const USG4U01L1_GOAL =
  "I can read a multiplication equation as a comparison: 35 = 5 x 7 means 35 is 5 times as many as 7, and I can turn comparison sentences into equations.";

export const USG4U01L1_VOCAB = [
  { term: "Multiplicative comparison", def: "comparing two amounts with multiplication: one amount is so many TIMES as many as the other." },
  { term: "Times as many", def: "the words that name a multiplicative comparison, like '5 times as many as 7'." },
  { term: "Equation", def: "a number sentence with an equals sign, like 35 = 5 x 7." },
  { term: "Factor", def: "a number you multiply. In 5 x 7, the factors are 5 and 7." },
];

export const USG4U01L1_TEACHING: USG4U01LessonData["teaching"] = {
  workedExample:
    "Read the equation 35 = 5 x 7 as a comparison. The product, 35, is the big amount. One factor tells HOW MANY TIMES: 5. The other factor is the amount being copied: 7. So the equation says: 35 is 5 times as many as 7. Check it with groups: 5 groups of 7 make 35 - the amount 7, copied 5 times. Going the other way: the sentence '48 is 6 times as many as 8' becomes the equation 48 = 6 x 8. Always match: big amount = times-number x small amount.",
  selfExplanation: {
    prompt: "In 35 = 5 x 7, what does the 5 tell you?",
    choices: [
      "How many times 7 is copied",
      "That 5 must be added to 7",
      "That the answer is 5 more than 7, because the first factor in any equation always adds on to the second factor",
    ],
    answer: "How many times 7 is copied",
  },
  paired:
    "Read 24 = 4 x 6 as a comparison sentence. -> 24 is 4 times as many as 6",
  faded:
    "\"18 = 3 x ___; in words, 18 is 3 times as many as ___.\" -> 6; 6",
};

export const USG4U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the equation 12 = 3 x 4 mean?",
    choices: [
      "12 is 3 times as many as 4",
      "12 is 3 more than 4",
      "12 is 4 more than 3",
      "12 groups of 3 and 4 added together",
    ],
    answer: "12 is 3 times as many as 4",
    hints: [
      "The product is the big amount. The first factor tells how many times.",
      "3 tells how many times the 4 is copied.",
      "Say it: 12 is ___ times as many as ___.",
    ],
    wrongFeedback:
      "12 = 3 x 4 compares amounts: 12 is 3 times as many as 4 (3 groups of 4). '3 more than' would be addition, 4 + 3 = 7, not 12.",
  },
  {
    n: 2, type: "short",
    question: "Write the equation for this sentence: 28 is 4 times as many as 7.",
    answer: "28 = 4 x 7", accept: ["28=4x7", "4 x 7 = 28", "28 = 7 x 4"],
    hints: [
      "Big amount first, then the times-number times the small amount.",
      "The big amount is 28. The times-number is 4 and the small amount is 7.",
      "Write 28 = (times-number) x (small amount).",
    ],
    wrongFeedback:
      "Match the pattern: big amount = times-number x small amount, so 28 = 4 x 7. Check: 4 groups of 7 make 28.",
  },
  {
    n: 3, type: "short",
    question: "Write the comparison sentence for the equation 45 = 5 x 9. Start with '45 is'.",
    answer: "45 is 5 times as many as 9", accept: ["45 is 5 times as many as 9."],
    hints: [
      "The first factor, 5, is the times-number. The second factor, 9, is the small amount.",
      "Use the words 'times as many as'.",
      "45 is (times-number) times as many as (small amount).",
    ],
    wrongFeedback:
      "45 = 5 x 9 says: 45 is 5 times as many as 9 - the 9 copied 5 times makes 45.",
  },
  {
    n: 4, type: "mc",
    question: "Which equation matches the sentence '6 times as many as 8 is 48'?",
    choices: ["48 = 6 x 8", "48 = 6 + 8", "8 = 6 x 48", "48 = 8 - 6"], answer: "48 = 6 x 8",
    hints: [
      "The sentence names a product (48), a times-number (6) and a small amount (8).",
      "'Times as many' means multiply, not add.",
      "Big amount = times-number x small amount.",
    ],
    wrongFeedback:
      "'Times as many' is multiplication: 48 = 6 x 8. Adding gives 14, not 48.",
  },
  {
    n: 5, type: "short",
    question: "15 is ___ times as many as 3. Write the missing number.",
    answer: "5", accept: ["5"],
    hints: ["How many groups of 3 make 15?", "Count by 3s to 15: 3, 6, 9, 12, 15.", "That is 5 groups of 3."],
    wrongFeedback: "15 / 3 = 5 groups, so 15 is 5 times as many as 3. Check: 5 x 3 = 15.",
  },
  {
    n: 6, type: "short",
    question: "32 is 8 times as many as ___. Write the missing number.",
    answer: "4", accept: ["4"],
    hints: ["8 groups of what number make 32?", "8 x ___ = 32. Count by the missing number 8 times, or divide 32 by 8.", "8 x 4 = 32."],
    wrongFeedback: "32 / 8 = 4, so 32 is 8 times as many as 4. Check: 8 x 4 = 32.",
  },
  {
    n: 7, type: "mc",
    question: "The equation 9 x 7 = 63 is true. Which comparison sentence matches it?",
    choices: [
      "63 is 9 times as many as 7",
      "63 is 9 more than 7",
      "63 is 7 less than 9",
      "9 is 63 times as many as 7",
    ],
    answer: "63 is 9 times as many as 7",
    hints: [
      "The product, 63, is the big amount being described.",
      "One factor is the times-number: 9. The other, 7, is copied.",
      "63 is (times-number) times as many as (copied amount).",
    ],
    wrongFeedback:
      "The product is described as a number of times the copied amount: 63 is 9 times as many as 7. '9 more than 7' would be 16, not 63.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo reads the equation 20 = 4 x 5 and says: '20 is 4 more than 5.' Is Leo correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "Compare the two readings: '4 more than 5' is addition. What is 5 + 4?",
      "5 + 4 = 9, not 20. The equation uses multiplication.",
      "20 = 4 x 5 means 20 is 4 times as many as 5.",
    ],
    wrongFeedback:
      "Leo swapped multiplication for addition. 4 more than 5 is 9. The equation 20 = 4 x 5 says 20 is 4 TIMES as many as 5 - Leo is not correct.",
  },
  {
    n: 9, type: "short",
    question: "Write the equation for this sentence: 42 is 7 times as many as 6.",
    answer: "42 = 7 x 6", accept: ["42=7x6", "7 x 6 = 42", "42 = 6 x 7"],
    hints: [
      "Big amount = times-number x small amount.",
      "Big amount 42; times-number 7; small amount 6.",
      "Write 42 = 7 x (small amount).",
    ],
    wrongFeedback: "42 = 7 x 6: the amount 6 copied 7 times makes 42.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A number is 6 times as many as 9. What is the number?",
    answer: "54", accept: ["54"],
    hints: ["Multiply the times-number by the small amount.", "6 groups of 9.", "6 x 9 = the number."],
    wrongFeedback: "6 times as many as 9 is 6 x 9 = 54.",
  },
];
